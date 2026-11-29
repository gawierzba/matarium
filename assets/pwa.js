/* Shared PWA registration and coordinated updates. Never reload active work automatically. */
(function(root){
'use strict';
const base=new URL('../',document.currentScript.src),sw=navigator.serviceWorker,scriptURL=new URL('sw.js',base).href;
let reg=null,installPrompt=null,dirty=false,approved=false,switched=false,reloading=false,controller=sw?.controller||null,blocker=()=>false,lastCheck=0,checking=null,lastRequest=0,banner=null,statusSeq=0;
let info={supported:!!sw,ready:false,version:'',count:0,total:0,waiting:false,installing:false,error:'',installAvailable:false,standalone:matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,blocked:false,dirty:false,switched:false};
function hardBlocked(){try{return !!blocker()||document.body?.dataset.page==='symulator'&&!!document.getElementById('exam')&&!document.getElementById('exam').hidden}catch{return true}}
function safe(){return !hardBlocked()&&(!dirty||approved)}
function notify(){info.blocked=hardBlocked();info.dirty=dirty&&!approved;info.switched=switched;root.dispatchEvent(new CustomEvent('matarium-pwa',{detail:{...info}}));renderBanner()}
function sync(){info.waiting=!!reg?.waiting;info.installing=!!reg?.installing;notify()}
function renderBanner(){
 if(!document.body)return;
 if(!info.waiting&&!switched){if(banner)banner.hidden=true;return}
 if(!banner){banner=document.createElement('aside');banner.className='mat-update';banner.setAttribute('aria-label','Aktualizacja MATARIUM');banner.innerHTML='<div><strong>Nowa wersja MATARIUM</strong><p role="status"></p></div><button type="button" class="primary">Aktualizuj teraz</button>';banner.querySelector('button').addEventListener('click',activate);document.body.append(banner)}
 banner.hidden=false;let msg=banner.querySelector('p'),btn=banner.querySelector('button');
 msg.textContent=info.blocked?'Aktualizacja poczeka na zakończenie egzaminu.':info.dirty?'Dokończ pracę, a potem wybierz aktualizację.':switched?'Nowy pakiet jest już aktywny. Odśwież stronę, aby go używać.':'Pakiet jest gotowy. Aktualizacja nastąpi, gdy wszystkie otwarte karty będą gotowe.';
 btn.disabled=info.blocked;
}
function status(){sync();let worker=sw?.controller||reg?.active;if(!worker)return;
 let seq=++statusSeq,channel=new MessageChannel(),done=false;let timeout=setTimeout(()=>{if(!done){done=true;channel.port1.close();notify()}},2500);
 channel.port1.onmessage=e=>{if(done)return;done=true;clearTimeout(timeout);channel.port1.close();if(seq===statusSeq&&e.data&&typeof e.data.ready==='boolean'){info.ready=e.data.ready;info.version=e.data.version;info.count=e.data.count;info.total=e.data.total;notify()}};
 try{worker.postMessage({type:'STATUS'},[channel.port2])}catch{clearTimeout(timeout);channel.port1.close()}
}
function reload(){if(reloading||!safe())return;reloading=true;root.location.reload()}
function requestActivation(force=false){
 if(switched){if(safe())reload();return}
 let waiting=reg?.waiting;if(!waiting||!safe()||!force&&Date.now()-lastRequest<5000)return;
 lastRequest=Date.now();try{waiting.postMessage({type:'CHECK_ACTIVATE'})}catch{}
}
function watch(w){w?.addEventListener('statechange',()=>{if(w.state==='redundant'&&!reg?.active)info.error='Pakiet nie został pobrany. Spróbuj ponownie przy dostępie do internetu.';status();if(w.state==='installed')setTimeout(()=>{status();requestActivation(true)},0)})}
function markDirty(e){
 if(!e.isTrusted)return;let t=e.target;if(!t?.closest?.('main')||t.closest('a, .mat-update'))return;
 // Form edits, exercise buttons and manipulations of SVG/canvas can all represent unfinished work.
 if(e.type==='input'||e.type==='change'||t.closest('button,input,textarea,select,canvas,svg,[contenteditable=true],[role=slider]')){dirty=true;approved=false;if(info.waiting||switched)notify()}
}
for(let event of ['pointerdown','click','input','change'])document.addEventListener(event,markDirty,true);
function activate(){
 if(hardBlocked()){notify();return false}
 if(dirty&&!approved&&!root.confirm('Aktualizacja odświeży stronę. Niezakończone ćwiczenie lub niezapisane odpowiedzi w tej karcie mogą zostać utracone. Zaktualizować teraz?'))return false;
 approved=true;notify();requestActivation(true);return true
}
function setBlocker(fn){blocker=typeof fn==='function'?fn:()=>false;notify();requestActivation(true)}
root.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;info.installAvailable=true;notify()});
root.addEventListener('appinstalled',()=>{installPrompt=null;info.installAvailable=false;info.standalone=true;notify()});
async function install(){if(!installPrompt)return false;let p=installPrompt;installPrompt=null;info.installAvailable=false;notify();await p.prompt();let choice=await p.userChoice;return choice.outcome==='accepted'}
async function update(force=true){
 if(!reg||navigator.onLine===false)return false;if(checking)return checking;if(!force&&Date.now()-lastCheck<15000){requestActivation();return true}
 lastCheck=Date.now();checking=(async()=>{try{info.error='';await reg.update();status();requestActivation();return true}catch{info.error='Nie udało się sprawdzić aktualizacji. Sprawdź połączenie.';notify();return false}})();try{return await checking}finally{checking=null}
}
function wake(){status();requestActivation();if(document.visibilityState!=='hidden')update(false)}
root.MatariumPWA=Object.freeze({get state(){return {...info}},install,update,status,activate,setBlocker});
if(sw&&root.isSecureContext){
 sw.addEventListener('message',e=>{if(e.data?.type==='MATARIUM_CAN_UPDATE'&&e.ports?.[0]&&e.source?.scriptURL===scriptURL){try{e.ports[0].postMessage({ready:safe()})}catch{}}});
 sw.addEventListener('controllerchange',()=>{let next=sw.controller,previous=controller;controller=next;if(previous&&next&&previous!==next){switched=true;if(safe()){reload();return}}status()});
 sw.register(scriptURL,{scope:base.href,updateViaCache:'none'}).then(r=>{reg=r;watch(r.installing);r.addEventListener('updatefound',()=>{watch(r.installing);status()});status();requestActivation(true);sw.ready.then(status);update(false)}).catch(()=>{info.error='Nie udało się uruchomić trybu offline. Otwórz stronę przez HTTPS i spróbuj ponownie.';notify()});
 root.setInterval(()=>{if(document.visibilityState!=='hidden'&&navigator.onLine!==false)update(false)},60000);
 root.setInterval(()=>{if(info.waiting||switched||reg?.waiting){sync();requestActivation()}},10000)
}else{info.error='Ta przeglądarka lub połączenie nie obsługuje trybu offline.';notify()}
root.addEventListener('online',()=>{status();update(true)});root.addEventListener('offline',notify);root.addEventListener('pageshow',wake);root.addEventListener('focus',wake);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')wake()});
})(globalThis);
