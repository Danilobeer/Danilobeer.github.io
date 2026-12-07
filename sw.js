window.DPCORP_TOTAL_ASSETS = 31;
/* Portal DPCorp — Service Worker Offline-First v5.0 */
const CACHE_NAME = 'dpcorp-portal-v6';
const CORE_SHELL = [
  '/',
  '/index.html',
  '/app/',
  '/app/index.html',
  '/sobre.html',
  '/solucoes.html',
  '/status.html',
  '/contato.html',
  '/engenharia.html',
  '/privacidade.html',
  '/termos.html',
  '/admin/index.html',
  '/hub/index.html',
  '/hub/sentinel.html',
  '/modulos/escalaflow/index.html',
  '/modulos/escalaflow/logo.jpg',
  '/modulos/girosync/index.html',
  '/modulos/fiscal-margem/index.html',
  '/modulos/omnidesk/index.html',
  '/modulos/cloudcomm/index.html',
  '/modulos/brewlab/index.html',
  '/modulos/syncbridge/index.html',
  '/assets/css/main.css?v=2',
  '/assets/js/nav.js',
  '/assets/js/i18n.js',
  '/assets/js/portal-ux.js',
  '/assets/js/portal-dynamic-loader.js',
  '/assets/js/local-pin-lock.js',
  '/data/assets-public.json',
  '/data/assets-registry.json',
  '/manifest.webmanifest',
  '/assets/logo-mark.webp',
  '/icon-192.png',
  '/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isDocOrJson = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('.json') || url.pathname.endsWith('/');

  if (isDocOrJson) {
    /* Network-first com fallback para cache offline */
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match('/index.html')))
    );
    return;
  }

  /* Stale-while-revalidate para CSS, JS e imagens */
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
