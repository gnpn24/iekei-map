const CACHE_NAME = 'iekei-ramen-map-v4.3.3';
// APP_SHELL のクエリは index.html が実際に読み込むものと一致させること。
const APP_SHELL = [
  '/',
  '/manifest.json',
  '/shops-bootstrap.bin',
  '/map-discovery-v2.css?v=20261206-shared-map',
  '/map-discovery-v2.js?v=20261210-list-entry',
  '/ios-map-discovery.css?v=20261211-web-map-credit',
  '/ios-map-discovery.js?v=20261211-mobile-web-map-restored',
  '/photo-navigation.js?v=20261201-mode-guide'
];

// iPhone版Chromeでは古い起動ファイルを使わず、毎回ネットワークから読み込む。
const userAgent = self.navigator?.userAgent || '';
const isIPhoneChrome = /\biPhone\b/i.test(userAgent) && /\bCriOS\//i.test(userAgent);

self.addEventListener('install', event => {
  if (isIPhoneChrome) {
    event.waitUntil(self.skipWaiting());
    return;
  }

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

  if (isIPhoneChrome) {
    const isAppNavigation = event.request.mode === 'navigate' &&
      (/^\/(?:index\.html|iekei-ramen-app(?:\.html)?)?$/.test(url.pathname) ||
        /^\/(?:shops|users|posts)\/[^/]+\/?$/.test(url.pathname));
    const isStartupFile = /\.(?:js|css)$/.test(url.pathname) || url.pathname === '/shops-bootstrap.bin';
    if (isAppNavigation || isStartupFile) {
      event.respondWith(fetch(event.request, { cache: 'no-store' }));
      return;
    }
  }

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
