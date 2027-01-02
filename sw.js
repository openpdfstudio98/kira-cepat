// Kota Kilat: simpan fail supaya cepat dibuka dan boleh main tanpa internet
const V='kk-v105',AWAL=['/','/suara.js?v=8','/icon-192.png?v=4','https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.allSettled(AWAL.map(u=>c.add(u)))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok&&u.pathname==='/'){const k=r.clone();caches.open(V).then(c=>c.put('/',k))}return r}).catch(()=>caches.match('/')));return}
  if(u.origin===location.origin&&u.pathname!=='/sw.js'||u.hostname==='cdn.jsdelivr.net'||/^fonts[.](googleapis|gstatic)[.]com$/.test(u.hostname))e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(V).then(c=>c.put(q,k))}return r})))});
/* notification dari pelayan sendiri */
addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}e.waitUntil(registration.showNotification(String(d.t||'Kota Kilat'),{body:String(d.b||'Ada benda baru dalam game. Jom tengok!'),icon:'/icon-192.png?v=4',badge:'/lencana-96.png',tag:'kota-kilat',renotify:true,data:{u:d.u}}))});
addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data&&e.notification.data.u||'/',location.origin),t=u.origin===location.origin?u.href:location.origin+'/';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L)if('focus'in c)return c.focus();return clients.openWindow(t)}))});
addEventListener('pushsubscriptionchange',e=>{const P='https://kotakilat-server.opstudio.workers.dev/notis',o=e.oldSubscription;e.waitUntil((async()=>{if(!o)return;const s=e.newSubscription||await registration.pushManager.subscribe(o.options);await fetch(P,{method:'POST',body:JSON.stringify({sub:s.toJSON(),senyap:1})});await fetch(P+'/buang',{method:'POST',body:JSON.stringify({e:o.endpoint})})})())});
