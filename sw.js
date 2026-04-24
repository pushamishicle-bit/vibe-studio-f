const CACHE_NAME = 'vibe-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.jpg'
];

// Instalación y guardado de archivos
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Vibe Cache: Guardando archivos para uso offline');
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// Activación y limpieza de caches viejos
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(keys.map(key => {
        if (key !== CACHE_NAME) return caches.delete(key);
      }));
    })
  );
});

// Estrategia Offline: Primero busca en cache, si no hay, va a internet
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => {
      return res || fetch(e.request);
    })
  );
});