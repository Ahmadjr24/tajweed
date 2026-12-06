// Adds the two security headers that let the browser use several CPU cores for the speech engine
// (GitHub Pages can't send them itself). Same idea as the open-source "coi-serviceworker".
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.cache==='only-if-cached'&&r.mode!=='same-origin')return;
  e.respondWith(fetch(r).then(res=>{
    if(res.status===0)return res;                       // opaque responses can't be changed
    const h=new Headers(res.headers);
    h.set('Cross-Origin-Embedder-Policy','require-corp');
    h.set('Cross-Origin-Opener-Policy','same-origin');
    if(new URL(r.url).origin!==self.location.origin&&!h.has('Cross-Origin-Resource-Policy'))h.set('Cross-Origin-Resource-Policy','cross-origin');
    return new Response(res.body,{status:res.status,statusText:res.statusText,headers:h});
  }));
});
