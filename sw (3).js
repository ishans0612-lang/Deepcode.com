const CACHE="deepcode-v2",SHELL=["./"];
const CDN=["cdnjs.cloudflare.com","cdn.jsdelivr.net"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("deepcode-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
const save=(req,res)=>{if(res.ok||res.type==="opaque"){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res};
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
if(u.origin===location.origin)e.respondWith(fetch(r).then(res=>save(r,res)).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("./"))));
else if(CDN.includes(u.hostname))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>save(r,res))))});
