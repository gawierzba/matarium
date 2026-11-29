/* INTEGRATIO 2.4 — read-only evidence, never automatic mastery. */
(function(root){
'use strict';
const M=root.MatariumCurriculum2027,E=root.MatariumExam,C=root.MatariumCore,P=root.MatariumPaper;
const labels=Object.freeze({new:'Brak zapisu ćwiczeń',related:'Ćwiczono pokrewną umiejętność',practice:'Są zapisane próby',review:'Warto powtórzyć',manual:'Do sprawdzenia na papierze',excluded:'Po egzaminie'});
const proofSkills={proofCongruence:'logic.geo',proofAngleGeneral:'logic.geo',proofTriangleMedian:'arg.geometry',proofRectangleArea:'arg.geometry',proofSum:'logic.div',proofOddProduct:'arg.number',proofSquareOdd:'arg.algebra',proofDivDifference:'arg.algebra'};
const integer=(n,min=0)=>Number.isSafeInteger(n)&&n>=min;
function cleanExam(raw){let out={};for(let id of Object.keys(E.families)){let s=raw?.[id];if(s&&integer(s.count,1)&&integer(s.max,s.count)&&s.max<=3*s.count&&integer(s.points)&&s.points<=s.max)out[id]={count:s.count,max:s.max,points:s.points}}return out}
function classify(summary={},examRaw={},now=Date.now()){
 const exam=cleanExam(examRaw),skills=new Map((summary.rows||[]).filter(s=>s&&C.active.includes(s.key)).map(s=>[s.key,s])),recent=new Map();
 for(let e of (summary.history||[]).slice(-200)){if(!e||!['EXAM','TUTOR','SIMULATOR'].includes(e.source)||typeof e.task!=='string'||typeof e.ok!=='boolean'||!integer(e.at))continue;let i=e.task.indexOf(':');if(i<=0)continue;let id=e.task.slice(0,i);if(!E.families[id]||E.families[id].additional)continue;if(!recent.has(id))recent.set(id,[]);recent.get(id).push(e)}
 let rows=M.rows.map(r=>{
  let ids=r.families.filter(id=>E.families[id]&&!E.families[id].additional),linked=[...new Set(r.families.map(id=>E.registry[id]?.skill||P?.families[id]?.skill||proofSkills[id]).filter(k=>C.active.includes(k)&&!C.graph[k]?.additional))];
  let evidence=ids.map(id=>{let ex=exam[id]||null,events=recent.get(id)||[],last=events.slice().sort((a,b)=>a.at-b.at).at(-1)||null,weak=!!(last&&(!last.ok||last.hint)||ex&&ex.points/ex.max<.7);return {id,name:E.families[id].name,exam:ex,recent:events.length,last:last?{at:last.at,ok:last.ok,hint:!!last.hint,source:last.source}:null,weak,seen:!!ex||events.length>0}});
  let direct=evidence.filter(x=>x.seen),related=linked.map(k=>skills.get(k)).filter(s=>s&&s.tries>0),manual=!!r.manualPractice,kind=r.status==='R'?'excluded':manual?'manual':direct.some(x=>x.weak)?'review':direct.length?'practice':related.length?'related':'new';
  let next=evidence.find(x=>x.weak)||evidence.find(x=>!x.seen)||evidence[0]||null;
  let relatedReview=related.some(s=>s.status==='review'||s.due>0&&s.due<=now);
  return {...r,kind,evidence,linked,related:related.map(s=>({key:s.key,name:C.graph[s.key].name,tries:s.tries,status:s.status})),relatedReview,directCount:direct.length,bankCount:ids.length,next:next?.id||null}
 });
 let counts=Object.fromEntries(Object.keys(labels).map(k=>[k,rows.filter(r=>r.kind===k).length]));
 return {rows,counts,required:rows.length-counts.excluded,withDirect:counts.practice+counts.review,withRelated:counts.related,manual:counts.manual,persistent:summary.persistent!==false};
}
function snapshot(now=Date.now()){let raw={},ok=true;try{raw=JSON.parse(root.localStorage.getItem('matarium-exam-v1'))||{}}catch{ok=false}let result=classify(C.summary(now),raw,now);result.persistent=result.persistent&&ok;return result}
root.MatariumCoverageProgress=Object.freeze({classify,snapshot,labels,cleanExam});
})(globalThis);
