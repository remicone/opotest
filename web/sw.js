// Guarda la app en el móvil para que funcione sin conexión. El banco de preguntas se pide primero a la red (para recibir preguntas nuevas).
const CACHE = 'opotest-v34';
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'icono-180.png', 'icono-192.png', 'icono-512.png', 'datos/banco.json', 'recordatorio.ics'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const red = () => fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; });
  const url = new URL(e.request.url);
  if (url.pathname.endsWith('banco.json') || url.pathname.endsWith('/') || url.pathname.endsWith('index.html')) e.respondWith(red().catch(() => caches.match(e.request, { ignoreSearch: true })));
  else e.respondWith(caches.match(e.request).then(r => r || red()));
});
