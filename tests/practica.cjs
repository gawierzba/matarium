const assert=require('node:assert/strict');require('../assets/practica-engine.js');const E=globalThis.MatariumPractica;let count=0;const near=(a,b)=>Math.abs(a-b)<1e-8;
for(let y=1900;y<=2099;y++)for(let m=1;m<=12;m++){let n=E.days(y,m);assert.equal(n,new Date(Date.UTC(y,m,0)).getUTCDate());for(let d of [1,n]){let p=E.fromSerial(E.serial(y,m,d));assert.deepEqual([p.y,p.m,p.d],[y,m,d]);count++}}
for(let a=0;a<1440;a+=5)for(let delta of [0,5,60,125,1435,1440,2880]){let b=E.clock(a+delta);assert.equal(b.day,Math.floor((a+delta)/1440));assert.equal(b.hour*60+b.minute,(a+delta)%1440);assert.equal(E.elapsed(a,b.hour*60+b.minute),delta%1440);count++}
for(let p=1;p<=200;p+=7)for(let n=1;n<=10;n++)for(let disc of [0,5,10,25,33,50,100]){let b=E.basket(p,n,disc,100000);assert.equal(b.total,Number((BigInt(p*n*(100-disc))+50n)/100n));assert.equal(b.gross,b.total+b.saving);assert.equal(b.change,100000-b.total);count++}
for(let a=-20;a<=20;a++)for(let b=-20;b<=20;b++){let t=E.temp(a,b);assert.equal(t.change,b-a);assert.equal(t.difference,Math.abs(a-b));count++}
for(let n=0;n<10000;n+=13)for(let b of [10,100,1000]){assert.equal(E.round(n,b),Math.round(n/b)*b);count++}
for(let v=10;v<=100;v+=10)for(let h=1;h<=5;h++){let t=E.trip(v*h,v,30);assert(near(t.moving,h*60)&&near(t.total,h*60+30));assert.equal(E.recipe(250,5,h),50*h);count++}
assert(E.dateAdd(2000,2,28,1).text==="29.02.2000"&&E.dateAdd(1900,2,28,1).text==="01.03.1900");assert(E.unitCompare(500,250,1000,500)===0&&E.unitCompare(499,250,1000,500)===-1);count+=2;
for(let k of Object.keys(E.names))for(let l=1;l<=3;l++)for(let i=0;i<200;i++){let q=E.make(k,l);assert(q.options.length>=2&&q.options.filter(x=>x===q.answer).length===1&&q.hint&&q.why);count++}console.log("PRACTICA:",count,"checks OK");
