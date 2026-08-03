// Service worker: cache-first app shell with runtime caching + offline nav fallback.
const CACHE = "wcbilling-v5";
const ASSETS = [
  "./", "./index.html", "./css/app.css", "./manifest.webmanifest",
  "./js/app.js", "./js/ui.js", "./js/store.js", "./js/totals.js",
  "./js/products.js", "./js/builder.js", "./js/docs.js", "./js/pricelist.js",
  "./js/history.js", "./js/pdf.js",
  "./vendor/jspdf.umd.min.js", "./vendor/jspdf.plugin.autotable.min.js",
  "./vendor/fonts/HindVadodara-Regular.ttf", "./vendor/fonts/HindVadodara-SemiBold.ttf",
  "./icons/icon-maskable.svg",
  "../favicon.svg", "../assets/brand/logo.webp", "../assets/brand/logo.png",
];

self.addEventListener("install", e=>{
  e.waitUntil((async()=>{
    const cache = await caches.open(CACHE);
    // allSettled so a missing/optional file never breaks install
    await Promise.allSettled(ASSETS.map(u => cache.add(u)));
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
      const res = await fetch(req);
      if(res && res.status === 200 &&
         (req.url.startsWith(self.location.origin) || /jsdelivr|gstatic|googleapis/.test(req.url))){
        const cache = await caches.open(CACHE);
        cache.put(req, res.clone());
      }
      return res;
    }catch(err){
      if(req.mode === "navigate") return caches.match("./index.html");
      throw err;
    }
  })());
});
