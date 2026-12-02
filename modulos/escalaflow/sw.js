const CACHE_NAME = 'escalaflow-commercial-v1.3';
const PRECACHE_URLS = [
  '/modulos/escalaflow/',
  '/modulos/escalaflow/index.html',
  '/modulos/escalaflow/manifest.webmanifest',
  '/modulos/escalaflow/logo.jpg'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Nunca intercepta autenticação Firebase / Firestore Zero-Trust
  if (
    url.hostname.includes('googleapis.com') ||
    url.hostname.includes('gstatic.com') ||
    url.hostname.includes('firebaseapp.com') ||
    url.hostname.includes('google.com')
  ) {
    return;
  }

  // Network-first para navegação/HTML garantindo sempre a última versão publicada
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/escalaflow') || url.pathname.endsWith('/escalaflow/')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('/modulos/escalaflow/index.html')))
    );
    return;
  }

  // Stale-while-revalidate para ativos estáticos (logo, manifest, fontes/ícones)
  event.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || net;
    })
  );
});
