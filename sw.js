// EMET offline cache, NETWORK FIRST (7 Dec: an old cached version kept showing on the iPhone). Falls back to cache offline.
// 9 Dec: fetch with cache:"no-cache" so Safari's own HTTP cache can't hand back an old index.html / avatar either.
const C = "emet-v0.6";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, same = new URL(r.url).origin === self.location.origin;
  if (r.method !== "GET") return;                                   // let the browser handle anything else
  e.respondWith(fetch(same ? new Request(r, {cache: "no-cache"}) : r).then(res => {
    if (res.ok && res.status === 200) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)).catch(() => {}); }
    return res;
  }).catch(() => caches.match(r)));
});
