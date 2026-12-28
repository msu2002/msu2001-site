const C='etemad-v2',F=['/etemad/','/etemad/plus.js','/etemad/save.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!F.includes(u.pathname))return;
e.respondWith(fetch(r).then(s=>{if(s.ok){const c=s.clone();caches.open(C).then(x=>x.put(u.pathname,c))}return s}).catch(()=>caches.match(u.pathname)))});
