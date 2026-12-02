/// <reference lib="webworker" />
/**
 * Service worker (compiled to /sw.js by src/pages/sw.js.ts at build time).
 *  - Precaches the app shell and the offline page.
 *  - Cache-first for hashed static assets (/_astro/), gallery images, icons and Unsplash photos.
 *  - Stale-while-revalidate for pages, with /offline/ as the fallback when there is no copy.
 *  - Never touches form submissions or other origins' APIs.
 */
const sw = self as unknown as ServiceWorkerGlobalScope;
declare const __VERSION__: string;
declare const __PRECACHE__: string[];

const STATIC = `static-${__VERSION__}`;
const PAGES = `pages-${__VERSION__}`;
const IMAGES = "images-v1";
const MAX_IMAGES = 80;

sw.addEventListener("install", (event) => {
  event.waitUntil(caches.open(STATIC).then((c) => c.addAll(__PRECACHE__)).then(() => sw.skipWaiting()));
});

sw.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => ![STATIC, PAGES, IMAGES].includes(k)).map((k) => caches.delete(k))))
      .then(() => sw.clients.claim()),
  );
});

async function trim(cacheName: string, max: number): Promise<void> {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (const k of keys.slice(0, Math.max(0, keys.length - max))) await cache.delete(k);
}

async function cacheFirst(req: Request, cacheName: string, limit?: number): Promise<Response> {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok || res.type === "opaque") {
      await cache.put(req, res.clone());
      if (limit) void trim(cacheName, limit);
    }
    return res;
  } catch {
    return hit ?? Response.error();
  }
}

async function staleWhileRevalidate(event: FetchEvent): Promise<Response> {
  const req = event.request;
  const cache = await caches.open(PAGES);
  const cached = await cache.match(req, { ignoreSearch: true });
  const network = fetch(req)
    .then(async (res) => {
      if (res.ok) await cache.put(req, res.clone());
      return res;
    })
    .catch(() => undefined);
  if (cached) {
    event.waitUntil(network);
    return cached;
  }
  const res = await network;
  if (res) return res;
  return (await caches.match("/offline/")) ?? new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain" } });
}

sw.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === "https://images.unsplash.com") {
    event.respondWith(cacheFirst(req, IMAGES, MAX_IMAGES));
    return;
  }
  if (url.origin !== sw.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(staleWhileRevalidate(event));
    return;
  }
  if (url.pathname.startsWith("/_astro/") || url.pathname.startsWith("/icons/") || url.pathname.startsWith("/img/") || url.pathname.startsWith("/logos/")) {
    event.respondWith(cacheFirst(req, STATIC));
    return;
  }
  if (url.pathname.startsWith("/gallery/")) {
    event.respondWith(cacheFirst(req, IMAGES, MAX_IMAGES));
  }
});

export {};
