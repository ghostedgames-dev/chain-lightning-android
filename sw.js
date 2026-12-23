/* Chain Lightning: offline support. Change V when you upload a new version. */
const V='cl-v5';
const CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const page=e.request.mode==='navigate';
  const net=()=>(page?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r});
  const old=()=>caches.match(e.request,{ignoreSearch:page}).then(r=>r||(page?caches.match('index.html'):undefined));
  // the page itself: newest version when online, saved copy when offline or slow
  if(page)e.respondWith(Promise.race([net(),new Promise((_,j)=>setTimeout(j,4000))]).catch(()=>old().then(r=>r||net())));
  else e.respondWith(old().then(r=>r||net()).catch(()=>Response.error()));
});
