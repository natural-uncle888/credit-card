const CACHE_NAME = 'payment-manager-v56-bill-workspace';
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app-v56.js",
  "./ui-v53.css",
  "./ui-v53.js",
  "./cloud.js",
  "./cloud.css",
  "./workspace-v55.css",
  "./bill-workspace-v56.css",
  "./bill-views-v56.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key.startsWith("payment-manager-") && key !== CACHE_NAME).map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  // Never serve cached identity, state, credentials or Google API responses.
  if (event.request.method !== "GET" || url.origin !== self.location.origin ||
      url.pathname.startsWith("/api/") || url.pathname.startsWith("/.netlify/functions/")) return;
  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).catch(() => caches.match("./index.html")));
    return;
  }
  event.respondWith(caches.open(CACHE_NAME).then(cache =>
    cache.match(event.request, { ignoreSearch: true }).then(cached => cached || fetch(event.request))
  ));
});


self.addEventListener("notificationclick", event => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || "./";

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(clientList => {
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && "focus" in client) {
          client.focus();
          return;
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
