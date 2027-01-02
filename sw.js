const home=self.registration.scope;
const box='shell:'+home;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const res=await fetch(home+'index.html',{cache:'no-store'});
 if(!res.ok)throw Error('No shell');
 await (await caches.open(box)).put(home,res);
 await refreshLinearNotes();
 await refreshMathNotes();
 await refreshCulture();
 await refreshZhitu();
 await refreshCRecite();
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url);
 if(event.request.mode!=='navigate'||(u.origin+u.pathname!==home&&u.origin+u.pathname!==home+'index.html'))return;
 event.respondWith((async()=> (await (await caches.open(box)).match(home))||fetch(event.request))());
});

// Update an existing offline copy only after the refreshed file passes integrity checks.
async function refreshLinearNotes(){
 const cache=await caches.open("study:"+new URL(home).pathname);
 const file=home+"4.bin";
 if(!await cache.match(file))return;
 const r=await fetch(file,{cache:"no-store",integrity:"sha256-N+9tDi/QX2ezP1AvNHdv/91MAR+NAi60csAoCz4KnMY="});
 if(!r.ok)throw Error("Course update unavailable");
 await cache.put(file,r);
}

async function refreshMathNotes(){
 const cache=await caches.open("study:"+new URL(home).pathname);
 const file=home+"5.bin";
 if(!await cache.match(file))return;
 const r=await fetch(file,{cache:"no-store",integrity:"sha256-ymDFAM4Y2MJoD0XqPbBvOqcO+wq+52oAZ1mukw32yNo="});
 if(!r.ok)throw Error("Course update unavailable");
 await cache.put(file,r);
}

async function refreshCulture(){
 const cache=await caches.open("study:"+new URL(home).pathname);
 const file=home+"2.bin";
 if(!await cache.match(file))return;
 const r=await fetch(file,{cache:"no-store",integrity:"sha256-JatpFdLjgYWkSsEty04v/vOBbEMEX3UfZckOdf74mtE="});
 if(!r.ok)throw Error("Course update unavailable");
 await cache.put(file,r);
}

async function refreshZhitu(){
 const cache=await caches.open("study:"+new URL(home).pathname);
 const file=home+"3.bin";
 if(!await cache.match(file))return;
 const r=await fetch(file,{cache:"no-store",integrity:"sha256-QUPKOLyH5E0RVPCoEvIiB/MrbMCvlO8pMMpUX5BiXn8="});
 if(!r.ok)throw Error("Course update unavailable");
 await cache.put(file,r);
}

async function refreshCRecite(){
 const cache=await caches.open("study:"+new URL(home).pathname);
 const file=home+"1.bin";
 if(!await cache.match(file))return;
 const r=await fetch(file,{cache:"no-store",integrity:"sha256-ivW0iBgAyjJz0Vb4jTq31M0+8UCiWxdUNKYronV15bc="});
 if(!r.ok)throw Error("Course update unavailable");
 await cache.put(file,r);
}
