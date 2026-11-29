const assert=require('node:assert/strict');require('../assets/polynomia-engine.js');const P=globalThis.MatariumPolynomia;
for(const [a,b] of [["(x+2)(x-3)","x^2-x-6"],["-x^2","-1*x*x"],["(-x)^2","x^2"],["2xy+3yx","5xy"],["(a+b)^3","a^3+3a^2b+3ab^2+b^3"],["x-x","0"],["-2(x-3y)","-2x+6y"]])assert(P.same(P.parse(a),P.parse(b)),a);
for(const bad of ["2/3","x^9","x^-1","x^2^3","2 3","(x+2","x=1","alert(x)"])assert.throws(()=>P.parse(bad));
for(const k of Object.keys(P.names))for(let l=1;l<=3;l++)for(let i=0;i<200;i++){let q=P.make(k,l);assert(P.check(q,q.answer));if(q.kind==="poly"){let v={x:i%7-3,y:i%5-2,a:i%3-1,b:2};assert.equal(P.value(P.parse(q.expression),v),P.value(P.parse(q.answer),v));assert(!P.check(q,q.answer+"+1"))}else if(q.kind==="number")assert(!P.check(q,String(BigInt(q.answer)+1n)));else assert(!P.check(q,q.answer==="tak"?"nie":"tak"))}
console.log("POLYNOMIA: 3600 generated tasks + 15 reference/invalid cases OK");
// Regression: equivalence is not reduction.
{const p=globalThis.MatariumPolynomia;for(const [s,ok] of [["x²+2x+1",true],["1+2x+x²",true],["x*x+2x+1",false],["(x+1)^2",false],["x²+x+x+1",false],["2*x*y",true]])if(p.reduced(s)!==ok)throw Error(s);}
