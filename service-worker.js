const CACHE_NAME = 'food-scanner-v1';
const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/assets/css/bootstrap.min.css',
    '/assets/css/style.css',
    '/assets/js/app.js',
    '/assets/js/api.js',
    '/assets/js/scanner.js',
    '/assets/js/ui.js',
    '/assets/js/storage.js',
    '/assets/js/utils.js',
    '/assets/libs/quagga.min.js',
    '/assets/libs/jsqr.min.js',
    '/assets/img/placeholder.png'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS_TO_CACHE))
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});
