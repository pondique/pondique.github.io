/* Sinkron data ke Firebase (opsional). Aktif hanya jika js/firebase-config.js diisi.
 *
 * Cara kerja singkat:
 * - Data utama tetap disimpan di HP (Store), jadi aplikasi tetap jalan tanpa sinyal.
 * - Setiap catatan (barang, penjualan, dst.) menjadi satu dokumen di Firestore:
 *   toko/utama/<koleksi>/<id>. Pengaturan & kategori ada di dokumen toko/utama.
 * - Setiap dokumen diberi waktu server (_t). HP hanya mengambil dokumen yang berubah
 *   sejak terakhir sinkron, supaya hemat kuota gratis Firebase.
 * - Catatan yang dihapus ditandai {_del: true} agar penghapusan ikut tersinkron.
 * - Bentrok diselesaikan per catatan dengan membandingkan isi di HP, isi online, dan
 *   isi terakhir yang sudah tersinkron. Jika keduanya berubah, isi di HP yang dipakai.
 */
'use strict';

const SYNC_COLLS = ['items', 'sales', 'orders', 'purchases', 'moves', 'shopping'];
const DATED_COLLS = ['sales', 'orders', 'purchases', 'moves'];
const FIREBASE_FILES = ['vendor/firebase/firebase-app-compat.js', 'vendor/firebase/firebase-auth-compat.js', 'vendor/firebase/firebase-firestore-compat.js'];

function stableStr(v) {
  if (v === null || typeof v !== 'object') return JSON.stringify(v) ?? 'null';
  if (Array.isArray(v)) return '[' + v.map(stableStr).join(',') + ']';
  return '{' + Object.keys(v).filter(k => v[k] !== undefined && k !== '_t' && k !== '_del').sort()
    .map(k => JSON.stringify(k) + ':' + stableStr(v[k])).join(',') + '}';
}
function hashOf(o) {
  const s = stableStr(o);
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36) + '.' + s.length.toString(36);
}
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const el = document.createElement('script');
    el.src = src;
    el.onload = resolve;
    el.onerror = () => reject(new Error('Gagal memuat ' + src));
    document.head.appendChild(el);
  });
}

