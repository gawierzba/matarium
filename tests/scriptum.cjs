require('../assets/scriptum-engine.js');
console.log((function verify(E){let count=0,stages=0;function check(k,a,b){let m=E.build(k,a,b),A=BigInt(a),B=BigInt(b),n=k==="add"?A+B:k==="sub"?A-B:k==="mul"?A*B:A/B;if(BigInt(m.answer)!==n||k==="div"&&BigInt(m.rem)!==A%B)throw Error(m.id);for(let i=0;i<m.stages.length;i++){let v=m.stages[i].fields.map(f=>f.value),bad=v.slice();bad[0]++;if(E.apply(m,i,bad)||!E.apply(m,i,v))throw Error(m.id+" step");stages++}if(k==="div"){let st=m.stages.at(-1),r=m.rows[st.placements[1].row];if(BigInt(r.cells.join("")||0)!==A%B)throw Error("remainder grid "+m.id);for(let i=0;i<m.stages.length;i++){let s=m.stages[i],p=m.rows[s.placements[0].row],expected=s.fields[1].value;if(BigInt(p.cells.join("")||0)!==BigInt(expected))throw Error("product grid "+m.id)}}let final=m.rows.find(r=>r.label===({add:"Suma",sub:"Różnica",mul:b<10?"Iloczyn częściowy 1":"Iloczyn końcowy",div:"Iloraz"}[k]));if(BigInt(final.cells.join("")||0)!==n)throw Error("grid "+m.id+" "+final.cells.join(""));count++}
 for(let k of Object.keys(E.names))for(let l=1;l<=3;l++)for(let i=0;i<300;i++){let m=E.make(k,l);check(k,m.a,m.b)}
 for(let [k,a,b] of [["add",999999,999999],["sub",999999,999999],["add",999999,999],["add",0,0],["sub",1000,27],["sub",1000,999],["sub",0,0],["mul",999999,999],["mul",123,101],["mul",0,999],["mul",99,0],["div",721,7],["div",1001,10],["div",3,7],["div",0,9],["div",999999,999]])check(k,a,b);return {count,stages}})(globalThis.MatariumScriptum));

console.log((function placementTests(E){
 let examples=0,steps=0,layouts=0;
 const num=(r)=>BigInt(r.cells.join("")||0), assert=(ok,m)=>{if(!ok)throw Error(m)};
 function run(k,a,b){
 let m=E.build(k,a,b),A=BigInt(a),B=BigInt(b),expected=k==="add"?A+B:k==="sub"?A-B:k==="mul"?A*B:A/B;
 let stage=0,partial=0,priorRem=0;
 for(let st of m.stages){let vals=st.fields.map(f=>f.value),bad=vals.slice();bad[0]++;assert(!E.apply(m,stage,bad),"accepted error");assert(E.apply(m,stage,vals),"rejected correct");steps++;
 if(k==="div"){let i=st.col,s=String(a),part=stage===0?Number(s.slice(0,i+1)):priorRem*10+Number(s[i]);let d=Math.floor(part/b),r=part%b;assert(vals[0]===d&&vals[1]===d*b&&vals[2]===r,"division stage");for(let pl of st.placements){let row=m.rows[pl.row];assert(num(row)===BigInt(vals[pl.field]),"division row value");assert(row.cells.slice(pl.end+1).every(x=>x===""),"division alignment");assert(row.cells[pl.end]===String(vals[pl.field]%10),"division units");layouts++}if(st.nextPartial){let x=st.nextPartial;assert(num(m.rows[x.row])===BigInt(r*10+Number(s[i+1])),"partial next");assert(m.rows[x.row].cells[x.end]===s[i+1],"bring down column");layouts++}priorRem=r}
 stage++}
 let label={add:"Suma",sub:"Różnica",mul:b<10?"Iloczyn częściowy 1":"Iloczyn końcowy",div:"Iloraz"}[k],final=m.rows.find(r=>r.label===label);assert(num(final)===expected,"result "+m.id);if(k!=="div"){assert(final.cells.at(-1)===String(expected%10n),"units "+m.id);assert(final.sign==="","sign on result");layouts++}else assert(BigInt(m.rem)===A%B,"remainder");
 if(k==="mul"&&b>=10){let sum=m.rows.filter(r=>r.label.startsWith("Składnik sumy "));assert(sum.length===String(b).length,"partial count");sum.forEach((r,j)=>{assert(num(r)===A*BigInt(Math.floor(b/10**j)%10)*10n**BigInt(j),"partial place");assert(r.sign===(j===sum.length-1?"+":""),"sum sign");layouts++})}
 if(k==="sub")assert(final.cells.join("")===String(expected),"leading zeros in difference");
 examples++
 }
 for(let k of Object.keys(E.names))for(let l=1;l<=3;l++)for(let i=0;i<300;i++){let m=E.make(k,l);run(k,m.a,m.b)}
 for(let [k,a,b] of [["add",307,85],["add",58,67],["sub",1000,27],["sub",999999,999999],["mul",34,26],["mul",123,101],["div",721,7],["div",1001,10],["div",3,7],["div",0,7],["div",999999,999],["div",107,10]])run(k,a,b);
 return {examples,steps,layouts}
})(globalThis.MatariumScriptum));
