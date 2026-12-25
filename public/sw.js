// Service Worker for The First Semester (LNJPIT Chapra) Study Platform
// Provides reliable offline caching for app shell pages, study routes, fonts, and KaTeX styling.
// Legacy cache key reference kept for safe cache migration: lnjpit-study-shell-v1

const CACHE_NAME = 'lnjpit-study-shell-v2';
const LEGACY_CACHE_NAMES = ['lnjpit-study-shell-v1'];

const APP_SHELL_URLS = [
  '/',
  '/study',
  '/midsem',
  '/endsem',
  '/practice',
  '/flashcards',
  '/schedule',
  '/manifest.webmanifest',
  '/logo.svg',
  '/logo.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(APP_SHELL_URLS).catch(() => {
        // Gracefully ignore missing optional dev paths during dev/offline install
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME && LEGACY_CACHE_NAMES.includes(cacheName)) {
              return caches.delete(cacheName);
            }
            if (cacheName !== CACHE_NAME && cacheName.startsWith('lnjpit-study-shell-')) {
              return caches.delete(cacheName);
            }
            return Promise.resolve();
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Never intercept non-GET requests or Chrome extensions
  if (request.method !== 'GET' || !url.protocol.startsWith('http')) {
    return;
  }

  // Strictly NEVER cache API routes, auth callbacks, or Supabase requests
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/auth/') ||
    url.hostname.includes('supabase.co')
  ) {
    return;
  }

  // 1. Stale-while-revalidate for external Google Fonts / font CDNs
  if (
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.hostname.includes('cdn.jsdelivr.net')
  ) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        const fetchPromise = fetch(request)
          .then((res) => {
            if (res && res.status === 200) {
              cache.put(request, res.clone());
            }
            return res;
          })
          .catch(() => cached);
        return cached || fetchPromise;
      })
    );
    return;
  }

  // 2. Cache-first for static Next.js bundles, CSS, images, and icons
  if (
    url.origin === self.location.origin &&
    (url.pathname.startsWith('/_next/static/') ||
      url.pathname.startsWith('/icons/') ||
      url.pathname.startsWith('/notes/') ||
      url.pathname === '/manifest.webmanifest' ||
      url.pathname === '/logo.svg' ||
      url.pathname === '/logo.png')
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((res) => {
          if (res && res.status === 200) {
            const resClone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, resClone));
          }
          return res;
        });
      })
    );
    return;
  }

  // 3. Network-first for HTML document navigation, caching cleanly per pathname
  if (request.mode === 'navigate' && url.origin === self.location.origin) {
    const cacheKey = url.pathname || '/';
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const resClone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, resClone));
          }
          return res;
        })
        .catch(async () => {
          const exactCached = await caches.match(cacheKey);
          if (exactCached) return exactCached;
          const fullUrlCached = await caches.match(request);
          if (fullUrlCached) return fullUrlCached;
          const shellCached = await caches.match('/');
          return shellCached || new Response('Offline — please reconnect to load this page.', { status: 503 });
        })
    );
    return;
  }

  // 4. Stale-while-revalidate for remaining same-origin GET assets
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const fetchPromise = fetch(request)
          .then((res) => {
            if (res && res.status === 200) {
              const resClone = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, resClone));
            }
            return res;
          })
          .catch(() => cached);
        return cached || fetchPromise;
      })
    );
  }
});
