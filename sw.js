// Интернет бор пайтда янги нусхани олади; йўқ бўлса ёки 3 сонияда жавоб келмаса, сақланганини очади
const C = "schyotlar-1", FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("schyotlar-") && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const saved = () => caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }));
  const net = fetch(e.request).then(async r => { if (r.ok) { const k = r.clone(); await (await caches.open(C)).put(e.request, k); } return r; });
  e.waitUntil(net.catch(() => {}));
  const slow = new Promise(ok => setTimeout(ok, 3000)).then(saved).then(r => r || net);
  e.respondWith(Promise.race([net, slow]).catch(() => saved().then(r => r || Response.error())));
});
