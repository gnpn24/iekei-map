const CACHE_NAME = 'iekei-ramen-map-android-card-clearance-v1';
// APP_SHELL のクエリは index.html が実際に読み込むものと一致させること。
const APP_SHELL = [
  '/',
  '/manifest.json',
  '/shops-bootstrap.bin',
  '/map-discovery-v2.css?v=20261225-web-light',
  '/map-discovery-v2.js?v=20261210-list-entry',
  '/ios-map-discovery.css?v=20261226-android-card-clearance',
  '/ios-map-discovery.js?v=20261226-android-card-clearance',
  '/photo-navigation.js?v=20261201-mode-guide'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(
        names
          .filter(name => name.startsWith('iekei-ramen-map-') && name !== CACHE_NAME)
          .map(name => caches.delete(name))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // 地図タイルと外部APIはブラウザ本来の通信に任せる。
  if (url.origin !== self.location.origin) return;

  // HTML・JS・CSSは常にネットワークを優先し、オフライン時だけ保存済みを使う。
  // 古いJS/CSSと新しいHTMLが混ざるのを防ぐ。
  if (event.request.mode === 'navigate' || /\.(?:js|css)$/.test(url.pathname)) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request.mode === 'navigate' ? '/' : event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request.mode === 'navigate' ? '/' : event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
