// Service worker: cache-first app shell with runtime caching + offline nav fallback.
const CACHE = "wcbilling-v20";
const ASSETS = [
  "/app", "/app/css/app.css", "/app/manifest.webmanifest",
  "/app/js/app.js", "/app/js/ui.js", "/app/js/lang.js", "/app/js/store.js", "/app/js/totals.js",
  "/app/js/products.js", "/app/js/builder.js", "/app/js/docs.js", "/app/js/pricelist.js",
  "/app/js/history.js", "/app/js/pdf.js",
  "/app/vendor/jspdf.umd.min.js", "/app/vendor/jspdf.plugin.autotable.min.js",
  "/app/vendor/fonts/HindVadodara-Regular.ttf", "/app/vendor/fonts/HindVadodara-SemiBold.ttf",
  "/app/icons/icon-maskable.svg",
  "/favicon.svg", "/assets/brand/logo-round.webp", "/assets/brand/logo-round.png",
];

self.addEventListener("install", e=>{
  e.waitUntil((async()=>{
    const cache = await caches.open(CACHE);
    // allSettled so a missing/optional file never breaks install
    await Promise.allSettled(ASSETS.map(u => cache.add(new Request(u, { cache: "reload" }))));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", e=>{
  e.waitUntil((async()=>{
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e=>{
  const req = e.request;
  if(req.method !== "GET") return;
  e.respondWith((async()=>{
    const cached = await caches.match(req);
    if(cached) return cached;
    try{
      // revalidate app files so an old browser-cached copy is never mixed in
      const isApp = new URL(req.url).pathname.startsWith("/app") && req.url.startsWith(self.location.origin);
      const res = await fetch(req, isApp ? { cache: "no-cache" } : undefined);
      if(res && res.status === 200 &&
         (req.url.startsWith(self.location.origin) || /jsdelivr|gstatic|googleapis/.test(req.url))){
        const cache = await caches.open(CACHE);
        cache.put(req, res.clone());
      }
      return res;
    }catch(err){
      if(req.mode === "navigate") return caches.match("/app");
      throw err;
    }
  })());
});
