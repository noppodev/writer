const CACHE_NAME = 'noppo-writer-v1';
const ASSETS = [
  './',
  './index.html',
  './assets/index-BKPIyFzp.js',
  'https://cdn.tailwindcss.com'
];

// インストール時にキャッシュ
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// オフライン時はキャッシュから返す
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});