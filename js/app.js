/* Tampilan & navigasi aplikasi toko bangunan. */
'use strict';

const APP_VERSION = '2026-12-20.6';

/* ================= Ikon (garis, satu warna) ================= */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/>',
  receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M9 11h6M9 15h4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  more: '<circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  share: '<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 13v7h14v-7"/>',
  printer: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.4a1 1 0 0 0 1-.8L21 8H6"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  alert: '<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.5h.01"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 11.5 3.3 3.3 0 0 0 7 18z"/>',
  cloudOff: '<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 11.5 3.3 3.3 0 0 0 7 18z"/><path d="M3 3l18 18"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v5h-5"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>',
  chart: '<path d="M4 20h16"/><path d="M7 16v-4M12 16V6M17 16v-7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  listCheck: '<path d="M11 6h9M11 12h9M11 18h9"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
  sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
  upload: '<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 21h14"/>',
  chat: '<path d="M4 20l1.4-3.9A8 8 0 1 1 8 19z"/>',
  clip: '<path d="M20 11.5 12.2 19.3a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L15 7"/>',
  logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
  database: '<ellipse cx="12" cy="5.5" rx="8" ry="2.5"/><path d="M4 5.5v13c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-13M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/>'
};
const ic = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
const dataAttrs = d => Object.entries(d || {}).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ');
const headBtn = (icon, action, label, data) => `<button class="icon-btn" data-action="${action}" aria-label="${esc(label)}" ${dataAttrs(data)}>${ic(icon)}</button>`;

function menuItem(o) {
  const inner = `<span class="mi-icon">${ic(o.icon)}</span><div><b>${esc(o.label)}</b>${o.sub ? `<small>${o.sub}</small>` : ''}</div>${o.count ? `<b class="count">${o.count}</b>` : ''}${ic('chev', 'sm chev')}`;
  return o.href ? `<a class="menu-item" href="${o.href}">${inner}</a>` : `<button class="menu-item" data-action="${o.action}" ${dataAttrs(o.data)}>${inner}</button>`;
}

/* Menu aksi (dari tombol ⋯) */
function openSheet(title, items) {
  openModal(title, `<div class="sheet">${items.filter(Boolean).map(it => it.href
    ? `<a class="sheet-item" href="${it.href}">${ic(it.icon)}<span>${esc(it.label)}</span></a>`
    : `<button class="sheet-item ${it.danger ? 'danger' : ''}" data-action="${it.action}" ${dataAttrs(it.data)}>${ic(it.icon)}<span>${esc(it.label)}</span></button>`).join('')}</div>`);
}

/* ================= Utilitas ================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rp = n => 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID');
const fmtNum = n => (Math.round((Number(n) || 0) * 100) / 100).toLocaleString('id-ID');
const moneyStr = n => (Number(n) || 0) ? Math.round(n).toLocaleString('id-ID') : '';
const parseMoney = s => parseInt(String(s ?? '').replace(/[^\d]/g, ''), 10) || 0;
const parseQty = s => { const v = parseFloat(String(s ?? '').replace(',', '.')); return isFinite(v) ? v : 0; };
const fmtDate = iso => iso ? new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const fmtDateTime = iso => iso ? new Date(iso).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
const startOfDay = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const go = path => { location.hash = '#' + path; };

function normPhone(p) {
  let s = String(p || '').replace(/[^\d+]/g, '');
  if (s.startsWith('+')) s = s.slice(1);
  if (s.startsWith('0')) s = '62' + s.slice(1);
  return s;
}
function waUrl(phone, text) {
  const p = normPhone(phone);
  return 'https://wa.me/' + (p || '') + '?text=' + encodeURIComponent(text);
}
function openWA(phone, text) { window.open(waUrl(phone, text), '_blank'); }

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2600);
}

function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

function pickFile(accept) {
  return new Promise(resolve => {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = accept;
    inp.onchange = () => {
      const f = inp.files[0];
      if (!f) return resolve(null);
      const r = new FileReader();
      r.onload = () => resolve(String(r.result));
      r.readAsText(f);
    };
    inp.click();
  });
}

const todayStamp = () => new Date().toISOString().slice(0, 10);

function stockBadge(it) {
  const low = Store.isLow(it);
  const out = (Number(it.stock) || 0) <= 0;
  const cls = out ? 'badge danger' : low ? 'badge warn' : 'badge';
  return `<span class="${cls}">${out || low ? ic('alert', 'sm') : ''}${fmtNum(it.stock)} ${esc(it.unit)}</span>`;
}

function emptyState(icon, text, btn) {
  return `<div class="empty"><div class="empty-icon">${ic(icon, 'lg')}</div><p>${text}</p>${btn || ''}</div>`;
}

function categoryOptions(selected) {
  return Store.data.categories.map(c => `<option ${c === selected ? 'selected' : ''}>${esc(c)}</option>`).join('');
}

/* ================= Modal ================= */
function openModal(title, html, onMount) {
  closeModal();
  const wrap = document.createElement('div');
  wrap.className = 'modal-wrap';
  wrap.id = 'modal';
  wrap.innerHTML = `<div class="modal" role="dialog" aria-modal="true">
      <div class="modal-head"><h2>${esc(title)}</h2><button class="icon-btn" data-action="close-modal" aria-label="Tutup">${ic('x')}</button></div>
      <div class="modal-body">${html}</div></div>`;
  wrap.addEventListener('click', e => { if (e.target === wrap) closeModal(); });
  document.body.appendChild(wrap);
  document.body.classList.add('no-scroll');
  if (onMount) onMount(wrap);
  hydratePhotos(wrap);
  const first = $('input:not([type=checkbox]):not([type=hidden]):not([type=file]), select, textarea', wrap);
  if (first) setTimeout(() => first.focus(), 50);
}
function closeModal() {
  const m = $('#modal');
  if (m) m.remove();
  document.body.classList.remove('no-scroll');
}

/* Input uang otomatis diberi titik ribuan saat diketik */
document.addEventListener('input', e => {
  if (e.target.classList && e.target.classList.contains('money')) {
    const v = parseMoney(e.target.value);
    e.target.value = v ? v.toLocaleString('id-ID') : '';
  }
});

/* ================= State tampilan ================= */
const ui = {
  itemsQuery: '', itemsCat: '', itemsSort: 'name', itemsLow: false,
  ordersTab: 'menunggu', historyTab: 'jual', reportPeriod: 'today',
  checkQuery: '', checkValues: {},
  cart: loadCart(), orderDraft: null
};

function emptyCart() {
  return { lines: [], customer: '', city: '', phone: '', discount: 0, payFull: true, paid: 0, note: '', proofs: [] };
}
function loadCart() {
  try { return Object.assign(emptyCart(), JSON.parse(localStorage.getItem(CART_KEY)) || {}); }
  catch (e) { return emptyCart(); }
}
function saveCart() { localStorage.setItem(CART_KEY, JSON.stringify(ui.cart)); }

/* ================= Router ================= */
const routes = [
  [/^\/$/, viewHome],
  [/^\/barang$/, viewItems],
  [/^\/barang\/baru$/, viewItemForm],
  [/^\/barang\/([^/]+)\/edit$/, viewItemForm],
  [/^\/barang\/([^/]+)$/, viewItemDetail],
  [/^\/jual$/, viewSell],
  [/^\/nota\/([^/]+)$/, viewReceipt],
  [/^\/pesanan$/, viewOrders],
  [/^\/pesanan\/baru$/, viewOrderForm],
  [/^\/pesanan\/([^/]+)\/edit$/, viewOrderForm],
  [/^\/pesanan\/([^/]+)$/, viewOrderDetail],
  [/^\/belanja$/, viewShopping],
  [/^\/lainnya$/, viewMore],
  [/^\/laporan$/, viewReport],
  [/^\/riwayat$/, viewHistory],
  [/^\/piutang$/, viewDebts],
  [/^\/cek-stok$/, viewStockCheck],
  [/^\/pengaturan$/, viewSettings]
];

let lastPath = null;
function render() {
  if (Cloud.enabled && Cloud.phase !== 'ready') return renderGate();
  document.body.classList.remove('gate');
  updateSyncBadge();
  const hash = location.hash.slice(1) || '/';
  const [path, qs] = hash.split('?');
  const params = new URLSearchParams(qs || '');
  closeModal();
  for (const [re, fn] of routes) {
    const m = path.match(re);
    if (m) {
      const v = fn(m.slice(1), params, path);
      if (!v) return;
      const keepScroll = lastPath === path;
      const y = window.scrollY;
      lastPath = path;
      $('#title').textContent = v.title;
      document.title = v.title + ' · ' + Store.data.settings.storeName;
      $('#back').hidden = !v.back;
      $('#back').dataset.to = v.back || '';
      $('#head-action').innerHTML = v.headAction || '';
      $$('.tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === v.tab));
      const view = $('#view');
      view.innerHTML = v.html;
      if (v.mount) v.mount(view);
      hydratePhotos(view);
      window.scrollTo(0, keepScroll ? y : 0);
      return;
    }
  }
  go('/');
}
const refresh = () => render();
window.addEventListener('hashchange', render);

/* Aksi tombol (data-action) */
const actions = {};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const fn = actions[el.dataset.action];
  if (fn) {
    e.preventDefault();
    if (el.closest('.sheet')) closeModal();
    fn(el, e);
  }
});
actions['close-modal'] = () => closeModal();
actions['back'] = el => go(el.dataset.to || '/');

/* ================= Beranda ================= */
function viewHome() {
  const d = Store.data;
  const name = d.settings.storeName;
  const dateStr = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  if (!d.items.length && !d.sales.length && !d.orders.length) {
    return {
      title: name, tab: 'home',
      html: `<div class="card welcome">
        <h2>Selamat datang</h2>
        <p class="muted">Catat barang, stok di mobil box, penjualan, pesanan pelanggan, dan belanja mingguan di satu tempat.</p>
        <a class="btn primary big block" href="#/barang/baru">Tambah barang pertama</a>
      </div>
      <div class="menu">
        ${menuItem({ icon: 'upload', label: 'Impor dari Excel (CSV)', sub: 'Cepat untuk ratusan barang', action: 'import-csv' })}
        ${menuItem({ icon: 'database', label: 'Pulihkan dari backup', action: 'import-backup' })}
        ${Cloud.enabled ? '' : menuItem({ icon: 'flask', label: 'Coba dengan contoh data', sub: 'Bisa dihapus lagi di Pengaturan', action: 'sample-data' })}
      </div>`
    };
  }

  const today = Store.summarize(Store.salesBetween(startOfDay(new Date()), null));
  const low = Store.lowItems().sort((a, b) => a.stock - b.stock);
  const active = d.orders.filter(o => o.status === 'aktif');
  const waiting = active.filter(o => Store.orderState(o) === 'menunggu');
  const ready = active.filter(o => Store.orderState(o) === 'siap');
  const debts = Store.debts();
  const debtTotal = debts.reduce((a, s) => a + s.total - s.paid, 0);
  const lb = d.settings.lastBackup;
  const daysSinceBackup = lb ? Math.floor((Date.now() - new Date(lb)) / 86400000) : null;
  const qbtn = (href, icon, label, count) => `<a class="qbtn" href="${href}"><span class="qicon">${ic(icon)}</span>${label}${count ? `<b class="count">${count}</b>` : ''}</a>`;
  const section = (title, n, link, body) => `<section class="card"><div class="card-head"><h3>${title} <span class="muted">${n}</span></h3>${link || ''}</div>${body}</section>`;

  let html = `<p class="hello">${esc(dateStr)}</p>`;
  if (!Cloud.enabled && (daysSinceBackup === null || daysSinceBackup >= 7)) {
    html += `<button class="notice" data-action="backup">${ic('database')}<span>${lb ? `Backup terakhir ${daysSinceBackup} hari lalu` : 'Data belum pernah di-backup'} — ketuk untuk backup</span>${ic('chev', 'sm')}</button>`;
  }
  html += `<section class="hero">
      <div class="hero-label">Penjualan hari ini</div>
      <div class="hero-value">${rp(today.omzet)}</div>
      <div class="hero-row"><div><span>Laba kotor</span><b>${rp(today.laba)}</b></div><div><span>Transaksi</span><b>${today.count}</b></div></div>
    </section>
    <nav class="quick">
      ${qbtn('#/jual', 'receipt', 'Jual')}
      ${qbtn('#/pesanan/baru', 'clipboard', 'Pesanan baru')}
      ${qbtn('#/belanja', 'cart', 'Belanja', d.shopping.length)}
      ${qbtn('#/barang/baru', 'plus', 'Barang baru')}
    </nav>`;
  if (ready.length) html += section('Siap diserahkan', ready.length, '<a href="#/pesanan" data-action="orders-tab" data-tab="siap">Lihat</a>', `<div class="list">${ready.slice(0, 5).map(orderRow).join('')}</div>`);
  if (waiting.length) html += section('Pesanan belum dibelanjakan', waiting.length, '<a href="#/pesanan" data-action="orders-tab" data-tab="menunggu">Lihat</a>', `<div class="list">${waiting.slice(0, 5).map(orderRow).join('')}</div>`);
  html += section('Stok menipis', low.length || '', low.length ? '<a href="#/barang?low=1">Lihat semua</a>' : '',
    low.length ? `<div class="list">${low.slice(0, 5).map(itemRow).join('')}</div><button class="link-btn" data-action="autofill-go">Masukkan ke daftar belanja</button>` : '<p class="muted" style="margin:0">Semua stok aman.</p>');
  if (debts.length) {
    html += `<a class="card" href="#/piutang" style="display:block;color:inherit"><div class="card-head"><h3>Belum lunas <span class="muted">${debts.length} nota</span></h3>${ic('chev', 'sm chev')}</div><p class="big-num">${rp(debtTotal)}</p></a>`;
  }
  return { title: name, tab: 'home', html, headAction: headBtn('share', 'send-report', 'Kirim laporan hari ini via WhatsApp') };
}

