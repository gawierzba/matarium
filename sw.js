/* MATARIUM PWA: full version snapshot; update version whenever static content changes. */
'use strict';
const VERSION='1.18.5', BASE=new URL(self.registration.scope), PREFIX='matarium-static:'+BASE.href+':', CACHE=PREFIX+VERSION;
const PAGES=["pokrycie","zakres","solids3","geometria2","statistica2","polynomia2","fractio2","scriptum2","argumenta","mensura","scriptum","analytica","practica","solids2","constructio","polynomia","","liczby","ulamki","potegi","procenty","algebra","geometria","pitagoras","bryly","wspolrzedne","statystyka","strategia","logika","diagnostyka","egzamin","symulator","tutor","karty-pracy","moja-sciezka","aplikacja","rzymskie","jednostki"];
const FILES=["pokrycie/index.html","pokrycie/progress.js","assets/coverage-progress.js","assets/paper-tasks.js","zakres/index.html","zakres/coverage.js","assets/curriculum-2027.js","solids3/index.html","solids3/solids3.js","assets/solids3-engine.js","geometria2/index.html","geometria2/geometria2.js","assets/geometria2-engine.js","statistica2/index.html","statistica2/statistica2.js","assets/statistica2-engine.js","polynomia2/index.html","polynomia2/polynomia2.js","assets/polynomia2-engine.js","fractio2/index.html","fractio2/fractio2.js","assets/fractio2-engine.js","scriptum2/index.html","scriptum2/scriptum2.js","assets/scriptum2-engine.js","argumenta/index.html","argumenta/argumenta.js","assets/argumenta-engine.js","mensura/index.html","mensura/mensura.js","assets/mensura-engine.js","scriptum/index.html","scriptum/scriptum.js","assets/scriptum-engine.js","analytica/index.html","analytica/analytica.js","assets/analytica-engine.js","practica/index.html","practica/practica.js","assets/practica-engine.js","solids2/index.html","solids2/solids2.js","assets/solids2-engine.js","constructio/index.html","constructio/constructio.js","assets/constructio-engine.js","polynomia/index.html","polynomia/polynomia.js","assets/polynomia-engine.js","index.html","liczby/index.html","ulamki/index.html","potegi/index.html","procenty/index.html","algebra/index.html","geometria/index.html","pitagoras/index.html","bryly/index.html","wspolrzedne/index.html","statystyka/index.html","strategia/index.html","logika/index.html","diagnostyka/index.html","egzamin/index.html","symulator/index.html","tutor/index.html","karty-pracy/index.html","moja-sciezka/index.html","aplikacja/index.html","assets/base.css","assets/core.js","assets/algebra-engine.js","assets/solid-engine.js","assets/strategy-engine.js","assets/logic-engine.js","assets/diagnostics.js","assets/simulator.js","assets/tutor-engine.js","assets/worksheets.js","assets/pwa.js","assets/backup.js","assets/icon-192.png","assets/icon-512.png","assets/icon-maskable.png","liczby/numbers.js","ulamki/fractions.js","potegi/powers.js","procenty/percent.js","algebra/algebra.js","geometria/geometry.js","pitagoras/pythagoras.js","bryly/solids.js","wspolrzedne/coordinates.js","statystyka/statistics.js","strategia/strategy.js","logika/logic.js","diagnostyka/panel.js","egzamin/bank.js","egzamin/exam.js","symulator/session.js","tutor/tutor.js","karty-pracy/worksheets.js","aplikacja/app.js","manifest.webmanifest","offline.html","rzymskie/index.html","rzymskie/roman-lab.js","assets/roman.js","jednostki/index.html","jednostki/units-lab.js","assets/units.js","assets/design.css","assets/shell.js"];
const known=new Set(FILES);
const url=p=>new URL(p,BASE).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{for(let i=0;i<FILES.length;i+=8){await Promise.all(FILES.slice(i,i+8).map(async p=>{
 const res=await fetch(url(p),{cache:'reload',credentials:'same-origin'});
 if(!res.ok||res.redirected||res.type==='opaque')throw Error('Missing '+p);
 const type=res.headers.get('content-type')||'';
 if(p.endsWith('.js')&&type.includes('text/html')||p.endsWith('.png')&&!type.includes('image/png'))throw Error('Wrong content type '+p);
 await cache.put(url(p),res);
 }))}}
 catch(e){await caches.delete(CACHE);throw e}
 // A complete package waits until every open MATARIUM page agrees to activation.
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(let name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);
 await self.clients.claim();
})()));
function locate(u){if(u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return null;
 let p=u.pathname.slice(BASE.pathname.length);
 if(known.has(p))return {file:p};
 if(!p||p.endsWith('/')){let page=p.replace(/\/$/,'');if(PAGES.includes(page))return {file:p+'index.html'}}
 if(PAGES.includes(p)&&p)return {redirect:p+'/'};
 return {file:null};
}
self.addEventListener('fetch',event=>{let req=event.request;if(req.method!=='GET')return;let u=new URL(req.url),m=locate(u);if(!m)return;
 if(m.redirect&&req.mode==='navigate'){event.respondWith(Response.redirect(url(m.redirect)+u.search,302));return}
 if(m.file){event.respondWith((async()=>{let hit=await caches.match(url(m.file),{cacheName:CACHE});if(hit)return hit;
 try{return await fetch(req)}catch(e){if(req.mode==='navigate'){let fallback=await caches.match(url('offline.html'),{cacheName:CACHE});if(fallback)return fallback}return new Response('Brak pliku offline',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}})());return}
 if(req.mode==='navigate')event.respondWith(fetch(req).catch(async()=>await caches.match(url('offline.html'),{cacheName:CACHE})||new Response('Brak połączenia',{status:503})));
});
let activationCheck=null;
function askClient(client){
 return new Promise(resolve=>{
  let channel=new MessageChannel(),done=false,timer;
  const finish=ok=>{if(done)return;done=true;clearTimeout(timer);channel.port1.close();resolve(ok===true)};
  timer=setTimeout(()=>finish(false),1800);
  channel.port1.onmessage=e=>finish(e.data?.ready===true);
  try{client.postMessage({type:'MATARIUM_CAN_UPDATE',version:VERSION},[channel.port2])}catch{finish(false)}
 })
}
async function requestActivation(){
 if(activationCheck)return activationCheck;
 activationCheck=(async()=>{
  const clientsInScope=async()=>(await self.clients.matchAll({type:'window',includeUncontrolled:true})).filter(c=>{let u=new URL(c.url);return u.origin===BASE.origin&&u.pathname.startsWith(BASE.pathname)});
  let first=await clientsInScope();
  if(!(await Promise.all(first.map(askClient))).every(Boolean))return false;
  // Check again if any window appeared while the first check was in flight.
  let second=await clientsInScope(),known=new Set(first.map(c=>c.id));
  if(second.some(c=>!known.has(c.id)))return false;
  await self.skipWaiting();return true
 })();
 try{return await activationCheck}finally{activationCheck=null}
}
self.addEventListener('message',event=>{
 if(event.data?.type==='CHECK_ACTIVATE'){event.waitUntil(requestActivation().then(ok=>{try{event.ports?.[0]?.postMessage({ok})}catch{}}).catch(()=>{}));return}
if(event.data?.type==='STATUS'&&event.ports?.[0]){event.waitUntil((async()=>{let c=await caches.open(CACHE),keys=await c.keys();event.ports[0].postMessage({version:VERSION,ready:FILES.every(p=>keys.some(k=>k.url===url(p))),count:keys.length,total:FILES.length})})())}});
