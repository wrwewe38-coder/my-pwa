const CACHE_NAME = 'ios-pwa-v9';
const ASSETS = [
  './', './index.html', './manifest.json', './tools/list.js',
  './tools/tasks/index.js', './tools/tasks/config.js', './tools/tasks/rules.js',
  './tools/tasks/recognize.js', './tools/tasks/labels.js',
  './tools/expense/index.js', './tools/food/index.js'
];
const urls = new Set(ASSETS.map(path => new URL(path, self.location.href).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(ASSETS.map(path => new Request(new URL(path, self.location.href), { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(k => /^ios-pwa-v\d+$/.test(k) && k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !urls.has(event.request.url)) return;
  const response = fetch(event.request, { cache: 'no-cache' });
  event.waitUntil(response.then(async res => {
    if (!res.ok) return;
    const copy = res.clone();
    const cache = await caches.open(CACHE_NAME);
    await cache.put(event.request, copy);
  }).catch(() => {}));
  event.respondWith(response.catch(() => caches.match(event.request)));
});
