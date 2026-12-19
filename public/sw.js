// LNJPIT Semester I Study Notebook Service Worker
// Versioned cache name for study shell
const CACHE_NAME = 'lnjpit-study-shell-v1';
const FONT_CACHE_NAME = 'lnjpit-fonts-v1';

const APP_SHELL_URLS = [
  '/',
  '/manifest.webmanifest',
  '/icons/icon.svg',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
];

// Message: listen for SKIP_WAITING from update notification
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Install: pre-cache app shell assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(APP_SHELL_URLS);
    })
  );
});

// Activate: clean up outdated caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME && key !== FONT_CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch: intercept requests for offline caching
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // 1. Bypass all server API routes
  if (url.pathname.startsWith('/api/')) {
    return;
  }

  // 2. Cache Google Fonts (Caveat font stylesheet & woff2 font files)
  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONT_CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            // Fetch in background to update cache (stale-while-revalidate)
            fetch(event.request)
              .then((networkResponse) => {
                if (networkResponse.status === 200) {
                  cache.put(event.request, networkResponse.clone());
                }
              })
              .catch(() => {});
            return cachedResponse;
          }
          return fetch(event.request).then((networkResponse) => {
            if (networkResponse.status === 200) {
              cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          });
        });
      })
    );
    return;
  }

  // 3. Static Next.js assets (_next/static/...)
  // Cache-first only for content-hashed production chunks; network-first for unhashed dev bundles.
  if (url.pathname.startsWith('/_next/static/')) {
    const isHashedProdAsset = /[.-][0-9a-f]{8,}\./i.test(url.pathname);
    if (!isHashedProdAsset) {
      event.respondWith(fetch(event.request));
      return;
    }
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          return fetch(event.request).then((networkResponse) => {
            if (networkResponse.status === 200) {
              cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          });
        });
      })
    );
    return;
  }

  // 4. HTML Navigation Requests (Network First, fallback to cached App Shell)
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse.status === 200) {
            const resClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put('/', resClone);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          return caches.match('/').then((cached) => {
            if (cached) return cached;
            return new Response('Offline: App shell cached. Please reload when online.', {
              headers: { 'Content-Type': 'text/plain' },
            });
          });
        })
    );
    return;
  }

  // 5. Default fallback for same-origin assets
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        return (
          cachedResponse ||
          fetch(event.request).then((networkResponse) => {
            if (networkResponse.status === 200 && event.request.method === 'GET') {
              const resClone = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, resClone);
              });
            }
            return networkResponse;
          })
        );
      })
    );
  }
});