function itemRow(it) {
  return `<a class="row" href="#/barang/${it.id}">
    <div class="row-main"><div class="row-title">${esc(it.name)}</div>
    <div class="row-sub">${esc(it.category)}${it.location ? ' · ' + esc(it.location) : ''}</div></div>
    <div class="row-side">${stockBadge(it)}<div class="row-price">${rp(it.sellPrice)}</div></div></a>`;
}

const ORDER_LABEL = { menunggu: 'Belum dibelanjakan', siap: 'Siap diserahkan', selesai: 'Selesai', batal: 'Batal' };
const clipMark = rec => (rec.proofs || []).length ? `<span class="clip" title="Ada bukti transfer">${ic('clip', 'sm')}</span>` : '';

function orderRow(o) {
  const st = Store.orderState(o);
  const rest = o.total - o.paid;
  return `<a class="row" href="#/pesanan/${o.id}">
    <div class="row-main"><div class="row-title">${esc(o.customer || 'Tanpa nama')} <span class="tag">${esc(o.no)}</span>${clipMark(o)}</div>
    <div class="row-sub">${esc(o.lines.map(l => fmtNum(l.qty) + ' ' + l.unit + ' ' + l.name).join(', '))}</div>
    <div class="row-sub">${o.city ? esc(o.city) + ' · ' : ''}${fmtDate(o.date)}${o.dueDate ? ' · janji ' + fmtDate(o.dueDate) : ''}</div></div>
    <div class="row-side"><span class="pill ${st}">${ORDER_LABEL[st]}</span><div class="row-price">${rp(o.total)}</div>
    ${st !== 'batal' ? (rest > 0 ? `<div class="small warn-text">sisa ${rp(rest)}</div>` : '<div class="small ok-text">lunas</div>') : ''}</div></a>`;
}

actions['orders-tab'] = el => { ui.ordersTab = el.dataset.tab; go('/pesanan'); };
actions['autofill-go'] = () => { const n = Store.autoFillShopping(); toast(n ? n + ' barang ditambahkan ke daftar belanja' : 'Sudah ada di daftar belanja'); go('/belanja'); };

