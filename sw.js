const CACHE = 'willtreino-v8';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  // HTML sempre da rede (evita versao velha presa no iPhone); resto cache-first
  if (e.request.mode === 'navigate' || e.request.url.endsWith('.html') || e.request.url.endsWith('/')) {
    e.respondWith(fetch(e.request, {cache:'no-store'}).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(c => c || fetch(e.request).then(r => { const copy=r.clone(); caches.open(CACHE).then(cc=>cc.put(e.request,copy)); return r; })));
});
