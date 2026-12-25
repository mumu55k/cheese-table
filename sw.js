const tag='cheese-table-',version=tag+'58d7ca6e4ee6'
const root=self.registration.scope
const index=new URL('index.html',root).href
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(file=>new Request(new URL(file,root),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(tag)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(root))return
 event.respondWith((async()=>{
   const cache=await caches.open(version)
   const key=event.request.mode==='navigate'?index:event.request
   return await cache.match(key,{ignoreSearch:true})||fetch(event.request)
 })())
})