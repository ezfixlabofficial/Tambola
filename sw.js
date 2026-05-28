const CACHE_NAME = 'tambola-v1';
const FILES_TO_CACHE = [
  './tambola.html',
  './manifest.json',
  './icon.png'
];

// Install: cache all files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
});

// Fetch: serve from cache if offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
        .then(() => console.log('App ready for offline use!'))
        .catch((err) => console.log('Service Worker Failed', err));
    });
}