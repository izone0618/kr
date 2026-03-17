const cacheName = 'kr-pay-v1';
const assets = [
  './',
  './index.html',
  './manifest.json'
];

// 安裝 Service Worker 並緩存檔案
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => {
      console.log('Caching assets');
      return cache.addAll(assets);
    })
  );
});

// 當冇網絡時，從緩存讀取檔案
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => {
      return res || fetch(e.request);
    })
  );
});