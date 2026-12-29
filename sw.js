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
 const r=await fetch(file,{cache:"no-store",integrity:"sha256-Yh2/GZiuTNcSnqnRXvYz6wOg51fwoCY5fQnuaTE0zds="});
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
 const r=await fetch(file,{cache:"no-store",integrity:"sha256-ITJ1u5p/xntRlPTZDV/uDPrkWa+D1LHY/uTqU2j3LFI="});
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
 const r=await fetch(file,{cache:"no-store",integrity:"sha256-5q3OcoAAFTdZQwJr855r81ty7Eih9piSQCVctvmdNsk="});
 if(!r.ok)throw Error("Course update unavailable");
 await cache.put(file,r);
}
