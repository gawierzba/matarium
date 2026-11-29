require('../assets/mensura-engine.js');
console.log((function test(E){let count=0,rejected=0;const p=E.point,assert=(x,s)=>{if(!x)throw Error(s)};for(let k of Object.keys(E.names))for(let l=1;l<=3;l++)for(let i=0;i<200;i++){let q=E.make(k,l),a=p(300,200),v=q.value,b,c,ans;
 if(k==="length"){assert(Math.abs(Math.hypot(q.ref.points[0].x-q.ref.points[1].x,q.ref.points[0].y-q.ref.points[1].y)/4-v)<1e-8,"length");ans=String(v)}
 else if(k==="angle"){let [a,b,c]=q.ref.points;let x=a.x-b.x,y=a.y-b.y,z=c.x-b.x,w=c.y-b.y;assert(Math.abs(Math.acos((x*z+y*w)/Math.hypot(x,y)/Math.hypot(z,w))*180/Math.PI-v)<1e-8,"angle");ans=String(v)}
 else if(k==="segment"){ans=[p(50,150),p(50+4*v,150)]}
 else if(k==="drawAngle"){ans=[p(400,200),a,E.move(a,100,v)]}
 else if(k==="circle"){ans=[a,p(300+4*v,200)]}
 else if(k==="triangle"){let t=E.triangle(...v);ans=t.map(o=>p(100+o.x*4,350+o.y*4));assert(ans.every(E.inside),"triangle inside")}
 else{let [u,w]=q.ref.points,theta=E.direction(u,w)+(k==="perpendicular"?90:0);let start=E.move(a,60,E.direction(u,w)+90);ans=[start,E.move(start,80,theta)]}
 assert(E.check(q,ans).ok,k+" "+JSON.stringify(q)+" "+JSON.stringify(ans));if(q.ref)assert(q.ref.points.every(E.inside),"reference outside");count++;
 let bad=q.kind==="measure"?String(v+2):k==="triangle"?[a,a,a]:k==="drawAngle"?[p(400,200),a,p(400,200)]:[a,a];assert(!E.check(q,bad).ok,"incorrect accepted "+k);rejected++
 }assert(E.check({kind:"measure",k:"length",value:30},"").valid===false,"blank");assert(Math.abs(E.parallelError(p(0,0),p(1,0),p(2,2),p(1,2)))<1e-9,"antiparallel");return {count,rejected}})(globalThis.MatariumMensura));