/* ================= Barang ================= */
function viewItems(_, params) {
  if (params.get('low')) { ui.itemsLow = true; ui.itemsCat = ''; history.replaceState(null, '', '#/barang'); }
  const cats = Store.data.categories.filter(c => Store.data.items.some(i => i.category === c));
  const html = `
    <div class="sticky-tools">
      <div class="search-wrap">${ic('search')}<input type="search" id="itemSearch" class="search" placeholder="Cari barang" value="${esc(ui.itemsQuery)}" autocomplete="off"></div>
      <div class="chips">
        <button class="chip ${!ui.itemsCat && !ui.itemsLow ? 'on' : ''}" data-action="items-cat" data-cat="">Semua</button>
        <button class="chip ${ui.itemsLow ? 'on' : ''}" data-action="items-low">Menipis</button>
        ${cats.map(c => `<button class="chip ${ui.itemsCat === c ? 'on' : ''}" data-action="items-cat" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}
      </div>
      <div class="toolbar">
        <span id="itemCount" class="muted small"></span>
        <select id="itemSort" aria-label="Urutkan">
          <option value="name">Nama A–Z</option>
          <option value="stock">Stok paling sedikit</option>
          <option value="price">Harga termahal</option>
          <option value="recent">Terakhir diubah</option>
        </select>
      </div>
    </div>
    <div id="itemList" class="list boxed"></div>
    <a class="fab" href="#/barang/baru" aria-label="Tambah barang">${ic('plus')}</a>`;
  return {
    title: 'Barang', tab: 'items', html,
    headAction: headBtn('more', 'items-menu', 'Menu barang'),
    mount(root) {
      $('#itemSort').value = ui.itemsSort;
      const s = $('#itemSearch');
      s.addEventListener('input', () => { ui.itemsQuery = s.value; renderItemList(); });
      $('#itemSort').addEventListener('change', e => { ui.itemsSort = e.target.value; renderItemList(); });
      renderItemList();
    }
  };
}

function filterItems() {
  const q = ui.itemsQuery.trim().toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);
  let list = Store.data.items.filter(i => {
    if (ui.itemsCat && i.category !== ui.itemsCat) return false;
    if (ui.itemsLow && !Store.isLow(i)) return false;
    if (!words.length) return true;
    const hay = (i.name + ' ' + i.category + ' ' + i.location + ' ' + i.supplier + ' ' + i.note).toLowerCase();
    return words.every(w => hay.includes(w));
  });
  const sorters = {
    name: (a, b) => a.name.localeCompare(b.name, 'id'),
    stock: (a, b) => a.stock - b.stock,
    price: (a, b) => b.sellPrice - a.sellPrice,
    recent: (a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt))
  };
  const nameHit = i => words.every(w => i.name.toLowerCase().includes(w)) ? 0 : 1;
  return list.sort((a, b) => (words.length ? nameHit(a) - nameHit(b) : 0) || (sorters[ui.itemsSort] || sorters.name)(a, b));
}

function renderItemList() {
  const list = filterItems();
  $('#itemCount').textContent = list.length + ' barang';
  $('#itemList').classList.toggle('boxed', list.length > 0);
  $('#itemList').innerHTML = list.length
    ? list.map(itemRow).join('')
    : (Store.data.items.length ? emptyState('search', 'Barang tidak ditemukan.') : emptyState('box', 'Belum ada barang.', '<a class="btn primary" href="#/barang/baru">Tambah barang</a>'));
}

actions['items-cat'] = el => { ui.itemsCat = el.dataset.cat; ui.itemsLow = false; refresh(); };
actions['items-low'] = () => { ui.itemsLow = !ui.itemsLow; ui.itemsCat = ''; refresh(); };
actions['items-menu'] = () => openSheet('Barang', [
  { href: '#/cek-stok', icon: 'listCheck', label: 'Cek / hitung ulang stok' },
  { action: 'import-csv', icon: 'upload', label: 'Impor dari Excel (CSV)' },
  { action: 'export-csv', icon: 'download', label: 'Unduh daftar barang (CSV)' },
  { action: 'print-items', icon: 'printer', label: 'Cetak daftar stok' }
]);

function viewItemDetail([id]) {
  const it = Store.item(id);
  if (!it) { go('/barang'); return null; }
  const margin = it.sellPrice - it.buyPrice;
  const low = Store.isLow(it);
  const moves = Store.data.moves.filter(m => m.itemId === id).slice(-30).reverse();
  const html = `
    <div class="card">
      <h2>${esc(it.name)}</h2>
      <p class="muted small" style="margin:4px 0 0">${esc(it.category)}${it.location ? ' · ' + esc(it.location) : ''}</p>
      <div class="big-stock ${low ? 'low' : ''}">
        <span class="muted small">Stok sekarang</span>
        <strong>${fmtNum(it.stock)} <small>${esc(it.unit)}</small></strong>
        ${low ? `<span class="warn-text small inline-icon">${ic('alert', 'sm')}Menipis · minimum ${fmtNum(it.minStock)}</span>` : it.minStock ? `<span class="muted small">Minimum ${fmtNum(it.minStock)}</span>` : ''}
      </div>
      <div class="btn-row">
        <button class="btn primary" data-action="stock-in" data-id="${it.id}">Stok masuk</button>
        <button class="btn" data-action="stock-out" data-id="${it.id}">Kurangi</button>
      </div>
    </div>
    <div class="card">
      <dl class="info">
        <dt>Harga jual</dt><dd><b>${rp(it.sellPrice)}</b> / ${esc(it.unit)}</dd>
        <dt>Harga beli</dt><dd>${rp(it.buyPrice)}</dd>
        <dt>Untung</dt><dd class="${margin < 0 ? 'danger-text' : ''}">${rp(margin)}${it.buyPrice ? ` (${Math.round(margin / it.buyPrice * 100)}%)` : ''}</dd>
        <dt>Nilai stok</dt><dd>${rp(Math.max(0, it.stock) * it.buyPrice)}</dd>
        ${it.supplier ? `<dt>Supplier</dt><dd>${esc(it.supplier)}</dd>` : ''}
        ${it.note ? `<dt>Catatan</dt><dd>${esc(it.note)}</dd>` : ''}
      </dl>
    </div>
    <section class="card"><h3>Riwayat stok</h3>
      ${moves.length ? `<div class="list">${moves.map(moveRow).join('')}</div>` : '<p class="muted" style="margin:0">Belum ada riwayat.</p>'}
    </section>`;
  return {
    title: 'Detail barang', back: '/barang', tab: 'items', html,
    headAction: headBtn('edit', 'item-edit', 'Ubah data barang', { id: it.id }) + headBtn('more', 'item-more', 'Menu', { id: it.id })
  };
}
actions['item-edit'] = el => go('/barang/' + el.dataset.id + '/edit');
actions['item-more'] = el => openSheet('Barang', [
  { action: 'add-to-shop', icon: 'cart', label: 'Tambah ke daftar belanja', data: { id: el.dataset.id } },
  { action: 'delete-item', icon: 'trash', label: 'Hapus barang', danger: true, data: { id: el.dataset.id } }
]);

function moveRow(m) {
  const label = { masuk: 'Masuk', keluar: 'Keluar', koreksi: 'Koreksi' }[m.type] || m.type;
  return `<div class="row static">
    <div class="row-main"><div class="row-title">${esc(m.name)}</div>
    <div class="row-sub">${label} · ${esc(m.ref)}${m.note ? ' · ' + esc(m.note) : ''}</div>
    <div class="row-sub">${fmtDateTime(m.date)}</div></div>
    <div class="row-side"><span class="qty ${m.qty > 0 ? 'plus' : 'minus'}">${m.qty > 0 ? '+' : ''}${fmtNum(m.qty)} ${esc(m.unit || '')}</span>
    ${m.after !== undefined ? `<div class="small muted">sisa ${fmtNum(m.after)}</div>` : ''}</div></div>`;
}

actions['stock-in'] = el => {
  const it = Store.item(el.dataset.id);
  openModal('Stok masuk: ' + it.name, `<form id="mForm" class="form">
      <label>Jumlah masuk (${esc(it.unit)})<input name="qty" inputmode="decimal" required placeholder="0"></label>
      <label>Harga beli per ${esc(it.unit)} <input name="price" class="money" inputmode="numeric" value="${moneyStr(it.buyPrice)}"></label>
      <label>Keterangan<input name="note" placeholder="mis. belanja di Toko Sumber Jaya"></label>
      <button class="btn primary big block">Simpan</button></form>`, m => {
    $('#mForm', m).addEventListener('submit', e => {
      e.preventDefault();
      const f = e.target;
      const qty = parseQty(f.qty.value);
      if (qty <= 0) return alert('Isi jumlah dengan benar.');
      Store.manualStock(it.id, qty, 'masuk', f.note.value, parseMoney(f.price.value));
      toast('Stok ditambah ' + fmtNum(qty) + ' ' + it.unit);
      refresh();
    });
  });
};

actions['stock-out'] = el => {
  const it = Store.item(el.dataset.id);
  openModal('Kurangi stok: ' + it.name, `<form id="mForm" class="form">
      <div class="seg">
        <label><input type="radio" name="mode" value="out" checked> Kurangi stok</label>
        <label><input type="radio" name="mode" value="set"> Atur stok jadi</label>
      </div>
      <label><span id="qLabel">Jumlah dikurangi</span> (${esc(it.unit)})<input name="qty" inputmode="decimal" required placeholder="0"></label>
      <label>Alasan<input name="note" placeholder="mis. rusak, dipakai sendiri, salah hitung"></label>
      <p class="muted small">Untuk penjualan, gunakan menu <b>Jual</b> agar tercatat di laporan.</p>
      <button class="btn primary big block">Simpan</button></form>`, m => {
    const f = $('#mForm', m);
    f.addEventListener('change', () => { $('#qLabel', m).textContent = f.mode.value === 'set' ? 'Stok sebenarnya' : 'Jumlah dikurangi'; });
    f.addEventListener('submit', e => {
      e.preventDefault();
      const v = parseQty(f.qty.value);
      if (f.mode.value === 'set') {
        if (v < 0 || f.qty.value.trim() === '') return alert('Isi stok dengan benar.');
        Store.manualStock(it.id, v - it.stock, 'koreksi', f.note.value || 'Koreksi stok');
      } else {
        if (v <= 0) return alert('Isi jumlah dengan benar.');
        Store.manualStock(it.id, -v, 'keluar', f.note.value);
      }
      toast('Stok diperbarui');
      refresh();
    });
  });
};

actions['add-to-shop'] = el => {
  const it = Store.item(el.dataset.id);
  if (Store.data.shopping.some(s => s.itemId === it.id && !s.orderId)) return toast('Sudah ada di daftar belanja');
  const qty = Math.max(1, Math.ceil((it.minStock || Store.data.settings.defaultMinStock) * 2 - it.stock));
  Store.addShopping({ itemId: it.id, qty });
  toast('Ditambahkan ke daftar belanja');
};

actions['delete-item'] = el => {
  const it = Store.item(el.dataset.id);
  if (!confirm(`Hapus "${it.name}"? Riwayat penjualan tetap tersimpan.`)) return;
  Store.deleteItem(it.id);
  toast('Barang dihapus');
  go('/barang');
};

function viewItemForm([id]) {
  const it = id ? Store.item(id) : null;
  if (id && !it) { go('/barang'); return null; }
  const v = it || { name: '', category: ui.itemsCat || 'Lain-lain', unit: 'pcs', buyPrice: 0, sellPrice: 0, minStock: Store.data.settings.defaultMinStock, location: 'Mobil Box', supplier: '', note: '' };
  const units = Array.from(new Set(DEFAULT_UNITS.concat(Store.data.items.map(i => i.unit)))).filter(Boolean);
  const locs = Array.from(new Set(DEFAULT_LOCATIONS.concat(Store.data.items.map(i => i.location)))).filter(Boolean);
  const sups = Array.from(new Set(Store.data.items.map(i => i.supplier))).filter(Boolean);
  const html = `<form id="itemForm" class="form card">
    <label>Nama barang *<input name="name" required value="${esc(v.name)}" placeholder="mis. Semen Gresik 40 kg" autocomplete="off"></label>
    <label>Kategori
      <select name="category">${categoryOptions(v.category)}<option value="__new">+ Kategori baru…</option></select></label>
    <div class="grid2">
      <label>Satuan<input name="unit" list="unitList" value="${esc(v.unit)}" autocomplete="off" placeholder="pcs, sak, kg…"><small class="muted">Dijual per bungkus? Tulis mis. <b>5pcs</b>, nanti jadi "pak isi 5 pcs"</small></label>
      ${it ? `<label>Stok<input value="${fmtNum(it.stock)}" disabled><small class="muted">Ubah lewat tombol stok</small></label>`
           : `<label>Stok awal<input name="stock" inputmode="decimal" placeholder="0"></label>`}
    </div>
    <div class="grid2">
      <label>Harga beli (modal)<input name="buyPrice" class="money" inputmode="numeric" value="${moneyStr(v.buyPrice)}" placeholder="0"></label>
      <label>Harga jual<input name="sellPrice" class="money" inputmode="numeric" value="${moneyStr(v.sellPrice)}" placeholder="0"></label>
    </div>
    <div class="grid2">
      <label>Stok minimum<input name="minStock" inputmode="decimal" value="${v.minStock ? fmtNum(v.minStock) : ''}" placeholder="0"><small class="muted">Peringatan jika stok ≤ angka ini</small></label>
      <label>Lokasi<input name="location" list="locList" value="${esc(v.location)}" autocomplete="off"></label>
    </div>
    <label>Supplier / tempat belanja<input name="supplier" list="supList" value="${esc(v.supplier)}" autocomplete="off"></label>
    <label>Catatan<textarea name="note" rows="2" placeholder="mis. merek, ukuran, warna">${esc(v.note)}</textarea></label>
    <datalist id="unitList">${units.map(u => `<option value="${esc(u)}">`).join('')}</datalist>
    <datalist id="locList">${locs.map(u => `<option value="${esc(u)}">`).join('')}</datalist>
    <datalist id="supList">${sups.map(u => `<option value="${esc(u)}">`).join('')}</datalist>
    <button class="btn primary big block">Simpan barang</button>
    ${!it ? '<button type="button" class="link-btn" data-action="save-item-next">Simpan & tambah barang lain</button>' : ''}
  </form>`;
  return {
    title: it ? 'Ubah barang' : 'Tambah barang', back: it ? '/barang/' + it.id : '/barang', tab: 'items', html,
    mount() {
      const f = $('#itemForm');
      f.category.addEventListener('change', () => {
        if (f.category.value !== '__new') return;
        const name = (prompt('Nama kategori baru:') || '').trim();
        if (name) {
          if (!Store.data.categories.includes(name)) Store.data.categories.push(name);
          f.category.innerHTML = categoryOptions(name) + '<option value="__new">+ Kategori baru…</option>';
        } else f.category.value = v.category;
      });
      f.addEventListener('submit', e => { e.preventDefault(); saveItemForm(it, false); });
    }
  };
}

function saveItemForm(it, again) {
  const f = $('#itemForm');
  const name = f.name.value.trim();
  if (!name) { alert('Nama barang wajib diisi.'); return; }
  const dup = Store.data.items.find(i => i.name.toLowerCase() === name.toLowerCase() && (!it || i.id !== it.id));
  if (dup && !confirm(`Sudah ada barang bernama "${dup.name}". Tetap simpan?`)) return;
  const fields = {
    name, category: f.category.value === '__new' ? 'Lain-lain' : f.category.value,
    unit: f.unit.value, buyPrice: parseMoney(f.buyPrice.value), sellPrice: parseMoney(f.sellPrice.value),
    minStock: parseQty(f.minStock.value), location: f.location.value, supplier: f.supplier.value, note: f.note.value
  };
  if (!it) fields.stock = parseQty(f.stock.value);
  if (fields.sellPrice && fields.buyPrice && fields.sellPrice < fields.buyPrice && !confirm('Harga jual lebih kecil dari harga beli. Tetap simpan?')) return;
  const saved = Store.saveItem(fields, it && it.id);
  toast('Barang disimpan');
  if (again) { ui.itemsCat = fields.category; lastPath = null; render(); }
  else go('/barang/' + saved.id);
}
actions['save-item-next'] = () => saveItemForm(null, true);

/* ================= Pemilih barang (dipakai di Jual, Pesanan, Belanja) ================= */
function itemPicker(onPick, opts = {}) {
  openModal(opts.title || 'Pilih barang', `
    <div class="search-wrap">${ic('search')}<input type="search" id="pickSearch" class="search" placeholder="Ketik nama barang" autocomplete="off"></div>
    <div id="pickList" class="list pick-list"></div>
    ${opts.allowCustom ? `<button class="link-btn" id="pickCustom">${ic('plus', 'sm')}Barang di luar daftar / ongkos</button>` : ''}`, m => {
    const inp = $('#pickSearch', m);
    const draw = () => {
      const words = inp.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const nameHit = i => words.every(w => i.name.toLowerCase().includes(w)) ? 0 : 1;
      const list = Store.data.items.filter(i => {
        const hay = (i.name + ' ' + i.category).toLowerCase();
        return words.every(w => hay.includes(w));
      }).sort((a, b) => nameHit(a) - nameHit(b) || a.name.localeCompare(b.name, 'id')).slice(0, 60);
      $('#pickList', m).innerHTML = list.length ? list.map(i => `<button class="row" data-pick="${i.id}">
          <div class="row-main"><div class="row-title">${esc(i.name)}</div><div class="row-sub">${esc(i.category)}</div></div>
          <div class="row-side">${stockBadge(i)}<div class="row-price">${rp(opts.buy ? i.buyPrice : i.sellPrice)}</div></div></button>`).join('')
        : `<p class="muted center">Tidak ditemukan.</p>`;
    };
    inp.addEventListener('input', draw);
    $('#pickList', m).addEventListener('click', e => {
      const b = e.target.closest('[data-pick]');
      if (!b) return;
      closeModal();
      onPick(Store.item(b.dataset.pick));
    });
    const c = $('#pickCustom', m);
    if (c) c.addEventListener('click', () => {
      const name = inp.value.trim() || (prompt('Nama barang / ongkos:') || '').trim();
      if (!name) return;
      closeModal();
      onPick(null, name);
    });
    draw();
  });
}

/* ================= Jual (kasir) ================= */
function viewSell() {
  const html = `<div id="cartBox"></div>`;
  return {
    title: 'Jual', tab: 'sell', html,
    headAction: ui.cart.lines.length ? headBtn('trash', 'cart-clear', 'Kosongkan penjualan') : '',
    mount() { renderCart(); }
  };
}

function cartTotals() {
  const c = ui.cart;
  const subtotal = c.lines.reduce((a, l) => a + (Number(l.qty) || 0) * (Number(l.price) || 0), 0);
  const discount = Math.min(c.discount || 0, subtotal);
  return { subtotal, discount, total: Math.round(subtotal - discount) };
}

function renderCart() {
  const c = ui.cart;
  const t = cartTotals();
  const box = $('#cartBox');
  if (!box) return;
  box.innerHTML = `
    <div class="search-wrap" style="margin-bottom:14px">${ic('search')}<button class="search" data-action="cart-add">Cari & tambah barang</button></div>
    ${c.lines.length ? `<div class="card cart">${c.lines.map((l, i) => {
      const it = l.itemId ? Store.item(l.itemId) : null;
      const over = it && l.qty > it.stock;
      return `<div class="cart-line">
        <div class="cart-name">${l.itemId ? `<b>${esc(l.name)}</b>` : `<input class="inline" data-line="${i}" data-f="name" value="${esc(l.name)}">`}
          ${it ? `<span class="muted small">stok ${fmtNum(it.stock)} ${esc(it.unit)}</span>` : ''}
          ${over ? `<span class="warn-text small">Melebihi stok</span>` : ''}</div>
        <button class="icon-btn" data-action="cart-del" data-line="${i}" aria-label="Hapus">${ic('x', 'sm')}</button>
        <div class="cart-inputs">
          <div class="stepper"><button data-action="cart-step" data-line="${i}" data-d="-1" aria-label="Kurangi">${ic('minus', 'sm')}</button>
            <input data-line="${i}" data-f="qty" inputmode="decimal" value="${fmtNum(l.qty)}" aria-label="Jumlah">
            <button data-action="cart-step" data-line="${i}" data-d="1" aria-label="Tambah">${ic('plus', 'sm')}</button></div>
          <span class="muted">${esc(l.unit || '')} ×</span>
          <input class="money price" data-line="${i}" data-f="price" inputmode="numeric" value="${moneyStr(l.price)}" aria-label="Harga">
        </div>
        <div class="cart-sub" id="sub${i}">${rp(l.qty * l.price)}</div>
      </div>`;
    }).join('')}</div>
    <form id="sellForm" class="form card">
      <div class="total-row"><span>Subtotal</span><span id="tSub">${rp(t.subtotal)}</span></div>
      <label class="inline-label">Potongan / diskon<input name="discount" class="money" inputmode="numeric" value="${moneyStr(c.discount)}" placeholder="0"></label>
      <div class="total-row grand"><span>TOTAL</span><span id="tTotal">${rp(t.total)}</span></div>
      <div class="grid2">
        <label>Nama pembeli<input name="customer" value="${esc(c.customer)}" placeholder="opsional"></label>
        <label>Kota / lokasi<input name="city" value="${esc(c.city)}" placeholder="mis. Tegal" list="cityList"></label>
      </div>
      <label>No. HP / WA pembeli<input name="phone" type="tel" value="${esc(c.phone)}" placeholder="opsional, untuk kirim nota"></label>
      <div class="seg">
        <label><input type="radio" name="pay" value="full" ${c.payFull ? 'checked' : ''}> Lunas</label>
        <label><input type="radio" name="pay" value="part" ${!c.payFull ? 'checked' : ''}> Belum lunas / DP</label>
      </div>
      <label id="paidWrap" ${c.payFull ? 'hidden' : ''}>Sudah dibayar<input name="paid" class="money" inputmode="numeric" value="${moneyStr(c.paid)}" placeholder="0"></label>
      <div class="field-label">Bukti transfer <span class="muted small">(opsional)</span></div>
      ${proofBox('cart')}
      <label>Catatan<input name="note" value="${esc(c.note)}" placeholder="opsional"></label>
      <datalist id="cityList">${knownCities().map(x => `<option value="${esc(x)}">`).join('')}</datalist>
      <button class="btn primary big block">Simpan & buat nota</button>
    </form>` : emptyState('receipt', 'Cari barang di atas untuk mulai mencatat penjualan.')}`;

  box.querySelectorAll('[data-line][data-f]').forEach(inp => {
    inp.addEventListener('input', () => {
      const l = c.lines[+inp.dataset.line];
      const f = inp.dataset.f;
      if (f === 'qty') l.qty = parseQty(inp.value);
      else if (f === 'price') l.price = parseMoney(inp.value);
      else l.name = inp.value;
      const s = $('#sub' + inp.dataset.line);
      if (s) s.textContent = rp(l.qty * l.price);
      updateCartTotals();
      saveCart();
    });
  });
  const f = $('#sellForm');
  if (f) {
    f.addEventListener('input', () => {
      c.discount = parseMoney(f.discount.value);
      c.customer = f.customer.value; c.city = f.city.value; c.phone = f.phone.value; c.note = f.note.value;
      c.payFull = f.pay.value === 'full';
      c.paid = parseMoney(f.paid.value);
      $('#paidWrap').hidden = c.payFull;
      updateCartTotals();
      saveCart();
    });
    f.addEventListener('change', () => { c.payFull = f.pay.value === 'full'; $('#paidWrap').hidden = c.payFull; saveCart(); });
    f.addEventListener('submit', e => { e.preventDefault(); submitSale(); });
  }
  hydratePhotos(box);
}

function updateCartTotals() {
  const t = cartTotals();
  const a = $('#tSub'), b = $('#tTotal');
  if (a) a.textContent = rp(t.subtotal);
  if (b) b.textContent = rp(t.total);
}

function knownCities() {
  return Array.from(new Set(Store.data.sales.map(s => s.city).concat(Store.data.orders.map(o => o.city)).filter(Boolean))).sort();
}

actions['cart-add'] = () => itemPicker((it, customName) => {
  const c = ui.cart;
  if (it) {
    const ex = c.lines.find(l => l.itemId === it.id);
    if (ex) ex.qty = Math.round((ex.qty + 1) * 100) / 100;
    else c.lines.push({ itemId: it.id, name: it.name, unit: it.unit, qty: 1, price: it.sellPrice, buyPrice: it.buyPrice });
  } else {
    c.lines.push({ itemId: null, name: customName, unit: '', qty: 1, price: 0, buyPrice: 0 });
  }
  saveCart();
  refresh();
}, { allowCustom: true, title: 'Tambah ke penjualan' });

actions['cart-step'] = el => {
  const l = ui.cart.lines[+el.dataset.line];
  l.qty = Math.max(0, Math.round((l.qty + Number(el.dataset.d)) * 100) / 100);
  if (l.qty === 0 && confirm('Hapus "' + l.name + '" dari penjualan?')) ui.cart.lines.splice(+el.dataset.line, 1);
  else if (l.qty === 0) l.qty = 1;
  saveCart();
  renderCart();
};
actions['cart-del'] = el => { ui.cart.lines.splice(+el.dataset.line, 1); saveCart(); refresh(); };
actions['cart-clear'] = () => {
  if (!confirm('Kosongkan penjualan ini?')) return;
  const old = ui.cart.proofs || [];
  ui.cart = emptyCart(); saveCart();
  old.forEach(id => Photos.removeIfUnused(id));
  refresh();
};

function submitSale() {
  const c = ui.cart;
  const lines = c.lines.filter(l => l.qty > 0);
  if (!lines.length) return alert('Belum ada barang.');
  if (lines.some(l => !l.itemId && !String(l.name).trim())) return alert('Isi nama barang di luar daftar.');
  const zero = lines.filter(l => !l.price);
  if (zero.length && !confirm('Ada barang dengan harga Rp 0: ' + zero.map(l => l.name).join(', ') + '. Lanjutkan?')) return;
  const over = lines.filter(l => { const it = l.itemId && Store.item(l.itemId); return it && l.qty > it.stock; });
  if (over.length && !confirm('Stok tidak cukup untuk: ' + over.map(l => l.name).join(', ') + '.\nTetap simpan? (stok akan menjadi minus)')) return;
  const t = cartTotals();
  const s = Store.createSale({
    customer: c.customer, city: c.city, phone: c.phone, lines, discount: t.discount,
    paid: c.payFull ? t.total : c.paid, note: c.note, proofs: c.proofs || []
  });
  ui.cart = emptyCart();
  saveCart();
  toast('Penjualan ' + s.no + ' tersimpan');
  go('/nota/' + s.id);
}

/* ================= Nota ================= */
function receiptText(s) {
  const st = Store.data.settings;
  const L = [];
  L.push('*' + st.storeName + '*');
  if (st.storeAddress) L.push(st.storeAddress);
  if (st.storePhone) L.push('Telp/WA: ' + st.storePhone);
  L.push('');
  L.push('Nota: ' + s.no);
  L.push('Tanggal: ' + fmtDateTime(s.date));
  if (s.customer) L.push('Pembeli: ' + s.customer + (s.city ? ' (' + s.city + ')' : ''));
  L.push('------------------------------');
  s.lines.forEach(l => {
    L.push(l.name);
    L.push('  ' + fmtNum(l.qty) + ' ' + (l.unit || '') + ' x ' + rp(l.price) + ' = ' + rp(l.qty * l.price));
  });
  L.push('------------------------------');
  if (s.discount) { L.push('Subtotal: ' + rp(s.subtotal)); L.push('Potongan: -' + rp(s.discount)); }
  L.push('*TOTAL: ' + rp(s.total) + '*');
  if (s.paid >= s.total) L.push('Status: LUNAS');
  else { L.push('Dibayar: ' + rp(s.paid)); L.push('*Sisa: ' + rp(s.total - s.paid) + '*'); }
  if (s.note) L.push('Catatan: ' + s.note);
  L.push('');
  L.push('Terima kasih 🙏');
  return L.join('\n');
}

function viewReceipt([id]) {
  const s = Store.sale(id);
  if (!s) { go('/riwayat'); return null; }
  const st = Store.data.settings;
  const rest = s.total - s.paid;
  const html = `
    ${s.voided ? `<div class="notice danger">${ic('x')}<span>Penjualan ini sudah dibatalkan. Stok sudah dikembalikan.</span></div>` : ''}
    <div class="receipt card" id="receipt">
      <div class="r-head"><b>${esc(st.storeName)}</b>${st.storeAddress ? `<div>${esc(st.storeAddress)}</div>` : ''}${st.storePhone ? `<div>Telp/WA: ${esc(st.storePhone)}</div>` : ''}</div>
      <div class="r-meta"><span>Nota ${esc(s.no)}</span><span>${fmtDateTime(s.date)}</span></div>
      ${s.customer || s.city ? `<div class="r-meta"><span>Pembeli: ${esc(s.customer || '-')}</span><span>${esc(s.city)}</span></div>` : ''}
      <table class="r-table">${s.lines.map(l => `<tr><td colspan="2">${esc(l.name)}</td></tr>
        <tr class="r-sub"><td>${fmtNum(l.qty)} ${esc(l.unit || '')} × ${rp(l.price)}</td><td class="num">${rp(l.qty * l.price)}</td></tr>`).join('')}</table>
      ${s.discount ? `<div class="r-line"><span>Subtotal</span><span>${rp(s.subtotal)}</span></div><div class="r-line"><span>Potongan</span><span>−${rp(s.discount)}</span></div>` : ''}
      <div class="r-line r-total"><span>TOTAL</span><span>${rp(s.total)}</span></div>
      ${rest > 0 ? `<div class="r-line"><span>Dibayar</span><span>${rp(s.paid)}</span></div><div class="r-line r-total warn-text"><span>SISA</span><span>${rp(rest)}</span></div>` : '<div class="r-paid">LUNAS</div>'}
      ${s.note ? `<div class="r-note">Catatan: ${esc(s.note)}</div>` : ''}
      <div class="r-foot">Terima kasih</div>
    </div>
    <div class="no-print">
      <button class="btn primary big block" data-action="receipt-wa" data-id="${s.id}">Kirim nota via WhatsApp</button>
      ${rest > 0 && !s.voided ? `<button class="btn block" data-action="pay-sale" data-id="${s.id}">Catat pembayaran · sisa ${rp(rest)}</button>` : ''}
      <section class="card"><h3>Bukti transfer</h3>${proofBox('sale:' + s.id)}</section>
      ${s.payments.length > 1 ? `<section class="card"><h3>Riwayat pembayaran</h3>${s.payments.map(p => `<div class="r-line"><span>${fmtDateTime(p.date)}</span><span>${rp(p.amount)}</span></div>`).join('')}</section>` : ''}
    </div>`;
  return { title: 'Nota ' + s.no, back: '/riwayat', tab: 'sell', html, headAction: headBtn('more', 'sale-more', 'Menu nota', { id: s.id }) };
}
actions['sale-more'] = el => {
  const s = Store.sale(el.dataset.id);
  openSheet('Nota ' + s.no, [
    { action: 'print', icon: 'printer', label: 'Cetak nota' },
    s.orderId ? { href: '#/pesanan/' + s.orderId, icon: 'clipboard', label: 'Lihat pesanan' } : null,
    !s.voided ? { action: 'void-sale', icon: 'x', label: 'Batalkan penjualan', danger: true, data: { id: s.id } } : null
  ]);
};

actions['print'] = () => { closeModal(); setTimeout(() => window.print(), 50); };
actions['receipt-wa'] = el => { const s = Store.sale(el.dataset.id); openWA(s.phone, receiptText(s)); };
actions['pay-sale'] = el => {
  const s = Store.sale(el.dataset.id);
  const rest = s.total - s.paid;
  openModal('Catat pembayaran ' + s.no, `<form id="mForm" class="form">
    <p>Sisa tagihan: <b>${rp(rest)}</b></p>
    <label>Jumlah dibayar<input name="amt" class="money" inputmode="numeric" value="${moneyStr(rest)}"></label>
    <div class="field-label">Bukti transfer <span class="muted small">(opsional)</span></div>
    ${proofBox('sale:' + s.id)}
    <button class="btn primary big block">Simpan pembayaran</button></form>`, m => {
    $('#mForm', m).addEventListener('submit', e => {
      e.preventDefault();
      const a = parseMoney(e.target.amt.value);
      if (a <= 0) return alert('Isi jumlah pembayaran.');
      Store.paySale(s.id, a);
      toast('Pembayaran dicatat');
      refresh();
    });
  });
};
actions['void-sale'] = el => {
  const s = Store.sale(el.dataset.id);
  if (!confirm(`Batalkan penjualan ${s.no}? Stok barang akan dikembalikan dan tidak dihitung di laporan.`)) return;
  Store.voidSale(s.id);
  toast('Penjualan dibatalkan');
  refresh();
};

/* ================= Pesanan pelanggan ================= */
function viewOrders() {
  const tabs = [['menunggu', 'Belum dibelanjakan'], ['siap', 'Siap diserahkan'], ['selesai', 'Selesai'], ['batal', 'Batal']];
  const all = Store.data.orders.slice().reverse();
  const counts = {};
  all.forEach(o => { const s = Store.orderState(o); counts[s] = (counts[s] || 0) + 1; });
  const list = all.filter(o => Store.orderState(o) === ui.ordersTab);
  const html = `
    <div class="chips" style="padding-top:0">${tabs.map(([k, l]) => `<button class="chip ${ui.ordersTab === k ? 'on' : ''}" data-action="orders-tab-switch" data-tab="${k}">${l}${counts[k] ? ` · ${counts[k]}` : ''}</button>`).join('')}</div>
    ${list.length ? `<div class="list boxed" style="margin-top:8px">${list.map(orderRow).join('')}</div>` : emptyState('clipboard', ui.ordersTab === 'menunggu' ? 'Belum ada pesanan. Barang pesanan yang perlu dibeli otomatis masuk ke daftar belanja.' : 'Tidak ada pesanan di sini.')}
    <a class="fab" href="#/pesanan/baru" aria-label="Pesanan baru">${ic('plus')}</a>`;
  return { title: 'Pesanan', tab: 'orders', html };
}
actions['orders-tab-switch'] = el => { ui.ordersTab = el.dataset.tab; refresh(); };

function viewOrderForm([id], _p, path) {
  const o = id ? Store.order(id) : null;
  if (id && (!o || o.status !== 'aktif')) { go(id ? '/pesanan/' + id : '/pesanan'); return null; }
  if (!ui.orderDraft || ui.orderDraft._path !== path) {
    ui.orderDraft = o ? JSON.parse(JSON.stringify(o)) : { customer: '', phone: '', city: '', dueDate: '', note: '', lines: [], paid: 0, proofs: [] };
    ui.orderDraft._path = path;
  }
  const html = `<div id="orderBox"></div>`;
  return {
    title: o ? 'Ubah pesanan ' + o.no : 'Pesanan baru', back: o ? '/pesanan/' + o.id : '/pesanan', tab: 'orders', html,
    mount() { renderOrderForm(o); }
  };
}

function renderOrderForm(o) {
  const d = ui.orderDraft;
  const total = Store.orderTotal(d.lines);
  $('#orderBox').innerHTML = `<form id="orderForm" class="form">
    <div class="card">
      <label>Nama pelanggan *<input name="customer" required value="${esc(d.customer)}" autocomplete="off"></label>
      <div class="grid2">
        <label>No. HP / WA<input name="phone" type="tel" value="${esc(d.phone)}"></label>
        <label>Kota / alamat<input name="city" value="${esc(d.city)}" list="cityList"></label>
      </div>
      <label>Dijanjikan tanggal<input name="dueDate" type="date" value="${esc(d.dueDate)}"></label>
    </div>
    <div class="card">
      <h3>Barang dipesan</h3>
      ${d.lines.map((l, i) => {
        const it = l.itemId ? Store.item(l.itemId) : null;
        return `<div class="cart-line">
          <div class="cart-name">${it ? `<b>${esc(l.name)}</b> <span class="muted small">stok ${fmtNum(it.stock)}</span>` : `<input class="inline" data-oline="${i}" data-f="name" value="${esc(l.name)}" placeholder="Nama barang">`}</div>
          <button type="button" class="icon-btn" data-action="oline-del" data-line="${i}" aria-label="Hapus">${ic('x', 'sm')}</button>
          <div class="cart-inputs">
            <input class="qty-in" data-oline="${i}" data-f="qty" inputmode="decimal" value="${fmtNum(l.qty)}" aria-label="Jumlah">
            ${it ? `<span class="muted">${esc(l.unit)} ×</span>` : `<input class="unit-in" data-oline="${i}" data-f="unit" value="${esc(l.unit)}" placeholder="satuan">`}
            <input class="money price" data-oline="${i}" data-f="price" inputmode="numeric" value="${moneyStr(l.price)}" placeholder="harga">
          </div>
          <label class="check ${l.bought ? 'done' : ''}"><input type="checkbox" data-oline="${i}" data-f="needBuy" ${l.needBuy ? 'checked' : ''} ${l.bought ? 'disabled' : ''}>
            ${l.bought ? 'Sudah dibelanjakan' : 'Perlu dibelanjakan (masuk daftar belanja)'}</label>
        </div>`;
      }).join('') || '<p class="muted">Belum ada barang.</p>'}
      <button type="button" class="btn outline block" data-action="oline-add">Tambah barang</button>
      <div class="total-row grand"><span>TOTAL</span><span id="oTotal">${rp(total)}</span></div>
      <label>Sudah dibayar<div class="input-btn"><input name="paid" class="money" inputmode="numeric" value="${moneyStr(d.paid)}" placeholder="0">
        <button type="button" class="btn small" data-action="order-paid-full">Lunas</button></div></label>
      <div class="field-label">Bukti transfer <span class="muted small">(opsional)</span></div>
      ${proofBox('order-draft')}
      <label>Catatan<textarea name="note" rows="2">${esc(d.note)}</textarea></label>
    </div>
    <datalist id="cityList">${knownCities().map(x => `<option value="${esc(x)}">`).join('')}</datalist>
    <button class="btn primary big block">Simpan pesanan</button>
  </form>`;
  const f = $('#orderForm');
  hydratePhotos(f);
  f.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.oline !== undefined) {
      const l = d.lines[+t.dataset.oline];
      const k = t.dataset.f;
      if (k === 'qty') l.qty = parseQty(t.value);
      else if (k === 'price') l.price = parseMoney(t.value);
      else if (k === 'needBuy') l.needBuy = t.checked;
      else l[k] = t.value;
      $('#oTotal').textContent = rp(Store.orderTotal(d.lines));
    } else if (t.name) {
      d[t.name] = t.name === 'paid' ? parseMoney(t.value) : t.value;
    }
  });
  f.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.f === 'needBuy') d.lines[+t.dataset.oline].needBuy = t.checked;
  });
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!d.customer.trim()) return alert('Nama pelanggan wajib diisi.');
    if (!d.lines.length) return alert('Tambahkan minimal satu barang.');
    if (d.lines.some(l => !String(l.name).trim())) return alert('Ada barang yang belum diberi nama.');
    const saved = Store.saveOrder(d, o && o.id);
    ui.orderDraft = null;
    toast('Pesanan ' + saved.no + ' disimpan');
    go('/pesanan/' + saved.id);
  });
}

actions['oline-add'] = () => itemPicker((it, customName) => {
  const d = ui.orderDraft;
  if (it) d.lines.push({ itemId: it.id, name: it.name, unit: it.unit, qty: 1, price: it.sellPrice, needBuy: it.stock < 1, bought: false });
  else d.lines.push({ itemId: null, name: customName, unit: 'pcs', qty: 1, price: 0, needBuy: true, bought: false });
  renderOrderForm(d.id ? Store.order(d.id) : null);
}, { allowCustom: true, title: 'Tambah barang pesanan' });
actions['oline-del'] = el => {
  const d = ui.orderDraft;
  d.lines.splice(+el.dataset.line, 1);
  renderOrderForm(d.id ? Store.order(d.id) : null);
};
actions['order-paid-full'] = () => {
  const d = ui.orderDraft;
  d.paid = Store.orderTotal(d.lines);
  $('#orderForm').paid.value = moneyStr(d.paid);
};

function viewOrderDetail([id]) {
  const o = Store.order(id);
  if (!o) { go('/pesanan'); return null; }
  const st = Store.orderState(o);
  const rest = o.total - o.paid;
  const html = `
    <div class="card">
      <div class="detail-head"><div><h2>${esc(o.customer)}</h2><p class="muted small">${esc(o.no)} · dipesan ${fmtDate(o.date)}</p></div><span class="pill ${st}">${ORDER_LABEL[st]}</span></div>
      ${o.phone || o.city || o.dueDate || o.note ? `<dl class="info" style="margin-top:12px">
        ${o.phone ? `<dt>No. HP</dt><dd><a href="tel:${esc(o.phone)}">${esc(o.phone)}</a></dd>` : ''}
        ${o.city ? `<dt>Kota / alamat</dt><dd>${esc(o.city)}</dd>` : ''}
        ${o.dueDate ? `<dt>Dijanjikan</dt><dd>${fmtDate(o.dueDate)}</dd>` : ''}
        ${o.note ? `<dt>Catatan</dt><dd>${esc(o.note)}</dd>` : ''}
      </dl>` : ''}
    </div>
    <div class="card">
      <h3>Barang</h3>
      <div class="list">${o.lines.map(l => `<div class="row static"><div class="row-main"><div class="row-title">${esc(l.name)}</div>
        <div class="row-sub">${fmtNum(l.qty)} ${esc(l.unit)} × ${rp(l.price)}</div></div>
        <div class="row-side"><div class="row-price">${rp(l.qty * l.price)}</div>
        <div class="small">${!l.needBuy ? '<span class="muted">dari stok</span>' : l.bought ? '<span class="ok-text">sudah dibeli</span>' : '<span class="warn-text">belum dibeli</span>'}</div></div></div>`).join('')}</div>
      <div class="total-row grand"><span>Total</span><span>${rp(o.total)}</span></div>
      <div class="total-row"><span>Sudah dibayar</span><span>${rp(o.paid)}</span></div>
      ${rest > 0 ? `<div class="total-row warn-text"><span>Sisa</span><span>${rp(rest)}</span></div>` : '<div class="total-row ok-text"><span>Status bayar</span><span>Lunas</span></div>'}
    </div>
    <section class="card"><h3>Bukti transfer</h3>${proofBox('order:' + o.id)}</section>
    ${st === 'siap' || st === 'menunggu' ? `<button class="btn primary big block" data-action="order-deliver" data-id="${o.id}">Serahkan ke pelanggan</button>` : ''}
    ${o.saleId ? `<a class="btn block" href="#/nota/${o.saleId}">Lihat nota</a>` : ''}`;
  return {
    title: 'Pesanan ' + o.no, back: '/pesanan', tab: 'orders', html,
    headAction: (o.status === 'aktif' ? headBtn('edit', 'order-edit', 'Ubah pesanan', { id: o.id }) : '') + headBtn('more', 'order-more', 'Menu pesanan', { id: o.id })
  };
}
actions['order-edit'] = el => go('/pesanan/' + el.dataset.id + '/edit');
actions['order-more'] = el => {
  const o = Store.order(el.dataset.id);
  const st = Store.orderState(o);
  openSheet('Pesanan ' + o.no, [
    st === 'menunggu' ? { href: '#/belanja', icon: 'cart', label: 'Lihat di daftar belanja' } : null,
    st === 'menunggu' ? { action: 'order-bought', icon: 'check', label: 'Tandai semua sudah dibelanjakan', data: { id: o.id } } : null,
    o.phone ? { action: 'order-wa', icon: 'chat', label: 'Kirim info ke pelanggan (WA)', data: { id: o.id } } : null,
    o.status === 'aktif' ? { action: 'order-cancel', icon: 'x', label: 'Batalkan pesanan', danger: true, data: { id: o.id } } : null,
    o.status === 'batal' ? { action: 'order-delete', icon: 'trash', label: 'Hapus pesanan', danger: true, data: { id: o.id } } : null
  ]);
};

actions['order-bought'] = el => {
  if (!confirm('Tandai semua barang pesanan ini sudah dibelanjakan? Barang yang ada di daftar barang akan ditambahkan ke stok.')) return;
  Store.markOrderBought(el.dataset.id);
  toast('Ditandai sudah dibelanjakan');
  refresh();
};
actions['order-deliver'] = el => {
  const o = Store.order(el.dataset.id);
  const pending = o.lines.filter(l => l.needBuy && !l.bought);
  const rest = o.total - o.paid;
  openModal('Serahkan pesanan ' + o.no, `<form id="mForm" class="form">
    <p>Barang akan dicatat sebagai <b>terjual</b> ke <b>${esc(o.customer)}</b> dan stok dikurangi.</p>
    ${pending.length ? `<label class="check"><input type="checkbox" name="markBought" checked> ${pending.length} barang belum ditandai dibelanjakan — tandai sudah dibelanjakan sekarang</label>` : ''}
    ${rest > 0 ? `<label class="check"><input type="checkbox" name="payRest" checked> Sisa pembayaran ${rp(rest)} sudah diterima</label>` : '<p class="ok-text">Sudah lunas</p>'}
    <button class="btn primary big block" style="margin-top:14px">Ya, serahkan</button></form>`, m => {
    $('#mForm', m).addEventListener('submit', e => {
      e.preventDefault();
      const f = e.target;
      if (f.markBought && f.markBought.checked) Store.markOrderBought(o.id);
      const s = Store.deliverOrder(o.id, f.payRest ? f.payRest.checked : false);
      toast('Pesanan diserahkan');
      if (s) go('/nota/' + s.id); else refresh();
    });
  });
};
actions['order-cancel'] = el => {
  if (!confirm('Batalkan pesanan ini? Barang yang sudah dibelanjakan tetap masuk stok.')) return;
  Store.cancelOrder(el.dataset.id);
  toast('Pesanan dibatalkan');
  refresh();
};
actions['order-delete'] = el => {
  if (!confirm('Hapus pesanan ini selamanya?')) return;
  Store.deleteOrder(el.dataset.id);
  go('/pesanan');
};
actions['order-wa'] = el => {
  const o = Store.order(el.dataset.id);
  const st = Store.orderState(o);
  const L = ['Halo ' + o.customer + ',', '', 'Pesanan Anda di *' + Store.data.settings.storeName + '* (' + o.no + '):'];
  o.lines.forEach(l => L.push('- ' + fmtNum(l.qty) + ' ' + l.unit + ' ' + l.name));
  L.push('', 'Total: ' + rp(o.total), 'Dibayar: ' + rp(o.paid));
  if (o.total > o.paid) L.push('Sisa: ' + rp(o.total - o.paid));
  L.push('', st === 'siap' ? 'Barang sudah siap dan akan segera kami antar. 🙏' : 'Pesanan sedang kami siapkan. 🙏');
  openWA(o.phone, L.join('\n'));
};

/* ================= Daftar belanja ================= */
function viewShopping() {
  Store.syncShopping();
  Store.save();
  const list = Store.data.shopping;
  const forOrders = list.filter(s => s.orderId);
  const forStock = list.filter(s => !s.orderId);
  const est = list.reduce((a, s) => a + s.qty * (s.price || 0), 0);
  const checked = list.filter(s => s.checked);
  const checkedTotal = checked.reduce((a, s) => a + s.qty * (s.price || 0), 0);
  const lowNotIn = Store.lowItems().filter(it => !list.some(s => s.itemId === it.id && !s.orderId)).length;
  const rowHtml = s => `<div class="shop-line ${s.checked ? 'checked' : ''}">
      <label class="shop-check"><input type="checkbox" data-shop="${s.id}" data-f="checked" ${s.checked ? 'checked' : ''} aria-label="Sudah dibeli"></label>
      <div class="shop-main">
        <div class="row-title">${esc(s.name)}</div>
        ${s.orderId ? `<div class="row-sub">untuk ${esc(s.customer || '')} · ${esc(s.orderNo || '')}</div>` : ''}
        <div class="shop-inputs">
          <input class="qty-in" data-shop="${s.id}" data-f="qty" inputmode="decimal" value="${fmtNum(s.qty)}" aria-label="Jumlah"><span class="muted">${esc(s.unit || '')} ×</span>
          <input class="money price" data-shop="${s.id}" data-f="price" inputmode="numeric" value="${moneyStr(s.price)}" placeholder="harga beli" aria-label="Harga beli">
        </div>
      </div>
      ${s.orderId ? '' : `<button class="icon-btn" data-action="shop-del" data-id="${s.id}" aria-label="Hapus">${ic('x', 'sm')}</button>`}
    </div>`;
  const html = `<div id="shopBox">
    <div class="chips" style="padding-top:0">
      <button class="chip" data-action="shop-autofill">${ic('zap', 'sm')}Isi stok menipis${lowNotIn ? ` · ${lowNotIn}` : ''}</button>
      <button class="chip" data-action="shop-add">${ic('plus', 'sm')}Tambah barang</button>
    </div>
    ${forOrders.length ? `<section class="card"><h3>Untuk pesanan pelanggan <span class="muted">(${forOrders.length})</span></h3>${forOrders.map(rowHtml).join('')}</section>` : ''}
    ${forStock.length ? `<section class="card"><h3>Isi stok <span class="muted">(${forStock.length})</span></h3>${forStock.map(rowHtml).join('')}</section>` : ''}
    ${!list.length ? emptyState('cart', 'Daftar belanja kosong.<br>Ketuk <b>Isi stok menipis</b> untuk mengisi otomatis dari barang yang hampir habis.') : `
    <div class="bottom-bar">
      <div class="bb-text">Dicentang ${checked.length} dari ${list.length}<b id="shopChecked">${rp(checkedTotal)}</b>perkiraan semua ${rp(est)}</div>
      <button class="btn primary" data-action="shop-finish" ${checked.length ? '' : 'disabled'}>Selesai belanja</button>
    </div>`}</div>`;
  return {
    title: 'Daftar belanja', tab: 'more', back: '/lainnya', html,
    headAction: list.length ? headBtn('more', 'shop-more', 'Menu daftar belanja') : '',
    mount() {
      const root = $('#shopBox');
      root.addEventListener('input', e => {
        const t = e.target;
        if (!t.dataset.shop) return;
        const s = Store.data.shopping.find(x => x.id === t.dataset.shop);
        if (!s) return;
        if (t.dataset.f === 'qty') s.qty = parseQty(t.value);
        else if (t.dataset.f === 'price') s.price = parseMoney(t.value);
        Store.save();
        const ct = Store.data.shopping.filter(x => x.checked).reduce((a, x) => a + x.qty * (x.price || 0), 0);
        const el = $('#shopChecked'); if (el) el.textContent = rp(ct);
      });
      root.addEventListener('change', e => {
        const t = e.target;
        if (t.dataset.f !== 'checked') return;
        const s = Store.data.shopping.find(x => x.id === t.dataset.shop);
        s.checked = t.checked;
        Store.save();
        refresh();
      });
    }
  };
}
actions['shop-more'] = () => openSheet('Daftar belanja', [
  { action: 'shop-share', icon: 'chat', label: 'Kirim daftar via WhatsApp' },
  { action: 'print', icon: 'printer', label: 'Cetak daftar belanja' }
]);

actions['shop-autofill'] = () => {
  const n = Store.autoFillShopping();
  toast(n ? n + ' barang stok menipis ditambahkan' : 'Tidak ada barang menipis yang perlu ditambahkan');
  refresh();
};
actions['shop-add'] = () => itemPicker((it, customName) => {
  if (it) {
    if (Store.data.shopping.some(s => s.itemId === it.id && !s.orderId)) { toast('Sudah ada di daftar'); return; }
    Store.addShopping({ itemId: it.id, qty: Math.max(1, Math.ceil((it.minStock || 1) * 2 - it.stock)) });
  } else Store.addShopping({ name: customName, qty: 1 });
  refresh();
}, { allowCustom: true, buy: true, title: 'Tambah ke daftar belanja' });
actions['shop-del'] = el => {
  Store.data.shopping = Store.data.shopping.filter(s => s.id !== el.dataset.id);
  Store.save();
  refresh();
};
actions['shop-finish'] = () => {
  const checked = Store.data.shopping.filter(s => s.checked);
  const total = checked.reduce((a, s) => a + s.qty * (s.price || 0), 0);
  const sups = Array.from(new Set(Store.data.items.map(i => i.supplier).concat(Store.data.purchases.map(p => p.supplier)))).filter(Boolean);
  openModal('Selesai belanja', `<form id="mForm" class="form">
    <p><b>${checked.length} barang</b> akan ditambahkan ke stok.<br>Total belanja: <b>${rp(total)}</b></p>
    <label>Belanja di mana? (opsional)<input name="sup" list="supList2" placeholder="mis. Toko Sumber Jaya"></label>
    <datalist id="supList2">${sups.map(x => `<option value="${esc(x)}">`).join('')}</datalist>
    ${checked.some(s => !s.price) ? `<p class="warn-text small">${checked.filter(s => !s.price).length} barang belum diisi harga belinya. Isi dulu agar laporan laba akurat.</p>` : ''}
    <p class="muted small">Harga beli barang akan diperbarui sesuai harga yang diisi.</p>
    <button class="btn primary big block">Simpan ke stok</button></form>`, m => {
    $('#mForm', m).addEventListener('submit', e => {
      e.preventDefault();
      const p = Store.finishShopping(e.target.sup.value);
      toast(p ? 'Stok bertambah dari ' + p.lines.length + ' barang' : 'Tidak ada yang dicentang');
      refresh();
    });
  });
};
actions['shop-share'] = () => {
  const L = ['*Daftar Belanja ' + Store.data.settings.storeName + '*', fmtDate(new Date().toISOString()), ''];
  const list = Store.data.shopping;
  const o = list.filter(s => s.orderId), st = list.filter(s => !s.orderId);
  if (o.length) { L.push('_Pesanan pelanggan:_'); o.forEach(s => L.push('☐ ' + fmtNum(s.qty) + ' ' + (s.unit || '') + ' ' + s.name + ' (' + (s.customer || '') + ')')); L.push(''); }
  if (st.length) { L.push('_Isi stok:_'); st.forEach(s => L.push('☐ ' + fmtNum(s.qty) + ' ' + (s.unit || '') + ' ' + s.name)); }
  L.push('', 'Perkiraan: ' + rp(list.reduce((a, s) => a + s.qty * (s.price || 0), 0)));
  openWA(Store.data.settings.reportPhone, L.join('\n'));
};

/* ================= Lainnya ================= */
function viewMore() {
  const d = Store.data;
  const debtN = Store.debts().length;
  const html = `<div class="menu">
      ${menuItem({ icon: 'cart', label: 'Daftar belanja', sub: 'Belanja mingguan & barang pesanan', href: '#/belanja', count: d.shopping.length })}
      ${menuItem({ icon: 'chart', label: 'Laporan', sub: 'Omzet, laba, barang terlaris', href: '#/laporan' })}
      ${menuItem({ icon: 'wallet', label: 'Belum lunas', sub: 'Pembeli yang masih utang', href: '#/piutang', count: debtN })}
      ${menuItem({ icon: 'clock', label: 'Riwayat', sub: 'Penjualan, stok, belanja', href: '#/riwayat' })}
      ${menuItem({ icon: 'listCheck', label: 'Cek stok mobil box', sub: 'Hitung ulang stok fisik', href: '#/cek-stok' })}
    </div>
    <div class="menu">
      ${menuItem({ icon: 'sliders', label: 'Pengaturan & backup', sub: 'Nama toko, backup, Excel', href: '#/pengaturan' })}
    </div>`;
  return { title: 'Lainnya', tab: 'more', html };
}

function periodRange(p) {
  const t = startOfDay(new Date());
  switch (p) {
    case 'today': return [t, null, 'Hari ini'];
    case 'yesterday': return [addDays(t, -1), t, 'Kemarin'];
    case 'week': return [addDays(t, -6), null, '7 hari terakhir'];
    case 'month': return [new Date(t.getFullYear(), t.getMonth(), 1), null, 'Bulan ini'];
    case 'lastmonth': return [new Date(t.getFullYear(), t.getMonth() - 1, 1), new Date(t.getFullYear(), t.getMonth(), 1), 'Bulan lalu'];
    case 'year': return [new Date(t.getFullYear(), 0, 1), null, 'Tahun ini'];
    default: return [null, null, 'Semua waktu'];
  }
}

function viewReport() {
  const [from, to, label] = periodRange(ui.reportPeriod);
  const sales = Store.salesBetween(from, to);
  const sum = Store.summarize(sales);
  const purchases = Store.data.purchases.filter(p => (!from || new Date(p.date) >= from) && (!to || new Date(p.date) < to));
  const spent = purchases.reduce((a, p) => a + p.total, 0);
  const byItem = new Map();
  const byCity = new Map();
  sales.forEach(s => {
    s.lines.forEach(l => {
      const k = l.itemId || ('x:' + l.name);
      const e = byItem.get(k) || { name: l.name, unit: l.unit, qty: 0, omzet: 0, laba: 0 };
      e.qty += l.qty; e.omzet += l.qty * l.price; e.laba += l.qty * (l.price - (l.buyPrice || 0));
      byItem.set(k, e);
    });
    const c = s.city || 'Tidak diisi';
    const e = byCity.get(c) || { name: c, count: 0, omzet: 0 };
    e.count++; e.omzet += s.total;
    byCity.set(c, e);
  });
  const top = Array.from(byItem.values()).sort((a, b) => b.omzet - a.omzet).slice(0, 10);
  const cities = Array.from(byCity.values()).sort((a, b) => b.omzet - a.omzet);
  const periods = [['today', 'Hari ini'], ['yesterday', 'Kemarin'], ['week', '7 hari'], ['month', 'Bulan ini'], ['lastmonth', 'Bulan lalu'], ['year', 'Tahun ini'], ['all', 'Semua']];
  const html = `
    <div class="chips">${periods.map(([k, l]) => `<button class="chip ${ui.reportPeriod === k ? 'on' : ''}" data-action="report-period" data-p="${k}">${l}</button>`).join('')}</div>
    <div class="section-label">${esc(label)}</div>
    <div class="figs">
      <div class="fig"><span class="fig-label">Omzet penjualan</span><span class="fig-value">${rp(sum.omzet)}</span><span class="fig-sub">${sum.count} transaksi</span></div>
      <div class="fig"><span class="fig-label">Laba kotor</span><span class="fig-value">${rp(sum.laba)}</span><span class="fig-sub">modal ${rp(sum.hpp)}</span></div>
      <div class="fig"><span class="fig-label">Uang diterima</span><span class="fig-value">${rp(sum.paid)}</span><span class="fig-sub">belum dibayar ${rp(sum.unpaid)}</span></div>
      <div class="fig"><span class="fig-label">Belanja stok</span><span class="fig-value">${rp(spent)}</span><span class="fig-sub">${purchases.length} kali belanja</span></div>
    </div>
    <section class="card"><h3>Barang terlaris</h3>
      ${top.length ? '<div class="list">' + top.map((e, i) => `<div class="row static"><div class="row-main"><div class="row-title">${i + 1}. ${esc(e.name)}</div>
        <div class="row-sub">terjual ${fmtNum(e.qty)} ${esc(e.unit || '')}</div></div>
        <div class="row-side"><div class="row-price">${rp(e.omzet)}</div><div class="small muted">laba ${rp(e.laba)}</div></div></div>`).join('') + '</div>' : '<p class="muted" style="margin:0">Belum ada penjualan.</p>'}
    </section>
    <section class="card"><h3>Penjualan per kota</h3>
      ${cities.length ? `<table class="table"><thead><tr><th>Kota</th><th class="num">Transaksi</th><th class="num">Omzet</th></tr></thead><tbody>
      ${cities.map(e => `<tr><td>${esc(e.name)}</td><td class="num">${e.count}</td><td class="num">${rp(e.omzet)}</td></tr>`).join('')}</tbody></table>` : '<p class="muted">Belum ada penjualan.</p>'}
    </section>
    <section class="card"><h3>Kondisi stok saat ini</h3>
      <dl class="info">
        <dt>Jumlah jenis barang</dt><dd>${Store.data.items.length}</dd>
        <dt>Nilai stok (harga modal)</dt><dd>${rp(Store.stockValue())}</dd>
        <dt>Stok menipis</dt><dd>${Store.lowItems().length} barang</dd>
        <dt>Total belum lunas</dt><dd>${rp(Store.debts().reduce((a, s) => a + s.total - s.paid, 0))}</dd>
      </dl>
    </section>
