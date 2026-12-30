/* 離線快取。第一次開啟時存下所有檔案，之後一律從手機讀取，不再向網站要資料。
   d5f3c5a0cd98 由 build.ps1 換成內容的雜湊值，內容有變，瀏覽器才會更新。 */
const CACHE='shoot-like-this-d5f3c5a0cd98';
const FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];

self.addEventListener('install',e=>e.waitUntil(
  caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))
));
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('shoot-like-this-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',e=>{
  const page=e.request.mode==='navigate';
  e.respondWith(caches.open(CACHE).then(c=>c.match(page?'./':e.request)).then(r=>r||(page?fetch(e.request):new Response('',{status:404}))));
});
