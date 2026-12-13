window.DPCORP_TOTAL_ASSETS = 31;
const CACHE_NAME = 'girosync-pwa-v205';
const OFFLINE_ASSETS = [
  '/modulos/girosync/',
  '/modulos/girosync/index.html',
  '/modulos/girosync/logo.webp',
  '/modulos/girosync/manifest.webmanifest',
  '/modulos/girosync/produtos/beb_101_pet2l.webp',
  '/modulos/girosync/produtos/beb_102_lata350.webp',
  '/modulos/girosync/produtos/per_201_iogurte.webp',
  '/modulos/girosync/produtos/per_202_queijo.webp',
  '/modulos/girosync/produtos/far_301_dipirona.webp',
  '/modulos/girosync/produtos/far_302_amoxicilina.webp',
  '/modulos/girosync/produtos/dep_401_arroz5kg.webp',
  '/modulos/girosync/produtos/dep_402_oleo900ml.webp',
  '/modulos/girosync/produtos/vitrine_produtos_ean.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(OFFLINE_ASSETS)).then(() => self.skipWaiting())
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
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) =>
      cached ||
      fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && event.request.url.includes('/modulos/girosync/')) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return resp;
      })
    )
  );
});