`;
  return { title: 'Laporan', tab: 'more', back: '/lainnya', html, headAction: headBtn('share', 'send-report', 'Kirim laporan via WhatsApp') };
}
actions['report-period'] = el => { ui.reportPeriod = el.dataset.p; refresh(); };

function reportText() {
  const p = ui.reportPeriod && location.hash.startsWith('#/laporan') ? ui.reportPeriod : 'today';
  const [from, to, label] = periodRange(p);
  const sum = Store.summarize(Store.salesBetween(from, to));
  const low = Store.lowItems();
  const active = Store.data.orders.filter(o => o.status === 'aktif');
  const debts = Store.debts();
  const L = ['*Laporan ' + Store.data.settings.storeName + '*', label + ' — ' + new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), ''];
  L.push('🧾 Penjualan: ' + rp(sum.omzet) + ' (' + sum.count + ' transaksi)');
  L.push('💵 Laba kotor: ' + rp(sum.laba));
  L.push('💰 Uang diterima: ' + rp(sum.paid));
  L.push('');
  L.push('📦 Pesanan aktif: ' + active.length + (active.length ? ' (' + active.filter(o => Store.orderState(o) === 'siap').length + ' siap diserahkan)' : ''));
  L.push('🕒 Belum lunas: ' + rp(debts.reduce((a, s) => a + s.total - s.paid, 0)) + ' (' + debts.length + ' nota)');
  L.push('');
  L.push('⚠️ Stok menipis (' + low.length + '):');
  low.slice(0, 20).forEach(i => L.push('- ' + i.name + ': ' + fmtNum(i.stock) + ' ' + i.unit));
  if (low.length > 20) L.push('…dan ' + (low.length - 20) + ' lainnya');
  if (!low.length) L.push('- (tidak ada)');
  return L.join('\n');
}
actions['send-report'] = () => openWA(Store.data.settings.reportPhone, reportText());

/* ================= Piutang ================= */
function viewDebts() {
  const debts = Store.debts().sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const total = debts.reduce((a, s) => a + s.total - s.paid, 0);
  const html = `
    <div class="card"><span class="muted small">Total belum dibayar</span><p class="big-num">${rp(total)}</p></div>
    ${debts.length ? `<div class="list boxed">${debts.map(saleRow).join('')}</div>` : emptyState('check', 'Semua penjualan sudah lunas.')}`;
  return { title: 'Belum lunas', tab: 'more', back: '/lainnya', html };
}

function saleRow(s) {
  const rest = s.total - s.paid;
  return `<a class="row" href="#/nota/${s.id}">
    <div class="row-main"><div class="row-title">${esc(s.customer || 'Pembeli umum')} <span class="tag">${esc(s.no)}</span>${clipMark(s)}</div>
    <div class="row-sub">${esc(s.lines.map(l => l.name).join(', '))}</div>
    <div class="row-sub">${s.city ? esc(s.city) + ' · ' : ''}${fmtDateTime(s.date)}</div></div>
    <div class="row-side"><div class="row-price">${rp(s.total)}</div>
    ${s.voided ? '<span class="pill batal">Batal</span>' : rest > 0 ? `<div class="small warn-text">sisa ${rp(rest)}</div>` : '<div class="small ok-text">lunas</div>'}</div></a>`;
}

function viewHistory() {
  const tabs = [['jual', 'Penjualan'], ['stok', 'Stok masuk/keluar'], ['belanja', 'Belanja']];
  let body = '';
  if (ui.historyTab === 'jual') {
    const list = Store.data.sales.slice().reverse().slice(0, 300);
    body = list.length ? list.map(saleRow).join('') : emptyState('receipt', 'Belum ada penjualan.');
  } else if (ui.historyTab === 'stok') {
    const list = Store.data.moves.slice().reverse().slice(0, 300);
    body = list.length ? list.map(moveRow).join('') : emptyState('box', 'Belum ada riwayat stok.');
  } else {
    const list = Store.data.purchases.slice().reverse();
    body = list.length ? list.map(p => `<details class="row details"><summary>
        <div class="row-main"><div class="row-title">${fmtDate(p.date)}${p.supplier ? ' · ' + esc(p.supplier) : ''}</div>
        <div class="row-sub">${p.lines.length} barang</div></div><div class="row-side"><div class="row-price">${rp(p.total)}</div></div></summary>
        ${p.lines.map(l => `<div class="r-line small"><span>${fmtNum(l.qty)} ${esc(l.unit || '')} ${esc(l.name)}${l.orderNo ? ' (' + esc(l.orderNo) + ')' : ''}</span><span>${rp(l.qty * l.price)}</span></div>`).join('')}
      </details>`).join('') : emptyState('cart', 'Belum ada catatan belanja.');
  }
  const html = `<div class="chips" style="padding-top:0">${tabs.map(([k, l]) => `<button class="chip ${ui.historyTab === k ? 'on' : ''}" data-action="history-tab" data-tab="${k}">${l}</button>`).join('')}</div>
    <div class="list ${body.includes('class="empty"') ? '' : 'boxed'}" style="margin-top:8px">${body}</div>`;
  return { title: 'Riwayat', tab: 'more', back: '/lainnya', html };
}
actions['history-tab'] = el => { ui.historyTab = el.dataset.tab; refresh(); };

/* ================= Cek stok ================= */
function viewStockCheck() {
  const html = `
    <p class="muted small">Hitung barang yang ada di mobil box/gudang, lalu isi jumlah sebenarnya. Hanya barang yang angkanya berubah yang akan disimpan.</p>
    <div class="sticky-tools"><div class="search-wrap">${ic('search')}<input type="search" id="checkSearch" class="search" placeholder="Cari barang" value="${esc(ui.checkQuery)}"></div></div>
    <div id="checkList"></div>
    <div class="sticky-bottom"><button class="btn primary big block" id="checkSave" data-action="check-save">Simpan perubahan (0)</button></div>`;
  return {
    title: 'Cek stok', tab: 'more', back: '/lainnya', html,
    mount() {
      const s = $('#checkSearch');
      s.addEventListener('input', () => { ui.checkQuery = s.value; drawCheckList(); });
      $('#checkList').addEventListener('input', e => {
        const id = e.target.dataset.check;
        if (!id) return;
        const it = Store.item(id);
        if (e.target.value.trim() === '') delete ui.checkValues[id];
        else ui.checkValues[id] = parseQty(e.target.value);
        e.target.closest('.check-row').classList.toggle('changed', id in ui.checkValues && ui.checkValues[id] !== it.stock);
        updateCheckCount();
      });
      drawCheckList();
    }
  };
}
function drawCheckList() {
  const words = ui.checkQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const items = Store.data.items.filter(i => words.every(w => (i.name + ' ' + i.category + ' ' + i.location).toLowerCase().includes(w)));
  const groups = {};
  items.forEach(i => { (groups[i.category] = groups[i.category] || []).push(i); });
  $('#checkList').innerHTML = Object.keys(groups).sort().map(cat => `<section class="card"><h3>${esc(cat)}</h3>
    ${groups[cat].sort((a, b) => a.name.localeCompare(b.name, 'id')).map(i => {
      const v = ui.checkValues[i.id];
      const changed = v !== undefined && v !== i.stock;
      return `<div class="check-row ${changed ? 'changed' : ''}"><div class="row-main"><div class="row-title">${esc(i.name)}</div>
        <div class="row-sub">tercatat: ${fmtNum(i.stock)} ${esc(i.unit)}</div></div>
        <input class="qty-in" data-check="${i.id}" inputmode="decimal" placeholder="${fmtNum(i.stock)}" value="${v !== undefined ? fmtNum(v) : ''}" aria-label="Stok sebenarnya ${esc(i.name)}"></div>`;
    }).join('')}</section>`).join('') || emptyState('listCheck', 'Tidak ada barang.');
  updateCheckCount();
}
function updateCheckCount() {
  const n = Object.keys(ui.checkValues).filter(id => { const it = Store.item(id); return it && ui.checkValues[id] !== it.stock; }).length;
  const b = $('#checkSave');
  if (b) { b.textContent = `Simpan perubahan (${n})`; b.disabled = !n; }
}
actions['check-save'] = () => {
  const changes = Object.keys(ui.checkValues).map(id => ({ itemId: id, actual: ui.checkValues[id] }));
  if (!confirm('Simpan hasil hitung stok?')) return;
  const n = Store.stockCheck(changes);
  ui.checkValues = {};
  toast(n + ' barang dikoreksi');
  refresh();
};

/* ================= Pengaturan & backup ================= */
function viewSettings() {
  const st = Store.data.settings;
  const html = `
    <form id="setForm" class="form card">
      <h3>Data toko</h3>
      <label>Nama toko<input name="storeName" value="${esc(st.storeName)}"></label>
      <label>Alamat<input name="storeAddress" value="${esc(st.storeAddress)}" placeholder="tampil di nota"></label>
      <label>No. HP / WA toko<input name="storePhone" type="tel" value="${esc(st.storePhone)}" placeholder="tampil di nota"></label>
      <label>No. WA penerima laporan<input name="reportPhone" type="tel" value="${esc(st.reportPhone)}" placeholder="08xxxxxxxxxx"></label>
      <label>Stok minimum bawaan barang baru<input name="defaultMinStock" inputmode="decimal" value="${fmtNum(st.defaultMinStock)}"></label>
      <button class="btn primary block">Simpan pengaturan</button>
    </form>
    ${Cloud.enabled ? `<div class="section-label">Akun online</div>
    <div class="card">
      <p>Masuk sebagai <b>${esc(Cloud.user && Cloud.user.email)}</b></p>
      <p class="small muted" style="margin:0">${syncStatusText()}</p>
      <button class="link-btn danger" data-action="sign-out" style="margin-top:6px">Keluar dari akun</button>
    </div>` : `<div class="section-label">Penyimpanan</div>
    <div class="card"><p class="muted small" style="margin:0">Data hanya tersimpan di HP ini. Versi online (bisa dipantau dari HP lain) diaktifkan lewat <b>js/firebase-config.js</b> — lihat SETUP-FIREBASE.md di GitHub.</p></div>`}
    <div class="section-label">Backup & data</div>
    <div class="menu">
      ${menuItem({ icon: 'database', label: 'Buat / kirim backup', sub: st.lastBackup ? 'Terakhir ' + fmtDateTime(st.lastBackup) : 'Belum pernah backup', action: 'backup' })}
      ${menuItem({ icon: 'refresh', label: 'Pulihkan dari backup', action: 'import-backup' })}
    </div>
    <div class="menu">
      ${menuItem({ icon: 'file', label: 'Unduh template Excel (CSV)', action: 'csv-template' })}
      ${menuItem({ icon: 'upload', label: 'Impor barang dari CSV', sub: 'Barang dengan nama sama akan diperbarui', action: 'import-csv' })}
      ${menuItem({ icon: 'download', label: 'Unduh daftar barang (CSV)', action: 'export-csv' })}
    </div>
    <div class="section-label">Kategori</div>
    <div class="card">
      <div class="chips wrap" style="padding-top:0">${Store.data.categories.map(c => `<span class="chip">${esc(c)}<button class="chip-x" data-action="cat-del" data-cat="${esc(c)}" aria-label="Hapus kategori ${esc(c)}">${ic('x', 'sm')}</button></span>`).join('')}</div>
      <button class="link-btn" data-action="cat-add">Tambah kategori</button>
    </div>
    <button class="link-btn danger" data-action="reset-all">Hapus semua data</button>
    <p class="muted center small">Toko Bangunan · versi ${APP_VERSION} · ${Store.data.items.length} barang, ${Store.data.sales.length} penjualan</p>`;
  return {
    title: 'Pengaturan', tab: 'more', back: '/lainnya', html,
    mount() {
      $('#setForm').addEventListener('submit', e => {
        e.preventDefault();
        const f = e.target;
        Object.assign(st, {
          storeName: f.storeName.value.trim() || 'Toko Bangunan', storeAddress: f.storeAddress.value.trim(),
          storePhone: f.storePhone.value.trim(), reportPhone: f.reportPhone.value.trim(),
          defaultMinStock: parseQty(f.defaultMinStock.value)
        });
        Store.save();
        toast('Pengaturan disimpan');
        refresh();
      });
    }
  };
}

actions['backup'] = async () => {
  const name = 'backup-toko-' + todayStamp() + '.json';
  toast('Menyiapkan backup…');
  const content = await backupContent();
  let shared = false;
  try {
    const file = new File([content], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: name, text: 'Backup data ' + Store.data.settings.storeName });
      shared = true;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }
  if (!shared) download(name, content, 'application/json');
  Store.data.settings.lastBackup = new Date().toISOString();
  Store.save();
  toast('Backup dibuat');
  refresh();
};

actions['import-backup'] = async () => {
  const text = await pickFile('.json,application/json');
  if (!text) return;
  try {
    const obj = JSON.parse(text);
    const d = obj.data || obj;
    if (!d || !Array.isArray(d.items)) throw new Error('bukan backup');
    if (!confirm(`Pulihkan backup${obj.exportedAt ? ' tanggal ' + fmtDateTime(obj.exportedAt) : ''}?\nIsi: ${d.items.length} barang, ${(d.sales || []).length} penjualan.\n\nSEMUA data di HP ini akan DIGANTI dengan isi backup.`)) return;
    Store.importJSON(text);
    await Photos.importAll(obj.photos);
    toast('Data berhasil dipulihkan');
    go('/');
    render();
  } catch (e) {
    alert('Gagal membaca file backup: ' + e.message);
  }
};

actions['csv-template'] = () => {
  const sample = [
    { name: 'Semen Gresik 40 kg', category: 'Semen & Pasir', unit: 'sak', stock: 50, buyPrice: 52000, sellPrice: 58000, minStock: 10, location: 'Mobil Box', supplier: '', note: '' },
    { name: 'Paku 5 cm', category: 'Paku, Baut & Sekrup', unit: 'kg', stock: 12.5, buyPrice: 18000, sellPrice: 22000, minStock: 3, location: 'Mobil Box', supplier: '', note: '' }
  ];
  download('template-barang.csv', itemsToCSV(sample), 'text/csv;charset=utf-8');
};
actions['export-csv'] = () => download('daftar-barang-' + todayStamp() + '.csv', itemsToCSV(Store.data.items), 'text/csv;charset=utf-8');
actions['import-csv'] = async () => {
  const text = await pickFile('.csv,text/csv,text/plain');
  if (!text) return;
  try {
    const list = csvToItems(text);
    const exist = list.filter(r => Store.data.items.some(i => i.name.toLowerCase() === r.name.toLowerCase())).length;
    if (!confirm(`Ditemukan ${list.length} barang di file.\n${list.length - exist} barang baru, ${exist} barang akan diperbarui.\nLanjutkan impor?`)) return;
    const r = importItems(list);
    toast(`${r.added} barang ditambah, ${r.updated} diperbarui`);
    go('/barang');
    render();
  } catch (e) {
    alert('Gagal impor: ' + e.message);
  }
};
actions['print-items'] = () => {
  closeModal();
  const items = Store.data.items.slice().sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name, 'id'));
  const w = window.open('', '_blank');
  if (!w) return alert('Pop-up diblokir browser.');
  w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Daftar Stok</title>
    <style>body{font-family:sans-serif;font-size:12px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:4px 6px;text-align:left}.n{text-align:right}</style></head>
    <body><h2>${esc(Store.data.settings.storeName)} — Daftar Stok ${fmtDate(new Date().toISOString())}</h2>
    <table><tr><th>Kategori</th><th>Barang</th><th class="n">Stok</th><th>Satuan</th><th class="n">Harga jual</th><th>Cek</th></tr>
    ${items.map(i => `<tr><td>${esc(i.category)}</td><td>${esc(i.name)}</td><td class="n">${fmtNum(i.stock)}</td><td>${esc(i.unit)}</td><td class="n">${rp(i.sellPrice)}</td><td></td></tr>`).join('')}
    </table><script>window.print()<\/script></body></html>`);
  w.document.close();
};
actions['cat-add'] = () => {
  const n = (prompt('Nama kategori baru:') || '').trim();
  if (!n) return;
  if (!Store.data.categories.includes(n)) Store.data.categories.push(n);
  Store.save();
  refresh();
};
actions['cat-del'] = el => {
  const c = el.dataset.cat;
  const used = Store.data.items.filter(i => i.category === c).length;
  if (used) return alert(`Kategori "${c}" masih dipakai ${used} barang. Pindahkan barangnya dulu.`);
  Store.data.categories = Store.data.categories.filter(x => x !== c);
  Store.save();
  refresh();
};
actions['reset-all'] = () => {
  if (!confirm('HAPUS SEMUA DATA? Barang, penjualan, pesanan, dan riwayat akan hilang.' + (Cloud.enabled ? '\nData ONLINE juga ikut terhapus, termasuk di semua HP lain.' : '') + '\nPastikan sudah membuat backup.')) return;
  if (prompt('Ketik HAPUS untuk konfirmasi:') !== 'HAPUS') return;
  const photoIds = Array.from(allPhotoIds());
  Store.resetAll();
  ui.cart = emptyCart();
  ui.orderDraft = null;
  photoIds.forEach(id => Photos.removeIfUnused(id));
  toast('Semua data dihapus');
  go('/');
  render();
};

