/* MIKAERAS panel — shows the order notifications on the owner's phone. No caching, no fetch handling. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={b:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.t||'MIKAERAS',{body:d.b||'',tag:d.tag||undefined,renotify:!!d.tag,icon:'apple-touch-icon.png',badge:'favicon.png',lang:'el',data:{n:d.n||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const n=e.notification.data&&e.notification.data.n;const u=self.registration.scope+'admin.html'+(n?'#o='+n:'');
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{const c=L.find(x=>x.url.includes('admin.html'));if(c){return c.focus().then(w=>n&&w&&w.navigate?w.navigate(u):w).catch(()=>self.clients.openWindow(u))}return self.clients.openWindow(u)}))});
