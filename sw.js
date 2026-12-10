const CACHE = 'pandemic-v35';
const FILES = ['./', 'index.html', 'logica.js', 'mapa.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'fonts/barlow-condensed-600.woff2', 'fonts/barlow-condensed-700.woff2', 'fonts/ibm-plex-mono-500.woff2', 'fonts/ibm-plex-sans.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Red primero (para ver cambios), caché si no hay conexión. Se salta la caché HTTP
// del navegador para no mezclar archivos de versiones distintas.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      // El navegador no debe reutilizar la copia sin preguntar de nuevo al service worker.
      const h = new Headers(r.headers);
      h.set('Cache-Control', 'no-cache');
      return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
    }).catch(() => caches.match(e.request))
  );
});
