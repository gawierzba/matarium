/* Shared PWA registration, no forced reload. */
(function(root){
'use strict';
const base=new URL('../',document.currentScript.src),sw=navigator.serviceWorker;
let reg=null,installPrompt=null,info={supported:!!sw,ready:false,version:'',count:0,total:0,waiting:false,installing:false,error:'',installAvailable:false,standalone:matchMedia('(display-mode: standalone)').matches||navigator.standalone===true};
const notify=()=>root.dispatchEvent(new CustomEvent('matarium-pwa',{detail:{...info}}));
function status(){info.waiting=!!reg?.waiting;info.installing=!!reg?.installing;notify();let worker=sw?.controller||reg?.active;if(!worker)return;
 let channel=new MessageChannel(),done=false;let timeout=setTimeout(()=>{if(!done){done=true;channel.port1.close();notify()}},2500);
 channel.port1.onmessage=e=>{if(done)return;done=true;clearTimeout(timeout);channel.port1.close();if(e.data&&typeof e.data.ready==='boolean'){info.ready=e.data.ready;info.version=e.data.version;info.count=e.data.count;info.total=e.data.total;notify()}};
 worker.postMessage({type:'STATUS'},[channel.port2]);
}
function watch(w){w?.addEventListener('statechange',()=>{if(w.state==='redundant'&&!reg?.active)info.error='Pakiet nie został pobrany. Spróbuj ponownie przy dostępie do internetu.';status()})}
root.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;info.installAvailable=true;notify()});
root.addEventListener('appinstalled',()=>{installPrompt=null;info.installAvailable=false;info.standalone=true;notify()});
async function install(){if(!installPrompt)return false;let p=installPrompt;installPrompt=null;info.installAvailable=false;notify();await p.prompt();let choice=await p.userChoice;return choice.outcome==='accepted'}
async function update(){if(!reg)return false;try{info.error='';await reg.update();status();return true}catch(e){info.error='Nie udało się sprawdzić aktualizacji. Sprawdź połączenie.';notify();return false}}
root.MatariumPWA=Object.freeze({get state(){return {...info}},install,update,status});
if(sw&&root.isSecureContext){sw.addEventListener('controllerchange',status);sw.register(new URL('sw.js',base),{scope:base.href,updateViaCache:'none'}).then(r=>{reg=r;watch(r.installing);r.addEventListener('updatefound',()=>{watch(r.installing);status()});status();sw.ready.then(status)}).catch(()=>{info.error='Nie udało się uruchomić trybu offline. Otwórz stronę przez HTTPS i spróbuj ponownie.';notify()})}else{info.error='Ta przeglądarka lub połączenie nie obsługuje trybu offline.';notify()}
root.addEventListener('online',status);root.addEventListener('offline',notify);root.addEventListener('pageshow',status);
})(globalThis);
