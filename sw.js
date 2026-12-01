// Studio Coiffure - version 01/12/2026 08:10
const SHELL_CACHE='sc-shell-01/12/2026 08:10', CDN_CACHE='sc-cdn-v1';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL_CACHE).then(c=>c.addAll(SHELL)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL_CACHE&&k!==CDN_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return; const u=new URL(r.url);
  // l'appli elle-même : toujours la dernière version en ligne, sinon la copie en cache (hors connexion)
  if(u.origin===location.origin){ e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{const c=res.clone();caches.open(SHELL_CACHE).then(k=>k.put(r,c));return res;}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html')))); return; }
  // module d'analyse, polices, QR : gardés en cache (≈ 13 Mo téléchargés une seule fois)
  if(/(^|\.)cdn\.jsdelivr\.net$|^storage\.googleapis\.com$|^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{ if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(CDN_CACHE).then(k=>k.put(r,c));} return res; })));
  }
});