/* ================= Contoh data ================= */
actions['sample-data'] = () => {
  const items = [
    ['Semen Gresik 40 kg', 'Semen & Pasir', 'sak', 35, 52000, 58000, 10],
    ['Semen Tiga Roda 50 kg', 'Semen & Pasir', 'sak', 8, 62000, 68000, 10],
    ['Pasir Silika', 'Semen & Pasir', 'sak', 20, 25000, 32000, 5],
    ['Besi Beton 10 mm', 'Besi & Baja', 'batang', 60, 68000, 76000, 20],
    ['Besi Beton 8 mm', 'Besi & Baja', 'batang', 15, 45000, 51000, 20],
    ['Kawat Bendrat', 'Besi & Baja', 'kg', 12, 21000, 26000, 5],
    ['Triplek 9 mm', 'Kayu & Triplek', 'lembar', 18, 98000, 112000, 5],
    ['Cat Tembok Putih 5 kg', 'Cat & Pelapis', 'pail', 6, 85000, 99000, 4],
    ['Cat Kayu & Besi 1 kg', 'Cat & Pelapis', 'kaleng', 3, 48000, 58000, 5],
    ['Pipa PVC 1/2" 4 m', 'Pipa & Sanitasi', 'batang', 40, 24000, 30000, 10],
    ['Pipa PVC 3" 4 m', 'Pipa & Sanitasi', 'batang', 9, 95000, 110000, 5],
    ['Keran Air Tembok', 'Pipa & Sanitasi', 'buah', 25, 18000, 25000, 10],
    ['Seng Gelombang 180 cm', 'Atap & Plafon', 'lembar', 30, 42000, 50000, 10],
    ['Paku 5 cm', 'Paku, Baut & Sekrup', 'kg', 2.5, 18000, 22000, 3],
    ['Sekrup Gypsum 1"', 'Paku, Baut & Sekrup', 'dus', 14, 22000, 28000, 5],
    ['Kabel NYM 2x1,5 (roll 50 m)', 'Listrik & Lampu', 'roll', 4, 320000, 365000, 2],
    ['Lampu LED 12 W', 'Listrik & Lampu', 'buah', 30, 17000, 25000, 10],
    ['Palu Kambing', 'Perkakas Tangan', 'buah', 7, 35000, 48000, 3],
    ['Meteran 5 m', 'Perkakas Tangan', 'buah', 10, 22000, 32000, 4],
    ['Bor Listrik 13 mm', 'Mesin & Perkakas Listrik', 'unit', 2, 410000, 495000, 1],
    ['Gerinda Tangan 4"', 'Mesin & Perkakas Listrik', 'unit', 1, 380000, 460000, 1],
    ['Mesin Molen Mini', 'Mesin & Perkakas Listrik', 'unit', 0, 5200000, 6100000, 0]
  ];
  items.forEach(([name, category, unit, stock, buyPrice, sellPrice, minStock]) =>
    Store.saveItem({ name, category, unit, stock, buyPrice, sellPrice, minStock, location: 'Mobil Box' }));
  const byName = n => Store.data.items.find(i => i.name === n);
  const a = byName('Semen Gresik 40 kg'), b = byName('Besi Beton 10 mm'), c = byName('Lampu LED 12 W'), dr = byName('Bor Listrik 13 mm');
  Store.createSale({ customer: 'Pak Darto', city: 'Brebes', lines: [
    { itemId: a.id, name: a.name, unit: a.unit, qty: 10, price: a.sellPrice, buyPrice: a.buyPrice },
    { itemId: b.id, name: b.name, unit: b.unit, qty: 12, price: b.sellPrice, buyPrice: b.buyPrice }], paid: 1492000 });
  Store.createSale({ customer: 'Bu Sri', city: 'Tegal', lines: [
    { itemId: c.id, name: c.name, unit: c.unit, qty: 6, price: c.sellPrice, buyPrice: c.buyPrice },
    { itemId: dr.id, name: dr.name, unit: dr.unit, qty: 1, price: dr.sellPrice, buyPrice: dr.buyPrice }], paid: 300000 });
  const m = byName('Mesin Molen Mini');
  Store.saveOrder({ customer: 'Pak Haji Rohmat', phone: '081234567890', city: 'Slawi', note: 'Antar ke proyek masjid',
    lines: [{ itemId: m.id, name: m.name, unit: m.unit, qty: 1, price: m.sellPrice, needBuy: true },
            { itemId: null, name: 'Keramik 60x60 motif kayu', unit: 'dus', qty: 20, price: 135000, needBuy: true }], paid: 8800000 });
  toast('Contoh data dimuat. Hapus lewat Pengaturan jika sudah selesai mencoba.');
  render();
};

