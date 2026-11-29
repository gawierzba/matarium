/* MATARIUM POLYNOMIA — exact bounded integer polynomial engine. */
(function polynomialEngine(root){
"use strict";
const vars="xyab",Z="0,0,0,0",limit=10n**18n;
function fail(s){throw Error(s)}
function term(c,k=Z){return c?new Map([[k,BigInt(c)]]):new Map()}
function put(p,k,c){if(c>limit||c< -limit)fail("Zbyt duży współczynnik.");if(c===0n)p.delete(k);else p.set(k,c);if(p.size>100)fail("Zbyt wiele składników.")}
function add(p,q,sign=1n){let r=new Map(p);for(let [k,c] of q)put(r,k,(r.get(k)||0n)+sign*c);return r}
function mul(p,q){let r=new Map();for(let [i,c] of p)for(let [j,d] of q){let v=i.split(",").map((n,t)=>+n+ +j.split(",")[t]);if(v.reduce((a,b)=>a+b,0)>8)fail("Obsługiwany stopień to najwyżej 8.");let k=v.join(",");put(r,k,(r.get(k)||0n)+c*d)}return r}
function pow(p,n){if(!Number.isInteger(n)||n<0||n>8)fail("Wykładnik musi być liczbą całkowitą od 0 do 8.");if(n===0&&!p.size)fail('0^0 nie jest tu zdefiniowane.');let r=term(1n);for(let i=0;i<n;i++)r=mul(r,p);return r}
function parse(raw){
let s=String(raw).trim().replace(/−/g,"-").replace(/[·×]/g,"*").replace(/²/g,"^2").replace(/³/g,"^3");
if(!s||s.length>160)fail("Wpisz wyrażenie (maks. 160 znaków).");
let t=s.match(/\d+|[xyab()+*^\-]|\s+|./g).filter(x=>! /^\s+$/.test(x)),i=0;
if(t.length>100||t.some(x=>! /^(?:\d{1,19}|[xyab()+*^\-])$/.test(x)))fail("Używaj liczb całkowitych, x, y, a, b, nawiasów i działań + − · ^.");
function atom(){let a=t[i++];if(a==="("){let p=sum();if(t[i++]!==")")fail("Brakuje nawiasu zamykającego.");return p}if(/^\d+$/.test(a||"")){let n=BigInt(a);if(n>limit)fail("Zbyt duży współczynnik.");return term(n);}if(a&&vars.includes(a)){let e=[0,0,0,0];e[vars.indexOf(a)]=1;return term(1n,e.join(","))}fail("Oczekiwano liczby, zmiennej lub nawiasu.")}
function power(){let p=atom();if(t[i]==="^"){i++;let n=t[i++];if(!/^\d+$/.test(n||""))fail("Podaj całkowity nieujemny wykładnik.");p=pow(p,+n)}return p}
function unary(){if(t[i]==="+"){i++;return unary()}if(t[i]==="-"){i++;return mul(term(-1n),unary())}return power()}
function product(){let p=unary();while(i<t.length){if(t[i]==="*"){i++;p=mul(p,unary())}else if(t[i]==="("||vars.includes(t[i])&&t[i].length===1){p=mul(p,power())}else break}return p}
function sum(){let p=product();while(t[i]==="+"||t[i]==="-"){let op=t[i++];p=add(p,product(),op==="+"?1n:-1n)}return p}
let p=sum();if(i!==t.length)fail("Nieoczekiwany znak: "+t[i]+".");return p}
function same(p,q){return p.size===q.size&&[...p].every(([k,c])=>q.get(k)===c)}
function format(p){let list=[...p].sort(([a],[b])=>{let A=a.split(",").map(Number),B=b.split(",").map(Number);return B.reduce((s,n)=>s+n,0)-A.reduce((s,n)=>s+n,0)||b.localeCompare(a)});return list.map(([k,c],i)=>{let v=k.split(",").map((e,j)=>+e?vars[j]+(+e===1?"":"^"+e):"").join(""),n=c<0n?-c:c;return (c<0n?"−":i?"+":"")+(v&&n===1n?"":String(n))+v}).join(" ")||"0"}
function value(p,values){let out=0n;for(let [k,c] of p){let n=c;k.split(",").forEach((e,i)=>{if(+e){if(!Number.isInteger(values[vars[i]])||Math.abs(values[vars[i]])>1000)fail("Podaj całkowitą wartość "+vars[i]+".");n*=BigInt(values[vars[i]])**BigInt(e)}});out+=n}return out}
const names={mono:"Jednomiany",reduce:"Redukcja wyrazów podobnych",distribute:"Usuwanie nawiasów",product:"Mnożenie sum",evaluate:"Wartość wyrażenia",verify:"Sprawdzanie rozwiązań"};
function make(k,l=1,rng=Math.random){const r=(a,b)=>a+Math.floor(rng()*(b-a+1)),a=r(2,7),b=r(2,8),c=r(2,6),d=r(1,6),x=r(-4,4),y=r(-4,4),s=l===1?"+":"-",t=l===3?"y":"x";let e,h,why;
if(k==="mono"){e=l===1?`${a}x*${b}x`:l===2?`-${a}xy*${b}x`:`-${a}a^2b*${b}ab^2`;h="Pomnóż współczynniki, dodaj wykładniki tej samej zmiennej.";why="Współczynniki mnożymy, a potęgi o tej samej podstawie łączymy."}
else if(k==="reduce"){e=l===1?`${a}x+${b}x-${c}`:l===2?`${a}x-${b}y-${c}x+${d}y`:`${a}x^2+${b}xy-${c}x^2-${d}xy+${a}y^2`;h="Połącz wyłącznie składniki z identyczną częścią literową.";why="Zgrupuj wyrazy według ich części literowych."}
else if(k==="distribute"){e=l===1?`${a}(x+${b})`:l===2?`-${a}(${b}x-${c}y)+${d}x`:`${a}x(${b}x-${c}y)-${d}(x+y)`;h="Pomnóż każdy składnik nawiasu przez czynnik przed nawiasem.";why="Rozdziel mnożenie względem dodawania i odejmowania, następnie zredukuj."}
else if(k==="product"){e=l===1?`(x+${a})(x+${b})`:l===2?`(${a}x-${b})(x+${c})`:`(${a}x-${b}y)(${c}x+${d}y)`;h="Każdy składnik pierwszego nawiasu pomnóż przez każdy składnik drugiego.";why="Powstają cztery iloczyny; potem łączymy wyrazy podobne."}
else if(k==="evaluate"){e=l===1?`${a}x+${b}`:l===2?`${a}x^2-${b}y`:`${a}xy-${b}x^2+${c}y^2`;let v=value(parse(e),{x,y});return {k,kind:"number",text:`Oblicz wartość ${e} dla x = ${x}`+(l>1?`, y = ${y}`:"")+".",answer:String(v),hint:"Podstaw liczby za litery; potęgowanie przed mnożeniem.",why:`Po podstawieniu otrzymujemy ${v}.`}}
else if(k==="verify"){e=l===1?`x^2+${a}x`:l===2?`${a}x^2-${b}x`:`x^3-${a}x^2+${b}x`;let v=value(parse(e),{x}),ok=r(0,1)===1,rhs=v+(ok?0n:BigInt(c));return {k,kind:"yesno",text:`Czy x = ${x} jest rozwiązaniem równania ${e} = ${rhs}?`,answer:ok?"tak":"nie",hint:"Podstaw x do lewej strony i porównaj z prawą.",why:`Lewa strona = ${v}, prawa = ${rhs}. ${ok?"Są równe.":"Nie są równe."}`}}
else fail("Nieznany temat.");
return {k,kind:"poly",text:"Zapisz w postaci uporządkowanego jednomianu lub sumy zredukowanych jednomianów: "+e,expression:e,answer:format(parse(e)),hint:h,why}}
function reduced(s){s=String(s).trim().replace(/−/g,"-").replace(/[·×]/g,"*").replace(/²/g,"^2").replace(/³/g,"^3").replace(/\s+/g,"");if(s==="0")return true;let pieces=s.match(/[+-]?[^+-]+/g)||[];if(pieces.join("")!==s)return false;let seen=new Set();for(let piece of pieces){let t=piece.replace(/^[+-]/,"");if(!/^(?:\d+(?:\*)?)?(?:[xyab](?:\^[1-8])?(?:\*(?=[xyab]))?)*$/.test(t)||!t)return false;let letters=t.match(/[xyab]/g)||[];if(new Set(letters).size!==letters.length)return false;let q=parse(piece);if(q.size!==1)return false;let key=q.keys().next().value;if(seen.has(key))return false;seen.add(key)}return true}
function check(q,s){s=String(s).trim();if(q.kind==="yesno"){if(!/^(tak|nie)$/i.test(s))fail("Wpisz tak lub nie.");return s.toLowerCase()===q.answer}if(q.kind==="number"){if(!/^[+−-]?\d{1,18}$/.test(s))fail("Wpisz liczbę całkowitą.");return BigInt(s.replace("−","-"))===BigInt(q.answer)}let p=parse(s);if(!same(p,parse(q.answer)))return false;if(!reduced(s))fail("Wyrażenie jest równoważne, ale nie jest jeszcze zredukowane. Usuń nawiasy i połącz wyrazy podobne.");return true}
root.MatariumPolynomia=Object.freeze({parse,add,mul,pow,same,format,value,make,check,reduced,names});
})(globalThis);
