self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>new Response('Hors connexion',{status:503})))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'TechClie',body:e.data?e.data.text():''}}
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const t=d.url||'app.html';if(cs.some(c=>c.visibilityState==='visible'&&c.url.indexOf(t)>-1))return;return self.registration.showNotification(d.title||'TechClie',{body:d.body||'',tag:d.tag||'techclie',renotify:true,icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'app.html'}})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'app.html',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const c=cs.find(x=>x.url.split('?')[0]===u);if(c)return c.focus();return self.clients.openWindow(u)}))});
self.addEventListener('message',e=>{if(e.data==='v'&&e.source)e.source.postMessage('push-v2')});