/* ================= Bukti transfer (foto) ================= */
function proofTarget(ctx) {
  if (ctx === 'cart') return { list: ui.cart.proofs || (ui.cart.proofs = []), save: saveCart };
  if (ctx === 'order-draft') return ui.orderDraft ? { list: ui.orderDraft.proofs || (ui.orderDraft.proofs = []), save: () => {} } : null;
  const [kind, id] = ctx.split(':');
  const rec = kind === 'sale' ? Store.sale(id) : Store.order(id);
  return rec ? { list: rec.proofs || (rec.proofs = []), save: () => Store.save() } : null;
}
function proofInner(ctx, list) {
  return list.map(id => `<button type="button" class="proof-thumb" data-action="photo-view" data-ctx="${esc(ctx)}" data-photo-id="${esc(id)}" aria-label="Lihat bukti transfer"><img data-photo="${esc(id)}" alt="Bukti transfer"></button>`).join('')
    + `<label class="proof-add"><input type="file" accept="image/*" capture="environment" data-proof-input="${esc(ctx)}">${ic('camera')}Kamera</label>
       <label class="proof-add"><input type="file" accept="image/*" multiple data-proof-input="${esc(ctx)}">${ic('image')}Galeri</label>`;
}
function proofBox(ctx) {
  const t = proofTarget(ctx);
  return `<div class="proofs" data-ctx="${esc(ctx)}">${proofInner(ctx, t ? t.list : [])}</div>`;
}
function redrawProofs(ctx) {
  const t = proofTarget(ctx);
  $$('.proofs').filter(el => el.dataset.ctx === ctx).forEach(el => { el.innerHTML = proofInner(ctx, t ? t.list : []); hydratePhotos(el); });
}
function hydratePhotos(root) {
  $$('img[data-photo]', root).forEach(img => {
    if (img.dataset.loaded) return;
    img.dataset.loaded = '1';
    Photos.get(img.dataset.photo).then(src => {
      if (src) img.src = src;
      else {
        const box = img.closest('.proof-thumb, .proof-full-wrap');
        if (box) box.classList.add('missing');
      }
    });
  });
}

