// Kota Kilat: simpan fail supaya cepat dibuka dan boleh main tanpa internet
const V='kk-v70',AWAL=['/','/suara.js?v=8','/icon-192.png?v=4','https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.allSettled(AWAL.map(u=>c.add(u)))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/'){const k=r.clone();caches.open(V).then(c=>c.put('/',k))}return r}).catch(()=>caches.match('/')));return}
  if(u.origin===location.origin&&u.pathname!=='/sw.js'||u.hostname==='cdn.jsdelivr.net'||/^fonts[.](googleapis|gstatic)[.]com$/.test(u.hostname))e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(V).then(c=>c.put(q,k))}return r})))});
