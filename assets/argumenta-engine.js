(function engine(root){
"use strict";
const names={number:"Dowody liczbowe",algebra:"Dowody algebraiczne",geometry:"Dowody geometryczne",reason:"Uzasadnianie kroków",error:"Wykrywanie błędów",counter:"Kontrprzykłady"};
const step=(id,text,reason,from=[])=>({id,text,reason,from});
const proof=(id,group,claim,given,steps,hint,diagram="")=>({id,group,claim,given,steps,hint,diagram});
const proofs=[
proof("evenSum","number","Wykaż, że suma dwóch dowolnych liczb parzystych jest parzysta.","a i b są parzystymi liczbami całkowitymi.",[
step("a","a = 2m dla pewnej liczby całkowitej m.","Definicja liczby parzystej."),
step("b","b = 2n dla pewnej liczby całkowitej n.","Definicja liczby parzystej."),
step("s","a + b = 2m + 2n = 2(m + n).","Podstawienie i wyłączenie wspólnego czynnika.",["a","b"]),
step("t","m + n jest liczbą całkowitą, więc a + b jest parzyste.","Definicja liczby parzystej.",["s"])],"Zapisz każdą liczbę parzystą jako dwukrotność liczby całkowitej."),
proof("oddNeighbors","number","Wykaż, że suma dwóch kolejnych liczb naturalnych jest nieparzysta.","Rozpatrujemy dowolne dwie kolejne liczby naturalne.",[
step("a","Oznaczmy liczby przez n oraz n + 1, gdzie n jest liczbą naturalną.","Zapis kolejnych liczb."),
step("s","n + (n + 1) = 2n + 1.","Redukcja wyrazów podobnych.",["a"]),
step("t","Liczba 2n + 1 jest nieparzysta, więc teza jest prawdziwa.","Definicja liczby nieparzystej.",["s"])],"Nie wybieraj konkretnego n. Dowód ma działać dla dowolnej liczby."),
proof("divSix","number","Wykaż, że suma trzech kolejnych liczb parzystych jest podzielna przez 6.","Rozpatrujemy dowolne trzy kolejne parzyste liczby całkowite.",[
step("a","Oznaczmy liczby przez 2n, 2n + 2, 2n + 4, gdzie n jest liczbą całkowitą.","Zapis kolejnych liczb parzystych."),
step("s","2n + (2n + 2) + (2n + 4) = 6n + 6.","Redukcja wyrazów podobnych.",["a"]),
step("f","6n + 6 = 6(n + 1).","Wyłączenie wspólnego czynnika.",["s"]),
step("t","n + 1 jest liczbą całkowitą, więc suma jest podzielna przez 6.","Definicja podzielności.",["f"])],"Spróbuj zapisać sumę jako 6 razy liczba całkowita."),
proof("rectangle","algebra","Wykaż, że po zwiększeniu każdego boku kwadratu o 2 cm jego pole zwiększy się o (4a + 4) cm².","Bok początkowego kwadratu ma długość a cm, gdzie a > 0.",[
step("p","Pole początkowe wynosi a² cm².","Wzór na pole kwadratu."),
step("q","Pole nowego kwadratu wynosi (a + 2)² cm².","Wzór na pole kwadratu."),
step("s","Różnica pól to [(a + 2)² − a²] cm².","Odjęcie pola początkowego od końcowego.",["p","q"]),
step("t","(a + 2)² − a² = a² + 4a + 4 − a² = 4a + 4. To żądana różnica pól.","Mnożenie sum i redukcja wyrazów podobnych.",["s"])],"Oblicz oba pola, a następnie odejmij je od siebie."),
proof("doubleProduct","algebra","Wykaż, że iloczyn dwóch kolejnych liczb całkowitych jest równy sumie kwadratu mniejszej z nich i tej mniejszej liczby.","Rozpatrujemy dowolne dwie kolejne liczby całkowite.",[
step("a","Oznaczmy mniejszą liczbę przez n, a większą przez n + 1.","Zapis kolejnych liczb."),
step("s","Ich iloczyn to n(n + 1).","Zapis iloczynu.",["a"]),
step("t","n(n + 1) = n² + n, czyli kwadrat mniejszej liczby plus ta liczba.","Rozdzielność mnożenia względem dodawania.",["s"])],"Zapisz obie liczby za pomocą jednej zmiennej."),
proof("difference","algebra","Wykaż, że różnica kwadratów dwóch liczb całkowitych różniących się o 2 jest podzielna przez 4.","Większa liczba to n + 2, mniejsza to n, gdzie n jest liczbą całkowitą. Odejmujemy kwadrat mniejszej od kwadratu większej.",[
step("s","D = (n + 2)² − n².","Zapis różnicy kwadratów."),
step("e","D = n² + 4n + 4 − n² = 4n + 4.","Mnożenie sum i redukcja wyrazów podobnych.",["s"]),
step("f","D = 4(n + 1).","Wyłączenie wspólnego czynnika.",["e"]),
step("t","n + 1 jest liczbą całkowitą, więc różnica D jest podzielna przez 4.","Definicja podzielności.",["f"])],"Rozwiń kwadrat przez pomnożenie (n + 2)(n + 2)."),
proof("isoMedian","geometry","Wykaż, że odcinek AM jest prostopadły do BC.","ABC to trójkąt równoramienny o AB = AC. M jest środkiem BC.",[
step("b","BM = CM.","Definicja środka odcinka."),
step("a","AM = AM oraz AB = AC.","Wspólny bok i dane zadania."),
step("p","Trójkąty ABM i ACM są przystające.","Cecha bok–bok–bok.",["a","b"]),
step("e","Kąty AMB i AMC mają równe miary.","Odpowiadające kąty trójkątów przystających.",["p"]),
step("t","Kąty AMB i AMC są przyległe, ich suma to 180°. Każdy ma 90°, zatem AM ⟂ BC.","Własność kątów przyległych.",["e"])],"Porównaj trzy pary boków obu trójkątów.","iso"),
proof("paraDiagonal","geometry","Wykaż, że przekątna AC dzieli równoległobok ABCD na dwa trójkąty przystające.","ABCD jest równoległobokiem.",[
step("a","AB = CD oraz BC = DA.","Przeciwległe boki równoległoboku są równe."),
step("b","AC jest wspólnym bokiem trójkątów ABC i CDA.","Wspólny bok."),
step("t","Trójkąty ABC i CDA są przystające.","Cecha bok–bok–bok.",["a","b"])],"Porównaj długości odpowiednich boków.","para"),
proof("rectArea","geometry","Wykaż, że pole trójkąta ABC jest połową pola prostokąta ABCD.","ABCD jest prostokątem o bokach długości a i b. AC jest przekątną.",[
step("p","Pole prostokąta wynosi ab.","Wzór na pole prostokąta."),
step("q","AB ⟂ BC; za podstawę trójkąta ABC można przyjąć AB, a wysokość to BC.","Własności prostokąta."),
step("s","Pole trójkąta ABC wynosi ab/2.","Wzór na pole trójkąta.",["q"]),
step("t","ab/2 to połowa ab, zatem pole trójkąta jest połową pola prostokąta.","Porównanie pól.",["p","s"])],"Wybierz bok prostokąta jako podstawę trójkąta.","rect")
];
const errors=[
{claim:"Znajdź pierwszy błąd w przekształcaniu wyrażenia 2(x + 3).",lines:["Rozważamy wyrażenie 2(x + 3).","Mnożymy 2 przez x, ale nie mnożymy przez 3: otrzymujemy 2x + 3.","Wnioskujemy, że oba wyrażenia są równe dla każdego x."],bad:1,why:"Mnożenie dotyczy obu składników nawiasu: 2(x + 3) = 2x + 6."},
{claim:"Znajdź pierwszy błąd w rozwiązaniu równania 3x + 6 = 12.",lines:["Od obu stron odejmujemy 6: 3x = 6.","Dzielimy tylko lewą stronę przez 3: x = 6.","Podajemy wynik x = 6."],bad:1,why:"Obie strony trzeba podzielić przez 3. Otrzymujemy x = 2."},
{claim:"Oceń rozumowanie dotyczące podzielności przez 3.",lines:["Liczby 3, 6 i 9 są podzielne przez 3.","Liczby 3, 6 i 9 mają sumę cyfr podzielną przez 3.","Na podstawie tych trzech przykładów uznajemy za udowodnione, że każda liczba o sumie cyfr podzielnej przez 3 jest podzielna przez 3."],bad:2,why:"Trzy przykłady nie dowodzą twierdzenia ogólnego. Sama reguła jest prawdziwa, lecz nie została tu udowodniona."},
{claim:"W trójkącie ABC kąty A i B mają po 40°. Znajdź pierwszy błąd.",lines:["Suma miar kątów w trójkącie wynosi 180°.","Suma miar A i B to 80°.","Miara C jest równa 180° + 80° = 260°."],bad:2,why:"Od 180° odejmujemy 80°. Kąt C ma miarę 100°."},
{claim:"Znajdź pierwszy błąd w uzasadnieniu przystawania dwóch trójkątów.",lines:["Jeden trójkąt równoboczny ma bok 2 cm, drugi 3 cm.","Każdy z ich kątów ma miarę 60°.","Równość wszystkich kątów dowodzi przystawania tych trójkątów."],bad:2,why:"Równe kąty nie wystarczają do przystawania. Boki mają różne długości, więc trójkąty nie są przystające."},
{claim:"Znajdź pierwszy błąd w obliczeniu pola prostokąta o bokach 3 cm i 4 cm.",lines:["Pole prostokąta obliczamy jako iloczyn długości boków.","3 × 4 = 12.","Pole wynosi 12 cm."],bad:2,why:"Wynik liczbowy jest poprawny, ale jednostka pola to cm²."}
];
const counters=[
{id:"multiple",claim:"Każda liczba całkowita podzielna przez 2 jest podzielna przez 4.",arity:1,labels:["n"],assume:a=>a[0]%2===0,conclude:a=>a[0]%4===0,example:[2],why:a=>`${a[0]} jest podzielne przez 2, ale nie przez 4.`},
{id:"square",claim:"Jeżeli a < b, to a² < b² dla wszystkich liczb całkowitych a i b.",arity:2,labels:["a","b"],assume:a=>a[0]<a[1],conclude:a=>a[0]**2<a[1]**2,example:[-2,1],why:a=>`${a[0]} < ${a[1]}, lecz ${a[0]**2} ≥ ${a[1]**2}.`},
{id:"product",claim:"Jeżeli iloczyn dwóch liczb całkowitych jest parzysty, to obie liczby są parzyste.",arity:2,labels:["a","b"],assume:a=>a[0]*a[1]%2===0,conclude:a=>a.every(x=>x%2===0),example:[2,3],why:a=>`Iloczyn ${a[0]} · ${a[1]} = ${a[0]*a[1]} jest parzysty, ale nie oba czynniki są parzyste.`},
{id:"prime",claim:"Każda nieparzysta liczba naturalna większa od 1 jest pierwsza.",arity:1,labels:["n"],assume:a=>a[0]>1&&a[0]%2!==0,conclude:a=>{let n=a[0];for(let i=2;i*i<=n;i++)if(n%i===0)return false;return n>1},example:[9],why:a=>`${a[0]} jest nieparzystą liczbą naturalną większą od 1, ale jest liczbą złożoną.`},
{id:"abs",claim:"Dla każdej liczby całkowitej n zachodzi |n| = n.",arity:1,labels:["n"],assume:()=>true,conclude:a=>Math.abs(a[0])===a[0],example:[-3],why:a=>`|${a[0]}| = ${Math.abs(a[0])}, a nie ${a[0]}.`},
{id:"sum",claim:"Jeżeli suma dwóch liczb całkowitych jest podzielna przez 3, to każdy składnik jest podzielny przez 3.",arity:2,labels:["a","b"],assume:a=>(a[0]+a[1])%3===0,conclude:a=>a.every(n=>n%3===0),example:[1,2],why:a=>`Suma wynosi ${a[0]+a[1]} i jest podzielna przez 3, ale co najmniej jeden składnik nie jest.`}
];
function shuffle(a,rng){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function checkOrder(p,ids){if(ids.length!==p.steps.length||new Set(ids).size!==ids.length)return {ok:false,why:"Użyj każdego kroku dokładnie raz."};let seen=new Set();for(let i=0;i<ids.length;i++){let s=p.steps.find(s=>s.id===ids[i]);if(!s||!s.from.every(x=>seen.has(x)))return {ok:false,why:"Krok "+(i+1)+" korzysta z zależności, której jeszcze nie ustalono."};seen.add(s.id)}return {ok:true,why:"Każdy krok ma potrzebne przesłanki. Taka kolejność jest poprawna."}}
function checkCounter(q,a){if(a.length!==q.arity||a.some(n=>!Number.isInteger(n)||n< -30||n>30))return {valid:false,ok:false,why:"Wpisz wszystkie liczby całkowite z zakresu od −30 do 30."};let p=q.assume(a),c=q.conclude(a);return {valid:true,ok:p&&!c,why:!p?"Założenie nie jest spełnione, więc to nie jest kontrprzykład.":c?"Wniosek także jest prawdziwy dla tych danych.":q.why(a)}}
function make(k,l=1,rng=Math.random,previous=""){if(!Object.hasOwn(names,k)||![1,2,3].includes(l))throw Error("Nieznany temat lub poziom.");let pool=k==="error"?errors.map((e,i)=>({...e,id:"error"+i})):k==="counter"?counters:k==="reason"?proofs:proofs.filter(p=>p.group===k);let preferred=k==="reason"?pool:pool.slice(0,l===1?2:pool.length);let choices=preferred.filter(p=>p.id!==previous);if(!choices.length)choices=preferred;let p=choices[Math.floor(rng()*choices.length)];if(k==="counter")return {...p,k,l,kind:"counter",hint:"Szukaj liczb, dla których założenie jest prawdziwe, a wniosek fałszywy."};if(k==="error")return {...p,k,l,kind:"error",hint:"Sprawdź po kolei każde zdanie. Nie oceniaj wyłącznie wyniku."};if(k==="reason"){let steps=p.steps.filter(s=>s.from.length),s=l===1?steps.at(-1):steps[Math.floor(rng()*steps.length)];const distractors=p.group==="geometry"?["Cecha kąt–kąt–kąt jako warunek przystawania.","Równość obwodów figur wystarcza do równości odpowiednich boków.","Równość długości wynika wyłącznie z wyglądu rysunku."]:p.group==="number"?["Podzielność sumy przez każdy jej składnik.","Każdy iloczyn liczb całkowitych jest nieparzysty.","Wystarczy sprawdzić jeden przykład liczbowy."]:["Mnożenie tylko jednego składnika sumy.","Kwadrat sumy jest zawsze sumą kwadratów.","Wystarczy podstawić jedną wartość zmiennej."];return {...p,k,l,kind:"reason",target:s.id,options:shuffle([s.reason,...distractors],rng),answer:s.reason}}let order=shuffle(p.steps.map(s=>s.id),rng);if(checkOrder(p,order).ok)order.reverse();return {...p,k,l,kind:"order",order}}
root.MatariumArgumenta=Object.freeze({names,proofs,errors,counters,checkOrder,checkCounter,make})
})(globalThis);
