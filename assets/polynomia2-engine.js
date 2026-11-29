(function engine(root){
"use strict";
const vars="xyab",Z="0,0,0,0",limit=10n**18n;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("Nie można dzielić przez zero.");if(d<0n){n=-n;d=-d}let g=gcd(n,d);n/=g;d/=g;if(n>limit||n< -limit||d>limit)throw Error("Współczynnik poza zakresem.");return [n,d]}
const plus=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),times=(a,b)=>R(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],str=a=>a[1]===1n?String(a[0]):a.join("/"),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function term(c,k=Z){return c[0]?new Map([[k,c]]):new Map()}
function put(p,k,c){if(c[0])p.set(k,c);else p.delete(k);if(p.size>100)throw Error("Zbyt wiele składników.")}
function add(p,q,sign=1){let r=new Map(p);for(let [k,c] of q)put(r,k,plus(r.get(k)||R(0),sign===1?c:neg(c)));return r}
function mul(p,q){let r=new Map();for(let [k,c] of p)for(let [j,d] of q){let v=k.split(",").map((n,i)=>+n+ +j.split(",")[i]);if(v.reduce((a,b)=>a+b,0)>8)throw Error("Stopień jednomianu nie może przekraczać 8.");let key=v.join(",");put(r,key,plus(r.get(key)||R(0),times(c,d)))}return r}
function power(p,n){if(!Number.isInteger(n)||n<0||n>8)throw Error("Wykładnik: liczba całkowita od 0 do 8.");if(n===0&&!p.size)throw Error('0^0 nie jest tu zdefiniowane.');let r=term(R(1));for(let i=0;i<n;i++)r=mul(r,p);return r}
function divide(p,q){if(!q.size)throw Error("Nie można dzielić przez zero.");if(q.size!==1||!q.has(Z))throw Error("Dzielnik musi być stałą liczbową, nie wyrażeniem ze zmienną.");let c=q.get(Z);return mul(p,term(R(c[1],c[0])))}
function normalize(s){return String(s).trim().replace(/−/g,"-").replace(/[·×]/g,"*").replace(/[÷:]/g,"/").replace(/,/g,".").replace(/²/g,"^2").replace(/³/g,"^3")}
function parse(raw){let s=normalize(raw);if(!s||s.length>160)throw Error("Wpisz wyrażenie do 160 znaków.");let t=s.match(/\d+(?:\.\d+)?|[xyab()+*/^-]|\S/g)||[],i=0;if(t.length>100)throw Error("Zbyt wiele znaków.");
 function atom(){let a=t[i++];if(a==="("){let p=sum();if(t[i++]!==")")throw Error("Brakuje nawiasu zamykającego.");return p}if(/^\d+(?:\.\d+)?$/.test(a||"")){let [w,d=""]=a.split(".");if(w.length>19||d.length>12)throw Error("Zbyt długa liczba.");return term(R(BigInt(w+d),10n**BigInt(d.length)))}if(a&&a.length===1&&vars.includes(a)){let e=[0,0,0,0];e[vars.indexOf(a)]=1;return term(R(1),e.join(","))}throw Error("Oczekiwano liczby, zmiennej lub nawiasu.")}
 function pow(){let p=atom();if(t[i]==="^"){i++;let n=t[i++];if(!/^\d+$/.test(n||""))throw Error("Podaj całkowity nieujemny wykładnik.");p=power(p,+n)}return p}
 function unary(){if(t[i]==="+"){i++;return unary()}if(t[i]==="-"){i++;return mul(term(R(-1)),unary())}return pow()}
 function prod(){let p=unary();while(i<t.length){let op=t[i];if(op==="*"||op==="/"){i++;let q=unary();p=op==="*"?mul(p,q):divide(p,q)}else if(op==="("||op.length===1&&vars.includes(op))p=mul(p,pow());else break}return p}
 function sum(){let p=prod();while(t[i]==="+"||t[i]==="-"){let op=t[i++];p=add(p,prod(),op==="+"?1:-1)}return p}let p=sum();if(i!==t.length)throw Error("Nieoczekiwany znak: "+t[i]+".");return p}
