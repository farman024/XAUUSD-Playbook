// XAU Playbook - SW v2
const CACHE='xau-playbook-v4';
const PRECACHE=['./','./index.html','./xauplaybook.html','./manifest.json','./icon.svg'];
self.addEventListener('install', e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PRECACHE).catch(()=>{})).then(()=>self.skipWaiting())); });
self.addEventListener('activate', e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('xau-playbook-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET') return;
  if(url.hostname.includes('googleapis.com')||url.hostname.includes('gstatic.com')||url.hostname.includes('cdnjs.cloudflare.com')) return;
  if(url.protocol==='chrome-extension:') return;
  const isNav=e.request.mode==='navigate';
  e.respondWith(isNav ? fetch(e.request).then(r=>{ if(r&&r.ok){ const c=r.clone(); caches.open(CACHE).then(x=>x.put(e.request,c).catch(()=>{})); } return r; }).catch(()=>caches.match(e.request).then(x=>x||caches.match('./xauplaybook.html'))) : caches.match(e.request).then(cached=>{ const net=fetch(e.request).then(r=>{ if(r&&r.ok){ const c=r.clone(); caches.open(CACHE).then(x=>x.put(e.request,c).catch(()=>{})); } return r; }).catch(()=>cached); return cached||net; }));
});
