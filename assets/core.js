/* MATARIUM CORE v1 — deterministic local learning engine. */
(function(root){
'use strict';
const DAY=86400000, KEY='matarium-core-v1', OLD='matarium-fractions-v1';
const graph={
 'ratpoly.mono':{name:"Jednomiany ze współczynnikami wymiernymi",group:'Algebra',url:'polynomia2/#trening',choice:'mono',requires:["poly.mono","frac.add","frac.mul"]},
 'ratpoly.reduce':{name:"Redukcja współczynników ułamkowych",group:'Algebra',url:'polynomia2/#trening',choice:'reduce',requires:["poly.reduce","frac.add","frac.mul"]},
 'ratpoly.distribute':{name:"Usuwanie nawiasów",group:'Algebra',url:'polynomia2/#trening',choice:'distribute',requires:["poly.distribute","frac.add","frac.mul"]},
 'ratpoly.product':{name:"Mnożenie sum",group:'Algebra',url:'polynomia2/#trening',choice:'product',requires:["poly.product","frac.add","frac.mul"]},
 'ratpoly.evaluate':{name:"Wartość wyrażenia wymiernego",group:'Algebra',url:'polynomia2/#trening',choice:'evaluate',requires:["poly.evaluate","frac.add","frac.mul"]},
 'ratpoly.verify':{name:"Sprawdzanie równości",group:'Algebra',url:'polynomia2/#trening',choice:'verify',requires:["poly.verify","frac.add","frac.mul"]},
 'mix.improper':{name:"Liczba mieszana na ułamek",group:'Ułamki',url:'fractio2/#trening',choice:'improper',requires:["frac.eq"]},
 'mix.mixed':{name:"Ułamek na liczbę mieszaną",group:'Ułamki',url:'fractio2/#trening',choice:'mixed',requires:["mix.improper"]},
 'mix.compare':{name:"Porównywanie liczb mieszanych",group:'Ułamki',url:'fractio2/#trening',choice:'compare',requires:["mix.improper","frac.cmp"]},
 'mix.add':{name:"Dodawanie liczb mieszanych",group:'Ułamki',url:'fractio2/#trening',choice:'add',requires:["mix.improper","frac.add"]},
 'mix.sub':{name:"Odejmowanie liczb mieszanych",group:'Ułamki',url:'fractio2/#trening',choice:'sub',requires:["mix.add"]},
 'mix.mul':{name:"Mnożenie liczb mieszanych",group:'Ułamki',url:'fractio2/#trening',choice:'mul',requires:["mix.improper","frac.mul"]},
 'mix.div':{name:"Dzielenie liczb mieszanych",group:'Ułamki',url:'fractio2/#trening',choice:'div',requires:["mix.mul","frac.div"]},
 'decscript.add':{name:"Dodawanie ułamków dziesiętnych",group:'Działania pisemne',url:'scriptum2/#trening',choice:'add',requires:["frac.dec","script.add"]},
 'decscript.sub':{name:"Odejmowanie ułamków dziesiętnych",group:'Działania pisemne',url:'scriptum2/#trening',choice:'sub',requires:["frac.dec","script.sub"]},
 'decscript.mul':{name:"Mnożenie ułamków dziesiętnych",group:'Działania pisemne',url:'scriptum2/#trening',choice:'mul',requires:["frac.dec","script.mul"]},
 'decscript.div':{name:"Dzielenie ułamków dziesiętnych",group:'Działania pisemne',url:'scriptum2/#trening',choice:'div',requires:["frac.dec","script.div"]},
 'arg.number':{name:"Dowody liczbowe",group:'Dowodzenie',url:'argumenta/#trening',choice:'number',requires:["logic.div"]},
 'arg.algebra':{name:"Dowody algebraiczne",group:'Dowodzenie',url:'argumenta/#trening',choice:'algebra',requires:["logic.alg"]},
 'arg.geometry':{name:"Dowody geometryczne",group:'Dowodzenie',url:'argumenta/#trening',choice:'geometry',requires:["logic.geo","con.sss"]},
 'arg.reason':{name:"Uzasadnianie kroków",group:'Dowodzenie',url:'argumenta/#trening',choice:'reason',requires:["arg.number"]},
 'arg.error':{name:"Wykrywanie błędów",group:'Dowodzenie',url:'argumenta/#trening',choice:'error',requires:["strategy.check"]},
 'arg.counter':{name:"Kontrprzykłady",group:'Dowodzenie',url:'argumenta/#trening',choice:'counter',requires:["logic.counter"]},
 'mens.length':{name:"Pomiar odcinka",group:'Pomiary i rysowanie',url:'mensura/#trening',choice:'length',requires:["unit.length"]},
 'mens.angle':{name:"Pomiar kąta",group:'Pomiary i rysowanie',url:'mensura/#trening',choice:'angle',requires:["geo.angles"]},
 'mens.segment':{name:"Rysowanie odcinka",group:'Pomiary i rysowanie',url:'mensura/#trening',choice:'segment',requires:["mens.length"]},
 'mens.drawAngle':{name:"Rysowanie kąta",group:'Pomiary i rysowanie',url:'mensura/#trening',choice:'drawAngle',requires:["mens.angle"]},
 'mens.circle':{name:"Kreślenie okręgu",group:'Pomiary i rysowanie',url:'mensura/#trening',choice:'circle',requires:["mens.length","geo.circle"]},
 'mens.parallel':{name:"Odcinki równoległe",group:'Pomiary i rysowanie',url:'mensura/#trening',choice:'parallel',requires:["mens.segment"]},
 'mens.perpendicular':{name:"Odcinki prostopadłe",group:'Pomiary i rysowanie',url:'mensura/#trening',choice:'perpendicular',requires:["mens.drawAngle"]},
 'mens.triangle':{name:"Konstrukcja trójkąta z trzech boków",group:'Pomiary i rysowanie',url:'mensura/#trening',choice:'triangle',requires:["mens.circle","con.triangle"]},
 'script.add':{name:'Dodawanie pisemne',group:'Działania pisemne',url:'scriptum/#trening',choice:'add',requires:["num.int"]},
 'script.sub':{name:'Odejmowanie pisemne',group:'Działania pisemne',url:'scriptum/#trening',choice:'sub',requires:["script.add"]},
 'script.mul':{name:'Mnożenie pisemne',group:'Działania pisemne',url:'scriptum/#trening',choice:'mul',requires:["script.add"]},
 'script.div':{name:'Dzielenie pisemne',group:'Działania pisemne',url:'scriptum/#trening',choice:'div',requires:["script.mul","script.sub"]},
 'ana.chart':{name:"Tworzenie wykresów",group:'Dane i losowość',url:'analytica/#trening',choice:'chart',requires:["stats.chart"]},
 'ana.read':{name:"Interpretacja wykresów liniowych",group:'Dane i losowość',url:'analytica/#trening',choice:'read',requires:["stats.chart","num.int"]},
 'ana.inequality':{name:"Nierówności na osi liczbowej",group:'Dane i losowość',url:'analytica/#trening',choice:'inequality',requires:["num.int"]},
 'ana.lattice':{name:"Punkty kratowe na odcinku",group:'Dane i losowość',url:'analytica/#trening',choice:'lattice',requires:["coord.base"]},
 'ana.tree':{name:"Drzewa możliwości",group:'Dane i losowość',url:'analytica/#trening',choice:'tree',requires:["prob.count"]},
 'ana.count':{name:"Zliczanie z warunkami",group:'Dane i losowość',url:'analytica/#trening',choice:'count',requires:["ana.tree"]},
 'prac.clock':{name:"Zegar i upływ czasu",group:'Matematyka praktyczna',url:'practica/#trening',choice:'clock',requires:["unit.time"]},
 'prac.calendar':{name:"Kalendarz i daty",group:'Matematyka praktyczna',url:'practica/#trening',choice:'calendar',requires:["num.int"]},
 'prac.temperature':{name:"Temperatura i liczby ujemne",group:'Matematyka praktyczna',url:'practica/#trening',choice:'temperature',requires:["num.int"]},
 'prac.shopping':{name:"Zakupy i pieniądze",group:'Matematyka praktyczna',url:'practica/#trening',choice:'shopping',requires:["percent.change","frac.dec"]},
 'prac.estimate':{name:"Zaokrąglanie i szacowanie",group:'Matematyka praktyczna',url:'practica/#trening',choice:'estimate',requires:["num.order"]},
 'prac.travel':{name:"Droga, prędkość i czas",group:'Matematyka praktyczna',url:'practica/#trening',choice:'travel',requires:["unit.time","unit.speed"]},
 'prac.recipe':{name:"Przepisy i proporcje",group:'Matematyka praktyczna',url:'practica/#trening',choice:'recipe',requires:["ratio.base"]},
 's2.recognize':{name:"Rozpoznawanie brył",group:'Geometria',url:'solids2/#trening',choice:'recognize',requires:["geo.solid"]},
 's2.prism':{name:"Graniastosłupy wielokątne",group:'Geometria',url:'solids2/#trening',choice:'prism',requires:["geo.solid","geo.quad"]},
 's2.pyramid':{name:"Ostrosłupy z przesuniętym wierzchołkiem",group:'Geometria',url:'solids2/#trening',choice:'pyramid',requires:["geo.pyramid"]},
 's2.round':{additional:true,name:"Bryły obrotowe — rozszerzenie",group:'Geometria',url:'solids2/#trening',choice:'round',requires:["geo.circle"]},
 's2.net':{additional:true,name:"Siatki brył obrotowych — rozszerzenie",group:'Geometria',url:'solids2/#trening',choice:'net',requires:["s2.round"]},
 's2.section':{additional:true,name:"Przekroje brył — rozszerzenie",group:'Geometria',url:'solids2/#trening',choice:'section',requires:["s2.recognize"]},
 'con.triangle':{name:"Nierówność trójkąta",group:'Geometria',url:'constructio/#trening',choice:'triangle',requires:["geo.angles"]},
 'con.sss':{name:"Przystawanie trójkątów",group:'Geometria',url:'constructio/#trening',choice:'sss',requires:["con.triangle"]},
 'con.perp':{additional:true,name:"Symetralna odcinka",group:'Geometria',url:'constructio/#trening',choice:'perp',requires:["geo.angles"]},
 'con.bisect':{additional:true,name:"Dwusieczna kąta",group:'Geometria',url:'constructio/#trening',choice:'bisect',requires:["geo.angles"]},
 'con.build':{additional:true,name:"Konstrukcje geometryczne",group:'Geometria',url:'constructio/#trening',choice:'build',requires:["con.triangle","con.perp","con.bisect"]},
 'con.proof':{name:"Uzasadnienia geometryczne",group:'Geometria',url:'constructio/#trening',choice:'proof',requires:["con.sss"]},
 'poly.mono':{name:"Jednomiany",group:'Algebra',url:'polynomia/#trening',choice:'mono',requires:["alg.expr"]},
 'poly.reduce':{name:"Redukcja wyrazów podobnych",group:'Algebra',url:'polynomia/#trening',choice:'reduce',requires:["poly.mono"]},
 'poly.distribute':{name:"Usuwanie nawiasów",group:'Algebra',url:'polynomia/#trening',choice:'distribute',requires:["poly.reduce"]},
 'poly.product':{name:"Mnożenie sum",group:'Algebra',url:'polynomia/#trening',choice:'product',requires:["poly.distribute"]},
 'poly.evaluate':{name:"Wartość wyrażenia",group:'Algebra',url:'polynomia/#trening',choice:'evaluate',requires:["poly.reduce","power.exp"]},
 'poly.verify':{name:"Sprawdzanie rozwiązań",group:'Algebra',url:'polynomia/#trening',choice:'verify',requires:["poly.evaluate","alg.eq"]},
 'unit.length':{name:'Jednostki — długość',group:'Jednostki miar',url:'jednostki/#trening',choice:'length',requires:["frac.dec"]},
 'unit.area':{name:'Jednostki — pole powierzchni',group:'Jednostki miar',url:'jednostki/#trening',choice:'area',requires:["unit.length","power.exp"]},
 'unit.volume':{name:'Jednostki — objętość',group:'Jednostki miar',url:'jednostki/#trening',choice:'volume',requires:["unit.length","power.exp"]},
 'unit.mass':{name:'Jednostki — masa',group:'Jednostki miar',url:'jednostki/#trening',choice:'mass',requires:["frac.dec"]},
 'unit.capacity':{name:'Jednostki — pojemność',group:'Jednostki miar',url:'jednostki/#trening',choice:'capacity',requires:["unit.volume"]},
 'unit.time':{name:'Jednostki — czas',group:'Jednostki miar',url:'jednostki/#trening',choice:'time',requires:["frac.dec"]},
 'unit.speed':{name:'Jednostki — prędkość',group:'Jednostki miar',url:'jednostki/#trening',choice:'speed',requires:["unit.length","unit.time"]},
 'roman.read':{name:'Odczyt liczb rzymskich',group:'Liczby',url:'rzymskie/#trening',choice:'read',requires:[]},
 'roman.write':{name:'Zapis liczb rzymskich',group:'Liczby',url:'rzymskie/#trening',choice:'write',requires:['roman.read']},
 'roman.rules':{name:'Reguły zapisu rzymskiego',group:'Liczby',url:'rzymskie/#trening',choice:'rules',requires:['roman.write']},
 'roman.use':{name:'Rzymskie daty i zastosowania',group:'Liczby',url:'rzymskie/#trening',choice:'use',requires:['roman.read']},
 'num.int':{name:'Liczby całkowite',group:'Liczby',url:'liczby/#trening',choice:'int',requires:[]},
 'num.order':{name:'Kolejność działań',group:'Liczby',url:'liczby/#trening',choice:'order',requires:['num.int']},
 'num.div':{name:'Podzielność i liczby pierwsze',group:'Liczby',url:'liczby/#trening',choice:'div',requires:[]},
 'num.gcd':{name:'NWD i NWW',group:'Liczby',url:'liczby/#trening',choice:'gcd',requires:['num.div']},
 'frac.eq':{name:'Skracanie ułamków',group:'Ułamki',url:'ulamki/#trening',choice:'eq',requires:['num.gcd']},
 'frac.cmp':{name:'Porównywanie ułamków',group:'Ułamki',url:'ulamki/#trening',choice:'cmp',requires:['frac.eq']},
 'frac.add':{name:'Dodawanie i odejmowanie ułamków',group:'Ułamki',url:'ulamki/#trening',choice:'add',requires:['frac.eq','num.gcd']},
 'frac.mul':{name:'Mnożenie ułamków',group:'Ułamki',url:'ulamki/#trening',choice:'mul',requires:['frac.eq']},
 'frac.div':{name:'Dzielenie ułamków',group:'Ułamki',url:'ulamki/#trening',choice:'div',requires:['frac.mul']},
 'frac.dec':{name:'Ułamki dziesiętne',group:'Ułamki',url:'ulamki/#trening',choice:'dec',requires:['frac.eq']},
 'power.exp':{name:'Potęgi',group:'Potęgi i pierwiastki',url:'potegi/#trening',choice:'exp',requires:['num.order','frac.mul']},
 'power.root':{name:'Pierwiastki',group:'Potęgi i pierwiastki',url:'potegi/#trening',choice:'root',requires:['power.exp']},
 'power.sci':{name:'Notacja wykładnicza',group:'Potęgi i pierwiastki',url:'potegi/#trening',choice:'sci',requires:['power.exp','frac.dec']},
 'power.simp':{name:'Upraszczanie pierwiastków',group:'Potęgi i pierwiastki',url:'potegi/#trening',choice:'simp',requires:['power.root','num.div']},
 'percent.base':{name:'Procenty',group:'Procenty i proporcje',url:'procenty/#trening',choice:'base',requires:['frac.dec','frac.mul']},
 'ratio.base':{name:'Proporcje',group:'Procenty i proporcje',url:'procenty/#trening',choice:'baseRatio',requires:['frac.eq','frac.div']},
 'percent.change':{name:'Zmiany procentowe',group:'Procenty i proporcje',url:'procenty/#trening',choice:'change',requires:['percent.base']},
 'ratio.scale':{name:'Skala i jednostki',group:'Procenty i proporcje',url:'procenty/#trening',choice:'scale',requires:['ratio.base']},
 'percent.mix':{additional:true,name:'Mieszaniny (zastosowania dodatkowe)',group:'Procenty i proporcje',url:'procenty/#trening',choice:'mix',requires:['percent.base','ratio.base']},
 'alg.expr':{name:'Wyrażenia algebraiczne',group:'Algebra',url:'algebra/#trening',choice:'expr',requires:['num.order','frac.add']},
 'alg.eq':{name:'Równania',group:'Algebra',url:'algebra/#trening',choice:'eq',requires:['alg.expr','frac.div']},
 'alg.model':{name:'Modelowanie równań',group:'Algebra',url:'algebra/#trening',choice:'model',requires:['alg.eq']},
 'alg.formula':{name:'Przekształcanie wzorów',group:'Algebra',url:'algebra/#trening',choice:'formula',requires:['alg.eq','ratio.base']},
 'geo.plane':{name:'Pola i obwody figur',group:'Geometria',url:'geometria/#trening',choice:'plane',requires:['num.order']},
 'geo.angles':{name:'Kąty i trójkąty',group:'Geometria',url:'geometria/#trening',choice:'angles',requires:['num.int']},
 'geo.quad':{name:'Czworokąty i wielokąty',group:'Geometria',url:'geometria/#trening',choice:'quad',requires:['geo.plane','geo.angles']},
 'geo.circle':{name:'Koło i okrąg',group:'Geometria',url:'geometria/#trening',choice:'circle',requires:['geo.plane','power.exp']},
 'geo.pyth':{name:'Twierdzenie Pitagorasa',group:'Geometria',url:'pitagoras/#trening',choice:'pyth',requires:['geo.plane','power.root']},
 'geo.converse':{additional:true,name:'Odwrotność twierdzenia Pitagorasa',group:'Geometria',url:'pitagoras/#trening',choice:'converse',requires:['geo.pyth','geo.angles']},
 'geo.special':{name:'Trójkąty szczególne',group:'Geometria',url:'pitagoras/#trening',choice:'special',requires:['geo.pyth','power.simp']},
 'geo.diag':{name:'Przekątne i zastosowania Pitagorasa',group:'Geometria',url:'pitagoras/#trening',choice:'diag',requires:['geo.pyth','geo.quad']},
 'geo.solid':{name:'Graniastosłupy',group:'Geometria',url:'bryly/#trening',choice:'solid',requires:['geo.plane','power.exp']},
 'geo.pyramid':{name:'Ostrosłupy',group:'Geometria',url:'bryly/#trening',choice:'pyramid',requires:['geo.solid','geo.pyth']},
 'geo.net':{name:'Siatki i pola brył',group:'Geometria',url:'bryly/#trening',choice:'net',requires:['geo.solid','geo.plane']},
 'geo.spacediag':{name:'Przekątne przestrzenne',group:'Geometria',url:'bryly/#trening',choice:'spacediag',requires:['geo.diag','geo.solid']},
 'geo.volume':{name:'Objętość i jednostki',group:'Geometria',url:'bryly/#trening',choice:'volume',requires:['geo.solid','ratio.scale']},
 'coord.base':{name:'Punkty i ćwiartki',group:'Geometria',url:'wspolrzedne/#trening',choice:'base',requires:['num.int']},
 'coord.distance':{name:'Odległość i środek odcinka',group:'Geometria',url:'wspolrzedne/#trening',choice:'distance',requires:['coord.base','geo.pyth']},
 'coord.polygon':{name:'Figury w układzie współrzędnych',group:'Geometria',url:'wspolrzedne/#trening',choice:'polygon',requires:['coord.base','geo.plane']},
 'coord.sym':{additional:true,name:'Symetrie (uzupełnienie)',group:'Geometria',url:'wspolrzedne/#trening',choice:'sym',requires:['coord.base']},
 'stats.base':{name:'Średnia i dane',group:'Dane i losowość',url:'statystyka/#trening',choice:'base',requires:['frac.div']},
 'stats.chart':{name:'Wykresy i tabele',group:'Dane i losowość',url:'statystyka/#trening',choice:'chart',requires:['stats.base','percent.base']},
 'prob.base':{name:'Prawdopodobieństwo',group:'Dane i losowość',url:'statystyka/#trening',choice:'prob',requires:['frac.cmp','frac.div']},
 'prob.count':{name:'Zliczanie możliwości',group:'Dane i losowość',url:'statystyka/#trening',choice:'count',requires:['num.order']},
 'prob.multi':{additional:true,name:'Zdarzenia wieloetapowe (uzupełnienie)',group:'Dane i losowość',url:'statystyka/#trening',choice:'multi',requires:['prob.base','prob.count']},
 'strategy.data':{name:'Wybór istotnych danych',group:'Strategie rozwiązywania',url:'strategia/#trening',choice:'data',requires:['num.order']},
 'strategy.plan':{name:'Planowanie rozwiązania',group:'Strategie rozwiązywania',url:'strategia/#trening',choice:'plan',requires:['strategy.data']},
 'strategy.calc':{name:'Obliczenia wieloetapowe',group:'Strategie rozwiązywania',url:'strategia/#trening',choice:'calc',requires:['strategy.plan','frac.div']},
 'strategy.check':{name:'Kontrola sensowności wyniku',group:'Strategie rozwiązywania',url:'strategia/#trening',choice:'check',requires:['strategy.calc']},
 'logic.div':{name:'Dowodzenie podzielności',group:'Dowodzenie',url:'logika/#trening',choice:'div',requires:['num.div','alg.expr']},
 'logic.alg':{name:'Dowody algebraiczne',group:'Dowodzenie',url:'logika/#trening',choice:'alg',requires:['alg.expr']},
 'logic.geo':{name:'Dowody geometryczne',group:'Dowodzenie',url:'logika/#trening',choice:'geo',requires:['geo.angles','geo.pyth']},
 'logic.counter':{name:'Kontrprzykłady i wnioskowanie',group:'Dowodzenie',url:'logika/#trening',choice:'counter',requires:['num.int','strategy.check']}
};
const active=Object.keys(graph).filter(k=>graph[k].url);
const diagnosticCodes=Object.freeze(["frac-components","frac-common","frac-invert","frac-compare","frac-decimal","percent-discount","percent-base","percent-reverse","scale-area","weighted-mean","area-perimeter","triangle-half","radius-diameter","square-difference","pyth-add","pyth-sub","solid-third","solid-area","volume-unit","space-diagonal","axis-swap","prob-total","prob-complement","prob-sums","count-add","power-exponents","power-sign","root-factor","algebra-sign","algebra-order","logic-premise","strategy-order","poly-sign","poly-like","poly-order","triangle-bound","temp-sign","travel-stop","ineq-end","count-repeat"]);
const errorCodes=['wrong','not-reduced','denominator','invert','sign','order',...diagnosticCodes];
const fresh=()=>({tries:0,correct:0,independent:0,hints:0,level:1,streak:0,review:0,due:0,last:0,errors:{},repairs:{}});
const blank=()=>({version:1,skills:{},history:[],migration:false});
let state=blank(),persistent=true;
const num=(n,lo,hi,fallback=0)=>Number.isInteger(n)&&n>=lo&&n<=hi?n:fallback;
function clean(s){let o=fresh();if(!s||typeof s!=='object')return o;o.tries=num(s.tries,0,1e9);o.correct=num(s.correct,0,o.tries);o.independent=num(s.independent,0,o.correct);o.hints=num(s.hints,0,o.tries);o.level=num(s.level,1,3,1);o.streak=num(s.streak,0,2);o.review=num(s.review,0,5);o.due=num(s.due,0,Number.MAX_SAFE_INTEGER);o.last=num(s.last,0,Number.MAX_SAFE_INTEGER);for(let k of errorCodes){let n=num(s.errors?.[k],0,1e9);if(n)o.errors[k]=n}for(let k of diagnosticCodes){let a=s.repairs?.[k];if(a&&o.errors[k])o.repairs[k]={streak:num(a.streak,0,3),due:num(a.due,0,Number.MAX_SAFE_INTEGER),last:num(a.last,0,Number.MAX_SAFE_INTEGER),lastTask:typeof a.lastTask==='string'?a.lastTask.slice(0,120):'',recent:Array.isArray(a.recent)?a.recent.filter(x=>typeof x==='string'&&x.length<=120).slice(-3):[]}}return o}
function persist(){try{root.localStorage.setItem(KEY,JSON.stringify(state));persistent=true}catch(e){persistent=false}}
function reload(){try{let raw=JSON.parse(root.localStorage.getItem(KEY));if(raw?.version===1){state=blank();state.migration=raw.migration===true;for(let k of active)if(raw.skills?.[k])state.skills[k]=clean(raw.skills[k]);state.history=Array.isArray(raw.history)?raw.history.filter(e=>e&&active.includes(e.skill)&&Number.isSafeInteger(e.at)&&e.at>=0&&typeof e.ok==='boolean').slice(-200).map(e=>({skill:e.skill,at:e.at,ok:e.ok,hint:!!e.hint,error:!e.ok&&errorCodes.includes(e.error)?e.error:undefined,level:Number.isInteger(e.level)&&e.level>=1&&e.level<=4?e.level:undefined,task:typeof e.task==='string'?e.task.slice(0,120):undefined,source:typeof e.source==='string'?e.source.slice(0,30):undefined})):[]}}catch(e){persistent=false}}
reload();
if(!state.migration){try{let old=JSON.parse(root.localStorage.getItem(OLD));for(let k of ['eq','cmp','add','mul','div','dec']){let a=old?.[k];if(!a||state.skills['frac.'+k])continue;let s=clean(a);/* Old totals do not distinguish hints; do not infer independent mastery. */s.independent=0;s.streak=0;s.review=0;s.due=0;state.skills['frac.'+k]=s}}catch(e){}state.migration=true;persist()}
function get(k){return clean(state.skills[k])}
function record(k,event,now=Date.now()){if(!active.includes(k)||typeof event?.ok!=='boolean')return null;reload();let s=get(k);s.tries++;s.last=now;let independent=event.ok&&!event.hint;if(event.hint)s.hints++;if(event.ok)s.correct++;if(independent){s.independent++;s.streak++;if(s.streak>=3){s.level=Math.min(3,s.level+1);s.streak=0}if(s.due<=now||!s.review){s.review=Math.min(5,s.review+1);s.due=now+[0,1,3,7,14,30][s.review]*DAY}}else{s.streak=0;if(!event.ok)s.level=Math.max(1,s.level-1);s.review=0;s.due=now;if(!event.ok){let code=errorCodes.includes(event.error)?event.error:'wrong';s.errors[code]=(s.errors[code]||0)+1;if(diagnosticCodes.includes(code))s.repairs[code]={streak:0,due:now,last:now,lastTask:''}}}state.skills[k]=s;state.history.push({skill:k,at:now,ok:event.ok,hint:!!event.hint,error:!event.ok?(errorCodes.includes(event.error)?event.error:'wrong'):undefined,level:Number.isInteger(event.level)&&event.level>=1&&event.level<=4?event.level:undefined,task:typeof event.task==='string'?event.task.slice(0,120):undefined,source:typeof event.source==='string'?event.source.slice(0,30):undefined});state.history=state.history.slice(-200);persist();return get(k)}
function diagnostics(now=Date.now()){reload();let rows=[];for(let skill of active){let s=get(skill);for(let code of diagnosticCodes){if(!s.errors[code])continue;let p=s.repairs[code]||{streak:0,due:0,last:s.last,lastTask:''};rows.push({skill,code,count:s.errors[code],...p,status:p.streak===3?(p.due<=now?'review':'repaired'):'open'})}}return rows.sort((a,b)=>(a.status==='repaired')-(b.status==='repaired')||b.count-a.count||b.last-a.last)}
function repair(skill,code,event,now=Date.now()){if(!active.includes(skill)||!diagnosticCodes.includes(code)||typeof event?.ok!=='boolean'||typeof event.task!=='string'||!event.task||event.task.length>120)return null;reload();let s=get(skill);if(!s.errors[code])return null;let p=s.repairs[code]||{streak:0,due:0,last:0,lastTask:''};if(p.lastTask===event.task||(p.recent||[]).includes(event.task)&&p.streak<3)return {...p};if(p.streak===3&&p.due>now)return {...p};p.streak=event.ok&&!event.hint?Math.min(3,p.streak===3?3:p.streak+1):0;p.due=p.streak===3?now+3*DAY:now;p.last=now;p.lastTask=event.task;p.recent=event.ok&&!event.hint?[...(p.recent||[]),event.task].slice(-3):[];s.repairs[code]=p;state.skills[skill]=s;persist();return {...p}}
function status(k,now=Date.now()){let s=get(k);if(!graph[k]?.url)return 'planned';if(!s.tries)return 'new';if(s.due<=now)return 'review';if(s.independent>=6&&s.level===3&&s.review>=2)return 'solid';return 'learning'}
function rank(keys=active,previous='',now=Date.now()){return keys.filter(k=>active.includes(k)).map(k=>{let s=get(k),st=status(k,now),weight=st==='review'?5:st==='new'?3:st==='solid'?0:2;weight+=s.tries?1-s.correct/s.tries:0;weight+=1/(s.tries+1);if(k===previous)weight-=1.5;return {k,weight,reason:st==='review'?'Powtórka do wykonania':st==='new'?'Rozpoznanie nowej umiejętności':st==='solid'?'Utrwalenie':'Dalsze ćwiczenie'}}).sort((a,b)=>b.weight-a.weight)}
function recommend(now=Date.now()){let ranked=rank(active.filter(k=>!graph[k].additional),'',now),result=[],used=new Set();for(let x of ranked){let deps=graph[x.k].requires.filter(k=>active.includes(k)&&!graph[k].additional&&['new','review'].includes(status(k,now)));let k=deps[0]||x.k;if(used.has(k))continue;used.add(k);result.push({skill:k,reason:deps.length?'Przygotowanie do: '+graph[x.k].name:x.reason});if(result.length===3)break}return result}
function reset(keys=active){reload();for(let k of keys)delete state.skills[k];state.history=state.history.filter(e=>!keys.includes(e.skill));persist()}
function link(k,base='./'){let s=graph[k];return s?.url?base+s.url.split('#')[0]+'?skill='+encodeURIComponent(s.choice)+'#trening':null}
function summary(now=Date.now()){reload();let rows=active.map(k=>({key:k,...get(k),status:status(k,now)}));return {rows,tries:rows.reduce((a,b)=>a+b.tries,0),correct:rows.reduce((a,b)=>a+b.correct,0),due:rows.filter(r=>r.status==='review').length,seen:rows.filter(r=>r.tries).length,solid:rows.filter(r=>r.status==='solid').length,persistent,history:state.history.slice()}}
if(typeof root.addEventListener==='function'){root.addEventListener('storage',e=>{if(e.key===KEY)reload()});root.addEventListener('pageshow',reload)}
root.MatariumCore=Object.freeze({graph:Object.freeze(graph),active:Object.freeze(active),get,record,status,rank,recommend,reset,summary,link,diagnostics,repair,diagnosticCodes});
})(globalThis);
