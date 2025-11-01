const CACHE_NAME = 'fitness-primeiro-v1';
const RUNTIME_CACHE = 'fitness-primeiro-runtime-v1';
const urlsToCache = [
  '/',
  '/manifest.json',
  '/favicon.ico',
  '/student/dashboard',
  '/student/plan',
  '/student/progress',
  '/student/history',
  '/student/profile',
  '/trainer/dashboard',
  '/trainer/students',
  '/trainer/workouts',
  '/trainer/exercises',
  '/trainer/analytics',
];

self.addEventListener('install', event => {
  // Realiza a instalação do SW
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache aberto');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== 'GET') return;

  event.respondWith(
    caches.match(request).then(cachedResponse => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(request).then(response => {
        if (!response || response.status !== 200) {
          return response;
        }

        if (url.origin === location.origin) {
          const responseToCache = response.clone();
          caches.open(RUNTIME_CACHE).then(cache => {
            cache.put(request, responseToCache);
          });
        }

        return response;
      }).catch(() => {
        if (request.destination === 'document') {
          return caches.match('/');
        }
      });
    })
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME, RUNTIME_CACHE];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (!cacheWhitelist.includes(cacheName)) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});
