importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
const CACHE='darna-mall-v93-marketplace-single-start-20270101';
const firebaseConfig={apiKey:'AIzaSyDIHgC-_8-nVOqekm_fiJ2oAgFlZVWhXM0',authDomain:'darna-mall-216.firebaseapp.com',projectId:'darna-mall-216',storageBucket:'darna-mall-216.firebasestorage.app',messagingSenderId:'1097719045754',appId:'1:1097719045754:web:8ea04cb5154f149743e5c3'};
if(!firebase.apps.length)firebase.initializeApp(firebaseConfig);
const firebaseMessaging=firebase.messaging();
firebaseMessaging.onBackgroundMessage(payload=>{
 const title=payload.data?.title||payload.notification?.title||'DARNA MALL';
 const options={body:payload.data?.body||payload.notification?.body||'',icon:'./Icondarnamall-192.png',badge:'./Icondarnamall-192.png',data:payload.data||{}};
 return self.registration.showNotification(title,options);
});
self.addEventListener('notificationclick',event=>{event.notification.close();const target=event.notification.data?.link||'./';event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const client of list){if('focus'in client)return client.focus()}return clients.openWindow(target)}));});
const ASSETS=['./','./index.html','./styles.css','./app.js','./firebase-auth.js','./live.js','./home-enhance.js','./Logodanrnamall.webp','./Icondarnamall-192.png','./Icondarnamall-512.png','./manifest.webmanifest','./darna-mall-top-banner.gif'];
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
 const networkFirst=request.mode==='navigate'||request.destination==='script'||request.destination==='style'||/\.(html|js|css)$/i.test(url.pathname);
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