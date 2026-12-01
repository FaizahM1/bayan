const cacheName = "bayan";
const home = new URL("./", self.location.href);
const files = [
  "./",
  "index.html",
  "style.css",
  "script.js",
  "theme.js",
  "manifest.webmanifest",
  "icon.svg",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable.png",
  "apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(precache());
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (e) => {
  const request = e.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  e.respondWith(fresh(e, request));
});

async function precache() {
  const cache = await caches.open(cacheName);
  await Promise.all(files.map((file) => cache.add(new Request(file, { cache: "reload" })).catch(() => {})));
}

function keyFor(request) {
  const path = new URL(request.url).pathname;
  const isHome = path === home.pathname || path === `${home.pathname}index.html`;
  return request.mode === "navigate" && isHome ? home.href : request;
}

async function fresh(e, request) {
  const cache = await caches.open(cacheName);
  const key = keyFor(request);
  try {
    const response = await fetch(request);
    if (response.ok && response.type === "basic") e.waitUntil(cache.put(key, response.clone()));
    return response;
  } catch (error) {
    const cached = await cache.match(key, { ignoreSearch: true });
    if (cached) return cached;
    throw error;
  }
}
