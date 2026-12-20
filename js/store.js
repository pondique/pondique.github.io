/* Penyimpanan data & logika toko. Semua data disimpan di perangkat (localStorage). */
'use strict';

const STORE_KEY = 'tokoBangunan.v1';
const CART_KEY = 'tokoBangunan.cart';

const DEFAULT_CATEGORIES = [
  'Semen & Pasir', 'Besi & Baja', 'Kayu & Triplek', 'Cat & Pelapis', 'Pipa & Sanitasi',
  'Keramik & Lantai', 'Atap & Plafon', 'Paku, Baut & Sekrup', 'Listrik & Lampu',
  'Perkakas Tangan', 'Mesin & Perkakas Listrik', 'Lain-lain'
];
const DEFAULT_UNITS = ['pcs', 'buah', 'sak', 'batang', 'lembar', 'kaleng', 'pail', 'dus', 'meter', 'roll', 'kg', 'liter', 'set', 'unit', 'pak'];
const DEFAULT_LOCATIONS = ['Mobil Box', 'Gudang', 'Rumah'];

/* Satuan yang diawali angka (mis. "5pcs") membingungkan: "3 5pcs" terbaca 35.
   Ubah jadi "pak isi 5 pcs" sehingga tampil "3 pak isi 5 pcs". */
