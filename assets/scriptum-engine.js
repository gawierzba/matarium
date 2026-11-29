(function engine(root){
"use strict";
const names={add:"Dodawanie pisemne",sub:"Odejmowanie pisemne",mul:"Mnożenie pisemne",div:"Dzielenie pisemne"};
const symbols={add:"+",sub:"−",mul:"×",div:":"};
const digit=(n,i)=>Math.floor(n/10**i)%10, digits=n=>String(n).length;
function build(k,a,b){
 if(!Object.hasOwn(names,k)||!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<0||b<0||a>999999||b>(k==='add'||k==='sub'?999999:999)||k==="sub"&&a<b||k==="div"&&!b)throw Error("Podaj dozwolone liczby naturalne. Dzielnik musi być dodatni, a przy odejmowaniu pierwsza liczba nie może być mniejsza.");
 let width=k==="mul"?Math.max(digits(a)+digits(b),digits(a),digits(b)):k==="div"?digits(a):Math.max(digits(a),digits(b))+(k==="add"?1:0);
 let rows=[],stages=[],answer,rem=0;
 function row(label,line=false,sign=""){let i=rows.length;rows.push({label,line,sign,cells:Array(width).fill(""),revealAt:0});return i}
 function put(r,n,shift=0){String(n).split("").reverse().forEach((v,i)=>rows[r].cells[width-1-i-shift]=v)}
 function field(label,value,r,c){return {label,value,r,c}}
 function step(title,hint,why,fields,col){stages.push({title,hint,why,fields,col})}
 function sumColumns(nums,carryRow,resultRow,count,label){
  let carry=0;
  for(let i=0;i<count;i++){let vals=nums.map(n=>digit(n,i)),n=vals.reduce((s,v)=>s+v,carry),d=n%10,next=Math.floor(n/10),col=width-1-i;
   let fields=[field("Cyfra wyniku",d,resultRow,col)];
   if(i<count-1)fields.push(field("Przeniesienie do następnej kolumny",next,carryRow,col-1));
   step(label+" — kolumna "+(i+1),`Dodaj cyfry tej kolumny (${vals.join(" + ")}) i przeniesienie z prawej (${carry}). Zapisz cyfrę jedności, a pozostałe dziesiątki przenieś w lewo.`,`${vals.join(" + ")} + ${carry} = ${n}. Zapisujemy ${d}${i<count-1?`, przenosimy ${next}`:""}.`,fields,col);carry=next
  }
 }
 if(k==="add"){
  answer=a+b;let c=row("Przeniesienia"),x=row("Pierwszy składnik"),y=row("Drugi składnik",false,"+"),z=row("Suma",true);put(x,a);put(y,b);sumColumns([a,b],c,z,digits(answer),"Dodawanie")
 }else if(k==="sub"){
  answer=a-b;let c=row("Pożyczki z kolumn po lewej"),x=row("Odjemna"),y=row("Odjemnik",false,"−"),z=row("Różnica",true);put(x,a);put(y,b);let borrow=0;
  for(let i=0;i<digits(a);i++){let u=digit(a,i),v=digit(b,i),t=u-borrow-v,next=t<0?1:0,d=t+10*next,col=width-1-i;let fs=[field("Cyfra wyniku",d,z,col)];if(i<digits(a)-1)fs.push(field("Pożyczka z następnej kolumny (0 lub 1)",next,c,col-1));step("Odejmowanie — kolumna "+(i+1),`Od cyfry ${u} odejmij wcześniejszą pożyczkę (${borrow}) i cyfrę ${v}. Jeśli wynik jest ujemny, dodaj 10 i zapamiętaj pożyczkę 1 z lewej.`,`${u} − ${borrow} − ${v}${next?" + 10":""} = ${d}. ${next?"Pożyczamy jedną jednostkę z kolejnej kolumny.":"Nie potrzeba nowej pożyczki."}`,fs,col);borrow=next}
 }else if(k==="mul"){
  answer=a*b;let x=row("Mnożna"),y=row("Mnożnik",false,"×");put(x,a);put(y,b);let partials=[];
  for(let j=0;j<digits(b);j++){let m=digit(b,j),c=row("Przeniesienia ("+m+" × "+10**j+")"),z=row("Iloczyn częściowy "+(j+1),j===0),carry=0;rows[c].revealAt=rows[z].revealAt=stages.length;for(let i=0;i<j;i++)rows[z].cells[width-1-i]="0";
   for(let i=0;i<digits(a);i++){let u=digit(a,i),n=u*m+carry,d=n%10,next=Math.floor(n/10),col=width-1-i-j;let fs=[field("Cyfra iloczynu",d,z,col)];if(i<digits(a)-1)fs.push(field("Przeniesienie",next,c,col-1));else if(next)fs.push(field("Ostatnia cyfra przeniesienia",next,z,col-1));step(`Iloczyn częściowy ${j+1} — kolumna ${i+1}`,`Pomnóż ${u} przez ${m} i dodaj przeniesienie ${carry}. Pamiętaj, że ten wiersz odpowiada mnożeniu przez ${m*10**j}.`,`${u} × ${m} + ${carry} = ${n}. Zapisujemy ${d}${next?`, przenosimy ${next}`:""}.`,fs,col);carry=next}
   partials.push(a*m*10**j)
  }
  if(partials.length>1){let at=stages.length,c=row("Przeniesienia sumy");rows[c].revealAt=at;partials.forEach((v,j)=>{let r=row("Składnik sumy "+(j+1),false,j===partials.length-1?"+":"");rows[r].revealAt=at;put(r,v)});let z=row("Iloczyn końcowy",true);rows[z].revealAt=at;sumColumns(partials,c,z,digits(answer),"Dodawanie iloczynów częściowych")}
 }else{
  answer=Math.floor(a/b);rem=a%b;let q=row("Iloraz"),x=row("Dzielna",true);put(x,a);rows[x].suffix=": "+b;let s=String(a),start=0,part=+s[0];while(start<s.length-1&&part<b){start++;part=part*10+Number(s[start])}
  for(let i=start;i<s.length;i++){if(i>start)part=part*10+Number(s[i]);let at=stages.length,partialRow=null;if(i>start){partialRow=row("Liczba po dopisaniu cyfry");rows[partialRow].revealAt=at;stages.at(-1).nextPartial={row:partialRow,end:i,value:part}}let d=Math.floor(part/b),p=d*b,r=part-p,pr=row("Odejmowany iloczyn "+(i-start+1),false,"−"),rr=row(i===s.length-1?"Reszta końcowa":"Reszta po odjęciu "+(i-start+1),true);rows[pr].revealAt=rows[rr].revealAt=at;rows[rr].lineRange=[i-Math.max(digits(part),digits(p))+1,i]
   let fs=[field("Cyfra ilorazu",d,q,i),field("Iloczyn cyfry ilorazu i dzielnika",p,null,null),field("Reszta po odjęciu",r,null,null)];
   step("Dzielenie — krok "+(i-start+1),`Ile razy ${b} mieści się w ${part}? Pomnóż wybraną cyfrę przez ${b}, a następnie odejmij ten iloczyn od ${part}. Reszta musi być mniejsza od ${b}.`,`${part} = ${b} × ${d} + ${r}.${i<s.length-1?" Dopisz do reszty następną cyfrę dzielnej: "+s[i+1]+". Otrzymasz "+(r*10+Number(s[i+1]))+".":""}`,fs,i);
   stages.at(-1).placements=[{field:1,row:pr,end:i},{field:2,row:rr,end:i}];part=r
  }
 }
 return {k,a,b,width,rows,stages,answer,rem,id:`${k}:${a}:${b}`}
}
function make(k,l=1,rng=Math.random){const R=(a,b)=>a+Math.floor(rng()*(b-a+1));let a,b;
 if(k==="add"){a=R(l===1?10:100,l===1?99:l===2?999:99999);b=R(10,l===1?99:l===2?999:99999)}
 else if(k==="sub"){a=l===3&&R(0,1)?R(1,9)*1000:R(100,l===1?199:l===2?999:99999);b=R(10,Math.min(a,l===3?99999:999))}
 else if(k==="mul"){a=R(l===1?12:100,l===1?99:l===2?999:9999);b=l===1?R(2,9):R(10,l===2?99:999)}
 else if(k==="div"){b=l===1?R(2,9):R(11,l===2?49:99);let q=l===3&&R(0,1)?R(1,9)*100+R(1,9):R(10,l===1?99:l===2?199:999);a=q*b+(l===1?0:R(0,b-1))}
 return build(k,a,b)
}
function apply(model,stage,values){let st=model.stages[stage];if(!st||values.length!==st.fields.length||!values.every((v,i)=>Number.isInteger(v)&&v===st.fields[i].value))return false;for(let [i,f] of st.fields.entries())if(f.r!==null)model.rows[f.r].cells[f.c]=String(values[i]);for(let p of st.placements||[]){String(values[p.field]).split("").reverse().forEach((v,i)=>model.rows[p.row].cells[p.end-i]=v)}if(st.nextPartial){let p=st.nextPartial;String(p.value).split("").reverse().forEach((v,i)=>model.rows[p.row].cells[p.end-i]=v)}if(stage===model.stages.length-1&&model.k==="sub"){let r=model.rows.find(r=>r.label==="Różnica");for(let i=0;i<r.cells.length-1&&r.cells[i]==="0";i++)r.cells[i]=""}return true}
root.MatariumScriptum=Object.freeze({names,symbols,build,make,apply})
})(globalThis);
