/* Shared shell. Theme preference is independent of the learner profile. */
(function(root){
'use strict';
const themes={modern:'#f5f7fb',classic:'#f5f2e9',lab:'#101c30',premium:'#171717'},key='matarium-theme-v1',html=document.documentElement;
const valid=x=>Object.prototype.hasOwnProperty.call(themes,x);
function apply(theme,save=false){if(!valid(theme))theme='modern';html.dataset.theme=theme;let select=document.getElementById('mat-theme');if(select)select.value=theme;let meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=themes[theme];if(save)try{root.localStorage.setItem(key,theme)}catch{}return theme}
let stored;try{stored=root.localStorage.getItem(key)}catch{}apply(stored);
let select=document.getElementById('mat-theme'),menu=document.getElementById('mat-menu'),toggle=document.getElementById('mat-menu-toggle'),top=document.getElementById('mat-top');
if(select)select.addEventListener('change',()=>apply(select.value,true));
// POLYNOMIA link shared by every existing page and footer.
for(const a of document.querySelectorAll('.mat-nav a,.mat-footer-links a')){if(!/^(?:\.\.?\/)?algebra\/$/.test(a.getAttribute('href')||''))continue;let link=document.createElement('a');link.href=a.getAttribute('href').replace('algebra/','polynomia/');link.textContent='POLYNOMIA · Wielomiany';if(document.body.dataset.page==='polynomia')link.setAttribute('aria-current','page');a.after(link)}
// CONSTRUCTIO link in the shared geometry navigation and footer.
for(const a of document.querySelectorAll('.mat-nav a,.mat-footer-links a')){if(!/^(?:\.\.?\/)?geometria\/$/.test(a.getAttribute('href')||''))continue;let link=document.createElement('a');link.href=a.getAttribute('href').replace('geometria/','constructio/');link.textContent='CONSTRUCTIO · Konstrukcje';if(document.body.dataset.page==='constructio')link.setAttribute('aria-current','page');a.after(link)}
// SOLIDS 2 in common navigation.
for(const a of document.querySelectorAll('.mat-nav a,.mat-footer-links a')){if(!/^(?:\.\.?\/)?bryly\/$/.test(a.getAttribute('href')||''))continue;let link=document.createElement('a');link.href=a.getAttribute('href').replace('bryly/','solids2/');link.textContent='SOLIDS 2 · Bryły obrotowe';if(document.body.dataset.page==='solids2')link.setAttribute('aria-current','page');a.after(link)}
// PRACTICA in shared navigation and footer.
for(const a of document.querySelectorAll('.mat-nav a,.mat-footer-links a')){if(!/^(?:\.\.?\/)?jednostki\/$/.test(a.getAttribute('href')||''))continue;let link=document.createElement('a');link.href=a.getAttribute('href').replace('jednostki/','practica/');link.textContent='PRACTICA · Matematyka praktyczna';if(document.body.dataset.page==='practica')link.setAttribute('aria-current','page');a.after(link)}
// ANALYTICA shared navigation and footer.
for(const a of document.querySelectorAll('.mat-nav a,.mat-footer-links a')){if(!/^(?:\.\.?\/)?statystyka\/$/.test(a.getAttribute('href')||''))continue;let link=document.createElement('a');link.href=a.getAttribute('href').replace('statystyka/','analytica/');link.textContent='ANALYTICA · Dane i zależności';if(document.body.dataset.page==='analytica')link.setAttribute('aria-current','page');a.after(link)}
for(const a of document.querySelectorAll('.mat-nav a,.mat-footer-links a')){if(!/^(?:\.\.?\/)?liczby\/$/.test(a.getAttribute('href')||''))continue;let link=document.createElement('a');link.href=a.getAttribute('href').replace('liczby/','scriptum/');link.textContent='SCRIPTUM · Działania pisemne';if(document.body.dataset.page==='scriptum')link.setAttribute('aria-current','page');a.after(link)}
for(const a of document.querySelectorAll('.mat-nav a,.mat-footer-links a')){if(!/^(?:\.\.?\/)?geometria\/$/.test(a.getAttribute('href')||''))continue;let link=document.createElement('a');link.href=a.getAttribute('href').replace('geometria/','mensura/');link.textContent='MENSURA · Pomiary i rysowanie';if(document.body.dataset.page==='mensura')link.setAttribute('aria-current','page');a.after(link)}
for(const a of document.querySelectorAll('.mat-nav a,.mat-footer-links a')){if(!/^(?:\.\.?\/)?logika\/$/.test(a.getAttribute('href')||''))continue;let link=document.createElement('a');link.href=a.getAttribute('href').replace('logika/','argumenta/');link.textContent='ARGUMENTA · Dowodzenie';if(document.body.dataset.page==='argumenta')link.setAttribute('aria-current','page');a.after(link)}
for(const a of document.querySelectorAll('.mat-nav a,.mat-footer-links a')){if(!/^(?:\.\.?\/)?scriptum\/$/.test(a.getAttribute('href')||''))continue;let link=document.createElement('a');link.href=a.getAttribute('href').replace('scriptum/','scriptum2/');link.textContent='SCRIPTUM 2 · Ułamki dziesiętne';if(document.body.dataset.page==='scriptum2')link.setAttribute('aria-current','page');a.after(link)}
const groups=menu?[...menu.querySelectorAll('details')]:[];
function setMenu(open){if(!menu||!toggle)return;menu.dataset.mobileOpen=String(open);toggle.setAttribute('aria-expanded',String(open));if(!open)groups.forEach(d=>d.open=false)}
if(menu&&toggle){html.classList.add('mat-enhanced');setMenu(false);toggle.addEventListener('click',()=>setMenu(menu.dataset.mobileOpen!=='true'));for(let d of groups)d.addEventListener('toggle',()=>{if(d.open)for(let other of groups)if(other!==d)other.open=false});document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!toggle.contains(e.target)){groups.forEach(d=>d.open=false);if(matchMedia('(max-width: 740px)').matches)setMenu(false)}});menu.addEventListener('click',e=>{if(e.target.closest?.('a'))setMenu(false)});document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;let d=groups.find(d=>d.open);if(d){d.open=false;d.querySelector('summary')?.focus()}else if(menu.dataset.mobileOpen==='true'){setMenu(false);toggle.focus()}})}
function scrollState(){if(top)top.hidden=root.scrollY<420}
root.addEventListener('scroll',scrollState,{passive:true});root.addEventListener('pageshow',scrollState);scrollState();
if(top)top.addEventListener('click',e=>{e.preventDefault();root.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});document.querySelector('.mat-header .mat-brand')?.focus({preventScroll:true})});
root.addEventListener('storage',e=>{if(e.key===key)apply(e.newValue)});
root.MatariumShell=Object.freeze({get theme(){return html.dataset.theme},apply});
})(globalThis);
