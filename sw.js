/* ATLYS — service worker leve
   - Páginas (HTML), CSS e JS: rede primeiro; o cache só entra se a rede falhar.
     Assim o visitante sempre recebe a versão publicada mais recente.
   - Imagens e fontes do próprio site: usa o cache e atualiza em segundo plano.
   - Nada de outros domínios (WhatsApp, Google, APIs) passa pelo cache.
   Para forçar limpeza total numa publicação futura, mude a VERSAO abaixo. */
const VERSAO='atlys-2026-12-07';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==self.location.origin)return;
  if(u.pathname.endsWith('/sw.js')||u.pathname.startsWith('/health'))return;
  const isPage=r.mode==='navigate'||(r.headers.get('accept')||'').includes('text/html');
  const isCode=/\.(css|js|webmanifest)$/.test(u.pathname);
  if(isPage||isCode){
    e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(VERSAO).then(ca=>ca.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||(isPage?caches.match('/index.html'):Response.error()))));
    return;
  }
  if(/\.(png|jpe?g|webp|svg|ico|woff2?)$/.test(u.pathname)){
    e.respondWith(caches.open(VERSAO).then(ca=>ca.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok)ca.put(r,res.clone());return res}).catch(()=>m);return m||net})));
  }
});
