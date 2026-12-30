// keeps only this page and its icons so it opens fast; lists always come live from the server. Caches of other apps on this address are left alone
var C='rep-shell-v1',SHELL=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(SHELL)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('rep-shell-')===0&&k!==C}).map(function(k){return caches.delete(k)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  var nav=e.request.mode==='navigate',key=nav?'./':e.request;
  var net=fetch(e.request).then(function(r){if(r.ok){var cp=r.clone();caches.open(C).then(function(c){c.put(key,cp)})}return r});
  var kept=function(){return caches.open(C).then(function(c){return c.match(key)})};
  e.respondWith(Promise.race([net,new Promise(function(res){setTimeout(function(){kept().then(function(r){if(r)res(r)})},4000)})]).catch(function(){return kept().then(function(r){return r||Response.error()})}))});
