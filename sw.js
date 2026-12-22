/* 푸시 알림 전용. 화면 파일은 저장하지 않아 항상 최신 앱이 열린다. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||'PCC 클리닉',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:'a'+(d.id||''),data:{tab:d.tab||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const tab=(e.notification.data||{}).tab||'';
  e.waitUntil((async()=>{const w=await self.clients.matchAll({type:'window',includeUncontrolled:true});const c=w.find(x=>x.url.startsWith(self.registration.scope));
    if(c){await c.focus();c.postMessage({go:tab});return}await self.clients.openWindow(self.registration.scope+'#go-'+encodeURIComponent(tab))})())});