document.addEventListener('change', async e => {
  const inp = e.target;
  if (!inp.dataset || !inp.dataset.proofInput) return;
  const ctx = inp.dataset.proofInput;
  const files = Array.from(inp.files || []);
  inp.value = '';
  if (!files.length) return;
  toast('Menyimpan foto…');
  let n = 0;
  for (const f of files) {
    try {
      const id = await Photos.add(f);
      const t = proofTarget(ctx);
      if (t) { t.list.push(id); t.save(); n++; }
    } catch (err) { alert('Gagal menyimpan foto: ' + err.message); }
  }
  redrawProofs(ctx);
  if (n) toast(n > 1 ? n + ' bukti transfer tersimpan' : 'Bukti transfer tersimpan');
});

actions['photo-view'] = el => {
  const ctx = el.dataset.ctx, id = el.dataset.photoId;
  openModal('Bukti transfer', `<div class="proof-full-wrap"><img class="proof-full" data-photo="${esc(id)}" alt="Bukti transfer"></div>
    <button class="btn block" data-action="photo-share" data-photo-id="${esc(id)}" style="margin-top:14px">Bagikan</button>
    <button class="link-btn danger" data-action="photo-del" data-ctx="${esc(ctx)}" data-photo-id="${esc(id)}">Hapus foto</button>`);
};
actions['photo-del'] = el => {
  if (!confirm('Hapus foto bukti transfer ini?')) return;
  const ctx = el.dataset.ctx, id = el.dataset.photoId;
  const t = proofTarget(ctx);
  if (t) { const i = t.list.indexOf(id); if (i >= 0) t.list.splice(i, 1); t.save(); }
  closeModal();
  redrawProofs(ctx);
  Photos.removeIfUnused(id);
  toast('Foto dihapus');
};
actions['photo-share'] = async el => {
  const data = await Photos.get(el.dataset.photoId);
  if (!data) return alert('Foto belum tersedia di HP ini.');
  const blob = await (await fetch(data)).blob();
  const file = new File([blob], 'bukti-transfer.jpg', { type: 'image/jpeg' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Bukti transfer' }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  download('bukti-transfer.jpg', blob, 'image/jpeg');
};

async function backupContent() {
  const photos = {};
  for (const id of allPhotoIds()) {
    const d = await Photos.get(id);
    if (d) photos[id] = d;
  }
  const obj = JSON.parse(Store.exportJSON());
  obj.photos = photos;
  return JSON.stringify(obj);
}

/* ================= Online: layar masuk & status ================= */
function syncStatusText() {
  const n = Cloud.pendingCount();
  switch (Cloud.status) {
    case 'saving': return 'Menyimpan ' + n + ' perubahan ke online…';
    case 'offline': return n ? 'Tidak ada sinyal — ' + n + ' perubahan dikirim otomatis saat ada sinyal.' : 'Tidak ada sinyal. Data tetap tersimpan di HP.';
    case 'error': return esc(Cloud.error || 'Gagal sinkron.');
    default: return 'Semua data sudah tersimpan online.';
  }
}

function updateSyncBadge() {
  const b = $('#sync');
  if (!b) return;
  b.hidden = !(Cloud.enabled && Cloud.phase === 'ready');
  const icon = { saving: 'refresh', offline: 'cloudOff', error: 'alert' }[Cloud.status] || 'cloud';
  if (b.dataset.icon !== icon) { b.innerHTML = ic(icon); b.dataset.icon = icon; }
  b.className = 'icon-btn sync ' + Cloud.status;
  b.setAttribute('aria-label', 'Status online: ' + syncStatusText());
}

actions['sync-info'] = () => {
  openModal('Status online', `<p>${syncStatusText()}</p>
    <p class="muted small">Masuk sebagai ${esc(Cloud.user && Cloud.user.email)}</p>
    <button class="btn block" data-action="sync-now">Sinkron sekarang</button>`);
};
actions['sync-now'] = () => { Cloud.push(); Cloud.listen(); closeModal(); toast('Sinkron dimulai'); };
actions['sign-out'] = async () => {
  const n = Cloud.pendingCount();
  if (n && !confirm(n + ' perubahan belum terkirim ke online dan akan HILANG jika keluar sekarang. Tetap keluar?')) return;
  if (!n && !confirm('Keluar dari akun? Data di HP ini akan dihapus (data online tetap aman).')) return;
  await Cloud.signOut();
  ui.cart = emptyCart();
  history.replaceState(null, '', '#/');
  render();
};

function renderGate() {
  document.body.classList.add('gate');
  $('#back').hidden = true;
  $('#head-action').innerHTML = '';
  updateSyncBadge();
  closeModal();
  const view = $('#view');
  const p = Cloud.phase;
  $('#title').textContent = 'Toko Bangunan';
  if (p === 'login') {
    view.innerHTML = `<form id="loginForm" class="form card login">
      <h2>Masuk</h2>
      <p class="muted">Masuk dengan email & password yang sudah didaftarkan untuk toko.</p>
      <label>Email<input name="email" type="email" autocomplete="username" required inputmode="email"></label>
      <label>Password<input name="password" type="password" autocomplete="current-password" required></label>
      <p id="loginErr" class="warn-text" hidden></p>
      <button class="btn primary big block">Masuk</button>
      <button type="button" class="link-btn" data-action="forgot">Lupa password?</button>
    </form>`;
    $('#loginForm').addEventListener('submit', async e => {
      e.preventDefault();
      const f = e.target;
      const btn = $('button.primary', f);
      btn.disabled = true; btn.textContent = 'Memeriksa…';
      try { await Cloud.signIn(f.email.value, f.password.value); }
      catch (err) {
        const el = $('#loginErr'); el.hidden = false; el.textContent = authErrorText(err);
        btn.disabled = false; btn.textContent = 'Masuk';
      }
    });
    return;
  }
  if (p === 'choose') {
    const j = Cloud.joinInfo || {};
    view.innerHTML = `<div class="card">
      <h2>Data di HP ini</h2>
      <p>HP ini sudah berisi data (<b>${j.items} barang, ${j.sales} penjualan, ${j.orders} pesanan</b>), dan data toko online juga sudah ada.</p>
      <p>Mau diapakan data di HP ini?</p>
      <div class="stack">
        <button class="btn primary big" data-action="join" data-mode="online">Pakai data online saja<small>data di HP ini dibuang (cocok untuk HP pemantau)</small></button>
        <button class="btn big" data-action="join" data-mode="merge">Gabungkan ke data online<small>data di HP ini ikut dikirim ke online</small></button>
      </div>
    </div>`;
    return;
  }
  if (p === 'error') {
    view.innerHTML = `<div class="card"><h2>Belum bisa masuk</h2><p>${esc(Cloud.error)}</p>
      <div class="stack"><button class="btn primary big" data-action="reload">Coba lagi</button>
      ${Cloud.user ? '<button class="link-btn" data-action="gate-sign-out">Masuk dengan akun lain</button>' : ''}</div></div>`;
    return;
  }
  const msg = { loading: 'Mengambil data toko dari online…', checking: 'Memeriksa akun…' }[p] || 'Menyiapkan aplikasi…';
  view.innerHTML = `<div class="empty"><div class="spinner"></div><p>${msg}</p></div>`;
}

actions['join'] = el => {
  const mode = el.dataset.mode;
  if (mode === 'online' && !confirm('Data di HP ini akan dibuang dan diganti data online. Lanjutkan?')) return;
  if (mode === 'online') ui.cart = emptyCart();
  Cloud.join(mode);
};
actions['reload'] = () => location.reload();
actions['forgot'] = async () => {
  const email = ($('#loginForm') && $('#loginForm').email.value.trim()) || (prompt('Email akun:') || '').trim();
  if (!email) return alert('Isi email dulu.');
  try { await Cloud.resetPassword(email); alert('Link untuk membuat password baru sudah dikirim ke ' + email + '. Cek kotak masuk/spam.'); }
  catch (err) { alert(authErrorText(err)); }
};
actions['gate-sign-out'] = async () => { await Cloud.signOut(); render(); };

/* Data dari HP lain: perbarui layar, kecuali sedang mengisi formulir */
let pendingRefresh = false;
function isEditing() {
  const a = document.activeElement;
  if ($('#modal')) return true;
  if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) return true;
  return /\/(baru|edit)$/.test(location.hash);
}
function onRemoteData() {
  if (isEditing()) { pendingRefresh = true; return; }
  refresh();
}
document.addEventListener('focusout', () => {
  setTimeout(() => { if (pendingRefresh && !isEditing()) { pendingRefresh = false; refresh(); } }, 300);
});
window.addEventListener('hashchange', () => { pendingRefresh = false; });

/* ================= Mulai ================= */
const TAB_ICONS = { home: 'home', items: 'box', sell: 'receipt', orders: 'clipboard', more: 'menu' };
async function boot() {
  $$('.tabbar a').forEach(a => a.insertAdjacentHTML('afterbegin', ic(TAB_ICONS[a.dataset.tab])));
  $('#back').innerHTML = ic('back');
  if (!location.hash) history.replaceState(null, '', '#/');
  await Store.load();
  Store.syncShopping();
  if (Cloud.enabled) {
    let lastPhase = null;
    Store.onSave = () => Cloud.schedulePush();
    Cloud.onData = onRemoteData;
    Cloud.onChange = () => {
      if (Cloud.phase !== lastPhase) { lastPhase = Cloud.phase; render(); if (Cloud.phase === 'ready') Photos.flush(); }
      else updateSyncBadge();
    };
    window.addEventListener('online', () => Photos.flush());
    setInterval(() => Photos.flush(), 60000);
    render();
    Cloud.start();
  } else {
    render();
  }
}
const flushNow = () => { if (Store.data) Store.flush(); };
window.addEventListener('pagehide', flushNow);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushNow(); });
boot();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  // Versi baru aplikasi terpasang: muat ulang sekali agar langsung terpakai.
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloaded) return;
    reloaded = true;
    if (isEditing()) { toast('Versi baru tersedia — tutup & buka lagi aplikasinya'); return; }
    location.reload();
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
    .then(reg => {
      const check = () => reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
      setInterval(check, 30 * 60 * 1000);
    })
    .catch(() => {});
}
