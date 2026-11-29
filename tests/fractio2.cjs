require('../assets/fractio2-engine.js');
console.log((function tests(E){let count=0,invalid=0,ops=0;const assert=(x,s)=>{if(!x)throw Error(s)};for(let k of Object.keys(E.names))for(let l=1;l<=3;l++)for(let i=0;i<300;i++){let q=E.make(k,l),[a,b]=E.improper(q.a),[c,d]=E.improper(q.b);let A=BigInt(a),B=BigInt(b),C=BigInt(c),D=BigInt(d);
if(k==="compare"){let z=A*D-C*B,sign=z===0n?"=":z<0n?"<":">";assert(E.check(q,sign).ok,"compare");assert(!E.check(q,sign==="="?">":"=").ok,"bad compare")}
else{let [n,e]=q.answer,N=BigInt(n),F=BigInt(e),left=k==="add"?A*D+C*B:k==="sub"?A*D-C*B:k==="mul"?A*C:k==="div"?A*D:A,right=k==="add"||k==="sub"||k==="mul"?B*D:k==="div"?B*C:B;assert(N*right===F*left,"oracle "+q.id);let answer=k==="improper"?E.frac(n,e):E.text(E.mixed(n,e));assert(E.check(q,answer).ok,"valid "+q.id);assert(!E.check(q,E.frac(n+e,e)).ok,"bad "+q.id);ops++}
count++}
for(let [n,d] of [[0,3],[6,3],[7,3],[2,8],[100,24]]){let m=E.mixed(n,d),[x,y]=E.improper(m);assert(BigInt(x)*BigInt(d)===BigInt(n)*BigInt(y),"conversion")}
for(let s of ["","1/0","1 3/2","-1","1.5","2 1/0","3//4"]){assert(!E.parse(s),"invalid "+s);invalid++}
for(let [k,a,b] of [["div",{w:1,n:1,d:2},{w:0,n:0,d:1}],["sub",{w:1,n:1,d:2},{w:2,n:1,d:2}]]){let threw=false;try{E.calc(k,a,b)}catch{threw=true}assert(threw,k);invalid++}
let c=E.calc("sub",E.parts(3,1,4),E.parts(1,3,4));assert(E.text(c.mixed)==="1 1/2","borrow");return {count,ops,invalid}})(globalThis.MatariumFractio2));
