const name='hk-game-night-41e98cba558d', files=['./index.html','./flight.html','./mahjong.html','./party.html','./cards.html','./boards.html','./ludo.html','./riichi.html','./club.png','./manifest.webmanifest'];
self.addEventListener('install',ev=>ev.waitUntil((async()=>{
  const cache=await caches.open(name);
  await cache.addAll(files.map(f=>new Request(f,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('hk-game-night-')&&key!==name)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',ev=>{
  const target=new URL(ev.request.url),base=new URL(self.registration.scope);
  if(ev.request.method!=='GET'||target.origin!==base.origin||!target.pathname.startsWith(base.pathname))return;
  const key='./'+(target.pathname.slice(base.pathname.length)||'index.html');
  if(!files.includes(key))return;
  ev.respondWith((async()=>{
    const cache=await caches.open(name);
    return (await cache.match(key))||fetch(ev.request);
  })());
});
