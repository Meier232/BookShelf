const CACHE="bookshelf-v2";
const SHELL=['./', 'index.html', 'fonts.css', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'fonts/press-start-2p-latin-400-normal.woff2', 'fonts/vt323-latin-400-normal.woff2', 'fonts/silkscreen-latin-400-normal.woff2', 'fonts/silkscreen-latin-700-normal.woff2', 'fonts/pixelify-sans-latin-400-normal.woff2', 'fonts/pixelify-sans-latin-700-normal.woff2', 'fonts/jersey-10-latin-400-normal.woff2', 'fonts/tiny5-latin-400-normal.woff2', 'fonts/tiny5-latin-700-normal.woff2'];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match("index.html"))));
});
