const cacheName='frota-shell-3.7.6',home=new URL('./',self.location).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const r=await fetch(home,{cache:'reload'});
 if(!r.ok||!(await r.clone().text()).includes('Versão 3.7.6'))throw Error('Versão indisponível');
 await (await caches.open(cacheName)).put(home,r);
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('frota-shell-')&&k!==cacheName)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.mode!=='navigate'||![home,home+'index.html'].includes(r.url.split('?')[0]))return;
 e.respondWith((async()=>{
 const c=await caches.open(cacheName);
 try{
 const response=await fetch(r,{cache:'no-cache'});
 if(response.ok&&(await response.clone().text()).includes('Gestão de Frota · Versão')){await c.put(home,response.clone());return response}
 return await c.match(home)||response
 }catch{return await c.match(home)||Response.error()}
 })())
})
