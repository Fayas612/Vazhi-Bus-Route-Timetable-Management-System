const CACHE='vazhi-static-v11';
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(['/app.css','/app.js','/theme.css','/theme.js','/i18n.js','/account-languages.js','/route-map.js','/images/vazhi-logo-ai.png','/icon.svg','/offline.html'])));self.skipWaiting();});
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin)return;
 if(event.request.mode==='navigate'){event.respondWith(fetch(event.request).catch(()=>caches.match('/offline.html')));return;}
 // Never cache authenticated responses or timetable data.
 if(['/app.css','/app.js','/theme.css','/theme.js','/i18n.js','/account-languages.js','/route-map.js','/images/vazhi-logo-ai.png','/icon.svg'].includes(url.pathname))event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)));
});
