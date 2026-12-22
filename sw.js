const CACHE = 'coco-finanzas-v5';
const ARCHIVOS = ['./', './index.html', './styles.css?v=5', './calculos.js?v=5', './app.js?v=5', './manifest.json',
  './logo.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS.map((a) => new Request(a, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('coco-finanzas-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
async function desdeCopia(req) {
  const c = await caches.open(CACHE);
  return (await c.match(req)) || (req.mode === 'navigate' ? c.match('./index.html') : undefined);
}
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    try {
      const r = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(() => no(new Error('lento')), 3000))]);
      if (!r.ok) return (await desdeCopia(req)) || r;
      const copia = r.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copia)));
      return r;
    } catch {
      return (await desdeCopia(req)) || new Response('Sin conexión', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