function same(p,q){return p.size===q.size&&[...p].every(([k,c])=>q.has(k)&&eq(c,q.get(k)))}
function format(p){return [...p].sort(([a],[b])=>b.split(",").reduce((s,n)=>s+ +n,0)-a.split(",").reduce((s,n)=>s+ +n,0)||b.localeCompare(a)).map(([k,c],i)=>{let v=k.split(",").map((e,j)=>+e?vars[j]+(+e===1?"":"^"+e):"").join(""),n=c[0]<0n?neg(c):c;return (c[0]<0n?(i?"− ":"−"):i?"+ ":"")+(v&&eq(n,R(1))?"":v&&n[1]!==1n?"("+str(n)+")":str(n))+v}).join(" ")||"0"}
function value(p,vals){let r=R(0);for(let [k,c] of p){let n=c;k.split(",").forEach((e,i)=>{if(+e){let x=parse(vals[vars[i]]);if(x.size&&!x.has(Z)||x.size>1)throw Error("Podaj liczbową wartość zmiennej.");let a=x.get(Z)||R(0);for(let j=0;j<+e;j++)n=times(n,a)}});r=plus(r,n)}return r}
function reduced(raw){let s=normalize(raw);try{parse(s)}catch{return false}if(/^[+-]?0+(?:\.0+)?(?:\s*\/\s*\d+(?:\.\d+)?)?$/.test(s))return true;s=s.replace(/\s+/g,"");let depth=0,start=0,pieces=[];for(let i=0;i<s.length;i++){if(s[i]==="(")depth++;if(s[i]===")")depth--;if(i>start&&!depth&&/[+-]/.test(s[i])){pieces.push(s.slice(start,i));start=i}}pieces.push(s.slice(start));
 let num="\\d+(?:\\.\\d+)?",coef="(?:"+num+"(?:/"+num+")?|\\([+-]?"+num+"/"+num+"\\))",v="(?:[xyab](?:\\^[1-8])?)(?:\\*?[xyab](?:\\^[1-8])?)*",pattern=new RegExp("^[+-]?(?:"+coef+"|(?:"+coef+"\\*?)?"+v+"(?:/"+num+")?)$"),seen=new Set();
 for(let t of pieces){if(!pattern.test(t))return false;let letters=t.match(/[xyab]/g)||[];if(new Set(letters).size!==letters.length)return false;let p=parse(t);if(p.size!==1)return false;let k=p.keys().next().value;if(seen.has(k))return false;seen.add(k)}return true}
const names={mono:"Jednomiany ze współczynnikami wymiernymi",reduce:"Redukcja współczynników ułamkowych",distribute:"Usuwanie nawiasów",product:"Mnożenie sum",evaluate:"Wartość wyrażenia wymiernego",verify:"Sprawdzanie równości"};
function make(k,l=1,rng=Math.random){if(!Object.hasOwn(names,k)||![1,2,3].includes(l))throw Error("Nieznany temat.");let r=(a,b)=>a+Math.floor(rng()*(b-a+1)),a=r(1,9),b=r(1,9),c=r(1,9),d=l===1?2:r(2,7),e=l===1?2:r(2,9),A=l===1?"0,"+a:"("+a+"/"+d+")",B="("+b+"/"+e+")",C=l===3?"0,0"+c:"("+c+"/"+d+")",expr,h;
 if(k==="mono"){expr=(l>1?"−":"")+A+"x"+(l===3?"y":"")+"*"+B+"x";h="Pomnóż współczynniki, dodaj wykładniki tych samych zmiennych."}
 if(k==="reduce"){expr=A+"x+"+B+"x−"+C+(l===3?"y":"x");h="Połącz tylko wyrazy o tej samej części literowej. Sprowadź współczynniki do wspólnego mianownika."}
 if(k==="distribute"){expr=(l>1?"−":"")+A+"("+B+"x−"+C+")";h="Pomnóż każdy składnik nawiasu przez współczynnik przed nawiasem."}
 if(k==="product"){expr="("+A+"x+"+B+")("+C+"x−"+B+")";h="Pomnóż każdy składnik pierwszego nawiasu przez każdy składnik drugiego, a potem zredukuj."}
 if(k==="evaluate"||k==="verify"){expr=A+"x"+(l>1?"^2":"")+"−"+B+(l===3?"y":"");let x=l===1?String(r(-4,4)):"("+r(-5,5)+"/2)",y="0,5",v=value(parse(expr),{x,y}),rhs=r(0,1)?v:plus(v,R(1,3)),given=" dla x = "+x+(l===3?", y = "+y:"");return {k,kind:k==="evaluate"?"number":"yesno",expression:expr,vals:{x,y},rhs:str(rhs),text:k==="evaluate"?"Oblicz wartość "+expr+given+".":"Czy "+expr+" = "+str(rhs)+given+"?",answer:k==="evaluate"?str(v):eq(v,rhs)?"tak":"nie",hint:"Podstaw podane liczby zamiast zmiennych; zachowaj kolejność działań.",why:"Po podstawieniu: "+str(v)+(k==="verify"?"; prawa strona: "+str(rhs):"") +"."}}
 let answer=format(parse(expr));return {k,kind:"poly",expression:expr,text:"Zredukuj wyrażenie do sumy jednomianów: "+expr+".",answer,hint:h,why:h+" Wynik: "+answer+"."}}
function check(q,s){if(q.kind==="yesno"){if(!/^(tak|nie)$/i.test(String(s).trim()))throw Error("Wpisz tak lub nie.");return s.trim().toLowerCase()===q.answer}let p=parse(s);if(!same(p,parse(q.answer)))return false;if(!reduced(s))throw Error("Wartość jest równoważna, ale zapis nie jest jeszcze zredukowany. Połącz wyrazy podobne.");return true}
root.MatariumPolynomia2=Object.freeze({R,plus,times,parse,format,same,value,reduced,make,check,names})
})(globalThis);
