/* Service worker: aplikasi tetap bisa dibuka tanpa internet.
 * Strategi: ambil versi terbaru dari internet dulu (cek cepat ke server), dan jika
 * tidak ada sinyal / terlalu lama, pakai salinan yang tersimpan di HP.
 * Naikkan VERSION setiap ada perubahan file. */
const VERSION = '2026-12-20.5';
const CACHE = 'toko-bangunan-' + VERSION;
const ASSETS = [
  './', './index.html', './css/style.css', './js/firebase-config.js', './js/store.js', './js/cloud.js', './js/photos.js', './js/app.js',
  './vendor/firebase/firebase-app-compat.js', './vendor/firebase/firebase-auth-compat.js', './vendor/firebase/firebase-firestore-compat.js',
  './manifest.webmanifest', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png'
];
const NETWORK_TIMEOUT = 3500;

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const network = fetch(req, { cache: 'no-cache' }).then(res => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    });
    const timeout = new Promise(resolve => setTimeout(resolve, NETWORK_TIMEOUT, null));
    try {
      const res = await Promise.race([network, timeout]);
      if (res) return res;
    } catch (err) { /* tidak ada sinyal */ }
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    return network;
  })());
});
