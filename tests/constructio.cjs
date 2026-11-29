const assert=require('node:assert/strict');require('../assets/constructio-engine.js');const E=globalThis.MatariumConstructio;const near=(a,b)=>Math.abs(a-b)<1e-8;let n=0;
for(let a=1;a<=12;a++)for(let b=1;b<=12;b++)for(let c=1;c<=12;c++){let t=E.sss(c,b,a);let s=[a,b,c].sort((a,b)=>a-b);assert.equal(!!t,s[0]+s[1]>s[2]);if(t){assert(near(E.d(t.A,t.C),b)&&near(E.d(t.B,t.C),a)&&near(E.d(t.A,t.B),c));assert(near(t.C[0],t.D[0])&&near(t.C[1],-t.D[1]))}n++}
for(let L=2;L<=12;L++)for(let r=1;r<=12;r++){let p=E.perpendicular(L,r);assert.equal(!!p,2*r>L);if(p)assert(near(p.P[0],0)&&near(p.Q[0],0)&&near(E.d(p.A,p.P),r)&&near(E.d(p.B,p.Q),r));n++}
for(let a=10;a<=170;a++)for(let r=1;r<=8;r++){let p=E.bisector(a,r);assert(p&&near(Math.atan2(p.P[1],p.P[0])*180/Math.PI,a/2));assert(near(E.d(p.A,p.P),r)&&near(E.d(p.B,p.P),r));n++}
let ssa=E.ssa();assert(ssa.every(t=>near(E.d(t[0],t[1]),10)&&near(E.d(t[1],t[2]),6))&&!near(E.d(ssa[0][0],ssa[0][2]),E.d(ssa[1][0],ssa[1][2])));n++;
for(let k of Object.keys(E.names))for(let l=1;l<=3;l++)for(let i=0;i<200;i++){let q=E.make(k,l);assert(q.options.length>=2&&q.options.filter(x=>x===q.answer).length===1&&new Set(q.options).size===q.options.length&&q.why&&q.hint);n++}
console.log("CONSTRUCTIO:",n,"checks OK");
