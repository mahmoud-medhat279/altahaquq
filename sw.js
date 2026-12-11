var CACHE_NAME = "verification-app-v1";
var APP_FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./pwa/manifest.json",
  "./pwa/icon-192.png",
  "./pwa/icon-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE_NAME).then(function (cache) {
    return cache.addAll(APP_FILES);
  }));
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (cacheNames) {
    return Promise.all(cacheNames.map(function (cacheName) {
      if (cacheName !== CACHE_NAME) {
        return caches.delete(cacheName);
      }
    }));
  }));
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(event.request.mode === "navigate"
    ? fetch(event.request).catch(function () {
        return caches.match("./index.html");
      })
    : caches.match(event.request).then(function (cachedResponse) {
        return cachedResponse || fetch(event.request);
      }));
});
