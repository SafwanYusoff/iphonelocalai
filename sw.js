// Keeps the page and libraries for offline use. Model files are cached by the libraries.
const C='pocket-voice-v2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html']))));
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&u.hostname!=='cdn.jsdelivr.net'))return;
  const save=res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(e.request,copy));}return res;};
  // Your own files: newest first, saved copy when offline. Libraries: saved copy first.
  e.respondWith(u.origin===location.origin
    ?fetch(e.request,{cache:'no-cache'}).then(save).catch(()=>caches.match(e.request))
    :caches.match(e.request).then(hit=>hit||fetch(e.request).then(save)));
});
