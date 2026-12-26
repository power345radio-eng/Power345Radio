const CACHE = "power345radio-shell-v1";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (new URL(e.request.url).origin === self.location.origin && e.request.method === "GET") {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
  }
});
