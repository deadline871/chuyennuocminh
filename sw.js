/* Lưu sẵn truyện để đọc khi mất mạng. Có mạng thì luôn lấy bản mới nhất. */
const KHO='cnm-1',TEP=["./", "truyen2.js", "manifest.webmanifest", "icon-192.png", "fonts/baloo-2-latin-600-normal.woff2", "fonts/baloo-2-latin-700-normal.woff2", "fonts/baloo-2-vietnamese-600-normal.woff2", "fonts/baloo-2-vietnamese-700-normal.woff2", "fonts/be-vietnam-pro-latin-400-normal.woff2", "fonts/be-vietnam-pro-latin-600-normal.woff2", "fonts/be-vietnam-pro-vietnamese-400-normal.woff2", "fonts/be-vietnam-pro-vietnamese-600-normal.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(KHO).then(c=>c.addAll(TEP)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==KHO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const b=r.clone();e.waitUntil(caches.open(KHO).then(c=>c.put(e.request,b)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
