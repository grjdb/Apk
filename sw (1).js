var C='scanner-v1';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 var u=new URL(e.request.url);if(u.origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){
  var c=r.clone();caches.open(C).then(function(k){k.put(e.request,c)});return r;
 }).catch(function(){
  return caches.match(e.request).then(function(m){return m||caches.match('./')});
 }));
});
