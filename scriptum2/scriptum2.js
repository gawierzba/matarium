(function ui(root){
"use strict";
const E=root.MatariumScriptum2,C=root.MatariumCore,$=id=>document.getElementById(id),keys=Object.keys(E.names);let model,index,level,skill,previous="",clean,hinted,done,preview=false;
for(let k of keys){let opt=document.createElement("option");opt.value=k;opt.textContent=E.names[k];$("skill").append(opt)}
function el(tag,text,cls){let a=document.createElement(tag);if(text!==undefined)a.textContent=text;if(cls)a.className=cls;return a}
function stats(){C.summary();$("stats").replaceChildren();for(let k of keys){let s=C.get("decscript."+k),b=el("div",undefined,"sc-stat");b.append(el("strong",E.names[k]),el("p",`${s.correct} / ${s.tries} ukończonych bez błędu (także ze wskazówką) · poziom ${s.level}/3`));$("stats").append(b)}}
function makeTable(m,index,example=false){
 let t=el("table",undefined,example?"sc-example-table":"sc-grid"),done=index>=m.stages.length,current=done?-1:m.stages[index].col,st=m.stages[index];
 if(!example)t.append(el("caption",m.k==="div"?"Dzielenie po sprowadzeniu do liczb naturalnych":"Zapis pisemny — kolejne kolumny"));
 else t.setAttribute("aria-label",m.a+" "+E.symbols[m.k]+" "+m.b+" = "+m.result);
 let body=el("tbody");
 for(let r of E.displayRows(m,index)){
  if(example&&m.k==="mul"&&r.label==="Wynik z przecinkiem")continue;
  let tr=el("tr");if(r.line)tr.classList.add("sc-line");if(/^(Przeniesienia|Pożyczki)/.test(r.label))tr.classList.add("sc-annotation");if(r.label==="Wynik z przecinkiem")tr.classList.add("sc-decimal-result");
  if(!example){let th=el("th",r.label);th.scope="row";tr.append(th)}
  tr.append(el("td",r.sign,example?"sc-example-sign":"sc-sign"));
  for(let c=0;c<m.width;c++){
   let cell=el("td",r.cells[c]||"","sc-digit");
   if(r.comma===c+1)cell.append(el("span",",","sc-inline-comma"));
   if(r.line&&(!r.lineRange||c>=r.lineRange[0]&&c<=r.lineRange[1]))cell.classList.add("sc-rule");
   if(!example&&c===current)cell.classList.add("sc-active");
   if(!example&&!done&&st.fields.some(f=>f.r===r.ri&&f.c===c))cell.classList.add("sc-target");
   tr.append(cell)
  }
  if(m.k==="div")tr.append(el("td",r.suffix||"",example?"sc-example-suffix":"sc-suffix"));
  body.append(tr)
 }
 t.append(body);return t
}
function grid(){$("grid").replaceChildren(makeTable(model,index))}
function workedExamples(){for(let host of document.querySelectorAll("[data-worked-example]")){let m=E.example(host.dataset.workedExample,host.dataset.a,host.dataset.b);host.replaceChildren(makeTable(m,m.stages.length,true));if(m.k==="mul")host.append(el("p",m.a+" × "+m.b+" = "+m.result,"sc-example-result"))}}
function render(focus=false){grid();$("progress").textContent=done?`Zakończono ${model.stages.length} etapów`:`Etap ${index+1} z ${model.stages.length}`;$("bar").max=model.stages.length;$("bar").value=index;$("fields").replaceChildren();$("hintText").textContent="";$("stepTitle").textContent=done?"Rachunek zakończony":model.stages[index].title;$("check").disabled=done;$("hint").disabled=done;$("show").disabled=done;$("next").disabled=!done;
 if(done){$("result").textContent=`Wynik: ${model.a} ${E.symbols[skill]} ${model.b} = ${model.result}.`;if(!preview)C.record("decscript."+skill,{ok:clean,hint:hinted,error:"wrong",level,task:model.id,source:"SCRIPTUM 2"});stats();if(focus)$("next").focus();return}
 for(let [i,f] of model.stages[index].fields.entries()){let label=el("label",f.label),inp=el("input");inp.type="text";inp.inputMode="numeric";inp.autocomplete="off";inp.maxLength=7;inp.required=true;inp.pattern="[0-9]+";inp.id="sc-f-"+i;label.append(inp);$("fields").append(label)}if(focus)$("sc-f-0").focus()
}
function start(m,practice=false){model=m;skill=m.k;index=0;done=false;clean=true;hinted=false;preview=practice;$("problem").textContent=`${m.a} ${E.symbols[m.k]} ${m.b}`;$("methodNote").textContent=m.info;$("feedback").textContent="";$("result").textContent="";$("practiceNote").textContent=practice?"Przykład własny — nie zmienia profilu CORE.":"Ćwiczenie zapisze się w CORE po ukończeniu wszystkich etapów.";render()}
function next(){C.summary();let auto=$("mode").value==="adaptive";$("skill").disabled=$("level").disabled=auto;skill=auto?C.rank(keys.map(k=>"decscript."+k),previous?"decscript."+previous:"")[0].k.slice(10):$("skill").value;level=auto?C.get("decscript."+skill).level:+$("level").value;previous=skill;start(E.make(skill,level))}
function accept(v,reveal=false){let st=model.stages[index];if(!E.apply(model,index,v)){clean=false;$("feedback").textContent="Nie wszystkie wartości są poprawne. Sprawdź bieżący etap i spróbuj ponownie.";return}if(reveal){hinted=true;$("feedback").textContent="Pokazano rozwiązanie etapu. "+st.why}else $("feedback").textContent="Poprawnie. "+st.why;index++;done=index===model.stages.length;render(true)}
$("quiz").addEventListener("submit",e=>{e.preventDefault();if(done)return;let raw=model.stages[index].fields.map((f,i)=>$("sc-f-"+i).value.trim());if(raw.some(v=>!/^\d+$/.test(v))){$("feedback").textContent="Uzupełnij wszystkie pola liczbami naturalnymi.";return}accept(raw.map(Number))});
$("hint").addEventListener("click",()=>{hinted=true;$("hintText").textContent=model.stages[index].hint});$("show").addEventListener("click",()=>{if(!done)accept(model.stages[index].fields.map(f=>f.value),true)});$("next").addEventListener("click",()=>{next();$("sc-f-0").focus()});
for(let id of ["mode","skill","level"])$(id).addEventListener("change",next);
$("custom").addEventListener("submit",e=>{e.preventDefault();try{let m=E.build($("customKind").value,$("customA").value,$("customB").value);$("customError").textContent="";start(m,true);$("trening").scrollIntoView({block:"start"});$("sc-f-0").focus()}catch(e){$("customError").textContent=e.message}});
let s=new URLSearchParams(location.search).get("skill");if(keys.includes(s)){$("mode").value="fixed";$("skill").value=s;$("level").value=String(C.get("decscript."+s).level)}workedExamples();next();stats()
})(globalThis);
