const CACHE_NAME = 'ios-pwa-v10';
const ASSETS = [
  './', './index.html', './manifest.json', './tools/list.js',
  './tools/tasks/index.js', './tools/tasks/config.js', './tools/tasks/rules.js',
  './tools/tasks/recognize.js', './tools/tasks/labels.js',
  './tools/expense/index.js', './tools/food/index.js'
];
const tagged = ASSETS.filter(path => path === './tools/list.js' || path.startsWith('./tools/tasks/'));
ASSETS.push(...tagged.map(path => path + '?v=2.3.1'));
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
  const response = fetch(event.request, { cache: 'no-cache' }).then(res => {
    if (!res.ok) throw new Error('Failed to load app asset');
    return res;
  });
  event.waitUntil(response.then(async res => {
    const copy = res.clone();
    const cache = await caches.open(CACHE_NAME);
    await cache.put(event.request, copy);
  }).catch(() => {}));
  event.respondWith(response.catch(async () => (await caches.open(CACHE_NAME)).match(event.request)));
});
