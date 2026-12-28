/* 先連網路拿最新版，沒有網路時用上次存下來的。改版時：這裡的 C 換名字，index.html 裡的 ?v= 也要加一 */
const C='midnight-school-13';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','style.css','engine.js','rooms/midnight.js','rooms/news.js','rooms/food.js','rooms/list.js','icon-192.png','assets/rich.webp','assets/kid.webp','assets/jiang.webp','assets/cover.webp'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const own=e.request.url.startsWith(self.location.origin);e.respondWith((own?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
