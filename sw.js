var C='tilerush-v21';
var A=['./','index.html','bg.jpg','t1.webp','t2.webp','t3.webp','t4.webp','t5.webp','t6.webp','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(A);}).catch(function(){}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(n){if(n!==C)return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var req=e.request; if(req.method!=='GET')return;
  var u=req.url.replace(/[?#].*$/,'');
  var isDoc=(req.mode==='navigate')||/\.html$/.test(u)||/\/$/.test(u);
  if(isDoc){
    e.respondWith(fetch(req,{cache:'no-store'}).then(function(res){
      var cp=res.clone(); caches.open(C).then(function(c){c.put('index.html',cp);});
      return res;
    }).catch(function(){return caches.match('index.html');}));
    return;
  }
  e.respondWith(caches.match(req).then(function(r){return r||fetch(req).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put(req,cp);});return res;});}));
});
