/* MATARIUM WORKSHEETS — print-only paper model; never modifies learner profile or exam session. */
(function(root){
'use strict';
const E=root.MatariumExam,S=root.MatariumSimulator,T=root.MatariumTutor,D=root.MatariumDiagnostics,C=root.MatariumCore,P=root.MatariumPaper;
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[rand(0,a.length-1)];
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=rand(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
const extra={
 romanWrite:{name:'Zapis rzymski',skill:'roman.write',make(){let R=root.MatariumRoman,n=rand(1,3000);return {question:'Zapisz liczbę '+n+' w systemie rzymskim.',answer:R.encode(n),why:R.groups(n).filter(x=>x.value).map(x=>x.value+' = '+x.roman).join('; ')+'. Zapis: '+R.encode(n)+'.'}}},
 integers:{name:'Liczby całkowite',skill:'num.int',make(){let a=rand(4,30),b=rand(2,20),c=rand(2,15);return {question:'Oblicz: (−'+a+') + '+b+' − ('+(-c)+').',answer:-a+b+c,why:'Odejmowanie liczby ujemnej jest dodawaniem: −'+a+' + '+b+' + '+c+' = '+(-a+b+c)+'.'}}},
 order:{name:'Kolejność działań',skill:'num.order',make(){let a=rand(2,12),b=rand(2,9),c=rand(2,8),d=rand(2,7);return {question:'Oblicz: '+a+' + '+b+' · ('+c+' − '+d+')².',answer:a+b*(c-d)**2,why:'Najpierw nawias, następnie potęga, mnożenie i dodawanie: '+a+' + '+b+' · '+(c-d)**2+' = '+(a+b*(c-d)**2)+'.'}}},
 gcd:{name:'NWD',skill:'num.gcd',make(){let a=rand(2,12),b=pick([3,5,7]),c=b+1;return {question:'Wyznacz największy wspólny dzielnik liczb '+a*b+' i '+a*c+'.',answer:a,why:'Liczby '+b+' i '+c+' są względnie pierwsze, a obie podane liczby zawierają wspólny czynnik '+a+'.'}}},
 divisibility:{name:'Podzielność',skill:'num.div',make(){let a=rand(1,9),b=rand(0,9),c=rand(0,9),k=(9-(a+b+c)%9)%9;return {question:'W liczbie '+a+b+c+'□ wstaw cyfrę tak, aby liczba była podzielna przez 9. Podaj najmniejszą możliwą cyfrę.',answer:k,why:'Suma znanych cyfr: '+(a+b+c)+'. Najmniejsza brakująca cyfra to '+k+'.'}}},
 reduction:{name:'Skracanie ułamków',skill:'frac.eq',make(){let a=rand(2,9),k=rand(2,9);return {question:'Skróć ułamek '+a*k+'/'+((a+1)*k)+' do postaci nieskracalnej.',answer:[a,a+1],why:'Podziel licznik i mianownik przez '+k+'. Sąsiednie liczby '+a+' i '+(a+1)+' są względnie pierwsze.'}}},
 expressions:{name:'Wyrażenia algebraiczne',skill:'alg.expr',make(){let a=rand(2,9),b=rand(2,9),x=rand(-6,6);return {question:'Oblicz wartość wyrażenia '+a+'(x + '+b+') − 2x dla x = '+x+'.',answer:a*(x+b)-2*x,why:'Podstaw x: '+a+' · ('+x+' + '+b+') − 2 · ('+x+') = '+(a*(x+b)-2*x)+'.'}}}
};
const families={...T.familySkills,...Object.fromEntries(Object.entries(extra).filter(([id])=>!['gcd','order'].includes(id)).map(([id,f])=>[id,f.skill]))};
const groups=Object.keys(T.groups);
function fromExtra(id){let q=extra[id].make();return {...q,id,kind:'practice',skill:extra[id].skill,diagram:'',steps:[{label:'Wynik',answer:q.answer,why:q.why}]}}
function normalize(q,skill,exam=false){let question=q.question.replace(/ Następnie uzupełnij punkty kontrolne dowodu\./,'').replace(/ Uzupełnij punkty kontrolne\./,'');return {...q,question,skill:q.skill||skill,format:q.format||'single',points:exam?q.points:undefined}}
function buildTask(id,level){return extra[id]?fromExtra(id):normalize(E.build(id,level),families[id])}
function repairTask(row,i){let q=D.build(row.code,i);return {id:'repair:'+row.code,kind:'practice',skill:row.skill,question:q.text,steps:[{label:'Wynik',answer:q.answer,why:q.why}],diagram:''}}
function sources(mode,group){let ids=Object.keys(families).filter(id=>mode==='topic'||!E.families[id]?.additional);if(mode==='topic'){if(!groups.includes(group))throw Error('Wybierz dział.');ids=ids.filter(id=>T.topic(families[id])===group)}return ids}
function build({mode='mixed',group='frac',count=10,format=20,requirement='',now=Date.now()}={}){
 if(!['mixed','topic','personal','exam','paper'].includes(mode))throw Error('Nieznany rodzaj zestawu.');
 let tasks=[],seen=new Set(),description='',personal=false;
 const add=q=>{let k=q.question.trim()+'|'+(q.diagram||'')+'|'+(q.kind==='closed'?q.options.map(o=>E.str(o.v)).sort().join(';'):'');if(seen.has(k))return false;seen.add(k);tasks.push(q);return true};
 if(mode==='paper'){if(!P)throw Error('Brak modułu pracy ręcznej. Odśwież stronę.');tasks=P.buildSet(count,requirement);description='Praca ręczna · '+(requirement?P.families[P.ids(requirement)[0]].name:'10 obszarów · rysowanie, pomiary, dane i zapis');}
 else if(mode==='exam'){let p=S.build(format,now);tasks=p.tasks.map(q=>normalize(q,q.skill,true));description='Pełny arkusz próbny · '+format+' zadań · 125 minut · 30 punktów';}
 else{
 if(![6,10,15,20].includes(count))throw Error('Nieprawidłowa liczba zadań.');
 let ids=sources(mode,group);
 if(mode==='personal'){
 let repairs=C.diagnostics().filter(r=>r.status!=='repaired'),rec=T.recommend(),preferred=[...new Set(rec.map(r=>r.skill))],candidates=ids.filter(id=>preferred.includes(families[id]));
 if(repairs.length){let pool=repairs.flatMap(r=>shuffle(Array.from({length:25},(_,i)=>i)).map(i=>repairTask(r,i)));let quota=Math.ceil(count*.6);for(let q of shuffle(pool)){if(tasks.length>=quota)break;add(q)}}
 if(candidates.length)ids=candidates;personal=!!repairs.length||C.summary().tries>0||T.examWeak().length>0;description=personal?'Zestaw indywidualny · dobrany do profilu i powtórek':'Zestaw rozpoznawczy · brak historii odpowiedzi';
 }else description=mode==='topic'?'Dział: '+T.groups[group]:'Zestaw przekrojowy · różne działy';
 const balanced=pool=>{if(mode!=='mixed')return shuffle(pool);let bins={};for(let id of pool){let group=E.registry[id]?.group||'number';(bins[group]??=[]).push(id)}let queues=Object.values(bins).map(shuffle),out=[];while(queues.some(q=>q.length)){for(let q of shuffle(queues))if(q.length)out.push(q.shift())}return out};if(mode==='topic'&&group==='arg'){for(let i=0;i<80&&tasks.length<Math.min(5,count);i++)add(normalize(S.proof(3),'arg.number'));}let order=balanced(ids),round=0;while(tasks.length<count&&round<300){if(mode==='personal'&&round===100){ids=sources('mixed',group);order=shuffle(ids);description+=' · uzupełniony zadaniami przekrojowymi'}if(!order.length)order=balanced(ids);let id=order.shift();add(buildTask(id,3));round++}
 if(tasks.length!==count)throw Error('Nie udało się dobrać wystarczającej liczby różnych zadań. Wybierz krótszy zestaw.');
 }
 return {version:1,id:'W-'+now.toString(36).toUpperCase()+'-'+rand(1000,9999),created:now,mode,description,personal,tasks};
}
function solution(q){if(q.manual)return {answer:null,steps:q.criteria||q.steps.map(s=>s.why),rubric:[],manual:true,solutionDiagram:q.solutionDiagram||''};if(q.kind==='closed'){
 if(q.format==='tf')return {answer:q.stat.map((s,i)=>(i+1)+'. '+(s.ok?'P':'F')).join('; '),steps:[q.why]};
 if(q.format==='pair')return {answer:q.parts.map((s,i)=>(i+1)+'. '+E.str(s.answer)).join('; '),steps:[q.why]};
 let i=q.options.findIndex(o=>o.ok);return {answer:String.fromCharCode(65+i)+'. '+E.str(q.options[i].v),steps:[q.why]};
 }
 let steps=(q.steps||[]).map(s=>s.why||'').filter(Boolean);if(q.proof)steps.push(q.proof);
 let answer=q.kind==='practice'?q.id==='repair:frac-decimal'?String(q.steps[0].answer[0]/q.steps[0].answer[1]).replace('.',','):E.str(q.steps[0].answer):null;
 return {answer,steps,rubric:q.rubric||[]};
}
function valid(p){return !!p&&p.version===1&&typeof p.id==='string'&&Number.isFinite(p.created)&&['mixed','topic','personal','exam','paper'].includes(p.mode)&&Array.isArray(p.tasks)&&p.tasks.length>=6&&p.tasks.length<=21&&p.tasks.every(q=>q&&typeof q.question==='string'&&['practice','open','closed'].includes(q.kind)&&(q.kind==='closed'?(q.format==='tf'?Array.isArray(q.stat):q.format==='pair'?Array.isArray(q.parts):Array.isArray(q.options)):Array.isArray(q.steps)))}
root.MatariumWorksheets=Object.freeze({build,solution,valid,families,groups,sources});
})(globalThis);
