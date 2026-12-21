const C="findly-v4",F=["./","icon-192.png","manifest.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET")return;const u=new URL(r.url);if(u.origin!=location.origin)return;
 // The page itself: ask the network first (a cheap "has it changed?" check), so fixes and legal text reach people straight away.
 // If the network is slow (3 seconds) or offline, use the saved copy so the app still opens.
 if(r.mode=="navigate"||/\/(index\.html)?$/.test(u.pathname)||/config\.js$/.test(u.pathname)){
  const net=fetch(r,{cache:"no-cache"}).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x});
  e.respondWith(Promise.race([net,new Promise(res=>setTimeout(res,3000))]).then(x=>x||caches.match(r).then(m=>m||net)).catch(()=>caches.match(r).then(m=>m||caches.match("./"))));return}
 // Everything else: show the saved copy instantly, refresh it quietly.
 e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>{const n=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>m);return m||n})))});
