(function engine(root){
"use strict";
const names={add:"Dodawanie ułamków dziesiętnych",sub:"Odejmowanie ułamków dziesiętnych",mul:"Mnożenie ułamków dziesiętnych",div:"Dzielenie ułamków dziesiętnych"},symbols={add:"+",sub:"−",mul:"×",div:":"};
const pow=n=>10**n,digit=(n,i)=>Math.floor(n/pow(i))%10;
function format(n,s){let t=String(n).padStart(s+1,"0");return s?t.slice(0,-s)+","+t.slice(-s):t}
function parse(v){let s=String(v).trim();if(!/^\d{1,3}(?:[,.]\d{1,3})?$/.test(s))throw Error("Wpisz liczbę nieujemną: maksymalnie trzy cyfry przed przecinkiem i trzy po przecinku.");let [a,b=""]=s.replace(",",".").split(".");return {n:Number(a+b),s:b.length,text:format(Number(a+b),b.length)}}
function build(k,aa,bb){
 if(!Object.hasOwn(names,k))throw Error("Nieznane działanie.");
 let a=parse(aa),b=parse(bb),s=Math.max(a.s,b.s),A=a.n*pow(s-a.s),B=b.n*pow(s-b.s),rows=[],stages=[],width,answer,answerScale,info;
 if(k==="sub"&&A<B)throw Error("W odejmowaniu pierwsza liczba musi być większa lub równa drugiej.");
 if(k==="div"&&!B)throw Error("Nie można dzielić przez zero.");
 function row(label,sign="",line=false,comma=null,at=0){rows.push({label,sign,line,comma,at,cells:Array(width).fill("")});return rows.length-1}
 function put(r,n,shift=0,min=1){let v=String(n).padStart(min,"0");for(let i=0;i<v.length;i++)rows[r].cells[width-1-shift-i]=v[v.length-1-i]}
 function field(label,value,r=null,c=null){return {label,value,r,c}}
 function step(title,hint,why,fields,col=-1,extra={}){stages.push({title,hint,why,fields,col,...extra})}
 function sum(nums,z,c,count){let carry=0;for(let i=0;i<count;i++){let vals=nums.map(x=>digit(x,i)),t=vals.reduce((a,b)=>a+b,carry),d=t%10,n=Math.floor(t/10),col=width-1-i;let fs=[field("Cyfra wyniku",d,z,col)];if(i<count-1)fs.push(field("Przeniesienie w lewo",n,c,col-1));step("Dodawanie — kolumna "+(i+1),"Dodaj cyfry "+vals.join(" + ")+" oraz przeniesienie "+carry+".",vals.join(" + ")+" + "+carry+" = "+t+". Wpisujemy "+d+(i<count-1?", przenosimy "+n:"")+".",fs,col);carry=n}}
 if(k==="add"||k==="sub"){
  answer=k==="add"?A+B:A-B;answerScale=s;width=Math.max(String(A).length,String(B).length,String(answer).length,s+1);let comma=s?width-s:null;
  info="Ustaw przecinki jeden pod drugim. Dopisz zera po prawej stronie części ułamkowej, aby obie liczby miały tyle samo miejsc po przecinku.";
  let c=row(k==="add"?"Przeniesienia":"Pożyczki","",false,null,1),x=row(k==="add"?"Pierwszy składnik":"Odjemna","",false,comma,1),y=row(k==="add"?"Drugi składnik":"Odjemnik",symbols[k],false,comma,1),z=row("Wynik","",true,null,1);
  put(x,A,0,s+1);put(y,B,0,s+1);
  step("Wyrównanie przecinków","Porównaj liczbę cyfr po przecinku w obu liczbach.","Wyrównany zapis: "+format(A,s)+" oraz "+format(B,s)+".",[field("Liczba zer do dopisania w pierwszej liczbie",s-a.s),field("Liczba zer do dopisania w drugiej liczbie",s-b.s)]);
  if(k==="add")sum([A,B],z,c,width);else {let borrow=0;for(let i=0;i<width;i++){let u=digit(A,i),v=digit(B,i),t=u-borrow-v,n=t<0?1:0,d=t+10*n,col=width-1-i;let fs=[field("Cyfra wyniku",d,z,col)];if(i<width-1)fs.push(field("Pożyczka z lewej (0 lub 1)",n,c,col-1));step("Odejmowanie — kolumna "+(i+1),"Od "+u+" odejmij wcześniejszą pożyczkę "+borrow+" oraz "+v+". Gdy wynik jest ujemny, pożycz jednostkę wyższego rzędu.",u+" − "+borrow+" − "+v+(n?" + 10":"")+" = "+d+". "+(n?"Zapisujemy pożyczkę 1.":"Nie potrzeba nowej pożyczki."),fs,col);borrow=n}}
  step("Zapis przecinka","Wynik musi mieć tyle miejsc po przecinku, ile mają wyrównane liczby.","Przecinek wyniku jest w tej samej kolumnie co przecinki danych liczb.",[field("Liczba cyfr po przecinku",s)],-1,{final:z})
 }else if(k==="mul"){
  A=a.n;B=b.n;answer=A*B;answerScale=a.s+b.s;width=Math.max(String(A).length+String(B).length,answerScale+1);info="Najpierw pomnóż liczby bez przecinków. Następnie ustal liczbę miejsc po przecinku w wyniku.";
  let x=row("Mnożna bez przecinka"),y=row("Mnożnik bez przecinka","×");put(x,A);put(y,B);let partials=[];
  for(let j=0;j<String(B).length;j++){let at=stages.length,m=digit(B,j),c=row("Przeniesienia","",false,null,at),z=row("Iloczyn częściowy "+(j+1),"",j===0,null,at),carry=0;for(let i=0;i<j;i++)rows[z].cells[width-1-i]="0";
   for(let i=0;i<String(A).length;i++){let u=digit(A,i),t=u*m+carry,d=t%10,n=Math.floor(t/10),col=width-1-i-j;let fs=[field("Cyfra iloczynu",d,z,col)];if(i<String(A).length-1)fs.push(field("Przeniesienie",n,c,col-1));else if(n)fs.push(field("Ostatnia cyfra przeniesienia",n,z,col-1));step("Iloczyn częściowy "+(j+1)+" — kolumna "+(i+1),"Pomnóż "+u+" przez "+m+" i dodaj przeniesienie "+carry+".",u+" × "+m+" + "+carry+" = "+t+".",fs,col);carry=n}partials.push(A*m*pow(j))}
  if(partials.length>1){let at=stages.length,c=row("Przeniesienia sumy","",false,null,at);partials.forEach((v,j)=>{let r=row("Składnik sumy "+(j+1),j===partials.length-1?"+":"",false,null,at);put(r,v)});let z=row("Iloczyn całkowity","",true,null,at);sum(partials,z,c,String(answer).length)}
  let z=row("Wynik z przecinkiem","",true,null,stages.length+1);
  step("Wstaw przecinek","Pierwszy czynnik ma "+a.s+" miejsc po przecinku, drugi "+b.s+". Dodaj te liczby.","Odliczamy "+answerScale+" miejsc od prawej. W razie potrzeby dopisujemy zera z lewej strony.",[field("Liczba cyfr po przecinku",answerScale)],-1,{final:z})
 }else{
  let rem=A%B,extra=0;while(rem&&extra<6){rem=(rem*10)%B;extra++}if(rem)throw Error("To dzielenie nie kończy się dokładnym wynikiem z najwyżej sześcioma miejscami po przecinku. W tej pracowni ćwiczymy tylko takie ilorazy.");
  answerScale=extra;answer=A*pow(extra)/B;if(!Number.isSafeInteger(answer))throw Error("Wynik jest poza zakresem.");
  const src=String(A),digits=src+"0".repeat(extra);width=digits.length;
  info="Pomnóż dzielną i dzielnik przez tę samą potęgę dziesiątki, aby obie liczby były naturalne. Jeśli pozostaje reszta, kontynuuj dzielenie po przecinku.";
  let q=row("Iloraz","",false,extra?src.length:null,1),x=row("Dzielna","",true,extra?src.length:null,1);put(x,A,extra);for(let i=src.length;i<width;i++)rows[x].cells[i]="0";rows[x].suffix=": "+B;
  step("Przesunięcie przecinków","Wybierz najmniejszą potęgę dziesiątki odpowiadającą większej liczbie miejsc po przecinku w zapisach obu liczb.","Otrzymujemy "+A+" : "+B+". Wartość ilorazu się nie zmienia.",[field("Przez jaką liczbę mnożymy obie liczby?",pow(s))]);
  let start=0,part=Number(src[0]);while(start<src.length-1&&part<B){start++;part=part*10+Number(src[start])}
  for(let i=start;i<digits.length;i++){if(i>start)part=part*10+Number(digits[i]);let at=stages.length;if(i>start){let r=row("Po dopisaniu cyfry","",false,null,at);stages.at(-1).next={r,end:i,value:part}}
   let d=Math.floor(part/B),m=d*B,re=part-m,pr=row("Odejmowany iloczyn","−",false,null,at),rr=row(i===digits.length-1?"Reszta końcowa":"Reszta","",true,null,at);
   rows[rr].lineRange=[i-Math.max(String(part).length,String(m).length)+1,i];
   step("Dzielenie — "+(i>=src.length?"część ułamkowa":"część całkowita"),"Ile razy "+B+" mieści się w "+part+"? Oblicz iloczyn i resztę.",part+" = "+B+" × "+d+" + "+re+". "+(i===src.length-1&&extra?"W ilorazie wstawiamy przecinek.":""),[field("Cyfra ilorazu",d,q,i),field("Odejmowany iloczyn",m),field("Reszta",re)],i,{placements:[{r:pr,end:i,field:1},{r:rr,end:i,field:2}]});part=re}
 }
 return {k,a:a.text,b:b.text,A,B,width,rows,stages,answer,answerScale,result:format(answer,answerScale),info,id:k+":"+a.text+":"+b.text}
}
function apply(m,i,v){let st=m.stages[i];if(!st||v.length!==st.fields.length||!v.every((x,j)=>Number.isInteger(x)&&x===st.fields[j].value))return false;
 for(let [j,f] of st.fields.entries())if(f.r!==null)m.rows[f.r].cells[f.c]=String(v[j]);
 function place(r,end,n){let s=String(n);for(let j=0;j<s.length;j++)m.rows[r].cells[end-j]=s[s.length-1-j]}
 for(let o of st.placements||[])place(o.r,o.end,v[o.field]);if(st.next)place(st.next.r,st.next.end,st.next.value);
 if(st.final!==undefined){let r=m.rows[st.final];r.cells.fill("");let t=String(m.answer).padStart(m.answerScale+1,"0");place(st.final,m.width-1,t);r.comma=m.answerScale?m.width-m.answerScale:null}
 return true}
function make(k,l=1,rng=Math.random){const R=(a,b)=>a+Math.floor(rng()*(b-a+1));let a,b,sa=l===1?1:l===2?R(1,2):R(1,3),sb=l===1?1:l===2?R(1,2):R(1,3);
 if(k==="div"){let ds=l===1?0:l===2?1:R(1,2),qs=l===1?1:R(1,l===2?2:3-ds),d=R(2,l===1?9:35),q=R(1,99);a=format(d*q,ds+qs);b=format(d,ds)}
 else{let x=R(1,l===1?99:l===2?999:9999),y=R(1,l===1?99:l===2?99:999);a=format(x,sa);b=format(y,sb);if(k==="sub"&&x*pow(sb)<y*pow(sa))[a,b]=[b,a]}
 return build(k,a,b)
}
root.MatariumScriptum2=Object.freeze({names,symbols,parse,format,build,make,apply})
})(globalThis);
