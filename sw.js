/* Kernel Soft · app sin internet · versión 10.2 revisión 3 */
const C='ks-10.2.3';
const BASE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png','badge-96.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||/script\.google(usercontent)?\.com/.test(u.host))return;
 if(u.origin===location.origin){ /* la app: primero internet (para recibir actualizaciones), si no hay, la copia guardada */
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return}
 if(/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host)){ /* librerías: la copia guardada primero */
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n})))}});
self.addEventListener('notificationclick',e=>{e.notification.close();const g=(e.notification.data||{}).go;e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){if(g)c.postMessage({ksGo:g});return c.focus()}}return self.clients.openWindow(g?'./?go='+encodeURIComponent(JSON.stringify(g)):'./')}))});
