"use strict";

const scope = self.registration.scope;
const prefix = "carnet-francais:" + scope + "|";
const cacheName = prefix + "v3";
const assets = [
  "./", "./index.html", "./styles.css", "./app.js", "./paris.jpg",
  "./manifest.webmanifest", "./icons/apple-touch-icon.png", "./icons/icon-512.png"
].map(path => new URL(path, scope).href);
const core = new Set(assets);
const indexURL = new URL("index.html", scope).href;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(url => new Request(url, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

async function networkFirst(request, key) {
  let response;
  try {
    response = await fetch(request, { cache: "no-cache" });
  } catch {
    // Offline requests use the last successful copy.
  }
  if (response && response.ok) {
    try {
      const cache = await caches.open(cacheName);
      await cache.put(key, response.clone());
    } catch {
      // Keep the online page usable when storage is full.
    }
    return response;
  }
  if (response && response.status < 500) return response;
  return (await caches.match(key, { cacheName })) || response || Response.error();
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  url.search = "";
  if (!core.has(url.href)) return;
  // Both entry URLs must reopen the same revision after an online refresh.
  event.respondWith(networkFirst(request, url.href === scope ? indexURL : url.href));
});
