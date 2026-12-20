var SHELL='pl300-shell-v1',IMG='pl300-img-v1';
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(SHELL).then(function(c){return c.addAll(['./','index.html','questions.json','manifest.webmanifest','icon-192.png']);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==SHELL&&k!==IMG;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(/\/img\//.test(r.url)){
    e.respondWith(caches.open(IMG).then(function(c){return c.match(r).then(function(m){return m||fetch(r).then(function(n){c.put(r,n.clone());return n;});});}));
  }else{
    e.respondWith(fetch(r).then(function(n){var cp=n.clone();caches.open(SHELL).then(function(c){c.put(r,cp);});return n;}).catch(function(){return caches.match(r);}));
  }
});
