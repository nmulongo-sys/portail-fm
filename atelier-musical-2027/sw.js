/* Atelier musical : cache par version et par scope ; aucune requête Supabase mise en cache. */
const PREFIX='atelier-musical-2027:'+self.registration.scope+':';
const CACHE=PREFIX+'v16.10-affichage-20270101';
const FILES=["index.html", "pratique.js", "discoveries-2027.js", "manifest.webmanifest", "icons/icon-192.svg", "icons/icon-512.svg", "icons/icon-maskable.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable.png"];
const ROOT=new URL('./',self.registration.scope);
const INDEX=new URL('index.html',ROOT).href;
const ASSETS=new Set(FILES.map(f=>new URL(f,ROOT).href));
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll([...ASSETS].map(url=>new Request(url,{cache:'reload'})));
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
 })());
});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')event.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||req.headers.has('authorization'))return;
 let url;try{url=new URL(req.url);}catch{return;}
 if(url.origin!==ROOT.origin)return;
 const page=req.mode==='navigate'&&(url.pathname===ROOT.pathname||url.pathname===new URL(INDEX).pathname);
 const asset=ASSETS.has(url.href);
 if(!page&&!asset)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const known=page?INDEX:url.href;
  return (await cache.match(known))||fetch(req);
 })());
});
