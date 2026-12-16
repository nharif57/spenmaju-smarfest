/**
 * Service Worker bersama — SPENMAJU SMARTFEST
 * Dipakai oleh admin.html, juri.html, peserta.html, dan index.html agar
 * masing-masing bisa di-"Install" sebagai aplikasi terpisah di iOS/Android/Windows.
 *
 * PENTING: file ini hanya meng-cache tampilan (HTML/JS/ikon) agar aplikasi tetap
 * bisa dibuka walau koneksi sempat putus. Data skor TIDAK lewat sini — itu selalu
 * ditangani langsung oleh Firebase SDK secara realtime begitu koneksi internet ada.
 */

const CACHE_NAME = 'smartfest-shell-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // biarkan Firebase/CDN/font eksternal apa adanya

  // Network-first: selalu coba versi terbaru dulu saat online,
  // baru jatuh ke cache kalau benar-benar tidak ada koneksi.
  event.respondWith(
    fetch(req)
      .then(res => {
        const resClone = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(req, resClone));
        return res;
      })
      .catch(() => caches.match(req))
  );
});
