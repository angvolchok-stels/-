const CACHE_NAME = 'tride-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/wallpaper.html',
  '/curtains.html',
  '/tablecloth.html',
  '/carpets.html',
  '/about.html',
  '/contacts.html',
  '/manifest.json',
  '/style.css',
  '/catalog.css',
  '/about.css',
  '/contacts.css',
  '/script.js',
  '/assets/images/favicon.png',
  '/assets/images/icon-192.png',
  '/assets/images/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});