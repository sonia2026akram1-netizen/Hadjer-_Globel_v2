const CACHE_VERSION = "hadjer-mall-v6";
const IS_DEV_PREVIEW =
  self.location.hostname.startsWith("ais-dev-") ||
  self.location.hostname === "localhost" ||
  self.location.hostname === "127.0.0.1";
const SHELL_CACHE = `${CACHE_VERSION}-shell`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;
const IMAGE_CACHE = `${CACHE_VERSION}-images`;
const MAX_IMAGE_ENTRIES = 80;

const PRECACHE_URLS = [
  "/",
  "/offline.html",
  "/manifest.webmanifest",
  "/icon.svg",
  "/pwa-192x192.png",
  "/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  if (IS_DEV_PREVIEW) {
    event.waitUntil(self.skipWaiting());
    return;
  }
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((url) =>
            fetch(url, { cache: "no-cache" }).then((response) => {
              if (response.ok) return cache.put(url, response);
            }),
          ),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  if (IS_DEV_PREVIEW) {
    event.waitUntil(
      caches
        .keys()
        .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
        .then(() => self.registration.unregister()),
    );
    return;
  }
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== SHELL_CACHE && key !== RUNTIME_CACHE && key !== IMAGE_CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function trimCache(cacheName, maxItems) {
  caches.open(cacheName).then((cache) =>
    cache.keys().then((keys) => {
      if (keys.length <= maxItems) return;
      const toDelete = keys.slice(0, keys.length - maxItems);
      return Promise.all(toDelete.map((req) => cache.delete(req)));
    }),
  );
}

function isBypassPath(url, request) {
  if (url.searchParams.has("__ping") || request.headers.get("x-connectivity-check") === "1") {
    return true;
  }
  const path = url.pathname;
  return (
    path.startsWith("/admin") ||
    path.startsWith("/@") ||
    path.startsWith("/__") ||
    path.startsWith("/node_modules/") ||
    path.startsWith("/src/") ||
    path.startsWith("/_serverFn/") ||
    path.includes("virtual:") ||
    url.searchParams.has("tsr-split") ||
    url.searchParams.has("t") ||
    url.searchParams.has("v") ||
    /\.(?:tsx?|jsx?|mts|cts)$/.test(path)
  );
}

function isCacheableForType(request, response) {
  if (!response) return false;
  if (response.type === "opaque") return true;
  if (response.status !== 200) return false;
  const ct = (response.headers.get("content-type") || "").toLowerCase();
  if (
    (request.destination === "script" || request.destination === "style") &&
    ct.includes("text/html")
  ) {
    return false;
  }
  return true;
}

async function networkFirst(request, cacheName, { trim = false } = {}) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (isCacheableForType(request, response)) {
      cache.put(request, response.clone()).then(() => {
        if (trim) trimCache(cacheName, MAX_IMAGE_ENTRIES);
      });
    }
    return response;
  } catch {
    const cached = await cache.match(request);
    if (cached) return cached;
    return Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  if (IS_DEV_PREVIEW) return;
  const { request } = event;
  if (request.method !== "GET") return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  const isSameOrigin = url.origin === self.location.origin;
  if (isSameOrigin && isBypassPath(url, request)) return;

  // 1. Page navigations: Always fetch the latest version from the internet when available.
  // Use the cached copy ONLY when the network is actually disconnected/unreachable.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const ct = (response.headers.get("content-type") || "").toLowerCase();
          if (response && response.status === 200 && ct.includes("text/html")) {
            const copy = response.clone();
            caches.open(SHELL_CACHE).then((cache) => {
              cache.put(request, copy.clone());
              if (url.pathname === "/") {
                cache.put("/", copy);
              }
            });
          }
          return response;
        })
        .catch(async () => {
          const cachedExact = await caches.match(request);
          if (cachedExact) return cachedExact;
          const cachedHome = await caches.match("/");
          if (cachedHome) return cachedHome;
          const offlineFallback = await caches.match("/offline.html");
          return (
            offlineFallback ||
            new Response("Offline — please retry when your connection returns.", {
              status: 503,
              headers: { "Content-Type": "text/plain; charset=utf-8" },
            })
          );
        }),
    );
    return;
  }

  // 2. Google Fonts: Network-first, cache fallback only when offline.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(networkFirst(request, RUNTIME_CACHE));
    return;
  }

  // 3. Images (same-origin, /api/images/*, product photos): Network-first, cache fallback only when offline.
  if (
    request.destination === "image" ||
    (isSameOrigin && url.pathname.startsWith("/api/images/"))
  ) {
    event.respondWith(networkFirst(request, IMAGE_CACHE, { trim: true }));
    return;
  }

  // 4. Same-origin scripts, styles, fonts, assets, manifest: Network-first, cache fallback only when offline.
  if (
    isSameOrigin &&
    (request.destination === "script" ||
      request.destination === "style" ||
      request.destination === "font" ||
      url.pathname.startsWith("/assets/") ||
      url.pathname === "/manifest.webmanifest")
  ) {
    event.respondWith(networkFirst(request, RUNTIME_CACHE));
  }
});

self.addEventListener("push", (event) => {
  let data = { title: "هاجر مول العالمي", body: "لديك رسالة جديدة أو طلب شراء جديد", url: "/" };
  try {
    if (event.data) {
      data = { ...data, ...event.data.json() };
    }
  } catch {}

  const options = {
    body: data.body,
    icon: "/icon.svg",
    badge: "/icon.svg",
    dir: "rtl",
    data: { url: data.url || "/" },
  };

  event.waitUntil(self.registration.showNotification(data.title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || "/";

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url && "focus" in client) {
          client.focus();
          if (client.url !== targetUrl) {
            client.navigate(targetUrl);
          }
          return;
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    }),
  );
});
