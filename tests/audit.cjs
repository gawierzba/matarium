/* Independent numerical oracles from question data; not a certification of pedagogy. */
function integrationOracle(q){let z=(q.question.replace(/−/g,'-').replace(/-\s+(?=\d)/g,'-').match(/-?\d+/g)||[]).map(Number),[a,b,c,d]=z,g=(x,y)=>y?g(y,x%y):Math.abs(x);switch(q.id){
case 'mixImproper':return a*c+b;
case 'mixMixed':return Math.floor(a/b);
case 'mixAdd':case 'mixSub':case 'mixMul':case 'mixDiv':{let v=(q.question.match(/\d+/g)||[]).map(Number),[w,n,d,u,m,e]=v,X=w+n/d,Y=u+m/e;return q.id==='mixAdd'?X+Y:q.id==='mixSub'?X-Y:q.id==='mixMul'?X*Y:X/Y}
case 's3Base':return a*b-c*d;
case 's3Volume':return (a*b-c*d)*z[4];
case 's3Surface':return 2*(a*b-c*d)+2*(a+b)*z[4];
case 's3Height':return a/b;
case 'g2Area':return a*b-c*d;
case 'g2Perimeter':return 2*(a+b+c);
case 'g2Missing':return a-b-c;
case 'g2Roof':return a*b+a*c/2;
case 'g2Reverse':return (a*b-d)/c;
case 'st2Pie':return 360*b/a;
case 'st2Share':return a*b/360;
case 'st2Mean':return (a*b+c*d)/(a+c);
case 'st2Compare':return (d-c)-(b-a);
case 'scriptAdd':return a+b;
case 'scriptSub':return a-Math.abs(b);
case 'scriptMul':return a*b;
case 'scriptDiv':return a%b;
case 'polyMono':case 'polyDistribute':return a*b;
case 'polyReduce':return a+c;
case 'polyProduct':return a+b;
case 'polyEvaluate':return a*c*c+b*d;
case 'polyVerify':return a*a+b*a;
case 'conTriangle':return a+b-1;
case 'conCongruence':return b;
case 'conPerp':return 2*a;
case 'conBisect':return a/2;
case 'conBuild':return a/2+1;
case 'conProof':return a+2*b;
case 's2Recognize':return ['Dwie przystające, równoległe podstawy','Jedna kołowa podstawa','Wszystkie punkty powierzchni','Dwie przystające wielokątne podstawy','Wielokątna podstawa i trójkątne'].findIndex(s=>q.question.includes(s))+1;
case 's2Prism':return 3*a;
case 's2Pyramid':return a*b/3;
case 's2Round':return a*a*b;
case 's2Net':return 2*a;
case 's2Section':return a*a/4;
case 'pracClock':return 1440-a*60-b+c*60+d;
case 'pracCalendar':return new Date(Date.UTC(a,2,0)).getUTCDate();
case 'pracTemp':return b-a;
case 'pracShopping':return a*b*(100-c)/100;
case 'pracEstimate':return Math.round(a/100)*100;
case 'pracTravel':return 60*a+b;
case 'pracRecipe':return b/a*c;
case 'anaChart':return b/a;
case 'anaRead':{let v=q.diagram.match(/Temperatura: ([^"]+) stopni/)[1].split(', ').map(Number);return v[2]-v[0]}
case 'anaIneq':return b-a;
case 'anaLattice':return g(c,d)+1;
case 'anaTree':return a*b*c;
case 'anaCount':return b*(b-1);
default:return null}}
function run(read){
let mem=new Map(),env={localStorage:{getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)}};
for(let p of ['assets/core.js','assets/diagnostics.js','egzamin/bank.js','assets/simulator.js','assets/roman.js','assets/units.js','assets/tutor-engine.js','assets/paper-tasks.js','assets/worksheets.js','assets/algebra-engine.js','assets/backup.js'])new Function('globalThis',read(p))(env);
let E=env.MatariumExam,S=env.MatariumSimulator,C=env.MatariumCore,D=env.MatariumDiagnostics,T=env.MatariumTutor,W=env.MatariumWorksheets,U=env.MatariumUnits,R=env.MatariumRoman,B=env.MatariumBackup;
const assert=(ok,msg)=>{if(!ok)throw Error(msg)},value=v=>Array.isArray(v)?v[0]/v[1]:v,close=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(a));
function oracle(q){let integrated=integrationOracle(q);if(integrated!==null)return [integrated];
 const z=(q.question.replace(/−/g,'-').replace(/-\s+(?=\d)/g,'-').match(/-?\d+(?:[,.]\d+)?/g)||[]).map(x=>Number(x.replace(',','.'))),[a,b,c,d,e,f,g,h]=z;
 const gcd2=(a,b)=>b?gcd2(b,a%b):Math.abs(a);const roman=s=>{let m={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};return [...s].reduce((n,x,i)=>n+(m[x]<m[s[i+1]]?-m[x]:m[x]),0)};
 switch(q.id){
 case "numPlace": return [(function(q,z){let p=['dziesiątek','setek','tysięcy','dziesiątek tysięcy'].findLastIndex(s=>q.question.includes('miejscu '+s))+1;return Math.floor(z[0]/10**p)%10*10**p})(q,z)];
 case "numCompare": return [(function(q,z){return Math.max(...z)})(q,z)];
 case "numDistribute": return [(function(q,z){return z[0]*z[1]})(q,z)];
 case "numRatioCompare": return [(function(q,z){return z[0]/z[1]})(q,z)];
 case "fracAxisGraphic": return [(function(q,z){let m=q.diagram.match(/podzielona na (\d+) równych odcinków; P na (\d+)/);return +m[2]/+m[1]})(q,z)];
 case "fracPeriod": return [(function(q,z){return z[0]%z[1]*3})(q,z)];
 case "fracCompare": return [(function(q,z){return Math.max(...q.options.map(o=>Array.isArray(o.v)?o.v[0]/o.v[1]:o.v))})(q,z)];
 case "pointLineGraphic": return [(function(q,z){let t=q.question.match(/figurze: (.+)\?/)[1],desc={punkt:'kropka',odcinek:'dwa zaznaczone końce',prosta:'strzałki na obu końcach',półprosta:'jeden koniec i strzałka'};return q.diagram.match(/Rysunki: ([^"]+)\./)[1].split('; ').indexOf(desc[t])+1})(q,z)];
 case "parallelGraphic": return [(function(q,z){return +q.diagram.match(/para (\d+) ma jednakowy/)[1]})(q,z)];
 case "pointDistanceGraphic": return [(function(q,z){return +q.diagram.match(/długości (\d+) cm/)[1]})(q,z)];
 case "angleVertexGraphic": return [(function(q,z){return q.diagram.match(/biegną od ([ABCD])/)[1].charCodeAt(0)-64})(q,z)];
 case "angleKindGraphic": return [(function(q,z){let deg=+q.diagram.match(/mierze (\d+) stopni/)[1];return deg<90?1:deg===90?2:deg<180?3:4})(q,z)];
 case "angleCompareGraphic": return [(function(q,z){let m=q.diagram.match(/miarach (\d+) i (\d+)/);return +m[1]>+m[2]?1:2})(q,z)];
 case "quadGraphic": return [(function(q,z){let t=q.question.match(/figurę: (.+)\?/)[1],descs=['cztery równe boki i kąty proste','cztery kąty proste i dwa różne wymiary','jedna para boków równoległych','cztery równe boki i kąty różne od prostych'],k=t==='kwadrat'?0:t.startsWith('prostokąt')?1:t.startsWith('trapez')?2:3;return q.diagram.match(/Figury: ([^"]+)\./)[1].split('; ').indexOf(descs[k])+1})(q,z)];
 case "circleGraphic": return [(function(q,z){let t=q.question.includes('cięciwa')?2:q.question.includes('średnica')?1:0;return +[...q.diagram.matchAll(/: (\d+)[;.]/g)][t][1]})(q,z)];
 case "powerWrite": return [(function(q,z){return q.question.split(' zapisano')[0].split(' · ').length})(q,z)];
 case "rootEstimate": return [(function(q,z){return Math.floor(Math.sqrt(z[0]))})(q,z)];
 case "rootCubeEstimate": return [(function(q,z){return Math.floor(Math.cbrt(z[0]))})(q,z)];
 case "verticalAnglesGraphic": return [(function(q,z){return +q.diagram.match(/kąta (\d+) stopni/)[1]})(q,z)];
 case "parallelAnglesGraphic": return [(function(q,z){return +q.diagram.match(/kąty (\d+) stopni/)[1]})(q,z)];
 case "regularPolygon": return [(function(q,z){return z[0]*z[1]})(q,z)];
 case "circleInverse": return [(function(q,z){return z[0]/2})(q,z)];
 case "coordGraphic": return [(function(q,z){let m=q.diagram.match(/współrzędne \((-?\d+); (-?\d+)\)/);return +m[q.question.includes('drugą')?2:1]})(q,z)];
 case "openPackages": {let k=gcd2(a,b);return [k,a/k,(a+b)/k]}
 case "openOffers": {let x=a*(1-b/100),y=c-d;return [x,y,Math.abs(x-y)]}
 case "openFractionTotal": {let x=12*(a/b+c/d);return [x,12-x,e/(1-a/b-c/d)]}
 case "openTicketsPercent": {let y=b*(1-c/100);return [y,a*b-d,(a*b-d)/(b-y)]}
 case "openFormula": {return [b+c,2*a,2*a/(b+c)]}
 case "openPyramidCube": {return [a*a,a**3/3,2*a**3/3]}
 case "openTiles": {let P=a*b-c*d,N=Math.ceil(P/e);return [P,N,N*f]}
 case "openCircleTrack": {return [2*a*c,2*a*b*c,2*a*b*c/1000]}
 case "openProbability": {let n=a+b+c;return [n,a*(a-1),a*(a-1)/(n*(n-1))]}
 case "openMean": {return [a*b,a*b-c,(a*b-c)/(a-1)]}
 case "numGcd": {return [gcd2(a,b)]}
 case "numLcm": {return [a*b/gcd2(a,b)]}
 case "numPrime": {{let k=0,n=a;while(n%2===0){k++;n/=2}return [k]}}
 case "numAbs": {return [Math.abs(a)-Math.abs(b)]}
 case "numOrder": {return [a+b*c*c]}
 case "fracMixedSigns": {return [a/b+c+d/e]}
 case "rootSquare": {return [Math.sqrt(a)*Math.sqrt(b)]}
 case "rootCube": {return [Math.cbrt(a)-Math.sqrt(b)]}
 case "sciExponent": {return [c+e]}
 case "ratReduce": {return [a/b-c/d]}
 case "ratEvaluate": {return [a*d/b+c]}
 case "circleLength": {return [2*a]}
 case "circleRadius": {return [Math.sqrt(a)]}
 case "coordMid": {return [(a+c)/2]}
 case "algPercent": {return [(100+a)/100]}
 case "argCounter": {return [a+1]}
 case 'decScriptAdd':return [a+b];case 'decScriptSub':return [a-Math.abs(b)];case 'decScriptMul':return [a*b];case 'decScriptDiv':return [a/b];
 case 'unitLength':case 'unitMass':return [a*100];
 case 'unitArea':return [a*10000];case 'unitVolume':case 'unitCapacity':return [a*1000];case 'unitTime':return [a*60];case 'unitSpeed':return [a/3.6];
 case 'romanRead':return [roman(q.question.match(/\b[IVXLCDM]+\b/)[0])];case 'romanUse':{let [x,y]=q.question.match(/\b[IVXLCDM]+\b/g);return [roman(x)-roman(y)]}
 case 'logicConsecutive':return [a,a*(a-1)/2,(a-1)/2];case 'logicAngle':return [180,180-a-b,a+b];case 'logicCounter':return [a];
 case 'strategyTravel':return [a*b+d*e,60*(a+d)+c,(a*b+d*e)/(a+d+c/60)];
 case 'strategyFloor':{let P=c*d*(b/100)**2;return [P,P*(1+e/100),P*(1+e/100)*f]}
 case 'strategyGarden':return [2*(a+b)*c,Math.hypot(a,b)*d,2*(a+b)*c+Math.hypot(a,b)*d];
 case 'statsChart':{let [x,y,w]=q.diagram.match(/pieszo (\d+), rower (\d+), autobus (\d+)/).slice(1).map(Number);return [x+y+w,100*y/(x+y+w),y+w]}
 case 'statsCombined':return [a*b,a*b+c*d,(a*b+c*d)/(a+c)];
 case 'probTickets':return [(a-b)/a];case 'probCode':return [(z.length-1)**2];
 case 'coordRectangle':return [c-a,(c-a)*(d-b),2*(c-a+d-b)];
 case 'coordTriangle':{let x=c-a,y=f-d,L=Math.hypot(x,y);return [L,x*y/2,x+y+L]}
 case 'coordAxis':return [Math.abs(b)];
 case 'solidTank':return [a*b*c,a*b*c/1000,a*b*c/1000*(1-d/100)];
 case 'solidPyramid':{let l=Math.hypot(a/2,b);return [l,2*a*l,a*a+2*a*l]}
 case 'solidCut':return [2*a*a];
 case 'pythRhomb':{let x=Math.sqrt(a*a-b*b/4);return [x,2*x,b*x]}
 case 'pythRoute':{let x=Math.hypot(a,b);return [x*x,x,a+b-x]}
 case 'pythEquilateral':return [a*a/4];
 case 'geometryAngles':{let x=(180-c)/6;return [x,2*x,3*x+c]}
 case 'geometryGarden':return [d*e,a*b-d*e,2*(a+b+e)];
 case 'geometryCircle':return [a*a];
 case 'algebraAge':{let x=(c-(b-1)*a)/(b+1);return [b+1,x,c-x]}
 case 'algebraPerimeter':{let x=(b/2-a)/3,y=2*x+a;return [x,y,x*y]}
 case 'proportion':{let x=a/(b+c+d);return [x,c*x,(c-b)*x]}
 case 'floorplan':{let x=c*b/100,y=d*b/100;return [x,x*y,x*y*e]}
 case 'science':{let x=a*d,p=Math.floor(Math.log10(x));return [x,x/10**p,c+f+p]}
 case 'radical':return [b/a,Math.sqrt(b/a)];
 case 'fraction':return [a/b+c*d/e];
 case 'power':return [a**b*c**d/e**f+Math.sqrt(g)-Math.cbrt(h)];
 case 'percent':return [a*(1-b/100)*(1+c/100)];
 case 'algebra':return [(d-a*b)/(a-c)];
 case 'probability':return [(a+c)/(a+b+c)];
 case 'coordinate':return [(c-a)*(f-d)/2];
 case 'statistics':return [5*e-a-b-c-d];
 case 'time':return [a*b/60];
 case 'reverse':{let x=c/(1+b/100),y=x/(1-a/100);return [x,y,y-x]}
 case 'trapezoid':{let x=(b-a)/2,y=Math.sqrt(c*c-x*x);return [x,y,(a+b)*y/2]}
 case 'solid':{let x=Math.hypot(a,b);return [x,Math.hypot(x,c),2*(a*b+a*c+b*c)]}
 case 'tickets':{let x=(a*c-d)/(c-b);return [a*c,x,a-x]}
 case 'fractions':{let first=a/c,second=(a-first)/e;return [first,second,a-first-second]}
 case 'scale':return [c+d,(c+d)*b/100000,(c+d)*b/100000/e*60];
 default:throw Error(q.id);
 }}
let stats={families:Object.keys(E.families).length,examVariants:0,expectedValues:0,simulators:0,worksheets:0,roman:0,unitVariants:0,repairVariants:0,coreSkills:C.active.length};
for(let id of Object.keys(E.families))for(let i=0;i<200;i++){
 let q=E.build(id,1+i%3),closed=q.kind==='closed',actual=closed?[q.answer]:q.steps.map(s=>s.answer),expected=oracle(q);
 assert(actual.length===expected.length&&actual.every((x,j)=>close(value(x),expected[j])),id+' '+q.question+' actual '+actual.map(value)+' expected '+expected);
 stats.expectedValues+=expected.length;
 let ans=closed?[q.options.findIndex(x=>x.ok)]:actual.map(E.str);
 assert(E.grade(q,ans).points===q.points&&E.grade(q,ans.map(()=>'' )).points===0,id+' score');
 if(closed){assert(C.active.includes(q.skill),id+' missing skill');assert(q.options.length===4&&q.options.filter(x=>x.ok).length===1,id+' options');assert(q.options.every((x,j)=>q.options.every((y,k)=>j===k||!E.equal(E.str(x.v),y.v))),id+' duplicate')}
 stats.examVariants++;
}
let proofs=new Set();for(let i=0;i<300;i++){let p=S.build(i%2?20:21);assert(S.valid(p)&&p.tasks.length===p.format&&p.tasks.reduce((n,q)=>n+q.points,0)===30,'paper');assert(p.tasks.filter(q=>q.kind==='open').length===6,'open count');assert(S.report(p).closed===0&&S.report(p).pending===6,'blank paper');proofs.add(p.tasks.at(-1).id);for(let j=0;j<p.tasks.length;j++){let q=p.tasks[j];if(q.kind==='open'){assert(q.rubric.length===q.points+1,'rubric');p.manual[j]=q.points}else{let a=q.format==='single'?q.options.findIndex(x=>x.ok):q.format==='tf'?q.stat.map(s=>s.ok):q.parts.map(x=>x.options.indexOf(x.answer));assert(S.closedGrade(q,a)===1,'closed grade');p.answers[j]=a}}assert(S.report(p).graded===30&&S.report(p).complete,'total');stats.simulators++}assert(proofs.size===8,'proof diversity');stats.proofTypes=proofs.size;
for(let k of W.groups)for(let i=0;i<10;i++){let w=W.build({mode:'topic',group:k,count:20});assert(W.valid(w)&&new Set(w.tasks.map(q=>q.question.trim()+'|'+(q.diagram||'')+'|'+(q.kind==='closed'?q.options.map(o=>E.str(o.v)).sort().join(';'):''))).size===20,'worksheet '+k);assert(w.tasks.every(q=>W.solution(q).steps.length>0),'key');stats.worksheets++}
for(let n=1;n<=3999;n++){let x=R.inspect(R.encode(n));assert(x.ok&&x.value===n,'roman '+n);stats.roman++}
for(let s of ['IIII','VV','IL','IC','IIV','MMMM','0'])assert(!R.inspect(s).ok,'invalid roman '+s);
for(let [k,a,b,x,y] of [['length','km','mm','1','1000000'],['area','ha','m²','1','10000'],['area','m²','cm²','1','10000'],['volume','m³','cm³','1','1000000'],['capacity','cm³','ml','1','1'],['time','d','s','1','86400'],['speed','km/h','m/s','72','20'],['speed','m/s','km/h','1','3,6'],['mass','kg','dag','1','100']])assert(U.eq(U.convert(k,a,b,x),U.parse(y)),'unit '+k);
for(let k of Object.keys(U.groups))for(let l=1;l<=3;l++)for(let i=0;i<100;i++){let q=U.make(k,l);assert(U.check(q,U.format(q.answer)),'unit answer');stats.unitVariants++}
for(let k of Object.keys(D.catalog)){let ids=new Set();for(let i=0;i<25;i++){let q=D.build(k,i);assert(D.eq(D.parse(D.str(q.answer)),q.answer),'repair '+k);ids.add(q.task);stats.repairVariants++}assert(ids.size>=3,'repair variety')}
for(let [s,a] of [['2/3+1/4','11/12'],['-2^2','-4'],['(-2)^2','4'],['2^-3','1/8'],['2^3^2','512']])assert(T.arithmetic(s).answer===a,'arithmetic '+s);
let visited=new Set(),stack=new Set();function visit(k){assert(!stack.has(k),'cycle '+k);if(visited.has(k))return;assert(C.active.includes(k),'missing prerequisite '+k);stack.add(k);for(let p of C.graph[k].requires)visit(p);stack.delete(k);visited.add(k)}C.active.forEach(visit);
C.record('frac.add',{ok:false,error:'frac-components',level:2,task:'reference:1',source:'TEST'});let d=C.diagnostics()[0];assert(d.code==='frac-components','record');let a=D.build(d.code,0),b=D.build(d.code,1),c=D.build(d.code,2);for(let q of [a,a,b,c])C.repair(d.skill,d.code,{ok:true,task:q.task});assert(C.diagnostics()[0].streak===3,'repair progression');let saved=B.exportData();C.reset();B.restore(JSON.stringify(saved));assert(C.summary().tries===1&&C.diagnostics()[0].streak===3,'backup');assert(C.summary().history[0].level===2&&C.summary().history[0].task==='reference:1'&&C.summary().history[0].source==='TEST','history metadata backup');
let sw=read('sw.js'),list=JSON.parse(sw.match(/const FILES=(\[[^\n]+\]);/)[1]);stats.offlineFiles=list.length;assert(new Set(list).size===list.length,'duplicate file');
return stats;
}
if(typeof module!=='undefined'&&require.main===module){let fs=require('node:fs'),path=require('node:path');console.log(JSON.stringify(run(p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8')),null,2))}
