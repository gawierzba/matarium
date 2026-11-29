(function engine(root){
"use strict";
const types={L:"Graniastosłup o podstawie L",U:"Graniastosłup o podstawie U",stack:"Bryła z dwóch prostopadłościanów",hole:"Bryła z otworem przelotowym"},names={base:"Pole i obwód podstawy",volume:"Objętość graniastosłupa",surface:"Pole powierzchni całkowitej",height:"Wysokość z objętości",stack:"Bryły złożone — rozszerzenie",hole:"Otwór przelotowy — rozszerzenie"},extra=["stack","hole"];
const directions=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],key=(x,y,z)=>`${x},${y},${z}`;
function build(kind,a,b,c,d,h){if(!Object.hasOwn(types,kind)||![a,b,c,d,h].every(n=>Number.isInteger(n)&&n>=1&&n<=8))throw Error("Wymiary: liczby całkowite od 1 do 8.");let W=a+c,D=b+d,H=h,P,O,V,S,description,steps,contains;
 if(kind==="L"){P=W*D-c*d;O=2*(W+D);contains=(x,y,z)=>z<h&&!(x>=a&&y>=b);description=`Podstawa: prostokąt ${W} × ${D} cm z wyciętym narożnikiem ${c} × ${d} cm. Wysokość: ${h} cm.`}
 if(kind==="U"){W=2*a+c;P=W*D-c*b;O=2*(W+D+b);contains=(x,y,z)=>z<h&&!(x>=a&&x<a+c&&y<b);description=`Podstawa: prostokąt ${W} × ${D} cm z wcięciem o szerokości ${c} cm i głębokości ${b} cm. Po obu stronach wcięcia pozostają ramiona po ${a} cm. Wysokość: ${h} cm.`}
 if(kind==="stack"){H=h+d;P=W*D;O=2*(W+D);V=W*D*h+a*b*d;S=2*(W*D+W*h+D*h)+2*(a+b)*d;contains=(x,y,z)=>z<h||(x<a&&y<b);description=`Dolny prostopadłościan ${W} × ${D} × ${h} cm; na nim w narożniku drugi ${a} × ${b} × ${d} cm. Stykają się prostokątem ${a} × ${b} cm.`;steps=[`Objętość: ${W} × ${D} × ${h} + ${a} × ${b} × ${d} = ${V} cm³.`,`Pole: suma powierzchni obu prostopadłościanów pomniejszona o dwa pola wspólnego styku ${a*b} cm².`,`Powierzchnia całkowita: ${S} cm².`]}
 if(kind==="hole"){W=2*a+c;D=2*b+d;P=W*D-c*d;O=2*(W+D)+2*(c+d);contains=(x,y,z)=>z<h&&!(x>=a&&x<a+c&&y>=b&&y<b+d);description=`Prostopadłościan ${W} × ${D} × ${h} cm z prostokątnym otworem ${c} × ${d} cm przechodzącym przez całą wysokość. Otwór nie styka się z zewnętrznymi ścianami.`}
 if(kind!=="stack"){V=P*h;S=2*P+O*h;steps=[`Pole podstawy: ${W} × ${D} − ${kind==="U"?c*b:c*d} = ${P} cm².`,`Obwód podstawy${kind==="hole"?" (zewnętrzny i wewnętrzny łącznie)":""}: ${O} cm.`,`Objętość: ${P} × ${h} = ${V} cm³.`,`Powierzchnia boczna: ${O} × ${h} = ${O*h} cm².`,`Powierzchnia całkowita: 2 × ${P} + ${O*h} = ${S} cm².`]}
 return {kind,a,b,c,d,h,W,D,H,P,O,V,S,description,steps,contains}
}
function mesh(m){let cells=new Set(),faces=[];for(let x=0;x<m.W;x++)for(let y=0;y<m.D;y++)for(let z=0;z<m.H;z++)if(m.contains(x,y,z))cells.add(key(x,y,z));
 for(let k of cells){let p=k.split(",").map(Number);for(let n of directions){if(cells.has(key(...p.map((v,i)=>v+n[i]))))continue;let i=n.findIndex(v=>v),j=(i+1)%3,l=(i+2)%3;let o=p.slice();if(n[i]>0)o[i]++;let points=[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>{let q=o.slice();q[j]+=u;q[l]+=v;return q});faces.push({points,n,center:o.map((v,i)=>v+(n[i]===0?.5:0))})}}
 return {cells,faces}
}
function make(k,l=1,rng=Math.random){if(!Object.hasOwn(names,k)||![1,2,3].includes(l))throw Error("Nieznany temat.");let R=(a,b)=>a+Math.floor(rng()*(b-a+1)),kind=extra.includes(k)?k:l===1?"L":R(0,1)?"L":"U",a=R(2,l+2),b=R(2,l+2),c=R(1,l+2),d=R(1,l+2),h=R(2,l+3),m=build(kind,a,b,c,d,h),q={k,l,m,unit:"cm³",text:"",answer:0,why:"",hint:"",id:k+":"+kind+":"+[a,b,c,d,h].join(":")};
 if(k==="base"){let ask=l===3&&R(0,1)?"O":"P";q.text=ask==="O"?"Oblicz obwód podstawy.":"Oblicz pole jednej podstawy.";q.answer=m[ask];q.unit=ask==="O"?"cm":"cm²";q.hint="Oblicz pole przez odjęcie wycięcia lub zsumuj wszystkie odcinki brzegu.";q.why=m.steps[ask==="O"?1:0]}
 if(k==="volume"||k==="stack"||k==="hole"){q.text="Oblicz objętość bryły.";q.answer=m.V;q.hint=k==="stack"?"Dodaj objętości dwóch prostopadłościanów.":"Pomnóż pole przekroju poziomego przez wysokość.";q.why=m.steps[k==="stack"?0:2];if(extra.includes(k)&&l>1&&R(0,1)){q.text="Oblicz pole całej powierzchni bryły, włącznie z powierzchniami wewnątrz otworu, jeśli występuje.";q.answer=m.S;q.unit="cm²";q.hint=k==="stack"?"Odejmij dwukrotnie pole styku.":"Uwzględnij ściany wewnętrzne otworu.";q.why=m.steps.slice(-2).join(" ")}}
 if(k==="surface"){q.text="Oblicz pole powierzchni całkowitej graniastosłupa.";q.answer=m.S;q.unit="cm²";q.hint="Dodaj pola dwóch podstaw i pole boczne (obwód podstawy × wysokość).";q.why=m.steps.slice(0,2).concat(m.steps.slice(3)).join(" ")}
 if(k==="height"){q.text=`Objętość wynosi ${m.V} cm³. Pole podstawy wynosi ${m.P} cm². Oblicz wysokość graniastosłupa.`;q.answer=h;q.unit="cm";q.hint="Podziel objętość przez pole podstawy.";q.why=`${m.V} : ${m.P} = ${h} cm.`}
 return q
}
function check(q,v){let s=String(v).trim().replace(",",".");if(!/^\d{1,8}(?:\.\d{1,3})?$/.test(s))return {valid:false,ok:false,why:"Wpisz nieujemną liczbę bez jednostki."};return {valid:true,ok:Number(s)===q.answer,why:q.why}}
root.MatariumSolids3=Object.freeze({types,names,extra,build,mesh,make,check})
})(globalThis);
