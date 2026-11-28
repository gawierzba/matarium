/* MATARIUM METRUM — exact rational conversions, compatible dimensions only. */
(function(root){
'use strict';
const groups={
 length:{name:'Długość',units:{km:[1000,1],m:[1,1],dm:[1,10],cm:[1,100],mm:[1,1000]}},
 area:{name:'Pole powierzchni',units:{'km²':[1000000,1],ha:[10000,1],a:[100,1],'m²':[1,1],'dm²':[1,100],'cm²':[1,10000],'mm²':[1,1000000]}},
 volume:{name:'Objętość',units:{'m³':[1,1],'dm³':[1,1000],'cm³':[1,1000000],'mm³':[1,1000000000]}},
 mass:{name:'Masa',units:{t:[1000,1],kg:[1,1],dag:[1,100],g:[1,1000],mg:[1,1000000]}},
 capacity:{name:'Pojemność i objętość',units:{'m³':[1000,1],'dm³':[1,1],l:[1,1],dl:[1,10],cl:[1,100],ml:[1,1000],'cm³':[1,1000]}},
 time:{name:'Czas',units:{d:[86400,1],h:[3600,1],min:[60,1],s:[1,1]}},
 speed:{name:'Prędkość',units:{'km/h':[5,18],'m/s':[1,1],'m/min':[1,60]}}
};
const abs=n=>n<0n?-n:n;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function rational(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('Mianownik nie może być zerem.');let g=gcd(n,d),s=d<0n?-1n:1n;return [s*n/g,abs(d)/g]}
function parse(s){s=String(s).trim().replace('−','-').replace(',','.');let m=s.match(/^([+-]?\d{1,15})\s*\/\s*(\d{1,12})$/);if(m)return BigInt(m[2])?rational(m[1],m[2]):null;m=s.match(/^([+-]?)(\d{1,15})(?:\.(\d{1,12}))?$/);if(!m)return null;return rational(BigInt((m[1]==='-'?'-':'')+m[2]+(m[3]||'')),10n**BigInt((m[3]||'').length))}
function mul(a,b){return rational(a[0]*b[0],a[1]*b[1])}function div(a,b){return rational(a[0]*b[1],a[1]*b[0])}
const eq=(a,b)=>!!a&&!!b&&a[0]===b[0]&&a[1]===b[1];
function format(a){let [n,d]=a;if(d===1n)return String(n);let sign=n<0n?'−':'',v=abs(n),whole=v/d,rem=v%d,s='';for(let i=0;i<18&&rem;i++){rem*=10n;s+=String(rem/d);rem%=d}return rem?n+'/'+d:sign+whole+','+s}
function factor(group,from,to){let u=groups[group]?.units;if(!u||!Object.hasOwn(u,from)||!Object.hasOwn(u,to))throw Error('Wybierz jednostki tej samej wielkości.');return div(rational(...u[from]),rational(...u[to]))}
function convert(group,from,to,input){let a=Array.isArray(input)?input:parse(input);if(!a)throw Error('Wpisz poprawną liczbę lub ułamek.');if(a[0]<0n)throw Error('Wpisz wartość nieujemną.');return mul(a,factor(group,from,to))}
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[rand(0,a.length-1)];
const pairs={length:[['m','cm'],['km','m'],['dm','mm'],['cm','m'],['mm','km']],area:[['m²','dm²'],['dm²','cm²'],['ha','m²'],['m²','cm²'],['km²','ha']],volume:[['m³','dm³'],['dm³','cm³'],['cm³','mm³'],['m³','cm³'],['mm³','dm³']],mass:[['kg','g'],['t','kg'],['dag','g'],['kg','dag'],['mg','kg']],capacity:[['l','ml'],['dm³','l'],['cm³','ml'],['m³','l'],['ml','l']],time:[['h','min'],['min','s'],['d','h'],['h','s'],['s','h']],speed:[['km/h','m/s'],['m/s','km/h'],['m/s','m/min'],['m/min','km/h'],['km/h','m/min']]};
function make(k,l=1){let p=pairs[k];if(!p)throw Error('Nieznana umiejętność');let [from,to]=pick(p.slice(0,l===1?2:l===2?4:5));if(rand(0,1)&&l>1)[from,to]=[to,from];let a=l===1?String(rand(1,20)):l===2?String(rand(1,250)/10):String(rand(1,900)/100);if(k==='speed'&&l===1&&from==='km/h')a=String(18*rand(1,7));let f=factor(k,from,to),answer=convert(k,from,to,a);return {skill:k,text:'Zamień '+format(parse(a))+' '+from+' na '+to+'. Podaj dokładny wynik.',answer,from,to,input:a,hint:'1 '+from+' = '+format(f)+' '+to+'.',why:format(parse(a))+' · ('+format(f)+') = '+format(answer)+' '+to+'.'}}
function check(q,s){return eq(parse(s),q.answer)}
root.MatariumUnits=Object.freeze({groups,parse,rational,format,factor,convert,make,check,eq});
})(globalThis);
