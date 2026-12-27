const home=self.registration.scope;
const box='shell:'+home;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const res=await fetch(home+'index.html',{cache:'no-store'});
 if(!res.ok)throw Error('No shell');
 await (await caches.open(box)).put(home,res);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url);
 if(event.request.mode!=='navigate'||(u.origin+u.pathname!==home&&u.origin+u.pathname!==home+'index.html'))return;
 event.respondWith((async()=> (await (await caches.open(box)).match(home))||fetch(event.request))());
});
