const CACHE='smart-notebook-v2';
const ASSETS=['./','./index.html','./css/style.css','./js/app.js','./js/db.js','./js/scanner.js','./js/draw.js','./js/voice.js','./manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  // Don't cache huge model files in SW (transformers uses its own cache). Let them go network.
  if(url.hostname.includes('huggingface.co')||url.hostname.includes('cdn.jsdelivr.net')) return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});
    return res;
  }).catch(()=>caches.match('./index.html'))));
});
