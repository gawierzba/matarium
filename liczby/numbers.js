'use strict';
const $=id=>document.getElementById(id);
const fmt=n=>String(n).replace(/^-/, '−');
const par=n=>n<0?'('+fmt(n)+')':fmt(n);
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a};
const divisors=n=>{let r=[];for(let i=1;i<=n;i++)if(n%i===0)r.push(i);return r};
const factors=n=>{let r=[];for(let i=2;i*i<=n;i++)while(n%i===0){r.push(i);n/=i}if(n>1)r.push(n);return r};
const prime=n=>n>1&&factors(n).length===1;
function valid(id,min,max){let el=$(id),v=el.valueAsNumber;return Number.isInteger(v)&&v>=min&&v<=max?v:null}
function axis(){let a=+$('a').value,b=+$('b').value,op=$('op').value,delta=op==='+'?b:-b,c=a+delta;
$('ao').textContent=fmt(a);$('bo').textContent=fmt(b);$('axisResult').textContent=fmt(a)+' '+(op==='-'?'−':'+')+' '+par(b)+' = '+fmt(c);
let lim=Math.max(10,Math.abs(c)),step=lim>12?2:1,edge=Math.ceil(lim/step)*step,x=n=>340+n*306/edge;
let s='<defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#a53d2e"/></marker></defs><path d="M15 110H665M15 110l9 -5m-9 5 9 5M665 110l-9 -5m9 5-9 5" stroke="#203b37" fill="none" stroke-width="2"/>';
for(let n=-edge;n<=edge;n+=step){s+='<path d="M'+x(n)+' 103v14" stroke="#203b37"/><text x="'+x(n)+'" y="139" text-anchor="middle" fill="#203b37" font-size="16">'+fmt(n)+'</text>'}
s+='<circle cx="'+x(a)+'" cy="110" r="7" fill="#203b37"/><circle cx="'+x(c)+'" cy="110" r="5" fill="#a53d2e"/>';
if(delta!==0){s+='<path d="M'+x(a)+' 98 Q'+((x(a)+x(c))/2)+' 12 '+x(c)+' 98" fill="none" stroke="#a53d2e" stroke-width="3" marker-end="url(#arrow)"/><text x="'+((x(a)+x(c))/2)+'" y="48" text-anchor="middle" font-size="18" fill="#a53d2e">'+(delta>0?'+':'')+fmt(delta)+'</text>'}
s+='<text x="'+x(a)+'" y="165" text-anchor="middle" font-size="15" fill="#203b37">'+(a===c?'A = wynik':'A')+'</text>';if(a!==c)s+='<text x="'+x(c)+'" y="165" text-anchor="middle" font-size="15" fill="#a53d2e">W</text>';
$('axis').innerHTML=s;$('axis').setAttribute('aria-label','Start '+a+', przesunięcie '+delta+', wynik '+c);
$('axisExplain').textContent=delta===0?'Nie zmieniamy położenia.':'Zaczynamy w '+fmt(a)+' i przesuwamy się o '+Math.abs(delta)+' jednostek '+(delta>0?'w prawo':'w lewo')+'. Trafiamy do '+fmt(c)+'.';
$('abs').textContent='Odległość wyniku od zera: |'+fmt(c)+'| = '+Math.abs(c)+'.'}
['a','b','op'].forEach(id=>$(id).addEventListener('input',axis));document.querySelectorAll('[data-a]').forEach(btn=>btn.addEventListener('click',()=>{$('a').value=btn.dataset.a;$('b').value=btn.dataset.b;$('op').value=btn.dataset.op;axis()}));axis();
function order(){let a=valid('oa',-9,9),b=valid('ob',-9,9),c=valid('oc',-9,9);if([a,b,c].includes(null)){['order1','order2'].forEach(id=>$(id).textContent='Wpisz liczbę od −9 do 9');['orderStep1','orderStep2'].forEach(id=>$(id).textContent='');return}
$('order1').textContent=fmt(a)+' + '+par(b)+' × '+par(c)+' = '+fmt(a+b*c);$('order2').textContent='('+fmt(a)+' + '+par(b)+') × '+par(c)+' = '+fmt((a+b)*c);$('orderStep1').textContent='Najpierw mnożenie: '+fmt(b*c)+'. Następnie dodawanie.';$('orderStep2').textContent='Najpierw nawias: '+fmt(a+b)+'. Następnie mnożenie.'}
['oa','ob','oc'].forEach(id=>$(id).addEventListener('input',order));order();
const rules={2:'Ostatnia cyfra jest parzysta.',3:'Suma cyfr dzieli się przez 3.',4:'Liczba z dwóch ostatnich cyfr dzieli się przez 4.',5:'Ostatnia cyfra to 0 lub 5.',6:'Liczba dzieli się przez 2 i 3.',8:'Liczba z trzech ostatnich cyfr dzieli się przez 8.',9:'Suma cyfr dzieli się przez 9.',10:'Ostatnia cyfra to 0.'};
function divLab(){let n=valid('divNum',1,10000);if(n===null){$('divTiles').innerHTML='';$('divisors').textContent='Wpisz liczbę całkowitą od 1 do 10 000.';$('factorization').textContent='';return}
$('divTiles').innerHTML=Object.entries(rules).map(([k,rule])=>'<div class="tile '+(n%k===0?'yes':'no')+'"><b>÷ '+k+' · '+(n%k===0?'TAK':'NIE')+'</b><span>'+rule+'</span></div>').join('');
$('divisors').textContent='Dzielniki: '+divisors(n).join(', ')+'.';$('factorization').textContent=n===1?'1 nie jest liczbą pierwszą ani złożoną.':n+' = '+factors(n).join(' × ')+(prime(n)?' — liczba pierwsza.':' — rozkład na czynniki pierwsze.')}
$('divNum').addEventListener('input',divLab);divLab();
let stage=0,chosen=null;const sievePrimes=[2,3,5,7];
function sieve(){const crossed=n=>sievePrimes.slice(0,stage).some(p=>n>p&&n%p===0);
$('sieve').innerHTML=Array.from({length:100},(_,i)=>{let n=i+1,cl=n===1?'one':crossed(n)?'cross':sievePrimes.slice(0,stage).includes(n)||(stage===4&&n>1&&!crossed(n))?'prime':'';return '<button type="button" data-n="'+n+'" class="'+cl+(chosen===n?' selected':'')+'" aria-label="Liczba '+n+(cl==='cross'?', wykreślona':cl==='prime'?', pierwsza':'')+'">'+n+'</button>'}).join('');
$('sieveNext').disabled=stage===4;$('sieveNext').textContent=stage===4?'Sito ukończone':'Wykreśl wielokrotności '+sievePrimes[stage];
$('sieveStatus').textContent=stage===0?'Zaczynamy od 2.':stage===4?'Gotowe! Pozostało 25 liczb pierwszych.':'Wykreślono wielokrotności '+sievePrimes.slice(0,stage).join(', ')+' (poza samymi tymi liczbami).';
if(chosen!==null)$('sieveDetail').textContent=chosen+': dzielniki '+divisors(chosen).join(', ')+'. '+(chosen===1?'Ani pierwsza, ani złożona.':prime(chosen)?'Liczba pierwsza.':'Liczba złożona.')}
$('sieve').addEventListener('click',e=>{let n=e.target.closest('button[data-n]');if(!n)return;chosen=+n.dataset.n;sieve();$('sieve').querySelector('[data-n="'+chosen+'"]').focus()});
$('sieveNext').addEventListener('click',()=>{if(stage<4)stage++;sieve()});$('sieveReset').addEventListener('click',()=>{stage=0;chosen=null;$('sieveDetail').textContent='Dotknij liczby, aby sprawdzić jej dzielniki.';sieve()});sieve();
function common(){let a=valid('ga',1,1000),b=valid('gb',1,1000);if(a===null||b===null){$('gcdVal').textContent=$('lcmVal').textContent='—';$('gcdExplain').textContent='Wpisz dwie liczby całkowite od 1 do 1000.';$('euclid').textContent='';return}
let g=gcd(a,b),l=a*b/g;$('gcdVal').textContent='NWD = '+g;$('lcmVal').textContent='NWW = '+l;$('gcdExplain').textContent='Wspólne dzielniki: '+divisors(g).join(', ')+'. NWW = '+a+' × '+b+' ÷ '+g+' = '+l+'.';let x=Math.max(a,b),y=Math.min(a,b),lines=[];while(y){lines.push(x+' = '+y+' × '+Math.floor(x/y)+' + '+x%y);[x,y]=[y,x%y]}$('euclid').innerHTML=lines.map(t=>'<p>'+t+'</p>').join('')+'<p>Ostatni niezerowy dzielnik: '+g+'.</p>'}
['ga','gb'].forEach(id=>$(id).addEventListener('input',common));common();
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pick=a=>a[rand(0,a.length-1)];
const Core=globalThis.MatariumCore,numKeys=['int','order','div','gcd'];let total=0,good=0,current=null,answered=false,finished=false,previous='';
function generate(){let kind=$('kind').value,hard=$('level').value==='hard';if(kind==='adaptive'){kind=Core.rank(numKeys.map(k=>'num.'+k),previous?'num.'+previous:'')[0].k.slice(4);hard=Core.get('num.'+kind).level>=2}else if(kind==='all')kind=pick(numKeys);previous=kind;let a,b,c,n,op,ans,q,why,m=hard?50:12;
if(kind==='int'){a=rand(-m,m);b=rand(-m,m);op=pick(hard?['+','−','×']:['+','−']);ans=op==='+'?a+b:op==='−'?a-b:a*b;q=fmt(a)+' '+op+' '+par(b)+' = ?';why=op==='×'?'Pomnóż wartości bezwzględne i uwzględnij znaki. Wynik: '+fmt(ans)+'.':'Przesuń się na osi liczbowej o '+fmt(op==='+'?b:-b)+'. Wynik: '+fmt(ans)+'.'}
else if(kind==='order'){a=rand(hard?-9:1,9);b=rand(1,9);c=rand(1,9);let p=rand(0,1);ans=p?(a+b)*c:a+b*c;q=p?'('+fmt(a)+' + '+b+') × '+c+' = ?':fmt(a)+' + '+b+' × '+c+' = ?';why=p?'Najpierw nawias: '+fmt(a+b)+'. Wynik: '+fmt(ans)+'.':'Najpierw mnożenie: '+b*c+'. Wynik: '+fmt(ans)+'.'}
else if(kind==='div'){n=rand(2,hard?999:100);if(rand(0,1)){let k=pick([2,3,4,5,6,8,9,10]);ans=n%k===0?'tak':'nie';q='Czy '+n+' dzieli się przez '+k+'? (tak / nie)';why=rules[k]+' Reszta z dzielenia: '+n%k+'.'}else{ans=prime(n)?'tak':'nie';q='Czy '+n+' jest liczbą pierwszą? (tak / nie)';why='Dzielniki: '+divisors(n).join(', ')+'.'}}
else {a=rand(2,hard?100:24);b=rand(2,hard?100:24);let g=gcd(a,b),p=rand(0,1);ans=p?a*b/g:g;q=(p?'NWW':'NWD')+'('+a+', '+b+') = ?';why='NWD = '+g+'. NWW = '+a+' × '+b+' ÷ '+g+' = '+a*b/g+'.'}
return {q,ans,why,kind}}
function score(){$('score').textContent='Poprawne: '+good+' / '+total+($('mode').value==='test'?' · Test 10 zadań':'')}
function next(){if(finished)return;if($('mode').value==='test'&&total>=10){finished=true;$('question').textContent='Koniec testu: '+good+' / 10 ('+good*10+'%)';$('feedback').textContent='Możesz rozpocząć nową sesję lub wrócić do laboratoriów.';$('check').disabled=$('next').disabled=$('answer').disabled=true;return}
current=generate();answered=false;$('next').textContent='Następne';$('question').textContent=current.q;$('feedback').textContent='';$('answer').value='';$('answer').disabled=$('check').disabled=false;$('next').disabled=true;$('answer').inputMode=typeof current.ans==='number'?'text':'text'}
function reset(){total=good=0;finished=false;score();next()}
$('quiz').addEventListener('submit',e=>{e.preventDefault();if(answered||finished)return;let v=$('answer').value.trim().toLowerCase().replace(/−/g,'-');let numeric=typeof current.ans==='number';if(numeric&&!/^[+-]?\d+$/.test(v)||!numeric&&!['tak','nie'].includes(v)){$('feedback').textContent=numeric?'Wpisz liczbę całkowitą.':'Wpisz tak lub nie.';return}answered=true;total++;let ok=numeric?Number(v)===current.ans:v===current.ans;if(ok)good++;Core.record('num.'+current.kind,{ok,hint:false,error:'wrong'});score();$('feedback').textContent=(ok?'Dobrze! ':'Poprawna odpowiedź: '+current.ans+'. ')+current.why;$('check').disabled=$('answer').disabled=true;$('next').disabled=false;$('next').textContent=$('mode').value==='test'&&total===10?'Zakończ test':'Następne';$('next').focus()});
$('next').addEventListener('click',()=>{next();if(!finished)$('answer').focus()});$('restart').addEventListener('click',reset);['mode','kind','level'].forEach(id=>$(id).addEventListener('change',reset));const requested=new URLSearchParams(location.search).get('skill');if(numKeys.includes(requested))$('kind').value=requested;reset();