const Cloud = {
  config: window.FIREBASE_CONFIG || null,
  get enabled() { return !!(this.config && this.config.apiKey && this.config.projectId); },

  /* phase: boot | login | checking | choose | loading | ready | error */
  phase: 'boot',
  status: 'idle',          // idle | saving | synced | offline | error
  error: '',
  user: null,
  onChange: null,           // dipanggil saat fase/status berubah
  onData: null,             // dipanggil saat ada data baru dari HP lain
  state: { uid: null, joined: false, hashes: {}, last: {} },
  localStr: {},
  inflight: {},
  gotServer: {},
  unsubs: [],
  joinInfo: null,
  _pushTimer: null,
  _stateTimer: null,

  emit() { if (this.onChange) this.onChange(); },
  setPhase(p) { this.phase = p; this.emit(); },
  setStatus(s, err) {
    this.status = s;
    if (err !== undefined) this.error = err;
    this.emit();
  },

  async start() {
    try {
      for (const f of FIREBASE_FILES) await loadScript(f);
    } catch (e) {
      this.error = 'Tidak bisa memuat sistem online. Pastikan ada internet saat membuka aplikasi pertama kali.';
      return this.setPhase('error');
    }
    firebase.initializeApp(this.config);
    this.auth = firebase.auth();
    this.db = firebase.firestore();
    const emu = window.FIREBASE_EMULATOR;
    if (emu) {
      this.auth.useEmulator(emu.auth);
      this.db.useEmulator(emu.host, emu.port);
    }
    this.db.settings({ ignoreUndefinedProperties: true, merge: true });
    const saved = await Persist.get('sync');
    if (saved && saved.uid) this.state = Object.assign({ hashes: {}, last: {} }, saved);
    window.addEventListener('online', () => { this.refreshStatus(); this.schedulePush(); });
    window.addEventListener('offline', () => this.refreshStatus());
    setInterval(() => this.schedulePush(), 60000);
    this.auth.onAuthStateChanged(user => this.onUser(user));
  },

  root() { return this.db.collection('toko').doc('utama'); },

  async onUser(user) {
    this.teardown();
    this.user = user;
    if (!user) return this.setPhase('login');
    if (this.state.uid !== user.uid) {
      this.state = { uid: user.uid, joined: false, hashes: {}, last: {} };
      this.localStr = {};
    }
    if (this.state.joined) {
      this.listen();
      this.setPhase('ready');
      this.schedulePush();
      return;
    }
    // Pertama kali login di HP ini: cek data online & data di HP.
    this.setPhase('checking');
    const d = Store.data;
    const localCount = d.items.length + d.sales.length + d.orders.length;
    let remoteHas = false;
    try {
      const snap = await this.root().get({ source: 'server' });
      remoteHas = snap.exists;
    } catch (e) {
      this.error = e.code === 'permission-denied'
        ? 'Akun ' + user.email + ' belum diizinkan membuka data toko. Minta pemilik menambahkan email ini di aturan Firebase.'
        : 'Butuh internet untuk masuk pertama kali. Coba lagi saat ada sinyal.';
      return this.setPhase('error');
    }
    if (!localCount) return this.join(remoteHas ? 'online' : 'merge');
    if (!remoteHas) return this.join('merge');
    this.joinInfo = { items: d.items.length, sales: d.sales.length, orders: d.orders.length };
    this.setPhase('choose');
  },

  /* mode 'online': buang data di HP, pakai data online. 'merge': gabungkan. */
  join(mode) {
    if (mode === 'online') {
      Store.data = emptyData();
      Store.flush();
      localStorage.removeItem(CART_KEY);
    }
    this.state.joined = true;
    this.saveState();
    this.gotServer = {};
    this.listen();
    this.setPhase(mode === 'online' ? 'loading' : 'ready');
    this.schedulePush();
  },

  teardown() {
    this.unsubs.forEach(u => { try { u(); } catch (e) { /* abaikan */ } });
    this.unsubs = [];
  },

  listen() {
    this.teardown();
    const margin = 5 * 60 * 1000;
    SYNC_COLLS.forEach(coll => {
      const since = Math.max(0, (this.state.last[coll] || 0) - margin);
      const q = this.root().collection(coll).where('_t', '>=', firebase.firestore.Timestamp.fromMillis(since));
      this.unsubs.push(q.onSnapshot({ includeMetadataChanges: true }, snap => this.onSnap(coll, snap), err => this.onListenError(err)));
    });
    this.unsubs.push(this.root().onSnapshot({ includeMetadataChanges: true }, doc => this.onMeta(doc), err => this.onListenError(err)));
  },

  onListenError(err) {
    if (err && err.code === 'permission-denied') {
      this.error = 'Akun ' + (this.user && this.user.email) + ' tidak diizinkan membuka data toko.';
      this.teardown();
      return this.setPhase('error');
    }
    this.setStatus('error', 'Gagal terhubung: ' + (err && err.message));
  },

  onSnap(coll, snap) {
    const arr = Store.data[coll];
    const index = new Map(arr.map((r, i) => [r.id, i]));
    const removed = new Set();
    let changed = false;
    snap.docChanges().forEach(ch => {
      if (ch.type === 'removed') return;
      const doc = ch.doc;
      if (doc.metadata.hasPendingWrites) return;
      const data = doc.data();
      const t = data._t && data._t.toMillis ? data._t.toMillis() : 0;
      if (t > (this.state.last[coll] || 0)) this.state.last[coll] = t;
      if (this.applyRemote(coll, doc.id, data, arr, index, removed)) changed = true;
    });
    if (removed.size) Store.data[coll] = Store.data[coll].filter(r => !removed.has(r.id));
    if (changed && DATED_COLLS.includes(coll)) Store.data[coll].sort((a, b) => String(a.date).localeCompare(String(b.date)));
    if (!snap.metadata.fromCache) this.gotServer[coll] = true;
    this.afterRemote(changed);
  },

  applyRemote(coll, id, data, arr, index, removed) {
    const hashes = this.state.hashes[coll] || (this.state.hashes[coll] = {});
    const ls = this.localStr[coll] || (this.localStr[coll] = new Map());
    const idx = index.get(id);
    const L = idx !== undefined && !removed.has(id) ? arr[idx] : null;
    const hS = hashes[id];
    const hL = L ? hashOf(L) : undefined;
    if (data._del) {
      if (!L) { delete hashes[id]; return false; }
      if (hL === hS) { removed.add(id); delete hashes[id]; ls.delete(id); return true; }
      return false; // diubah di HP setelah dihapus di HP lain: simpan versi HP
    }
    const rec = Object.assign({}, data);
    delete rec._t; delete rec._del;
    rec.id = id;
    const hR = hashOf(rec);
    if (hL === hR) { hashes[id] = hR; ls.set(id, JSON.stringify(L)); return false; }
    if ((!L && hS === undefined) || (L && hL === hS)) {
      if (L) arr[idx] = rec;
      else { index.set(id, arr.length); arr.push(rec); }
      hashes[id] = hR;
      ls.set(id, JSON.stringify(rec));
      return true;
    }
    return false; // bentrok: perubahan di HP belum terkirim, versi HP yang dipakai
  },

  onMeta(doc) {
    if (!doc.metadata.fromCache) this.gotServer.__meta = true;
    if (doc.metadata.hasPendingWrites || !doc.exists) { this.afterRemote(false); return; }
    const data = doc.data();
    if (!data.settings) { this.afterRemote(false); return; }
    const rec = { settings: data.settings, categories: data.categories || [] };
    const hR = hashOf(rec);
    const local = this.metaRecord();
    const hL = hashOf(local);
    const hS = this.state.hashes.__meta;
    let changed = false;
    if (hL === hR) this.state.hashes.__meta = hR;
    else if (hL === hS || hS === undefined) {
      Store.data.settings = Object.assign(emptyData().settings, rec.settings);
      Store.data.categories = rec.categories.length ? rec.categories : DEFAULT_CATEGORIES.slice();
      this.state.hashes.__meta = hR;
      changed = true;
    }
    this.afterRemote(changed);
  },

  metaRecord() {
    const st = Object.assign({}, Store.data.settings);
    delete st.lastBackup;
    return { settings: JSON.parse(JSON.stringify(st)), categories: Store.data.categories.slice() };
  },

  afterRemote(changed) {
    if (changed) {
      Store.syncShopping();
      Store.flush();
      if (this.onData) this.onData();
      this.schedulePush();
    }
    this.saveStateSoon();
    if (this.phase === 'loading' && this.gotServer.__meta && SYNC_COLLS.every(c => this.gotServer[c])) {
      this.setPhase('ready');
      this.schedulePush();
    }
  },

  saveStateSoon() {
    clearTimeout(this._stateTimer);
    this._stateTimer = setTimeout(() => this.saveState(), 500);
  },
  saveState() { return Persist.set('sync', this.state); },

  schedulePush() {
    if (!this.enabled) return;
    clearTimeout(this._pushTimer);
    this._pushTimer = setTimeout(() => this.push(), 400);
  },

  /* Kirim catatan yang berubah sejak terakhir tersinkron. */
  push() {
    if (this.phase !== 'ready') return;
    if (!this.user) return;
    const ops = [];
    SYNC_COLLS.forEach(coll => {
      const hashes = this.state.hashes[coll] || (this.state.hashes[coll] = {});
      const ls = this.localStr[coll] || (this.localStr[coll] = new Map());
      const seen = new Set();
      Store.data[coll].forEach(r => {
        seen.add(r.id);
        const s = JSON.stringify(r);
        if (ls.get(r.id) === s) return;
        const h = hashOf(r);
        if (hashes[r.id] === h) { ls.set(r.id, s); return; }
        const key = coll + '/' + r.id;
        if (this.inflight[key] === h) return;
        ops.push({ coll, id: r.id, key, h, s, data: JSON.parse(s) });
      });
      Object.keys(hashes).forEach(id => {
        if (seen.has(id)) return;
        const key = coll + '/' + id;
        if (this.inflight[key] === 'del') return;
        ops.push({ coll, id, key, h: 'del', del: true });
      });
    });
    const meta = this.metaRecord();
    const hM = hashOf(meta);
    if (hM !== this.state.hashes.__meta && this.inflight.__meta !== hM) {
      ops.push({ meta: true, key: '__meta', h: hM, data: meta });
    }
    if (!ops.length) { this.refreshStatus(); return; }

    const ts = firebase.firestore.FieldValue.serverTimestamp();
    for (let i = 0; i < ops.length; i += 400) {
      const chunk = ops.slice(i, i + 400);
      const batch = this.db.batch();
      chunk.forEach(op => {
        this.inflight[op.key] = op.h;
        if (op.meta) batch.set(this.root(), Object.assign({}, op.data, { _t: ts }));
        else {
          const ref = this.root().collection(op.coll).doc(op.id);
          batch.set(ref, op.del ? { _del: true, _t: ts } : Object.assign({}, op.data, { _t: ts }));
        }
      });
      batch.commit().then(() => {
        chunk.forEach(op => {
          if (this.inflight[op.key] === op.h) delete this.inflight[op.key];
          if (op.meta) { this.state.hashes.__meta = op.h; return; }
          const hashes = this.state.hashes[op.coll] || (this.state.hashes[op.coll] = {});
          const ls = this.localStr[op.coll] || (this.localStr[op.coll] = new Map());
          if (op.del) { delete hashes[op.id]; ls.delete(op.id); }
          else { hashes[op.id] = op.h; ls.set(op.id, op.s); }
        });
        this.saveStateSoon();
        this.refreshStatus();
      }).catch(err => {
        chunk.forEach(op => { if (this.inflight[op.key] === op.h) delete this.inflight[op.key]; });
        this.setStatus('error', err && err.code === 'permission-denied'
          ? 'Akun ini tidak diizinkan menyimpan data toko.'
          : 'Gagal menyimpan online: ' + (err && err.message));
      });
    }
    this.refreshStatus();
  },

  pendingCount() { return Object.keys(this.inflight).length; },

  refreshStatus() {
    const n = this.pendingCount();
    if (n && !navigator.onLine) this.setStatus('offline', '');
    else if (n) this.setStatus('saving', '');
    else if (!navigator.onLine) this.setStatus('offline', '');
    else this.setStatus('synced', '');
  },

  async signIn(email, password) {
    await this.auth.signInWithEmailAndPassword(email.trim(), password);
  },

  async resetPassword(email) {
    await this.auth.sendPasswordResetEmail(email.trim());
  },

  async signOut() {
    this.teardown();
    this.phase = 'login';
    await this.auth.signOut();
    Store.data = emptyData();
    await Store.flush();
    await Persist.del('sync');
    await Photos.clearLocal();
    localStorage.removeItem(CART_KEY);
    this.state = { uid: null, joined: false, hashes: {}, last: {} };
    this.localStr = {};
    this.inflight = {};
  }
};

function authErrorText(e) {
  const c = (e && e.code) || '';
  if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found') || c.includes('invalid-login')) return 'Email atau password salah.';
  if (c.includes('invalid-email')) return 'Format email tidak benar.';
  if (c.includes('too-many-requests')) return 'Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi.';
  if (c.includes('network')) return 'Tidak ada internet. Coba lagi saat ada sinyal.';
  if (c.includes('user-disabled')) return 'Akun ini dinonaktifkan.';
  return 'Gagal masuk: ' + ((e && e.message) || c);
}
