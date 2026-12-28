const CACHE='warmnook-2027-1910a72df4';
const ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('warmnook-2027-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(caches.open(CACHE).then(async c=>{
const cached=await c.match(e.request,{ignoreSearch:true});
if(cached)return cached;
try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r;}
catch(err){if(e.request.mode==='navigate')return c.match('./index.html');throw err;}
}));});
