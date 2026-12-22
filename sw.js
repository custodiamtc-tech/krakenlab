/* The offline copy. Every file of the site is kept in the browser at install; a page is answered from that copy
   and, when there is a connection, refreshed in the background. When this file changes (its CACHE name changes),
   every file is fetched again and the old copy is deleted. Only this site's own files are kept: links to other
   sites are left to the browser. */
const CACHE = "krakenlab-1.2";
const FILES = ["./", "css/base.css", "css/cellcount.css", "css/tools.css", "fonts/inter.woff2", "icons/krakenlab-192.png", "icons/krakenlab-512.png", "icons/krakenlab-maskable-512.png", "icons/krakenlab-touch-180.png", "icons/oct/black.png", "icons/oct/blue.png", "icons/oct/green.png", "icons/oct/purple.png", "icons/oct/red.png", "icons/oct/yellow.png", "index.html", "js/base.js", "js/cellcount.js", "js/content.js", "js/count.js", "js/data.js", "js/links.js", "js/offline.js", "js/protocols.js", "js/recipes.js", "js/sol.js", "js/solutions.js", "js/theme.js", "manifest.webmanifest", "tools/cellcount.html", "tools/links.html", "tools/protocols.html", "tools/recipes.html", "tools/solutions.html"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => /^(bench-tools|krakenlab)-/.test(k) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  const answer = caches.open(CACHE).then(c => c.match(req, { ignoreSearch: true }).then(hit => {
    const fresh = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
    e.waitUntil(fresh.catch(() => {}));
    return hit || fresh;
  }));
  e.respondWith(answer);
});
