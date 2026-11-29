(function engine(root){
"use strict";
const names={area:"Pole figury złożonej",perimeter:"Obwód wielokąta",missing:"Brakujący wymiar",grid:"Pole na siatce kwadratowej",roof:"Podział na prostokąt i trójkąt",reverse:"Wymiary z danego pola"},types={L:"Figura w kształcie litery L",U:"Figura z wcięciem",step:"Figura schodkowa",roof:"Prostokąt z trójkątem"};
const rect=(x,y,w,h)=>({kind:"rect",x,y,w,h,area:w*h}),tri=(x,y,w,h)=>({kind:"triangle",x,y,w,h,area:w*h/2}),sum=a=>a.reduce((s,n)=>s+n,0),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function build(kind,a,b,c,d){if(!Object.hasOwn(types,kind)||![a,b,c,d].every(v=>Number.isInteger(v)&&v>=1&&v<=12))throw Error("Wymiary muszą być liczbami całkowitymi od 1 do 12.");
 let W,H,points,horizontal,vertical,removed=[],area,details;
 if(kind==="L"){W=a+c;H=b+d;points=[[0,0],[W,0],[W,b],[a,b],[a,H],[0,H]];horizontal=[rect(0,0,W,b),rect(0,b,a,d)];vertical=[rect(0,0,a,H),rect(a,0,c,b)];removed=[rect(a,b,c,d)];area=W*H-c*d;details=`${W} × ${H} − ${c} × ${d} = ${area}`;}
 if(kind==="U"){W=2*a+c;H=b+d;points=[[0,0],[a,0],[a,b],[a+c,b],[a+c,0],[W,0],[W,H],[0,H]];horizontal=[rect(0,0,a,b),rect(a+c,0,a,b),rect(0,b,W,d)];vertical=[rect(0,0,a,H),rect(a,b,c,d),rect(a+c,0,a,H)];removed=[rect(a,0,c,b)];area=W*H-c*b;details=`${W} × ${H} − ${c} × ${b} = ${area}`;}
 if(kind==="step"){W=2*a+c;H=2*b+d;points=[[0,0],[a,0],[a,b],[a+c,b],[a+c,b+d],[W,b+d],[W,H],[0,H]];horizontal=[rect(0,0,a,b),rect(0,b,a+c,d),rect(0,b+d,W,b)];vertical=[rect(0,0,a,H),rect(a,b,c,H-b),rect(a+c,b+d,a,b)];removed=[rect(a,0,c,b),rect(a+c,0,a,b+d)];area=W*H-c*b-a*(b+d);details=`${W} × ${H} − ${c} × ${b} − ${a} × ${b+d} = ${area}`;}
 if(kind==="roof"){W=2*a;H=b+d+c;points=[[0,c],[a,0],[W,c],[W,H],[0,H]];horizontal=[rect(0,c,W,b+d),tri(0,0,W,c)];vertical=horizontal;area=W*(b+d)+W*c/2;details=`${W} × ${b+d} + ${W} × ${c} / 2 = ${area}`;}
 let edges=points.map((p,i)=>dist(p,points[(i+1)%points.length])),perimeter=sum(edges);
 return {kind,a,b,c,d,W,H,points,horizontal,vertical,removed,area,perimeter,edges,details}
}
function check(q,v){let s=String(v).trim().replace(",",".");if(!/^\d{1,8}(?:\.\d{1,3})?$/.test(s))return {valid:false,ok:false,why:"Wpisz nieujemną liczbę, bez jednostki."};return {valid:true,ok:Number(s)===q.answer,why:q.why}}
function make(k,l=1,rng=Math.random){if(!Object.hasOwn(names,k)||![1,2,3].includes(l))throw Error("Nieznany temat lub poziom.");let R=(a,b)=>a+Math.floor(rng()*(b-a+1)),kind=k==="roof"?"roof":k==="reverse"?"L":k==="grid"?["L","U","step"][R(0,l-1)]:["L","U","step"][R(0,l-1)],a=R(2,l+4),b=R(2,l+3),c=R(2,l+4),d=R(2,l+3);if(k==="grid"){a=R(1,3);b=R(1,3);c=R(1,3);d=R(1,3)}
 let m=build(kind,a,b,c,d),q={k,l,m,hidden:-1,grid:false,labels:true,unit:"cm²"};
 if(k==="area")Object.assign(q,{text:"Oblicz pole zaznaczonej figury. Wszystkie podane długości są w centymetrach.",answer:m.area,why:"Pole: "+m.details+" cm².",hint:"Uzupełnij figurę do prostokąta albo podziel ją na mniejsze prostokąty."});
 if(k==="perimeter")Object.assign(q,{text:"Oblicz obwód figury. Zsumuj długości wszystkich odcinków brzegu, także we wcięciu.",answer:m.perimeter,unit:"cm",why:"Obwód: "+m.edges.join(" + ")+" = "+m.perimeter+" cm.",hint:"Obwód to długość całego brzegu, nie suma pól."});
 if(k==="missing"){let i=R(0,m.edges.length-1);Object.assign(q,{hidden:i,text:"Oblicz długość boku oznaczonego znakiem zapytania. Wszystkie kąty figury są proste lub wklęsłe o mierze 270°.",answer:m.edges[i],unit:"cm",why:"Suma odcinków poziomych skierowanych w prawo jest równa sumie odcinków skierowanych w lewo; analogicznie dla pionowych. Brakująca długość: "+m.edges[i]+" cm.",hint:"Porównaj długości odcinków leżących w tym samym kierunku osi."})}
 if(k==="grid")Object.assign(q,{grid:true,labels:false,text:"Oblicz pole figury na siatce. Każdy mały kwadrat ma bok 1 cm.",answer:m.area,why:"Figura zawiera "+m.area+" kwadratów jednostkowych, więc jej pole wynosi "+m.area+" cm².",hint:"Policz kwadraty w kolejnych rzędach albo pogrupuj je w prostokąty."});
 if(k==="roof")Object.assign(q,{text:"Oblicz pole figury złożonej z prostokąta i trójkąta. Wysokość trójkąta jest zaznaczona linią przerywaną.",answer:m.area,why:"Pole prostokąta i trójkąta: "+m.details+" cm².",hint:"Pole trójkąta to połowa iloczynu podstawy i wysokości."});
 if(k==="reverse")Object.assign(q,{hidden:2,hideAll:true,text:`Pole figury wynosi ${m.area} cm². Prostokąt obejmujący figurę ma wymiary ${m.W} cm × ${m.H} cm. Wycięto prostokąt o wysokości ${d} cm. Oblicz jego szerokość oznaczoną znakiem zapytania.`,answer:c,unit:"cm",why:`Pole wycięcia: ${m.W} × ${m.H} − ${m.area} = ${c*d} cm². Szerokość: ${c*d} : ${d} = ${c} cm.`,hint:"Odejmij pole figury od pola całego prostokąta, a następnie podziel przez wysokość wycięcia."});
 q.id=k+":"+kind+":"+[a,b,c,d,q.hidden].join(":");return q
}
root.MatariumGeometria2=Object.freeze({names,types,build,make,check});
})(globalThis);
