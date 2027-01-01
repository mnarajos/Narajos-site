/* The question panel for the simulations that keep their questions under the model or in their own view.
   It draws one question at a time in #tasks, checks answers, and saves them on this device. Hint, Reteach and Show answer
   come from sim-help.js, which must load first. The page needs #tasks, #live and #save-warning.
   A page calls simQuestions once and passes: tasks, teach (see sim-help.js), and key (the name the answers are saved under;
   changing it loses saved answers). If it needs them: numLabel (what a number box asks for), ready (false while a
   "control" question has nothing on the model to check yet), and changed (called after the question or its result changes).
   A "gaps" question has text (paragraphs, with {0} where the first gap goes) and gaps ({o: the words to choose from, a: the answer}).
   Guided and Practice (see sim-modes.js). A question marked g is a guided question: it is asked beside the model, so its words
   and its hint may point at the model. g is true, or the name of the view of the model that the question belongs to; gn (optional)
   puts the guided questions in order. Practice
   shows the three sets without the guided questions. guide(view) shows the guided questions for that view, one at a time and
   without the sets; guide(null) goes back to the sets. after (optional) returns [label, action] for the filled button that
   follows the last guided question, for example ["Go to Practice", fn]. */
(function(){
"use strict";
window.simQuestions=function({tasks:TASKS,teach:TEACH,key:KEY,numLabel="Your answer",ready=()=>true,changed=()=>{},after=null}){
const $=id=>document.getElementById(id);
const AREAS=[["core","Core"],["further","Investigate further"],["apply","Apply"]];
let P={area:"core",at:{},res:{},hint:{},vr:{},wr:{},tried:{},teach:{},ans:{},sel:{},txt:{},ord:{},pts:{},gap:{}};
try{const d=JSON.parse(localStorage.getItem(KEY)||"null");if(d&&typeof d==="object")P={...P,...d};}catch(e){}
if(!AREAS.some(a=>a[0]===P.area))P.area="core";P.ans={};
function save(){try{localStorage.setItem(KEY,JSON.stringify(P));}catch(e){$("save-warning").hidden=false;}}
const say=t=>{$("live").textContent="";setTimeout(()=>{$("live").textContent=t;},30);};
const gapText=(t,f,done)=>t.text.map(p=>`<p class="gaps${done?" done":""}">${p.replace(/\{(\d+)\}([.,]?)/g,(_,i,end)=>`<span class="gap">${f(+i,t.gaps[i])}${end}</span>`)}</p>`).join("");
for(const t of TASKS)if(t.type==="gaps")t.answer=()=>gapText(t,(i,g)=>`<b>${g.a}</b>`,true);
const HELP=simHelp({st:()=>P,save,say,run:()=>null,teach:TEACH});
let GV=null;                           /* null in Practice; in Guided, the view of the model on screen (true if there is one view) */
const guided=()=>GV!==null,where=()=>guided()?"g:"+GV:P.area;   /* where is the name the place in a list is saved under */
const inArea=a=>guided()?TASKS.filter(t=>t.g===true||(t.g&&t.g===GV)).sort((x,y)=>(x.gn||0)-(y.gn||0)):TASKS.filter(t=>t.area===a&&!t.g),cur=()=>inArea(P.area)[P.at[where()]||0];
function order(t){if(t.fixed)return t.opts.map((_,i)=>i);if(!P.ord[t.id]){const a=t.opts.map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}P.ord[t.id]=a;}return P.ord[t.id];}
let msg=null;                          /* feedback for the question on screen: {ok,t} */
const go=(act,label,cls="")=>`<button type="button" class="btn${cls}" data-act="${act}">${label}</button>`;
function card(){
 const list=inArea(P.area),n=P.at[where()]||0,t=list[n];
 if(guided()&&!list.length)return"";
 const top=guided()?"":`<div class="row areas" role="group" aria-label="Sets of questions">${AREAS.map(([k,l])=>`<button type="button" class="btn" data-area="${k}" aria-pressed="${k===P.area}">${l}</button>`).join("")}</div>`;
 if(!t){const c=list.filter(x=>P.res[x.id]).length,nx=guided()?(after&&after())||null:(i=>i<AREAS.length-1?[`Go to ${AREAS[i+1][1]}`,AREAS[i+1][0]]:null)(AREAS.findIndex(a=>a[0]===P.area));
  return top+`<div class="task"><h2 tabindex="-1" id="qh">Answers checked: ${c} of ${list.length}</h2><ul class="done-list">${list.filter(x=>P.res[x.id]).map(x=>`<li>${x.short}</li>`).join("")}</ul><div class="row">${go("first","Back to the first question")}${nx?(guided()?go("after",nx[0]," primary"):`<button type="button" class="btn primary" data-area="${nx[1]}">${nx[0]}</button>`):""}</div></div>`;}
 const done=!!P.res[t.id],wr=P.wr[t.id+":0"]||[];let h=`<p class="n">Question ${n+1} of ${list.length}</p>`;
 const data=t.data?`<table class="count"><thead><tr><th scope="col">${t.data[0]}</th><th scope="col">${t.data[1]}</th></tr></thead><tbody>${t.data[2].map(r=>`<tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</tbody></table>`:"";
 if(t.type==="mcq")h+=`<fieldset class="q"><legend tabindex="-1" id="qh">${t.q}</legend>${data}${order(t).map(i=>{const o=t.opts[i],w=wr.includes(i),r=done&&o.ok;return`<label class="opt${r?" right":w?" wrong":done?" out":""}"><input type="radio" name="o" value="${i}"${P.sel[t.id]===i?" checked":""}${done?" disabled":""}><span class="otext">${o.t}</span>${r?'<span class="mark">✓ Correct</span>':w?'<span class="mark">✗ Not this one</span>':""}</label>`;}).join("")}</fieldset>`;
 else h+=`<h2 tabindex="-1" id="qh">${t.q}</h2>${data}`;
 if(t.type==="num")h+=`<label><span class="sr-only">${numLabel}</span><input type="text" inputmode="decimal" id="num" autocomplete="off" value="${(P.txt[t.id]||"").replace(/[^0-9.,%\s-]/g,"")}"${done?" disabled":""}></label> <b>${t.unit||""}</b>`;
 if(t.type==="gaps"){const v=P.gap[t.id]||[],bad=wr;h+=gapText(t,(i,g)=>done?`<b class="gap-done">${g.a}</b>`:`<select data-gap="${i}" aria-label="Gap ${i+1}"${bad.includes(i)?' class="wrong" aria-invalid="true"':""}><option value="">Choose</option>${g.o.map(o=>`<option${v[i]===o?" selected":""}>${o}</option>`).join("")}</select>${bad.includes(i)?'<span class="gap-x"><span aria-hidden="true">✗</span><span class="sr-only">Not this one</span></span>':""}`,done);}
 if(t.type==="written")h+=`<label class="sr-only" for="wr">Your answer</label><textarea id="wr"></textarea>`;
 if(t.type==="written"&&done)h+=`<h3>Mark points</h3><p>Tick each point that your answer makes.</p><ul class="pts">${t.pts.map((p,i)=>`<li><label><input type="checkbox" data-pt="${i}"${(P.pts[t.id]||[]).includes(i)?" checked":""}><span>${p}</span></label></li>`).join("")}</ul><h3>Model answer</h3><p>${t.model}</p>`;
 const why=typeof t.why==="function"?t.why():t.why;
 h+=`<div id="fb" tabindex="-1">${done&&t.type!=="written"?`<div class="fb good"><h3>Correct</h3><p>${why}</p></div>`:msg?`<div class="fb bad"><h3>Not yet</h3><p>${msg}</p></div>`:""}</div>`;
 /* after the last guided question the filled button is the way on (the next view of the model, or Practice), and an unanswered guided question can always be skipped */
 const last=n===list.length-1,nx=guided()&&last&&after?after():null;
 h+=`<div class="ask">${done?(nx?go("after",nx[0]," primary"):go("next",last?"Finish":"Next question"," primary")):go("check",t.type==="written"?"Check with the mark points":"Check",ready(t)?" primary":"")}</div>`+HELP.helpRow(t);
 h+=`<div class="row" style="margin-top:.8rem">${n?go("prev","Previous"):""}${done?"":go("next",!last||guided()?"Skip":"Finish")}</div>`;
 return top+`<div class="task">${h}</div>`;}
function show(focus){const el=$("tasks");el.innerHTML=card();const t=cur();if(t&&t.type==="written"){$("wr").value=P.txt[t.id]||"";}
 if(window.narajosFractions)window.narajosFractions(el);
 if(focus){const f=$(focus);if(f){f.focus({preventScroll:true});f.scrollIntoView({block:focus==="fb"?"center":"nearest",behavior:"auto"});}}}
function check(){const t=cur();if(!t||P.res[t.id])return;msg=null;
 if(t.type==="written"){P.res[t.id]=1;save();show("qh");say("The mark points and a model answer are below your answer.");return;}
 if(t.type==="control"){const m=t.check();if(m){msg=m;P.tried[t.id]=1;}else P.res[t.id]=1;}
 else if(t.type==="num"){const raw=$("num").value.trim().replace(/%$/,"").trim().replace(",","."),v=Number(raw);P.txt[t.id]=$("num").value;if(raw===""||!isFinite(v)){msg="Enter a number.";}else if(Math.abs(v-t.ans)<.05)P.res[t.id]=1;else{msg=t.near(v);P.tried[t.id]=1;}}
 else if(t.type==="gaps"){const v=P.gap[t.id]||[],k=t.id+":0",bad=t.gaps.map((g,i)=>v[i]===g.a?-1:i).filter(i=>i>=0);
  if(t.gaps.some((g,i)=>!v[i])){msg="Choose a word for every gap first.";}else if(!bad.length){P.res[t.id]=1;delete P.wr[k];}
  else{P.wr[k]=bad;msg=`${t.gaps.length-bad.length} of ${t.gaps.length} gaps are right. Change the ${bad.length===1?"one":bad.length} marked ✗.`;}}
 else{const i=P.sel[t.id];if(i==null){msg="Choose an answer first.";}else if(t.opts[i].ok)P.res[t.id]=1;else{msg=t.opts[i].fb;const k=t.id+":0";P.wr[k]=[...new Set([...(P.wr[k]||[]),i])];}}
 save();show("fb");changed();}
const move=n=>{P.at[where()]=n;msg=null;P.ans={};save();show("qh");changed();};
$("tasks").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.area){P.area=b.dataset.area;if(!cur())P.at[P.area]=0;move(P.at[P.area]||0);return;}
 const a=b.dataset.act,t=cur(),n=P.at[where()]||0;if(a==="after"){const nx=after&&after();if(nx)nx[1]();return;}if(t&&HELP.press(a,t))return;
 if(a==="check")check();else if(a==="next")move(n+1);else if(a==="prev")move(n-1);else if(a==="first")move(0);
});
$("tasks").addEventListener("change",e=>{const t=cur();if(e.target.name==="o"){P.sel[t.id]=+e.target.value;save();}
 else if(e.target.dataset.gap!=null){const i=+e.target.dataset.gap,v=[...(P.gap[t.id]||[])],k=t.id+":0";v[i]=e.target.value;P.gap[t.id]=v.map(x=>x||"");
  if((P.wr[k]||[]).includes(i)){P.wr[k]=P.wr[k].filter(x=>x!==i);e.target.classList.remove("wrong");e.target.removeAttribute("aria-invalid");const x=e.target.nextElementSibling;if(x&&x.className==="gap-x")x.remove();}save();}
 else if(e.target.dataset.pt!=null){const s=new Set(P.pts[t.id]||[]),i=+e.target.dataset.pt;e.target.checked?s.add(i):s.delete(i);P.pts[t.id]=[...s];save();}});
$("tasks").addEventListener("input",e=>{if(e.target.id==="wr"||e.target.id==="num"){P.txt[cur().id]=e.target.value;save();}});
$("tasks").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="num"){e.preventDefault();check();}});
show();
function guide(v){GV=v===undefined?true:v;msg=null;P.ans={};show();changed();}
return{cur,check,guide,get guided(){return guided();},get saved(){return P;}};
};
})();
