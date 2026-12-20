/* Foto bukti transfer.
 * - Foto diperkecil dulu (JPEG ±100–300 KB) supaya hemat memori & kuota.
 * - Disimpan di HP (IndexedDB, kunci "img:<id>"); catatan penjualan/pesanan hanya menyimpan id-nya.
 * - Versi online: foto diunggah ke Firestore toko/utama/photos/<id> dan baru diunduh
 *   di HP lain ketika fotonya dibuka (tidak semua foto diunduh ke semua HP).
 */
'use strict';

function loadImageFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ img, url });
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('File ini bukan gambar yang bisa dibaca.')); };
    img.src = url;
  });
}

async function compressImage(file) {
  const { img, url } = await loadImageFile(file);
  let max = 1600, q = 0.72, out = '';
  for (let i = 0; i < 6; i++) {
    const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    out = c.toDataURL('image/jpeg', q);
    if (out.length < 700000) break;
    max = Math.round(max * 0.8);
    q = Math.max(0.45, q - 0.08);
  }
  URL.revokeObjectURL(url);
  return out;
}

const Photos = {
  queue: null,
  _busy: false,

  key(id) { return 'img:' + id; },

  async loadQueue() {
    if (!this.queue) this.queue = (await Persist.get('photoQueue')) || [];
    return this.queue;
  },
  saveQueue() { return Persist.set('photoQueue', this.queue || []); },

  async add(file) {
    const dataUrl = await compressImage(file);
    const id = 'f' + uid();
    await Persist.set(this.key(id), dataUrl);
    if (Cloud.enabled) {
      await this.loadQueue();
      this.queue.push({ op: 'up', id });
      this.saveQueue();
      this.flush();
    }
    return id;
  },

  async get(id) {
    const local = await Persist.get(this.key(id));
    if (local) return local;
    if (Cloud.enabled && Cloud.phase === 'ready') {
      try {
        const doc = await Cloud.root().collection('photos').doc(id).get();
        if (doc.exists && doc.data().data) {
          const d = doc.data().data;
          await Persist.set(this.key(id), d);
          return d;
        }
      } catch (e) { /* tidak ada sinyal */ }
    }
    return null;
  },

  /* Hapus foto jika tidak dipakai lagi di penjualan, pesanan, atau draf. */
  async removeIfUnused(id) {
    if (allPhotoIds().has(id)) return;
    await Persist.del(this.key(id));
    if (Cloud.enabled) {
      await this.loadQueue();
      this.queue = this.queue.filter(q => q.id !== id);
      this.queue.push({ op: 'del', id });
      this.saveQueue();
      this.flush();
    }
  },

  async flush() {
    if (!Cloud.enabled || Cloud.phase !== 'ready' || this._busy) return;
    await this.loadQueue();
    if (!this.queue.length) return;
    this._busy = true;
    try {
      while (this.queue.length) {
        const job = this.queue[0];
        const ref = Cloud.root().collection('photos').doc(job.id);
        if (job.op === 'up') {
          const data = await Persist.get(this.key(job.id));
          if (data) await ref.set({ data, date: new Date().toISOString(), _t: firebase.firestore.FieldValue.serverTimestamp() });
        } else {
          await ref.delete();
        }
        this.queue.shift();
        await this.saveQueue();
      }
    } catch (e) {
      /* coba lagi nanti (tidak ada sinyal) */
    } finally {
      this._busy = false;
    }
  },

  async importAll(map) {
    if (!map) return;
    await this.loadQueue();
    for (const id of Object.keys(map)) {
      await Persist.set(this.key(id), map[id]);
      if (Cloud.enabled) this.queue.push({ op: 'up', id });
    }
    await this.saveQueue();
    this.flush();
  },

  pendingCount() { return (this.queue || []).length; },

  async clearLocal() {
    await Persist.clearPrefix('img:');
    this.queue = [];
    await Persist.del('photoQueue');
  }
};

function allPhotoIds() {
  const ids = new Set();
  const d = Store.data;
  d.sales.concat(d.orders).forEach(r => (r.proofs || []).forEach(id => ids.add(id)));
  if (typeof ui !== 'undefined') {
    (ui.cart && ui.cart.proofs || []).forEach(id => ids.add(id));
    (ui.orderDraft && ui.orderDraft.proofs || []).forEach(id => ids.add(id));
  }
  return ids;
}
