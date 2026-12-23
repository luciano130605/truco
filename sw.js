// Guarda la página para que ande sin internet. Primero intenta la red para tener la última versión.
const CACHE = "truco-v4";
const FILES = ["/", "/manifest.webmanifest", "/icon.svg", "/icon-192.png", "/icon-180.png", "/icon-512.png", "/icon-maskable-512.png", "/cartas/", "/cantos/", "/cartas/img/dorso.webp",
  ...["espada", "basto", "oro", "copa"].flatMap(p => [1, 2, 3, 4, 5, 6, 7, 10, 11, 12].map(n => `/cartas/img/${n}-${p}.webp`))];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(m => m || caches.match("/"))));
});
