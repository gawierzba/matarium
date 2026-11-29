require('../assets/polynomia2-engine.js');
console.log((function tests(P){const assert=(x,s)=>{if(!x)throw Error(s)};let reference=0,count=0;
for(let [a,b] of [["0,5x","x/2"],["1/2x","(1/2)x"],["(-2/3)x","−(2/3)x"],["0,1x+0,2x","0,3x"],["(1/2x+1/3)(x-2)","(1/2)x^2-(2/3)x-2/3"],["-x^2/2","-(1/2)x²"],["(-x/2)^2","x^2/4"],["x/3+x/6","x/2"],["2xy/3+yx/3","xy"],["(x-x+2)/4","1/2"]]){assert(P.same(P.parse(a),P.parse(b)),a);reference++}
for(let s of ["x/0","1/x","x^9","2 3","1,2,3","x^-1","x=x","(x+2","2**x","1/0,0"]){let failed=false;try{P.parse(s)}catch{failed=true}assert(failed,s);reference++}
for(let [s,ok] of [["(-2/3)x+1/4",true],["x/2",true],["0,5x",true],["(1/2)x^2",true],["x/2+x/2",false],["x*x",false],["(x+1)^2",false],["0x+1",false],["1/2+1/3",false],["0",true],["1/2xy",true]]){assert(P.reduced(s)===ok,s);reference++}
for(let k of Object.keys(P.names))for(let l=1;l<=3;l++)for(let i=0;i<200;i++){let q=P.make(k,l);assert(P.check(q,q.answer),q.text+" "+q.answer);if(q.kind==="poly"){let v={x:String(i%7-3),y:"1/3",a:"2",b:"-1/4"},a=P.value(P.parse(q.expression),v),b=P.value(P.parse(q.answer),v);assert(a[0]*b[1]===b[0]*a[1],q.text);assert(!P.check(q,q.answer+"+1"),"wrong")}else if(q.kind==="number"){assert(!P.check(q,P.format(P.parse(q.answer+"+1"))),"wrong numeric")}else assert(!P.check(q,q.answer==="tak"?"nie":"tak"),"wrong bool");count++}
return {count,reference}})(globalThis.MatariumPolynomia2));

console.log('Independent rational identities:',(function extra(P){
 const assert=(x,s)=>{if(!x)throw Error(s)};let checks=0;
 for(let a=-4;a<=4;a++)for(let b=1;b<=5;b++)for(let c=-4;c<=4;c++)for(let d=1;d<=5;d++){
 let A=BigInt(a),B=BigInt(b),C=BigInt(c),D=BigInt(d);
 let p=P.parse("("+a+"/"+b+")x+("+c+"/"+d+")x"),val=P.value(p,{x:"3/7"});
 assert(val[0]*B*D*7n===val[1]*3n*(A*D+C*B),"sum");
 p=P.parse("("+a+"/"+b+")x*("+c+"/"+d+")x");val=P.value(p,{x:"-2/3"});
 assert(val[0]*B*D*9n===val[1]*4n*A*C,"product");
 p=P.parse("("+a+"/"+b+"x+1)("+c+"/"+d+"x-1)");val=P.value(p,{x:"2/3"});
 assert(val[0]*9n*B*D===val[1]*(2n*A+3n*B)*(2n*C-3n*D),"distribution");checks+=3;
 }
 for(let s of ["0","0,0","0/2","-0,00","0/0,5"]){assert(P.check({kind:"number",answer:"0"},s),"zero "+s);checks++}
 assert(!P.reduced("x-x"),"zero disguised");return checks+1;
})(globalThis.MatariumPolynomia2));
