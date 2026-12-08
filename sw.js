const CACHE='darna-mall-v29-optimized-media';
const ASSETS=['./','./index.html','./styles.css','./app.js','./firebase-auth.js','./Logodanrnamall.png','./Logodanrnamall.webp','./Icondarnamall.png','./Icondarnamall-192.png','./Icondarnamall-512.png','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await Promise.all(ASSETS.map(async asset=>{try{const response=await fetch(new Request(asset,{cache:'reload'}));if(response.ok)await cache.put(asset,response)}catch(error){}}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 const imageRequest=request.destination==='image'||/\.(png|jpe?g|webp|gif|avif|svg)$/i.test(url.pathname);
 const fontRequest=request.destination==='font'||/fonts\.(googleapis|gstatic)\.com$/i.test(url.hostname);
 if(imageRequest||fontRequest){
  const cachePromise=caches.open(CACHE);
  const refresh=cachePromise.then(cache=>fetch(request).then(response=>{if(response.ok||response.type==='opaque')cache.put(request,response.clone());return response}));
  event.waitUntil(refresh.then(()=>undefined).catch(()=>undefined));
  event.respondWith(cachePromise.then(cache=>cache.match(request)).then(cached=>cached||refresh).catch(()=>Response.error()));
  return;
 }
 if(url.origin!==location.origin)return;
 const networkFirst=request.mode==='navigate'||request.destination==='script'||/\.(html|js)$/i.test(url.pathname);
 if(networkFirst){
  const key=request.mode==='navigate'?'./index.html':request;
  event.respondWith((async()=>{
   try{const response=await fetch(request,{cache:'no-store'});if(response.ok){const cache=await caches.open(CACHE);await cache.put(key,response.clone())}return response}
   catch(error){const cached=await caches.match(key);if(cached)return cached;if(request.mode==='navigate')return caches.match('./index.html');throw error}
  })());
  return;
 }
 event.respondWith((async()=>{const cached=await caches.match(request);if(cached)return cached;const response=await fetch(request);if(response.ok){const cache=await caches.open(CACHE);cache.put(request,response.clone())}return response})());
});