function normalizeUnit(u) {
  u = String(u ?? '').trim().replace(/\s+/g, ' ');
  const m = u.match(/^(\d+(?:[.,]\d+)?)\s*([A-Za-z][A-Za-z ]*)$/);
  return m ? 'pak isi ' + m[1] + ' ' + m[2].trim().toLowerCase() : u;
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
function nowISO() { return new Date().toISOString(); }
function round2(n) { return Math.round((Number(n) || 0) * 100) / 100; }

function emptyData() {
  return {
    version: 1,
    settings: {
      storeName: 'Toko Bangunan',
      storeAddress: '',
      storePhone: '',
      reportPhone: '',
      defaultMinStock: 5,
      lastBackup: null,
      counters: { sale: 0, order: 0 }
    },
    categories: DEFAULT_CATEGORIES.slice(),
    items: [],
    sales: [],
    orders: [],
    purchases: [],
    moves: [],
    shopping: []
  };
}

/* Penyimpanan di perangkat: IndexedDB (kapasitas besar), cadangan localStorage. */
const Persist = {
  db: null,
  open() {
    return new Promise(resolve => {
      try {
        const r = indexedDB.open('tokoBangunan', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('kv');
        r.onsuccess = () => { this.db = r.result; resolve(this.db); };
        r.onerror = r.onblocked = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  },
  get(key) {
    if (!this.db) return Promise.resolve(null);
    return new Promise(resolve => {
      try {
        const r = this.db.transaction('kv').objectStore('kv').get(key);
        r.onsuccess = () => resolve(r.result ?? null);
        r.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
  },
  set(key, value) {
    if (!this.db) return Promise.resolve(false);
    return new Promise(resolve => {
      try {
        const tx = this.db.transaction('kv', 'readwrite');
        tx.objectStore('kv').put(value, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = tx.onabort = () => resolve(false);
      } catch (e) { resolve(false); }
    });
  },
  clearPrefix(prefix) {
    if (!this.db) return Promise.resolve();
    return new Promise(resolve => {
      try {
        const tx = this.db.transaction('kv', 'readwrite');
        tx.objectStore('kv').delete(IDBKeyRange.bound(prefix, prefix + '\uffff'));
        tx.oncomplete = tx.onerror = () => resolve();
      } catch (e) { resolve(); }
    });
  },
  del(key) {
    if (!this.db) return Promise.resolve();
    return new Promise(resolve => {
      try {
        const tx = this.db.transaction('kv', 'readwrite');
        tx.objectStore('kv').delete(key);
        tx.oncomplete = tx.onerror = () => resolve();
      } catch (e) { resolve(); }
    });
  }
};

const Store = {
  data: null,
  onSave: null,      // dipanggil setiap data berubah (untuk sinkron online)
  _timer: null,

  async load() {
    await Persist.open();
    let d = await Persist.get('data');
    if (!d) {
      try { d = JSON.parse(localStorage.getItem(STORE_KEY)); } catch (e) { d = null; }
      if (d && Persist.db && await Persist.set('data', d)) localStorage.removeItem(STORE_KEY);
    }
    this.data = this.normalize(d);
  },

  normalize(d) {
    const base = emptyData();
    if (!d || typeof d !== 'object') return base;
    const out = Object.assign(base, d);
    out.settings = Object.assign(emptyData().settings, d.settings || {});
    out.settings.counters = Object.assign({ sale: 0, order: 0 }, (d.settings || {}).counters || {});
    ['items', 'sales', 'orders', 'purchases', 'moves', 'shopping'].forEach(k => {
      if (!Array.isArray(out[k])) out[k] = [];
    });
    if (!Array.isArray(out.categories) || !out.categories.length) out.categories = DEFAULT_CATEGORIES.slice();
    const fixUnit = r => { if (r && typeof r.unit === 'string') { const n = normalizeUnit(r.unit); if (n !== r.unit) r.unit = n; } };
    out.items.forEach(fixUnit); out.moves.forEach(fixUnit); out.shopping.forEach(fixUnit);
    [out.sales, out.orders, out.purchases].forEach(list => list.forEach(x => (x.lines || []).forEach(fixUnit)));
    return out;
  },

  save() {
    clearTimeout(this._timer);
    this._timer = setTimeout(() => this.flush(), 120);
    if (this.onSave) this.onSave();
    return true;
  },

  async flush() {
    clearTimeout(this._timer);
    if (Persist.db) {
      if (await Persist.set('data', this.data)) return true;
    }
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(this.data));
      return true;
    } catch (e) {
      alert('Gagal menyimpan data! Memori HP mungkin penuh. Segera buat backup di menu Pengaturan.');
      return false;
    }
  },

  nextNo(kind) {
    const c = this.data.settings.counters;
    const prefix = kind === 'sale' ? 'J' : 'P';
    const list = kind === 'sale' ? this.data.sales : this.data.orders;
    const maxUsed = list.reduce((m, x) => Math.max(m, parseInt(String(x.no || '').slice(2), 10) || 0), 0);
    c[kind] = Math.max(c[kind] || 0, maxUsed) + 1;
    return prefix + '-' + String(c[kind]).padStart(4, '0');
  },

  /* ---------- Barang ---------- */
  item(id) { return this.data.items.find(i => i.id === id); },

  isLow(item) {
    return (Number(item.minStock) || 0) > 0 && (Number(item.stock) || 0) <= Number(item.minStock);
  },

  lowItems() { return this.data.items.filter(i => this.isLow(i)); },

  saveItem(fields, id) {
    const clean = {
      name: String(fields.name || '').trim(),
      category: fields.category || 'Lain-lain',
      unit: normalizeUnit(fields.unit) || 'pcs',
      buyPrice: Math.max(0, Number(fields.buyPrice) || 0),
      sellPrice: Math.max(0, Number(fields.sellPrice) || 0),
      minStock: Math.max(0, Number(fields.minStock) || 0),
      location: String(fields.location || '').trim(),
      supplier: String(fields.supplier || '').trim(),
      note: String(fields.note || '').trim()
    };
    if (clean.category && !this.data.categories.includes(clean.category)) {
      this.data.categories.push(clean.category);
    }
    if (id) {
      const it = this.item(id);
      Object.assign(it, clean, { updatedAt: nowISO() });
      this.save();
      return it;
    }
    const it = Object.assign({ id: uid(), stock: 0, createdAt: nowISO(), updatedAt: nowISO() }, clean);
    this.data.items.push(it);
    const initial = round2(fields.stock);
    if (initial) this.moveStock(it, initial, 'masuk', 'Stok awal', '');
    this.save();
    return it;
  },

  deleteItem(id) {
    this.data.items = this.data.items.filter(i => i.id !== id);
    this.data.shopping = this.data.shopping.filter(s => s.itemId !== id || s.orderId);
    this.save();
  },

  /* Catat perubahan stok. qty bertanda (+ masuk, - keluar). Tidak menyimpan otomatis. */
  moveStock(item, qty, type, ref, note) {
    qty = round2(qty);
    if (!item || !qty) return;
    item.stock = round2((Number(item.stock) || 0) + qty);
    item.updatedAt = nowISO();
    this.data.moves.push({
      id: uid(), date: nowISO(), itemId: item.id, name: item.name, unit: item.unit,
      qty, type, ref: ref || '', note: note || '', after: item.stock
    });
  },

  manualStock(itemId, qty, type, note, buyPrice) {
    const it = this.item(itemId);
    if (!it) return;
    if (type === 'masuk' && buyPrice > 0) it.buyPrice = buyPrice;
    this.moveStock(it, qty, type, 'Manual', note);
    this.save();
  },

  stockCheck(changes) {
    // changes: [{itemId, actual}]
    let n = 0;
    changes.forEach(c => {
      const it = this.item(c.itemId);
      if (!it) return;
      const diff = round2(c.actual - (Number(it.stock) || 0));
      if (diff) { this.moveStock(it, diff, 'koreksi', 'Cek stok', 'Hitung ulang stok'); n++; }
    });
    this.save();
    return n;
  },

  /* ---------- Penjualan ---------- */
  sale(id) { return this.data.sales.find(s => s.id === id); },

  createSale(input) {
    const lines = input.lines.map(l => ({
      itemId: l.itemId || null,
      name: String(l.name || '').trim() || 'Barang',
      unit: l.unit || '',
      qty: round2(l.qty),
      price: Math.max(0, Number(l.price) || 0),
      buyPrice: Math.max(0, Number(l.buyPrice) || 0)
    })).filter(l => l.qty > 0);
    const subtotal = lines.reduce((a, l) => a + l.qty * l.price, 0);
    const discount = Math.min(Math.max(0, Number(input.discount) || 0), subtotal);
    const total = Math.round(subtotal - discount);
    const paid = Math.min(total, Math.max(0, Math.round(Number(input.paid) || 0)));
    const s = {
      id: uid(), no: this.nextNo('sale'), date: nowISO(),
      customer: String(input.customer || '').trim(),
      city: String(input.city || '').trim(),
      phone: String(input.phone || '').trim(),
      lines, subtotal: Math.round(subtotal), discount: Math.round(discount), total, paid,
      payments: paid > 0 ? [{ date: nowISO(), amount: paid }] : [],
      note: String(input.note || '').trim(),
      proofs: (input.proofs || []).slice(),
      orderId: input.orderId || null,
      voided: false
    };
    lines.forEach(l => {
      if (l.itemId && !input.skipStock) {
        const it = this.item(l.itemId);
        if (it) this.moveStock(it, -l.qty, 'keluar', 'Jual ' + s.no, s.customer);
      }
    });
    this.data.sales.push(s);
    this.save();
    return s;
  },

  paySale(id, amount) {
    const s = this.sale(id);
    if (!s) return;
    amount = Math.min(Math.round(amount), s.total - s.paid);
    if (amount <= 0) return;
    s.paid += amount;
    s.payments.push({ date: nowISO(), amount });
    this.save();
  },

  voidSale(id) {
    const s = this.sale(id);
    if (!s || s.voided) return;
    s.voided = true;
    s.voidedAt = nowISO();
    s.lines.forEach(l => {
      if (l.itemId) {
        const it = this.item(l.itemId);
        if (it) this.moveStock(it, l.qty, 'masuk', 'Batal ' + s.no, 'Penjualan dibatalkan');
      }
    });
    if (s.orderId) {
      const o = this.order(s.orderId);
      if (o) { o.status = 'aktif'; o.saleId = null; }
    }
    this.save();
  },

  /* ---------- Pesanan pelanggan ---------- */
  order(id) { return this.data.orders.find(o => o.id === id); },

  orderState(o) {
    if (o.status === 'selesai' || o.status === 'batal') return o.status;
    const pending = o.lines.some(l => l.needBuy && !l.bought);
    return pending ? 'menunggu' : 'siap';
  },

  orderTotal(lines) { return Math.round(lines.reduce((a, l) => a + (Number(l.qty) || 0) * (Number(l.price) || 0), 0)); },

  saveOrder(input, id) {
    const lines = input.lines.map(l => ({
      id: l.id || uid(),
      itemId: l.itemId || null,
      name: String(l.name || '').trim() || 'Barang',
      unit: l.unit || '',
      qty: round2(l.qty),
      price: Math.max(0, Number(l.price) || 0),
      needBuy: !!l.needBuy,
      bought: !!l.bought
    })).filter(l => l.qty > 0);
    const total = this.orderTotal(lines);
    const fields = {
      customer: String(input.customer || '').trim(),
      phone: String(input.phone || '').trim(),
      city: String(input.city || '').trim(),
      dueDate: input.dueDate || '',
      note: String(input.note || '').trim(),
      proofs: (input.proofs || []).slice(),
      lines, total
    };
    let o;
    if (id) {
      o = this.order(id);
      Object.assign(o, fields);
      const newPaid = Math.min(total, Math.max(0, Math.round(Number(input.paid) || 0)));
      if (newPaid !== o.paid) {
        o.payments.push({ date: nowISO(), amount: newPaid - o.paid });
        o.paid = newPaid;
      }
    } else {
      const paid = Math.min(total, Math.max(0, Math.round(Number(input.paid) || 0)));
      o = Object.assign({
        id: uid(), no: this.nextNo('order'), date: nowISO(), status: 'aktif',
        paid, payments: paid ? [{ date: nowISO(), amount: paid }] : [], saleId: null
      }, fields);
      this.data.orders.push(o);
    }
    this.syncShopping();
    this.save();
    return o;
  },

  markOrderBought(id) {
    const o = this.order(id);
    if (!o) return;
    o.lines.forEach(l => {
      if (l.needBuy && !l.bought) {
        l.bought = true;
        if (l.itemId) {
          const it = this.item(l.itemId);
          if (it) this.moveStock(it, l.qty, 'masuk', 'Belanja pesanan ' + o.no, o.customer);
        }
      }
    });
    this.syncShopping();
    this.save();
  },

  deliverOrder(id, payRest) {
    const o = this.order(id);
    if (!o || o.status !== 'aktif') return null;
    if (payRest && o.paid < o.total) {
      o.payments.push({ date: nowISO(), amount: o.total - o.paid });
      o.paid = o.total;
    }
    const lines = o.lines.map(l => {
      const it = l.itemId ? this.item(l.itemId) : null;
      return { itemId: it ? it.id : null, name: l.name, unit: l.unit, qty: l.qty, price: l.price, buyPrice: l.buyPrice || (it ? it.buyPrice : 0) };
    });
    // createSale memotong stok untuk barang yang ada di katalog.
    const s = this.createSale({
      customer: o.customer, city: o.city, phone: o.phone, lines,
      discount: Math.max(0, lines.reduce((a, l) => a + l.qty * l.price, 0) - o.total),
      paid: o.paid, note: 'Dari pesanan ' + o.no + (o.note ? ' — ' + o.note : ''), orderId: o.id,
      proofs: o.proofs || []
    });
    o.status = 'selesai';
    o.saleId = s.id;
    o.deliveredAt = nowISO();
    this.syncShopping();
    this.save();
    return s;
  },

  cancelOrder(id) {
    const o = this.order(id);
    if (!o) return;
    o.status = 'batal';
    o.cancelledAt = nowISO();
    this.syncShopping();
    this.save();
  },

  deleteOrder(id) {
    this.data.orders = this.data.orders.filter(o => o.id !== id);
    this.syncShopping();
    this.save();
  },

  /* ---------- Daftar belanja ---------- */
  syncShopping() {
    const pending = new Map();
    this.data.orders.forEach(o => {
      if (o.status !== 'aktif') return;
      o.lines.forEach(l => {
        if (l.needBuy && !l.bought) pending.set('o:' + o.id + ':' + l.id, { o, l });
      });
    });
    this.data.shopping = this.data.shopping.filter(s => !s.key.startsWith('o:') || pending.has(s.key));
    pending.forEach(({ o, l }, key) => {
      const ex = this.data.shopping.find(s => s.key === key);
      const it = l.itemId ? this.item(l.itemId) : null;
      if (ex) {
        if (!ex.checked) { ex.qty = l.qty; ex.name = l.name; ex.unit = l.unit; }
        ex.customer = o.customer; ex.orderNo = o.no;
      } else {
        this.data.shopping.push({
          id: 'o_' + o.id + '_' + l.id, key, itemId: it ? it.id : null, name: l.name, unit: l.unit, qty: l.qty,
          price: it ? it.buyPrice : 0, orderId: o.id, lineId: l.id, orderNo: o.no,
          customer: o.customer, checked: false
        });
      }
    });
  },

  autoFillShopping() {
    let n = 0;
    this.lowItems().forEach(it => {
      const exists = this.data.shopping.some(s => s.itemId === it.id && !s.orderId);
      if (exists) return;
      const target = (Number(it.minStock) || 0) * 2;
      const qty = Math.max(1, Math.ceil(target - (Number(it.stock) || 0)));
      this.data.shopping.push({
        id: 'l_' + it.id, key: 'l:' + it.id, itemId: it.id, name: it.name, unit: it.unit, qty,
        price: it.buyPrice || 0, orderId: null, checked: false
      });
      n++;
    });
    this.save();
    return n;
  },

  addShopping(entry) {
    const it = entry.itemId ? this.item(entry.itemId) : null;
    this.data.shopping.push({
      id: uid(), key: 'm:' + uid(), itemId: it ? it.id : null,
      name: it ? it.name : String(entry.name || '').trim(), unit: it ? it.unit : (entry.unit || ''),
      qty: round2(entry.qty) || 1, price: it ? it.buyPrice : (Number(entry.price) || 0),
      orderId: null, checked: false
    });
    this.save();
  },

  finishShopping(supplier) {
    const done = this.data.shopping.filter(s => s.checked && s.qty > 0);
    if (!done.length) return null;
    const purchase = { id: uid(), date: nowISO(), supplier: String(supplier || '').trim(), lines: [], total: 0 };
    done.forEach(s => {
      const it = s.itemId ? this.item(s.itemId) : null;
      if (it) {
        if (s.price > 0) it.buyPrice = s.price;
        this.moveStock(it, s.qty, 'masuk', s.orderId ? 'Belanja pesanan ' + s.orderNo : 'Belanja', purchase.supplier);
      }
      if (s.orderId) {
        const o = this.order(s.orderId);
        const l = o && o.lines.find(x => x.id === s.lineId);
        if (l) { l.bought = true; if (s.price > 0) l.buyPrice = s.price; }
      }
      purchase.lines.push({ itemId: s.itemId, name: s.name, unit: s.unit, qty: s.qty, price: s.price, orderNo: s.orderNo || '' });
      purchase.total += Math.round(s.qty * s.price);
    });
    const doneIds = new Set(done.map(s => s.id));
    this.data.shopping = this.data.shopping.filter(s => !doneIds.has(s.id));
    this.data.purchases.push(purchase);
    this.syncShopping();
    this.save();
    return purchase;
  },

  /* ---------- Laporan ---------- */
  salesBetween(from, to) {
    return this.data.sales.filter(s => !s.voided && (!from || new Date(s.date) >= from) && (!to || new Date(s.date) < to));
  },

  summarize(sales) {
    let omzet = 0, hpp = 0, paid = 0;
    sales.forEach(s => {
      omzet += s.total;
      paid += s.paid;
      s.lines.forEach(l => { hpp += l.qty * (l.buyPrice || 0); });
    });
    return { count: sales.length, omzet, hpp: Math.round(hpp), laba: Math.round(omzet - hpp), paid, unpaid: omzet - paid };
  },

  debts() { return this.data.sales.filter(s => !s.voided && s.paid < s.total); },

  stockValue() {
    return this.data.items.reduce((a, i) => a + Math.max(0, Number(i.stock) || 0) * (Number(i.buyPrice) || 0), 0);
  },

  /* ---------- Backup ---------- */
  exportJSON() {
    return JSON.stringify({ app: 'toko-bangunan', exportedAt: nowISO(), data: this.data });
  },

  importJSON(text) {
    const obj = JSON.parse(text);
    const d = obj && obj.app === 'toko-bangunan' ? obj.data : obj;
    if (!d || !Array.isArray(d.items)) throw new Error('File ini bukan backup aplikasi toko.');
    this.data = this.normalize(d);
    this.save();
  },

  resetAll() {
    this.data = emptyData();
    this.save();
    localStorage.removeItem(CART_KEY);
  }
};

/* ---------- CSV ---------- */
const CSV_COLUMNS = [
  ['nama', 'name'], ['kategori', 'category'], ['satuan', 'unit'], ['stok', 'stock'],
  ['harga_beli', 'buyPrice'], ['harga_jual', 'sellPrice'], ['stok_minimum', 'minStock'],
  ['lokasi', 'location'], ['supplier', 'supplier'], ['catatan', 'note']
];

function csvEscape(v) {
  const s = String(v ?? '');
  return /[";\n\r,]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function itemsToCSV(items) {
  const rows = [CSV_COLUMNS.map(c => c[0]).join(';')];
  items.forEach(i => rows.push(CSV_COLUMNS.map(c => csvEscape(i[c[1]])).join(';')));
  return '\ufeff' + rows.join('\r\n');
}

function parseCSV(text) {
  text = text.replace(/^\ufeff/, '');
  const firstLine = text.split(/\r?\n/)[0] || '';
  const counts = { ';': (firstLine.match(/;/g) || []).length, ',': (firstLine.match(/,/g) || []).length, '\t': (firstLine.match(/\t/g) || []).length };
  const delim = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
  const rows = [];
  let row = [], field = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; }
      else field += c;
    } else if (c === '"') q = true;
    else if (c === delim) { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter(r => r.some(x => String(x).trim()));
}

/* Angka dari teks bebas: "Rp 65.000" -> 65000, "2,5" -> 2.5, "1.250" -> 1250 */
function parseLooseNumber(s) {
  s = String(s ?? '').replace(/rp/i, '').replace(/\s/g, '');
  if (!s) return 0;
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');
  else s = s.replace(',', '.');
  const v = parseFloat(s.replace(/[^\d.\-]/g, ''));
  return isFinite(v) ? v : 0;
}

function csvToItems(text) {
  const rows = parseCSV(text);
  if (rows.length < 2) throw new Error('File kosong atau tidak ada baris data.');
  const norm = h => String(h).trim().toLowerCase().replace(/[\s\-]+/g, '_');
  const aliases = {
    nama: 'name', nama_barang: 'name', barang: 'name', name: 'name',
    kategori: 'category', category: 'category', jenis: 'category',
    satuan: 'unit', unit: 'unit',
    stok: 'stock', stock: 'stock', jumlah: 'stock', qty: 'stock',
    harga_beli: 'buyPrice', modal: 'buyPrice', harga_modal: 'buyPrice',
    harga_jual: 'sellPrice', harga: 'sellPrice',
    stok_minimum: 'minStock', stok_min: 'minStock', minimum: 'minStock', min: 'minStock',
    lokasi: 'location', tempat: 'location', supplier: 'supplier', pemasok: 'supplier',
    catatan: 'note', keterangan: 'note'
  };
  const header = rows[0].map(h => aliases[norm(h)] || null);
  if (!header.includes('name')) throw new Error('Kolom "nama" tidak ditemukan di baris pertama.');
  const out = [];
  rows.slice(1).forEach(r => {
    const o = {};
    header.forEach((k, idx) => { if (k) o[k] = (r[idx] ?? '').trim(); });
    if (!o.name) return;
    ['stock', 'buyPrice', 'sellPrice', 'minStock'].forEach(k => { if (k in o) o[k] = parseLooseNumber(o[k]); });
    out.push(o);
  });
  return out;
}

function importItems(list) {
  let added = 0, updated = 0;
  list.forEach(row => {
    const ex = Store.data.items.find(i => i.name.toLowerCase() === row.name.toLowerCase());
    if (ex) {
      const fields = Object.assign({}, ex, row);
      Store.saveItem(fields, ex.id);
      if ('stock' in row && round2(row.stock) !== round2(ex.stock)) {
        Store.moveStock(ex, round2(row.stock) - (Number(ex.stock) || 0), 'koreksi', 'Impor CSV', '');
      }
      updated++;
    } else {
      Store.saveItem(Object.assign({ minStock: Store.data.settings.defaultMinStock }, row));
      added++;
    }
  });
  Store.save();
  return { added, updated };
}
