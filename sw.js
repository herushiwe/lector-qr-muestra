const CACHE='lector-qr-prueba-v1';
const CORE=['./','./index.html','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE))));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET') return;
  event.respondWith(caches.match(event.request).then(cached=>{
    if(cached) return cached;
    return fetch(event.request).then(response=>{
      if(response.ok && (url.origin===self.location.origin || url.hostname==='cdn.jsdelivr.net')){
        const copy=response.clone(); caches.open(CACHE).then(c=>c.put(event.request,copy));
      }
      return response;
    }).catch(()=>cached);
  }));
});