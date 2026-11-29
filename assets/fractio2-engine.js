(function engine(root){
"use strict";
const names={improper:"Liczba mieszana na ułamek",mixed:"Ułamek na liczbę mieszaną",compare:"Porównywanie liczb mieszanych",add:"Dodawanie liczb mieszanych",sub:"Odejmowanie liczb mieszanych",mul:"Mnożenie liczb mieszanych",div:"Dzielenie liczb mieszanych"};
const symbols={add:"+",sub:"−",mul:"×",div:":"};
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)||1}
function reduce(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0||n<0)throw Error("Oczekiwano nieujemnego ułamka o dodatnim mianowniku.");let g=gcd(n,d);return [n/g,d/g]}
function parts(w,n,d){if(![w,n,d].every(Number.isSafeInteger)||w<0||w>12||n<0||d<1||d>24||n>=d)throw Error("Wpisz część całkowitą od 0 do 12, dodatni mianownik do 24 i licznik od 0 do mianownika minus 1.");return {w,n,d}}
const improper=a=>[a.w*a.d+a.n,a.d];
function mixed(n,d){let [a,b]=reduce(n,d);return {w:Math.floor(a/b),n:a%b,d:b}}
function text(a){return a.n?(a.w?a.w+" ":"")+a.n+"/"+a.d:String(a.w)}
function frac(n,d){return n+"/"+d}
function parse(v){let s=String(v).trim(),m=s.match(/^(\d{1,6})\s+(\d{1,6})\s*\/\s*(\d{1,6})$/);if(m){let w=+m[1],n=+m[2],d=+m[3];return d&&n<d?{w,n,d,form:"mixed",pair:[w*d+n,d]}:null}m=s.match(/^(\d{1,9})\s*\/\s*(\d{1,9})$/);if(m&&+m[2])return {form:"fraction",pair:[+m[1],+m[2]]};if(/^\d{1,9}$/.test(s))return {form:"integer",pair:[+s,1]};return null}
function calc(k,a,b){let [x,d]=improper(a),[y,e]=improper(b),n,q,steps=[];
 if(k==="add"||k==="sub"){let l=d*e/gcd(d,e),u=x*l/d,v=y*l/e;if(k==="sub"&&u<v)throw Error("W tej pracowni odejmujemy tak, aby wynik był nieujemny.");n=k==="add"?u+v:u-v;q=l;steps=["Zamień liczby mieszane: "+text(a)+" = "+frac(x,d)+", "+text(b)+" = "+frac(y,e)+".","Wspólny mianownik: "+l+". "+frac(x,d)+" = "+frac(u,l)+", "+frac(y,e)+" = "+frac(v,l)+".",frac(u,l)+" "+symbols[k]+" "+frac(v,l)+" = "+frac(n,q)+"."];if(k==="sub"){let an=a.n*l/d,bn=b.n*l/e;if(an<bn)steps.push("Możesz też pożyczyć 1 całość z części całkowitej pierwszej liczby: "+a.w+" i "+frac(an,l)+" = "+(a.w-1)+" i "+frac(an+l,l)+".")}}
 else if(k==="mul"){n=x*y;q=d*e;steps=["Zamień liczby mieszane na ułamki: "+frac(x,d)+" i "+frac(y,e)+".",frac(x,d)+" × "+frac(y,e)+" = "+frac(n,q)+"."]}
 else if(k==="div"){if(!y)throw Error("Nie wolno dzielić przez zero.");n=x*e;q=d*y;steps=["Zamień liczby mieszane na ułamki: "+frac(x,d)+" i "+frac(y,e)+".","Odwróć tylko drugi ułamek: "+frac(e,y)+".",frac(x,d)+" × "+frac(e,y)+" = "+frac(n,q)+"."]}
 else throw Error("Nieznane działanie.");
 let [rn,rd]=reduce(n,q),m=mixed(n,q);steps.push("Skróć wynik: "+frac(n,q)+" = "+frac(rn,rd)+".","Wydziel całe jednostki: "+text(m)+".");return {pair:[rn,rd],raw:[n,q],mixed:m,steps}
}
function check(q,v){if(q.k==="compare")return {valid:["<","=",">"].includes(v),ok:v===q.answer,why:"Porównujemy iloczyny krzyżowe: "+q.cross.join(" oraz ")+". Poprawny znak: "+q.answer+"."};
 let p=parse(v);if(!p)return {valid:false,ok:false,why:"Wpisz liczbę całkowitą, ułamek a/b lub liczbę mieszaną w formacie 2 1/3."};let [n,d]=q.answer;let equal=BigInt(p.pair[0])*BigInt(d)===BigInt(n)*BigInt(p.pair[1]);let form=true;
 if(q.k==="improper")form=p.form==="fraction"&&p.pair[0]>=p.pair[1];
 if(q.k==="mixed"){let m=mixed(n,d);form=m.w===0?p.form==="fraction":m.n===0?p.form==="integer":p.form==="mixed"}
 return {valid:true,ok:equal&&form,why:!equal?"Wartość nie jest poprawna. "+q.why:!form?"Wartość jest poprawna, ale nie ma wymaganej postaci. "+q.why:"Poprawna wartość i postać. "+q.why}
}
function make(k,l=1,rng=Math.random){if(!Object.hasOwn(names,k)||![1,2,3].includes(l))throw Error("Nieznany temat lub poziom.");let R=(a,b)=>a+Math.floor(rng()*(b-a+1)),D=l===1?6:l===2?10:12;
 function random(){let d=R(2,D);return parts(R(1,l+2),R(1,d-1),d)}
 let a=random(),b=random();if(l===1&&(k==="add"||k==="sub"))b=parts(b.w,R(1,a.d-1),a.d);
 let [x,d]=improper(a),[y,e]=improper(b),question,answer,why,hint,cross;
 if(k==="improper"){question="Zamień "+text(a)+" na ułamek niewłaściwy.";answer=[x,d];why=text(a)+" = ("+a.w+" × "+d+" + "+a.n+")/"+d+" = "+frac(x,d)+".";hint="Pomnóż część całkowitą przez mianownik i dodaj licznik."}
 else if(k==="mixed"){question="Zamień "+frac(x,d)+" na liczbę mieszaną.";answer=[x,d];why=x+" : "+d+" = "+a.w+" (reszta "+a.n+"), więc "+frac(x,d)+" = "+text(mixed(x,d))+".";hint="Podziel licznik przez mianownik. Reszta będzie licznikiem części ułamkowej."}
 else if(k==="compare"){if(R(0,4)===0){b=parts(a.w,a.n*2,a.d*2);[y,e]=improper(b)}cross=[x*e,y*d];answer=cross[0]===cross[1]?"=":cross[0]<cross[1]?"<":">";question="Porównaj "+text(a)+" oraz "+text(b)+".";why="";hint="Zamień obie liczby na ułamki niewłaściwe i porównaj iloczyny krzyżowe."}
 else {if(k==="sub"&&x*e<y*d)[a,b]=[b,a];let c=calc(k,a,b);question="Oblicz "+text(a)+" "+symbols[k]+" "+text(b)+". Podaj dokładny wynik.";answer=c.pair;why=c.steps.join(" ");hint=k==="add"||k==="sub"?"Sprowadź ułamki do wspólnego mianownika.":k==="mul"?"Zamień liczby mieszane na ułamki niewłaściwe i pomnóż.":"Zamień na ułamki niewłaściwe. Odwróć drugi ułamek i pomnóż."}
 return {k,l,a,b,question,answer,why,hint,cross,id:k+":"+text(a)+":"+text(b)}
}
root.MatariumFractio2=Object.freeze({names,symbols,parts,improper,mixed,text,frac,reduce,parse,calc,check,make});
})(globalThis);
