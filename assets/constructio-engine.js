/* MATARIUM CONSTRUCTIO — Euclidean constructions and task generator. */
(function engine(root){
"use strict";
const names={triangle:"Nierówność trójkąta",sss:"Przystawanie trójkątów",perp:"Symetralna odcinka",bisect:"Dwusieczna kąta",build:"Konstrukcje geometryczne",proof:"Uzasadnienia geometryczne"};
const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],rad=n=>n*Math.PI/180;
function triangle(a,b,c){return [a,b,c].every(x=>Number.isFinite(x)&&x>0)&&a+b>c&&a+c>b&&b+c>a}
function circles(A,B,r,s){let L=d(A,B);if(![...A,...B,r,s].every(Number.isFinite)||!triangle(L,r,s))return null;let u=(r*r-s*s+L*L)/(2*L),v=Math.sqrt(Math.max(0,r*r-u*u)),ex=(B[0]-A[0])/L,ey=(B[1]-A[1])/L,M=[A[0]+u*ex,A[1]+u*ey];return [[M[0]-v*ey,M[1]+v*ex],[M[0]+v*ey,M[1]-v*ex]]}
function perpendicular(L,r){let A=[-L/2,0],B=[L/2,0],P=circles(A,B,r,r);return P?{A,B,P:P[0],Q:P[1],M:mid(A,B),r}:null}
function bisector(angle,r){if(!(angle>0&&angle<180&&r>0))return null;let O=[0,0],A=[r,0],B=[r*Math.cos(rad(angle)),r*Math.sin(rad(angle))];let p=circles(A,B,r,r);if(!p)return null;let P=d(p[0],O)>d(p[1],O)?p[0]:p[1];return {O,A,B,P,r,angle}}
function sss(c,b,a){let A=[0,0],B=[c,0],p=circles(A,B,b,a);return p?{A,B,C:p[0],D:p[1],a,b,c}:null}
function sas(a,b,angle){return [[0,0],[a,0],[b*Math.cos(rad(angle)),b*Math.sin(rad(angle))]]}
function ssa(){let A=[0,0],B=[10,0],angle=30,r=6,u=10*Math.cos(rad(angle)),v=Math.sqrt(r*r-100*Math.sin(rad(angle))**2);return [u-v,u+v].map(t=>[A,B,[t*Math.cos(rad(angle)),t*Math.sin(rad(angle))]])}
function make(k,l=1,rng=Math.random,includeExtra=false){
if(!names[k]||![1,2,3].includes(l))throw Error("Nieznany temat lub poziom.");
const r=(a,b)=>a+Math.floor(rng()*(b-a+1)),pick=a=>a[r(0,a.length-1)],a=r(3,10),b=r(3,10),n=r(2,8);
let q=(text,answer,options,why,hint)=>{let o=[...new Set(options)];if(!o.includes(answer))throw Error("Brak odpowiedzi");for(let i=o.length-1;i>0;i--){let j=r(0,i);[o[i],o[j]]=[o[j],o[i]]}return {k,l,text,answer,options:o,why,hint}};
if(k==="triangle"){
if(l===1){let c=pick([a+b,a+b+1,a+b-1,Math.abs(a-b)||1]);let ok=triangle(a,b,c);return q(`Czy z odcinków ${a}, ${b} i ${c} cm można zbudować trójkąt?`,ok?"Tak":"Nie",["Tak","Nie"],ok?"Suma dwóch krótszych boków jest większa od najdłuższego.":"Nierówność trójkąta nie jest spełniona (równość również nie wystarcza).","Uporządkuj długości i dodaj dwie najmniejsze.")}
let lo=Math.abs(a-b)+1,hi=a+b-1;if(l===2)return q(`Dwa boki trójkąta mają ${a} cm i ${b} cm. Jaka jest największa całkowita długość trzeciego boku?`,`${hi} cm`,[hi,hi+1,hi+2,lo].map(x=>`${x} cm`),`Trzeci bok jest mniejszy od ${a+b} cm, więc maksymalnie ${hi} cm.`,"Zastosuj ścisłą nierówność c < a + b.");
return q(`Dwa boki mają długości ${a} cm i ${b} cm. Ile dodatnich całkowitych długości trzeciego boku jest możliwych?`,String(hi-lo+1),[hi-lo+1,hi-lo+2,hi-lo,hi-lo+3].map(String),`Dopuszczalne liczby całkowite: od ${lo} do ${hi}, czyli ${hi-lo+1}.`,"|a − b| < c < a + b. Policz liczby całkowite między granicami.")}
if(k==="sss"){
let cases=[["Trzy pary odpowiednich boków są równe.","BBB","Równe trzy boki wyznaczają przystające trójkąty."],["Dwie pary odpowiednich boków i kąty między nimi są równe.","BKB","Kąt musi leżeć między znanymi bokami."],["Jedna para odpowiednich boków i oba kąty przy tym boku są równe.","KBK","Dwa kąty i zawarty między nimi bok wyznaczają trójkąt."],["Trzy pary odpowiednich kątów są równe.","Nie wystarcza","Takie trójkąty mogą różnić się skalą."],["Dwie pary odpowiednich boków i kąty leżące naprzeciw krótszych spośród tych boków są równe.","Nie wystarcza","Taki zestaw danych może wyznaczać dwa nieprzystające trójkąty."]];
let c=pick(l===1?cases.slice(0,3):l===2?cases.slice(0,4):cases);return q(c[0]+" Która cecha gwarantuje przystawanie?",c[1],["BBB","BKB","KBK","Nie wystarcza"],c[2],"B oznacza bok, K kąt. Zwróć uwagę na kolejność danych.")}
if(k==="perp"){
if(l===1)return q(`P leży na symetralnej AB, a PA = ${n+3} cm. Ile wynosi PB?`,`${n+3} cm`,[n+3,n+2,n+4,2*(n+3)].map(x=>`${x} cm`),"Każdy punkt symetralnej jest równoodległy od końców odcinka.","PA = PB.");
if(l===2)return q(`P jest równoodległy od A i B, a A ≠ B. Gdzie leży P?`,"Na symetralnej AB",["Na symetralnej AB","Zawsze na AB","Zawsze w środku AB","Na dowolnej prostej równoległej do AB"],"Zachodzi także twierdzenie odwrotne: PA = PB oznacza, że P należy do symetralnej AB.","Szukamy zbioru punktów o jednakowej odległości od A i B.");
return q(`AB = ${2*n} cm. Punkt P leży na symetralnej AB, a M to środek AB. Jeśli PM = ${n} cm, ile wynosi PA²?`,String(2*n*n),[2*n*n,n*n,4*n*n,2*n].map(String),`AM = PM = ${n}. Z twierdzenia Pitagorasa PA² = ${n}² + ${n}² = ${2*n*n}.`,"Trójkąt AMP jest prostokątny w M.")}
if(k==="bisect"){
let alpha=2*r(15,80);
if(l<3)return q(`Dwusieczna dzieli kąt ${alpha}° na dwa równe kąty. Ile ma każdy?`,`${alpha/2}°`,[alpha/2,alpha,alpha/2+5,180-alpha/2].map(x=>`${x}°`),`Każda część ma ${alpha}° / 2 = ${alpha/2}°.`,"Podziel miarę kąta przez 2.");
return q(`P leży wewnątrz kąta, na jego dwusiecznej. Odległość P od jednego ramienia (mierzona prostopadle do jego prostej) wynosi ${n} cm. Jaka jest odległość od prostej drugiego ramienia?`,`${n} cm`,[n,n+2,n*2,n-1].map(x=>`${x} cm`),"Dwusieczna jest zbiorem punktów wewnątrz kąta, jednakowo odległych od prostych zawierających ramiona.","Odległość od prostej mierzymy prostopadle.")}
if(k==="build"){
let c=pick(l===1?[0,1]:l===2?[0,1,2]:[0,1,2,3]);
let all=[
["Konstrukcja symetralnej AB: jaki promień dwóch jednakowych okręgów zapewni dwa punkty przecięcia?","Większy niż połowa AB",["Większy niż połowa AB","Równy połowie AB","Mniejszy niż połowa AB","Dowolny dodatni"],"Okręgi muszą mieć dwa różne punkty wspólne.","Sprawdź nierówność AB < 2r."],
["Konstrukcja dwusiecznej: łuk o środku O przeciął ramiona w A i B. Co teraz?","Narysować równe łuki z A i B",["Narysować równe łuki z A i B","Połączyć A z B i zakończyć","Narysować dowolną prostą przez O","Narysować łuk tylko z A"],"Przecięcie jednakowych łuków daje punkt równoodległy od A i B; połącz go z O.","Kolejny punkt ma być jednakowo odległy od A i B."],
["Konstrukcja trójkąta z trzech boków: AB jest już narysowany. Jak znaleźć C?","Przeciąć okręgi o środkach A i B",["Przeciąć okręgi o środkach A i B","Wybrać dowolny punkt nad AB","Narysować symetralną i wybrać jej środek","Zawsze poprowadzić prostopadłą w A"],"Promienie okręgów to wymagane długości AC i BC.","C musi mieć dwie ustalone odległości."],
["Okręgi o środkach A i B mają dwa punkty przecięcia. Co wynika dla konstrukcji BBB?","Dwa lustrzane położenia tego samego trójkąta",["Dwa lustrzane położenia tego samego trójkąta","Dwa nieprzystające trójkąty","Brak trójkąta","Nieskończenie wiele kształtów"],"Oba trójkąty mają te same trzy długości, więc są przystające (BBB).","Odbicie względem AB zachowuje długości."]];
return q(...[all[c][0],all[c][1],all[c][2],all[c][3],all[c][4]])}
let cases=[
["AB = AC, M jest środkiem BC. Dlaczego trójkąty ABM i ACM są przystające?","BBB: AB=AC, BM=CM, AM wspólny",["BBB: AB=AC, BM=CM, AM wspólny","BKB: bez wskazania kąta","Ponieważ tak wyglądają","Ponieważ każdy trójkąt jest równoramienny"],"Trzy pary boków są równe, więc zachodzi BBB.","Wykorzystaj definicję środka i wspólny bok."],
["P i Q są różnymi punktami przecięcia jednakowych okręgów o środkach A i B. Dlaczego prosta PQ jest symetralną AB?","PA=PB i QA=QB",["PA=PB i QA=QB","PA=QA bez innych danych","PQ=AB zawsze","Bo okręgi mają równe pola"],"P i Q należą do zbioru punktów równoodległych od A i B; dwa różne punkty wyznaczają symetralną.","Zastosuj twierdzenie odwrotne o symetralnej."],
["OA = OB, PA = PB, O ≠ P. Punkt P leży wewnątrz kąta AOB. Dlaczego OP jest dwusieczną?","Trójkąty OAP i OBP są przystające (BBB)",["Trójkąty OAP i OBP są przystające (BBB)","Ponieważ OA jest równoległe do OB","Ponieważ kąty A i B są proste","Ponieważ OP jest zawsze równe AB"],"OA=OB, PA=PB oraz wspólny OP. Z BBB wynika równość kątów AOP i POB.","Wskaż trzy pary równych boków."],
["W trójkątach ABC i DEF zachodzi AB=DE, AC=DF, ∠BAC=∠EDF. Co wynika?","BC=EF na mocy BKB",["BC=EF na mocy BKB","BC=EF na mocy BBB bez trzeciego boku","Tylko pola są równe, boki nie muszą","Nie da się wywnioskować niczego"],"Znane kąty leżą między równymi bokami. Z BKB wynika przystawanie i równość odpowiednich pozostałych boków.","Zwróć uwagę na położenie kąta."]];
let z=pick(includeExtra?(l===1?cases.slice(0,2):l===2?cases.slice(0,3):cases):(l===1?[cases[0]]:[cases[0],cases[3]]));return q(...z)
}
root.MatariumConstructio=Object.freeze({names,d,mid,triangle,circles,perpendicular,bisector,sss,sas,ssa,make});
})(globalThis);
