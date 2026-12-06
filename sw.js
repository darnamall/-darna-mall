const CACHE='darna-mall-v13-live-firestore-marketplace';
const ASSETS=['./','./index.html','./styles.css','./app.js','./firebase-auth.js','./Logodanrnamall.png','./Icondarnamall.png','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 for(const asset of ASSETS){
  try{const response=await fetch(new Request(asset,{cache:'reload'}));if(response.ok)await cache.put(asset,response)}catch(e){}
 }
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==location.origin)return;
 const key=request.mode==='navigate'?'./index.html':request;
 event.respondWith((async()=>{
  try{
   const response=await fetch(request,{cache:'no-store'});
   if(response.ok){const copy=response.clone();const cache=await caches.open(CACHE);await cache.put(key,copy)}
   return response;
  }catch(error){
   const cached=await caches.match(key);
   if(cached)return cached;
   if(request.mode==='navigate')return caches.match('./index.html');
   throw error;
  }
 })());
});