/* MATARIUM LOGIC — structured proofs, alternative derivations, exact counterexamples. */
(function(root){
'use strict';
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[rand(0,a.length-1)];
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=rand(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
const rules={definition:'Definicja / zapis liczby',algebra:'Przekształcenie algebraiczne',divisibility:'Definicja podzielności',angles:'Suma kątów / kąty przyległe',equal:'Równość / podstawienie',geometry:'Własność figury',arithmetic:'Działania na liczbach',conclusion:'Wniosek z ustalonych zależności'};
const route=(rule,...from)=>({rule,from}),node=(id,label,...routes)=>({id,label,routes}),given=(id,label)=>node(id,label);
function proof(title,claim,nodes,target,hint,model){return {kind:'proof',title,claim,nodes,target,hint,model}}
const families={
div3:{skill:'div',make(l){let k=l===1?3:pick([3,5,7]),m=(k-1)/2;return proof('Suma kolejnych liczb','Wykaż, że suma '+k+' kolejnych liczb całkowitych jest podzielna przez '+k+'.',[
given('g','n jest dowolną liczbą całkowitą; liczby to n, n+1, …, n+'+(k-1)),
node('s','S = '+k+'n + '+k*m,route('algebra','g')),
node('mid','Środkowa liczba to n+'+m,route('definition','g')),
node('pair','S = '+k+' · (n+'+m+')',route('algebra','s'),route('algebra','mid','g')),
node('int','n+'+m+' jest liczbą całkowitą',route('arithmetic','g'),route('arithmetic','mid')),
node('t','S jest podzielna przez '+k,route('divisibility','pair','int')),
node('x','S = '+k+'n + '+m)
],'t','Zapisz sumę jako iloczyn '+k+' i liczby całkowitej.','Niech n ∈ ℤ. S = '+k+'n + '+k*m+' = '+k+'(n+'+m+'). Ponieważ n+'+m+' ∈ ℤ, suma jest podzielna przez '+k+'. Można także grupować liczby symetrycznie wokół środkowej.')}},
divProd:{skill:'div',make(l){let k=l===1?2:pick([2,3,4,5]);return proof('Różnica kwadratów','Wykaż, że różnica kwadratów dwóch liczb całkowitych różniących się o '+k+' jest podzielna przez '+k+'.',[
given('g','n ∈ ℤ; liczby to n i n+'+k),
node('s','D = (n+'+k+')² − n²',route('definition','g')),
node('expand','D = '+2*k+'n + '+k*k,route('algebra','s')),
node('fact','D = '+k+'(2n+'+k+')',route('algebra','expand'),route('algebra','s')),
node('int','2n+'+k+' jest liczbą całkowitą',route('arithmetic','g')),
node('t','D jest podzielne przez '+k,route('divisibility','fact','int')),
node('x','D = '+k*k)
],'t','Rozwiń kwadrat lub zastosuj różnicę kwadratów.','(n+'+k+')² − n² = (n+'+k+'−n)(n+'+k+'+n) = '+k+'(2n+'+k+'). Drugi czynnik jest całkowity, więc różnica jest podzielna przez '+k+'.')}},
algOdd:{skill:'alg',make(l){let k=l===1?2:pick([2,4,6,8]);return proof('Kwadrat liczby nieparzystej','Wykaż, że kwadrat dowolnej liczby nieparzystej jest nieparzysty.',[
given('g','a jest dowolną liczbą nieparzystą'),
node('n','a = 2n+1 dla pewnego n ∈ ℤ',route('definition','g')),
node('s','a² = 4n² + 4n + 1',route('algebra','n')),
node('f','a² = 2(2n²+2n)+1',route('algebra','s'),route('algebra','n')),
node('i','2n²+2n jest całkowite',route('arithmetic','n')),
node('t','a² jest nieparzyste',route('definition','f','i')),
node('x','a² = 4n²+1')
],'t','Liczbę nieparzystą przedstaw w postaci 2n+1.','a = 2n+1, n ∈ ℤ. a² = (2n+1)² = 4n²+4n+1 = 2(2n²+2n)+1. Wyrażenie w nawiasie jest całkowite, więc kwadrat jest nieparzysty.')}},
algIdentity:{skill:'alg',make(l){let k=l===1?2:rand(2,8);return proof('Rachunek bez zgadywania','Uzasadnij, że suma liczby x powiększonej o '+k+' i liczby x pomniejszonej o '+k+' jest równa 2x dla każdego x.',[
given('g','x jest dowolną liczbą'),
node('a','Pierwsza liczba: x+'+k,route('definition','g')),
node('b','Druga liczba: x−'+k,route('definition','g')),
node('s','S = (x+'+k+') + (x−'+k+')',route('definition','a','b'),route('definition','g')),
node('t','S = 2x',route('algebra','s')),
node('x','S = 2x+'+2*k)
],'t','Dodaj wyrażenia i zredukuj wyrazy podobne.','(x+'+k+')+(x−'+k+') = x+x+'+k+'−'+k+' = 2x. Równość nie zależy od wybranej wartości x.')}},
geoExt:{skill:'geo',make(l){let a=l===1?45:rand(25,75),b=rand(20,80);return proof('Kąt zewnętrzny','Wykaż, że kąt zewnętrzny przy wierzchołku C trójkąta ABC jest sumą kątów wewnętrznych przy A i B.',[
given('g','α, β, γ to kąty wewnętrzne trójkąta; δ jest kątem przyległym do γ'),
node('sum','α + β + γ = 180°',route('angles','g')),
node('ext','γ + δ = 180°',route('angles','g')),
node('a','α + β = 180° − γ',route('algebra','sum')),
node('b','δ = 180° − γ',route('algebra','ext')),
node('t','δ = α + β',route('equal','a','b'),route('algebra','sum','ext')),
node('x','δ = γ')
],'t','Dwa różne wyrażenia są równe 180°.','Z sumy kątów w trójkącie α+β+γ=180°. Z przyległości γ+δ=180°. Odejmując γ, otrzymujemy δ=α+β.')}},
geoIso:{skill:'geo',make(l){let v=l===1?40:2*rand(20,65),base=(180-v)/2;return proof('Trójkąt równoramienny','W trójkącie ABC zachodzi AC = BC, a kąt przy C ma '+v+'°. Uzasadnij, że kąt przy A ma '+base+'°.',[
given('g','AC = BC; ∠C = '+v+'°'),
node('e','∠A = ∠B',route('geometry','g')),
node('s','∠A + ∠B + '+v+'° = 180°',route('angles','g')),
node('r','2 · ∠A = '+(180-v)+'°',route('equal','e','s')),
node('t','∠A = '+base+'°',route('algebra','r')),
node('x','∠A = '+(180-v)+'°')
],'t','W trójkącie równoramiennym kąty przy podstawie są równe.','AC=BC, więc ∠A=∠B. Z sumy kątów trójkąta 2∠A+'+v+'°=180°, stąd ∠A='+base+'°.')}},
geoRect:{skill:'geo',make(l){return proof('Przekątne prostokąta','Uzasadnij, korzystając z twierdzenia Pitagorasa, że przekątne dowolnego prostokąta mają tę samą długość.',[
given('g','ABCD jest prostokątem o bokach a i b, a,b>0'),
node('p','Trójkąty ABC i BAD są prostokątne; ich przyprostokątne mają długości a i b',route('geometry','g')),
node('ac','AC² = a²+b²',route('geometry','p')),
node('bd','BD² = a²+b²',route('geometry','p')),
node('eq','AC² = BD²',route('equal','ac','bd')),
node('t','AC = BD',route('arithmetic','eq','g')),
node('x','AC = a+b')
],'t','Zastosuj Pitagorasa dwa razy.','AC²=a²+b² i BD²=a²+b². Obie długości są dodatnie, więc z AC²=BD² wynika AC=BD.')}},
counterMultiple:{skill:'counter',make(l){let k=l===1?2:rand(2,6),m=pick([2,3,4]);return counter('Podzielność','Każda liczba całkowita podzielna przez '+k+' jest podzielna przez '+k*m+'.',1,[-30,30],a=>a[0]%k===0,a=>a[0]%(k*m)===0,a=>a[0]+' jest podzielne przez '+k+', ale nie przez '+k*m+'.',[k])}},
counterSquare:{skill:'counter',make(l){let k=l===1?4:pick([3,4,5,6]);return counter('Iloczyn kolejnych liczb','Iloczyn n(n+1) jest podzielny przez '+k+' dla każdej liczby całkowitej n.',1,[-20,20],()=>true,a=>a[0]*(a[0]+1)%k===0,a=>'n(n+1) = '+a[0]*(a[0]+1)+' nie dzieli się przez '+k+'.',[1])}},
counterProduct:{skill:'counter',make(l){let k=l===1?2:pick([2,3,5]);return counter('Iloczyn i czynniki','Jeżeli iloczyn dwóch liczb całkowitych jest podzielny przez '+k+', to obie liczby są podzielne przez '+k+'.',2,[-15,15],a=>a[0]*a[1]%k===0,a=>a.every(x=>x%k===0),a=>'Iloczyn '+a[0]*a[1]+' dzieli się przez '+k+', lecz co najmniej jeden czynnik nie.',[k,1])}},
counterOrder:{skill:'counter',make(l){return counter('Nierówności','Jeśli a < b, to a² < b² dla wszystkich liczb całkowitych a,b.',2,[-15,15],a=>a[0]<a[1],a=>a[0]**2<a[1]**2,a=>a[0]+' < '+a[1]+', ale '+a[0]**2+' ≥ '+a[1]**2+'.',[-2,1])}}
};
function counter(title,claim,arity,bounds,assume,conclude,why,example){return {kind:'counter',title,claim,arity,bounds,assume,conclude,why,example}}
function build(id,l=2){let q=families[id].make(l);q.id=id;q.skill=families[id].skill;return q}
function same(a,b){return a.length===b.length&&new Set(a).size===a.length&&a.every(x=>b.includes(x))}
function validate(q,proved,id,rule,from){let n=q.nodes.find(n=>n.id===id);if(!n||proved.includes(id)||!n.routes.length)return {ok:false,reason:'Ten wniosek nie jest dostępny lub został już udowodniony.'};if(!from.every(x=>proved.includes(x)))return {ok:false,reason:'Użyj tylko ustalonych przesłanek.'};let r=n.routes.find(r=>same(r.from,from));if(!r)return {ok:false,reason:'Wybrane przesłanki nie wystarczają do tego wniosku w tym modelu. Sprawdź zależności.'};if(!n.routes.some(r=>r.rule===rule&&same(r.from,from)))return {ok:false,reason:'Przesłanki pasują, ale wybierz właściwą regułę uzasadnienia.'};return {ok:true,reason:'Wniosek uzasadniony.'}}
function initial(q){return q.nodes.filter(n=>!n.routes.length&&n.id==='g').map(n=>n.id)}
function available(q,proved){return q.nodes.filter(n=>!proved.includes(n.id)).flatMap(n=>n.routes.filter(r=>r.from.every(x=>proved.includes(x))).map(r=>({id:n.id,...r})))}
function counterCheck(q,a){if(a.length!==q.arity||a.some(x=>!Number.isInteger(x)||x<q.bounds[0]||x>q.bounds[1]))return {ok:false,valid:false,reason:'Wpisz liczby całkowite z podanego zakresu.'};let p=q.assume(a),c=q.conclude(a);return {valid:true,ok:p&&!c,assumption:p,conclusion:c,reason:!p?'Założenie nie jest spełnione. To nie jest kontrprzykład.':c?'Wniosek jest prawdziwy dla tych danych. Poszukaj innych liczb.':q.why(a)}}
root.MatariumLogic=Object.freeze({families,rules,build,validate,initial,available,counterCheck,shuffle});
})(globalThis);
