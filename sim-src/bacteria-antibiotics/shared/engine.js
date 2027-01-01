
/* ================= Panel switching ================= */
let panel="lab",curTaskPanel=null,taskShown=null;
function setPanel(p){panel=p;["lab","plate","close","data","task"].forEach(k=>$("#p-"+k).hidden=p!==k);if(p==="data")renderData();if(p==="plate"){ST.plateSeen=1;plRender();}if(p==="close")clRender();renderTabs();}
//@@ alevel
function renderTabs(){const tabs=[["lab","Practical","flask"],["plate","Plate","dish"],["close","Close-up","zoom"],["data","Data","chart"]];if(curTaskPanel)tabs.push(String(curTaskPanel.diag).startsWith("w:")?["task","Activity","flask"]:["task","Diagram","zoom"]);
//@@ human
function renderTabs(){const tabs=[["lab","Practical","flask"],["plate","Plate","dish"],["close","Growth","curve"],["data","Data","chart"]];if(curTaskPanel)tabs.push(String(curTaskPanel.diag).startsWith("w:")?["task","Activity","flask"]:["task","Diagram","zoom"]);
//@@ end
 $("#ptabs").className="ptabs n"+tabs.length;$("#ptabs").innerHTML=tabs.map(([k,l,ic])=>`<button type="button" role="tab" class="chip${panel===k?" sel":""}" aria-selected="${panel===k}" data-p="${k}">${I(ic,20)}${l}</button>`).join("");
 const tab=$('#ptabs button[data-p="plate"]');if(tab&&cr)tab.classList.toggle("pulse",!!cr.plate&&panel!=="plate"&&!ST.plateSeen);}
$("#ptabs").addEventListener("click",e=>{const b=e.target.closest("button[data-p]");if(b)setPanel(b.dataset.p);});
function showTaskPanel(tp){curTaskPanel=tp||null;wk.key=null;if(tp)$("#p-task").innerHTML=String(tp.diag).startsWith("w:")?wHTML(tp.diag.slice(2)):diagHTML(tp.diag);}

/* ================= Task engine (from RP11) =================
 Areas: Core investigation (what every student should do), Investigate further (independent cards, any order), Apply.
 Task types: info, predict (outcome + reason, locked, observed in a run; a wrong prediction must be corrected before
 it is recorded as "sup"), mcq (variants: a fresh question after feedback), num (bound to one saved run),
 multi, control (set something in the model, then check), write (self-checked against criteria: never automatic).
 Results, recorded but never shown to the student: "ind" right first time with no help; "sup" right after feedback, a hint, a fresh question, a correction or
 a revealed answer (construction lines or the results table); "self:n/m"; "seen" for information.
 Runs are saved with progress, so evidence survives reloads and later experiments. */
let ST={area:"core",sec:null,res:{},adv:{},pick:{},vr:{},wr:{},lock:{},hint:{},txt:{},self:{},seen:{},bind:{},peek:{},rt:{},tried:{},lost:{}},fresh=null;
//@@ alevel
const SKEY="nj-rp6-v1";
//@@ human
const SKEY="nj-hb-micro-v1";
//@@ end
//@@ alevel
try{const d=JSON.parse(localStorage.getItem(SKEY)||"null");if(d&&d.st){ST={...ST,...d.st};if(Array.isArray(d.runs))cRuns=d.runs;cId=Math.max(d.cid||0,...cRuns.map(r=>r.id),0);
 const v=d.dilution;if(v&&typeof v==="object"){
  wd.made=Number.isInteger(v.made)?Math.max(0,Math.min(7,v.made)):0;wd.tube=Number.isInteger(v.tube)&&v.tube>=4&&v.tube<=7?v.tube:6;
  wd.n=Number.isInteger(v.n)&&v.n>=0?v.n:0;wd.anim=Number.isFinite(v.anim)&&v.anim>0&&v.anim<8?v.anim:0;
  const p=v.plate,run=p&&Number.isInteger(p.tube)&&Number.isInteger(p.seed)&&cRuns.find(r=>r.s&&r.s.ev==="dil"&&r.d&&r.d.tube===p.tube&&r.d.seed===p.seed);
  if(run){wd.plate=dilPlate(p.tube,p.seed);wd.t=Number.isFinite(v.t)?Math.max(0,Math.min(48,v.t)):0;wd.play=!!v.play&&wd.t<48;wd.marks=Array.isArray(v.marks)?[...new Set(v.marks.filter(i=>Number.isInteger(i)&&i>=0&&i<wd.plate.cols.length))]:[];}
 }
 const k=d.concentration;if(k&&typeof k==="object"){wn.n=Number.isInteger(k.n)&&k.n>=0?k.n:0;const run=Number.isInteger(k.seed)&&cRuns.find(r=>r.s&&r.s.ev==="conc"&&r.d&&r.d.seed===k.seed);if(run){wn.plate=concPlate(k.seed);wn.t=Number.isFinite(k.t)?Math.max(0,Math.min(48,k.t)):0;wn.play=!!k.play&&wn.t<48;}}
}}catch(e){}
function save(){try{localStorage.setItem(SKEY,JSON.stringify({st:ST,runs:cRuns.slice(-30),cid:cId,dilution:{made:wd.made,tube:wd.tube,n:wd.n,anim:wd.anim,plate:wd.plate?{tube:wd.plate.tube,seed:wd.plate.seed}:null,t:wd.t,play:wd.play,marks:wd.marks},concentration:{n:wn.n,seed:wn.plate?wn.plate.seed:null,t:wn.t,play:wn.play}}));}catch(e){}}
//@@ human
try{const d=JSON.parse(localStorage.getItem(SKEY)||"null");if(d&&d.st){ST={...ST,...d.st};if(Array.isArray(d.runs))cRuns=d.runs;cId=Math.max(d.cid||0,...cRuns.map(r=>r.id),0);}}catch(e){}
function save(){try{localStorage.setItem(SKEY,JSON.stringify({st:ST,runs:cRuns.slice(-30),cid:cId}));}catch(e){}}
//@@ end
const WKEV={contam:1,dil:1,dmade:1,well:1,conc:1};
function setOK(m,n){return n&&WKEV[n.ev]?true:!!cr&&cr.step<6;}
function latestRun(m,n,f){for(let i=cRuns.length-1;i>=0;i--){const r=cRuns[i];if(cmatch(r.s,n)&&(!f||f(r)))return r;}return null;}
const ALL=()=>SECTIONS.flatMap(s=>s.tasks);
const find=id=>ALL().find(t=>t.id===id);
const secIdx=id=>SECTIONS.findIndex(s=>s.id===id);
const secDone=i=>SECTIONS[i].tasks.every(t=>ST.adv[t.id]);
const secStarted=i=>SECTIONS[i].tasks.some(t=>ST.adv[t.id]||ST.res[t.id]);
const AREAS=[["core","Core"],["explore","Investigate further"],["apply","Apply"]];
const inArea=a=>SECTIONS.map((s,i)=>i).filter(i=>SECTIONS[i].area===a);
/* the run a task uses: once a numerical task has used a run, it keeps it */
function taskRun(t){if(!t||!t.m)return null;if(t.type==="predict")return ST.seen[t.id]||null;const b=ST.bind[t.id];if(b!=null){const r=cRuns.find(x=>x.id===b);if(r)return r;loseEvidence(t,b);}
 const r=latestRun(t.m,t.need,t.filt);if(r&&t.type==="num"){ST.bind[t.id]=r.id;save();}return r;}
/* saved evidence that can no longer be found: say so, and withdraw any completion that relied on it */
function loseEvidence(t,id){ST.lost[t.id]=id;delete ST.bind[t.id];delete ST.res[t.id];delete ST.adv[t.id];delete ST.seen[t.id];delete ST.lock[t.id];delete ST.peek[t.id];save();}
function validateEvidence(){for(const t of ALL()){if(!t.m)continue;
  if(t.type==="num"&&ST.bind[t.id]!=null&&!cRuns.some(r=>r.id===ST.bind[t.id]))loseEvidence(t,ST.bind[t.id]);
  else if(t.type==="num"&&ST.res[t.id]&&ST.bind[t.id]==null)loseEvidence(t,"?");
  if((t.type==="predict"||t.type==="run")&&(ST.res[t.id]||ST.adv[t.id])&&!(ST.seen[t.id]&&ST.seen[t.id].s))loseEvidence(t,"?");}}
const lostNote=t=>ST.lost[t.id]!=null?`<p class="note">The saved run${ST.lost[t.id]==="?"?"":" "+ST.lost[t.id]} for this task could not be found, so this task has been reset. Run the method again to complete it.</p>`:"";
function newerRun(t){const b=ST.bind[t.id],r=latestRun(t.m,t.need,t.filt);return r&&b!=null&&r.id!==b?r:null;}

function renderNav(){$("#nav").innerHTML=AREAS.filter(([a])=>inArea(a).length).map(([a,l])=>{const ix=inArea(a),done=ix.filter(secDone).length,sel=ST.area===a;
  const st=a==="explore"?(done===ix.length?' <span class="tick" aria-label="complete">✓</span>':` <span class="cnt">${done} of ${ix.length}</span>`):done===ix.length?' <span class="tick" aria-label="complete">✓</span>':"";
  return`<button type="button" class="chip${sel?" sel":""}" data-area="${a}"${sel?' aria-current="page"':""}>${l}${st}</button>`;}).join("");}
$("#nav").addEventListener("click",e=>{const b=e.target.closest("button[data-area]");if(!b)return;goArea(b.dataset.area);});
function goArea(a){ST.area=a;ST.sec=a==="explore"?null:inArea(a)[0];save();renderTasks(true);}

function needLine(t,help){const ok=setOK(t.m,t.need),d=cdesc(t.need);
 return`<p class="need">${help?`Set-up: ${esc(d)}. `:""}${ok?`<span class="ok">Ready in the ${t.need&&WKEV[t.need.ev]?"Activity":"Practical"} tab.</span>`:'<span class="notyet">Your set-up does not match yet.</span>'}</p>${!ok?`<div class="row"><button type="button" class="btn" data-act="setup" data-id="${t.id}">Set it up for me</button></div>`:""}`;}
function optList(t,name,opts,seed,dis,wrongs,rightIdx){const ord=NarajosOptionOrder.order(opts.map(o=>o.t),()=>shuffled(opts.length,hash(seed)));
 return ord.map(i=>{const o=opts[i],w=(wrongs||[]).includes(i),r=rightIdx===i;
  return`<label class="opt${w?" wrong":""}${r?" right":""}${dis?" out":""}"><input type="radio" name="${name}" value="${i}"${ST.pick[name]===i?" checked":""}${dis||w?" disabled":""}><span class="otext">${o.t}</span><span class="mark">${r?"✓":w?"✗":""}</span></label>`;}).join("");}
const nw=id=>fresh===id?" new":"";
const nextBtn=t=>`<div class="row"><button type="button" class="btn primary" data-act="adv" data-id="${t.id}">Next</button></div>${teachOf(t)?`<div class="rt-row">${teachBtn(t)}</div>${teachBox(t)}`:""}`;
const hintOf=t=>{const V=t.v?t.v[ST.vr[t.id]||0]:null;return(V&&V.hint)||t.hint;};
/* The help row sits under the main action: Hint and Reteach side by side, each opening below the row. */
const helpRow=t=>{const H=ST.res[t.id]?"":hintOf(t),open=!!ST.hint[t.id],hint=H?`<button type="button" class="btn" data-act="hint" data-id="${t.id}" aria-expanded="${open}" aria-controls="hint-${t.id}">Hint</button>`:"",row=hint+teachBtn(t)+ansBtn(t);
 return row?`<div class="rt-row">${row}</div>${H?`<p class="hint" id="hint-${t.id}" tabindex="-1"${open?"":" hidden"}><b>Hint:</b> ${H}</p>`:""}${teachBox(t)}${ansBox(t)}`:"";};
/* Show answer (site rule U3): appears 10 seconds after Hint is opened, with no countdown. A question with no hint offers it
   after a wrong answer. It shows the answer in place and does not mark the question. Written answers have a checklist instead. */
const SHOW_AFTER=10000,hintAt={};
const ansKind=t=>["mcq","multi","num","measure"].includes(t.type)&&!ST.res[t.id];
const triedWrong=t=>{const w=ST.wr[t.id+":"+(ST.vr[t.id]||0)]||ST.wr[t.id];return!!(w&&w.length)||!!ST.tried[t.id];};
const ansReady=t=>hintOf(t)?!!ST.hint[t.id]&&Date.now()-(hintAt[t.id]||0)>=SHOW_AFTER:triedWrong(t);
const ansBtn=t=>ansKind(t)?`<button type="button" class="btn rt-ans" data-act="ans" data-id="${t.id}" aria-expanded="${!!(ST.ans&&ST.ans[t.id])}" aria-controls="ans-${t.id}"${ansReady(t)?"":" hidden"}>Show answer</button>`:"";
function ansHTML(t){const V=t.v?t.v[ST.vr[t.id]||0]:t;
 if(t.type==="mcq")return`<p><b>${V.opts[okIdx(V.opts)].t}</b></p><p>${V.why}</p>`;
 if(t.type==="multi")return`<ul>${t.opts.filter(o=>o.ok).map(o=>`<li>${o.t}</li>`).join("")}</ul><p>${t.why}</p>`;
 if(t.type==="num")return`<p>${V.why(t.m?taskRun(t):null)}</p>`;
 const pl=runPlate(plateRun());return`<ul>${MEAS.map(L=>{const z=zoneOf(pl,L);return`<li><b>${L}:</b> ${Math.round(z.d1)} mm across, ${Math.round(z.d2)} mm up and down</li>`;}).join("")}</ul><p>${t.why}</p>`;}
const ansBox=t=>ansKind(t)?`<section class="rt-box" id="ans-${t.id}" tabindex="-1" aria-labelledby="ansh-${t.id}"${ST.ans&&ST.ans[t.id]?"":" hidden"}><h4 id="ansh-${t.id}">Answer</h4>${ansHTML(t)}<button type="button" class="btn" data-act="ans" data-id="${t.id}">Back to the question</button></section>`:"";
function ansWait(t){if(ansReady(t)||!hintOf(t)||!hintAt[t.id])return;setTimeout(()=>{const b=$(`#tasks .rt-ans[data-id="${t.id}"]`);if(b&&b.hidden&&ansReady(t)){b.hidden=false;say("Show answer is available.");}},SHOW_AFTER-(Date.now()-hintAt[t.id])+20);}
const okIdx=opts=>opts.findIndex(o=>o.ok);

function renderTask(t,help){let h=`<div class="task${ST.res[t.id]?" done":""}" id="task-${t.id}">`;if(t.title)h+=`<h3>${t.title}${t.beyond?' <span class="badge b-beyond">Beyond the written exam</span>':""}</h3>`;if(t.beyond)h+=`<p class="beyondnote">${t.beyond}</p>`;h+=lostNote(t);if(t.panel&&!ST.res[t.id]){const k=typeof t.panel==="object"?"task":t.panel,nm=k==="task"?(String(t.panel.diag).startsWith("w:")?"Activity":"Diagram"):({lab:"Practical",plate:"Plate",data:"Data"})[k]||($(`#ptabs button[data-p="${k}"]`)||{}).textContent||"view";h+=`<button type="button" class="btn small jump" data-act="jump" data-id="${t.id}">Go to the ${nm} ↓</button>`;}
 if(t.type==="info"){h+=(t.html||"")+(t.steps?`<ol class="steps">${t.steps.map(s=>`<li>${s}</li>`).join("")}</ol>`:"")+(t.text?`<p>${t.text}</p>`:"");
  if(t.need)h+=`<div class="row"><button type="button" class="btn" data-act="setup" data-id="${t.id}">${t.btn||"Use this set-up"}</button></div>`;return h+nextBtn(t)+"</div>";}
 if(t.type==="run"){const r=latestRun(t.m,t.need,t.filt);if(r&&!ST.res[t.id]){ST.res[t.id]="seen";ST.seen[t.id]=r;delete ST.lost[t.id];save();}const R=ST.seen[t.id]||r;
  return h+`<p>${t.text}</p>${R?`<div class="fb good${nw(t.id)}"><p>${t.res(R)}</p></div>`+nextBtn(t):needLine(t,help)}</div>`;}
 if(t.type==="predict"){const L=t.id in ST.lock,res=ST.res[t.id],r=ST.seen[t.id];
  if(!r){h+=`<fieldset class="q"><legend>${t.q}</legend>${optList(t,t.id+"o",t.out,t.id+"o",L)}</fieldset><fieldset class="q"><legend class="sub">Why? Choose the best reason.</legend>${optList(t,t.id+"r",t.why,t.id+"r",L)}</fieldset>`;
   if(!L)return h+`<div class="row ask"><button type="button" class="btn primary" data-act="lock" data-id="${t.id}">Lock in my prediction and reason</button></div><p class="msg" id="m-${t.id}"></p>`+helpRow(t)+"</div>";
   return h+`<p class="gate">Locked in. Now observe: run the method with this set-up.</p>${needLine(t,help)}</div>`;}
  const oo=t.out[ST.pick[t.id+"o"]],rr=t.why[ST.pick[t.id+"r"]];
  h+=`<p class="obs"><b>Observed</b> (run ${r.id}): ${t.res(r)}</p>`;
  h+=`<p class="spec">Your prediction: ${oo.t}. Your reason: ${rr.t}.</p>`;
  if(oo.ok&&rr.ok)return h+`<div class="fb good${nw(t.id)}"><h3>Your prediction and reason were right.</h3><p>${t.because}</p></div>${t.extra||""}${nextBtn(t)}</div>`;
  // correction needed before the task is complete
  const wo=[ST.pick[t.id+"o"]],wr=[ST.pick[t.id+"r"]];
  h+=`<div class="fb bad${nw(t.id)}"><h3>${oo.ok?"Your prediction was right, but your reason has a missing link.":"That is not what happened."}</h3>${oo.ok?"":`<p>${oo.fb||""}</p>`}${rr.ok?"":`<p>${rr.fb||""}</p>`}</div>`;
  if(res)return h+`<div class="fb good"><h3>Corrected.</h3><p>${t.because}</p></div>${t.extra||""}${nextBtn(t)}</div>`;
  h+=`<p class="gate"><b>Correct your prediction</b> so it matches what you observed.</p>`;
  if(!oo.ok)h+=`<fieldset class="q"><legend>${t.cq||"What actually happened?"}</legend>${optList(t,t.id+"co",t.out,t.id+"o",false,wo)}</fieldset>`;
  if(!rr.ok)h+=`<fieldset class="q"><legend class="sub">Which reason explains it?</legend>${optList(t,t.id+"cr",t.why,t.id+"r",false,wr)}</fieldset>`;
  return h+`<div class="row"><button type="button" class="btn primary" data-act="corr" data-id="${t.id}">Check my correction</button></div><p class="msg" id="m-${t.id}"></p></div>`;}
 if(t.type==="mcq"){const vi=ST.vr[t.id]||0,V=t.v[vi],key=t.id+":"+vi,w=ST.wr[key]||[],res=ST.res[t.id],last=w[w.length-1];
  if(vi>0)h+=`<p class="fresh">Fresh question on the same idea:</p>`;
  h+=`<fieldset class="q"><legend>${V.q}</legend>${optList(t,key,V.opts,key,!!res,w,res?okIdx(V.opts):-1)}</fieldset>`;
  if(res)return h+`<div class="fb good${nw(t.id)}"><h3>Correct.</h3><p>${V.why}</p></div>${t.extra||""}${nextBtn(t)}</div>`;
  const ack=ST.rt[key]||0;if(last!=null&&ack<w.length){h+=`<div class="fb bad${nw(t.id)}"><h3>Not quite.</h3><p>${V.opts[last].fb}</p>${t.help?`<p class="help"><b>Catch-up:</b> ${t.help}</p>`:""}</div>`;
   return h+`<div class="row">${vi+1<t.v.length?`<button type="button" class="btn primary" data-act="freshq" data-id="${t.id}">Try a fresh question</button>`:""}<button type="button" class="btn${vi+1<t.v.length?"":" primary"}" data-act="retry" data-id="${t.id}">Try this one again</button></div><div class="rt-row">${teachBtn(t)}${ansBtn(t)}</div>${teachBox(t)}${ansBox(t)}</div>`;}
  return h+`<div class="row ask"><button type="button" class="btn primary" data-act="check" data-id="${t.id}">Check</button></div><p class="msg" id="m-${t.id}"></p>`+helpRow(t)+"</div>";}
 if(t.type==="multi"){const res=ST.res[t.id],sel=ST.pick[t.id]||[],fb=ST.wr[t.id];
  h+=`<fieldset class="q"><legend>${t.q}</legend>${NarajosOptionOrder.order(t.opts.map(o=>o.t),()=>shuffled(t.opts.length,hash(t.id))).map(i=>`<label class="opt${res&&t.opts[i].ok?" right":""}${res?" out":""}"><input type="checkbox" data-multi="${t.id}" value="${i}"${sel.includes(i)?" checked":""}${res?" disabled":""}><span class="otext">${t.opts[i].t}</span></label>`).join("")}</fieldset>`;
  if(res)return h+`<div class="fb good${nw(t.id)}"><h3>Correct.</h3><p>${t.why}</p></div>${nextBtn(t)}</div>`;
  if(fb)h+=`<div class="fb bad${nw(t.id)}"><h3>Not quite.</h3><ul>${fb.map(f=>`<li>${f}</li>`).join("")}</ul></div>`;
  return h+`<div class="row ask"><button type="button" class="btn primary" data-act="multi" data-id="${t.id}">Check</button></div><p class="msg" id="m-${t.id}"></p>`+helpRow(t)+"</div>";}
 if(t.type==="control"){const res=ST.res[t.id],r=t.m?latestRun(t.m,t.need,t.filt):true;if(t.m&&!r)return h+`<p>${t.missing}</p>${needLine(t,help)}</div>`;
  h+=`<p><b>${t.q}</b></p>`;
  if(res)return h+`<div class="fb good${nw(t.id)}"><h3>Correct.</h3><p>${t.why}</p></div>${nextBtn(t)}</div>`;
  const wm=ST.wr[t.id];if(wm)h+=`<div class="fb bad${nw(t.id)}"><h3>Not quite.</h3><p>${wm}</p></div>`;
  return h+`<div class="row"><button type="button" class="btn primary" data-act="ctl" data-id="${t.id}">Check</button></div></div>`;}
 if(t.type==="measure")return h+measureTaskHTML(t);
 if(t.type==="num"){const vi=ST.vr[t.id]||0,V=t.v?t.v[vi]:t,r=t.m?taskRun(t):null,res=ST.res[t.id];
  if(t.m&&!r)return h+`<p>${t.missing}</p>${needLine(t,help)}</div>`;
  if(t.pre)h+=t.pre(r,res);
  if(t.worked)h+=`<div class="worked"><p class="wlab">Worked example</p>${t.worked}</div>`;
  if(r){h+=`<p class="spec">Using run ${r.id} (${esc(cshort(r.s))}).</p>`;const nr=!res&&newerRun(t);if(nr)h+=`<div class="row"><button type="button" class="btn small" data-act="rebind" data-id="${t.id}">Use my newer run ${nr.id} instead</button></div>`;}
  if(vi>0)h+=`<p class="fresh">Fresh question on the same idea:</p>`;
  h+=`<p><b>${typeof V.q==="function"?V.q(r):V.q}</b></p>`;
  h+=`<label class="numlab" for="in-${t.id}">Your answer</label><div class="numrow"><input type="text" inputmode="decimal" autocomplete="off" id="in-${t.id}" value="${esc(ST.txt[t.id+":"+vi]||"")}"${res?" disabled":""}><span class="unit">${t.unit}</span>${res?"":`<button type="button" class="btn primary" data-act="num" data-id="${t.id}">Check</button>`}</div>`;
  if(t.read&&!res)h+=`<p class="spec">${t.noGuides?"Construction lines are off for this question.":"Showing construction lines on the graph counts as help for this question."}</p>`;
  if(res)return h+`<div class="fb good${nw(t.id)}"><h3>Correct.</h3><p>${V.why(r)}</p></div>${nextBtn(t)}</div>`;
  const wm=ST.wr[t.id+":"+vi];if(wm){h+=`<div class="fb bad${nw(t.id)}"><h3>Not quite.</h3><p>${wm}</p>${t.help?`<p class="help"><b>Catch-up:</b> ${t.help}</p>`:""}</div>`;
   if(t.v&&vi+1<t.v.length)h+=`<div class="row"><button type="button" class="btn" data-act="freshq" data-id="${t.id}">Try a fresh question</button></div>`;}
  return h+helpRow(t)+"</div>";}
 if(t.type==="write"){const S=ST.self[t.id],editing=!S||S.rev,res=ST.res[t.id];
  h+=`<p><b>${t.q}</b></p><label class="numlab" for="wr-${t.id}">Your answer</label><textarea id="wr-${t.id}" rows="5"${editing?"":" disabled"}>${esc(ST.txt[t.id]||"")}</textarea>`;
//@@ alevel
  if(editing)return h+`<p class="spec">Write 2 to 4 sentences. You will then compare it with a checklist yourself: it is not marked automatically.</p><div class="row ask"><button type="button" class="btn primary" data-act="write" data-id="${t.id}">Compare with the checklist</button></div><p class="msg" id="m-${t.id}"></p>`+helpRow(t)+"</div>";
//@@ human
  if(editing)return h+`<p class="spec">Write 2 to 4 sentences. You will then compare it with a checklist yourself: it is not marked automatically.</p><div class="row ask"><button type="button" class="btn primary" data-act="write" data-id="${t.id}">Compare with the checklist</button></div><p class="msg" id="m-${t.id}"></p>`+helpRow(t)+"</div>";
//@@ end
  h+=`<div class="crit"><p><b>Self-check (not marked automatically).</b> Tick each point your answer makes. You decide: the page does not judge your wording.</p>${t.crit.map((c,i)=>`<label class="copt"><input type="checkbox" data-self="${t.id}" value="${i}"${(S.ticks||[]).includes(i)?" checked":""}${res?" disabled":""}><span>${c.t}</span></label>`).join("")}</div><div class="worked"><p class="wlab">Example answer</p><p>${t.model}</p></div>`;
  const rv=`<button type="button" class="btn" data-act="revise" data-id="${t.id}">Revise my answer</button>`;
  if(res)return h+`<p class="spec">Saved: you judged that your answer makes ${res.slice(5)} points.</p><div class="row">${rv}<button type="button" class="btn primary" data-act="adv" data-id="${t.id}">Next</button></div></div>`;
  return h+`<div class="row"><button type="button" class="btn primary" data-act="selfdone" data-id="${t.id}">Save my self-check</button>${rv}</div></div>`;}
 return h+"</div>";}

function sectionSummary(sec,i){const T=sec.tasks,done=T.filter(t=>t.skill&&["ind","sup"].includes(ST.res[t.id])),wr=T.filter(t=>t.type==="write");
 let h=`<div class="task done"><h3>${sec.name}: complete</h3>`;
 if(done.length)h+=`<p><b>Answers checked:</b></p><ul>${done.map(t=>`<li>${t.skill}</li>`).join("")}</ul>`;
 wr.forEach(t=>{const r=ST.res[t.id]||"";h+=`<p><b>Written answer:</b> self-checked, ${r.slice(5)} points.</p>`;});
 h+=sec.outro||"";
 if(sec.area==="explore")h+=`<p class="spec">Each card in Investigate further covers a different kind of exam question about this practical.</p><div class="row"><button type="button" class="btn primary" data-act="hub">Back to Investigate further</button><button type="button" class="btn" data-act="goarea" data-a="apply">Go to Apply</button></div>`;
 else if(sec.area==="core")h+=`<div class="row"><button type="button" class="btn primary" data-act="goarea" data-a="explore">Next: Investigate further</button><button type="button" class="btn" data-act="goarea" data-a="apply">Go to Apply</button></div>`;
 return h+"</div>";}
function activeTask(){if(ST.sec==null)return null;const sec=SECTIONS[ST.sec];return sec.tasks.find(t=>!ST.adv[t.id])||null;}
const HUB_GROUPS=[["start","Start here"],["skills","Lab skills"],["wider","Going wider"]];
function hubCard(i){const s=SECTIONS[i],n=s.tasks.length,d=s.tasks.filter(t=>ST.adv[t.id]).length,st=d===n?'<span class="badge b-ind">Done</span>':d?`<span class="badge b-sup">${d} of ${n}</span>`:'<span class="badge">Not started</span>';
 return `<article class="vcard${s.key?" vcard-main":""}"><h4>${s.name} ${st}</h4><p>${s.card}</p><button type="button" class="btn${d===n?"":" primary"}" data-act="open" data-sec="${i}">${d===n?"Review":d?"Continue":"Open"}</button></article>`;}
function hubHTML(){const ix=inArea("explore");let h=`<div class="sechead"><p class="phase">Investigate further</p><h2>Other methods and variables</h2><p class="opt-note">Choose a topic. You can open them in any order.</p></div>`;
 HUB_GROUPS.forEach(([key,title],gi)=>{const own=ix.filter(i=>(SECTIONS[i].group||"wider")===key);if(!own.length)return;
  h+=`<section class="hubgroup" aria-labelledby="hg-${key}"><h3 id="hg-${key}">${title}</h3><div class="hub">${own.map(hubCard).join("")}</div></section>`;});
 return h;}
let shownFor=null;
function syncTaskView(at){if(panel==="data")renderData();}
function renderTasks(scroll){if(!cr)return;const hub=ST.area==="explore"&&ST.sec==null;document.body.classList.toggle("hubmode",hub);if(!hub&&ST.sec==null)ST.sec=inArea(ST.area)[0];
 const at=activeTask();syncTaskView(at);let h="";
 if(hub)h=hubHTML();else{const sec=SECTIONS[ST.sec],i=at?sec.tasks.indexOf(at):sec.tasks.length,help=sec.help;
  h=`<div class="sechead">${sec.area==="explore"?`<div class="row"><button type="button" class="btn small" data-act="hub">← Investigate further</button></div>`:""}<p class="phase">${sec.area==="core"?"Core investigation":AREAS.find(a=>a[0]===sec.area)[1]}</p><h2>${sec.name}</h2><p class="spec">${sec.intro}</p>${sec.exam?`<p class="spec"><b>In the exam:</b> ${sec.exam}</p>`:""}`;
  if(sec.start&&at)h+=`<div class="row"><button type="button" class="btn small" data-act="start">Set up the starting conditions</button></div>`;
  h+=`<p class="prog">Task ${Math.min(i+1,sec.tasks.length)} of ${sec.tasks.length}</p><div class="pbar"><span style="width:${(i/sec.tasks.length*100).toFixed(0)}%"></span></div></div>`;
  h+=at?renderTask(at,help):sectionSummary(sec,ST.sec);
  const doneT=sec.tasks.filter(t=>ST.adv[t.id]);
  if(doneT.length)h+=`<details class="donelist"><summary>Completed here (${doneT.length})</summary><ul>${doneT.map(t=>`<li>${t.title}</li>`).join("")}</ul></details>`;}
 fresh=null;const ae=document.activeElement,aid=ae&&ae.id,pos=ae&&ae.selectionStart;
 $("#tasks").innerHTML=h;if(aid&&(aid.startsWith("in-")||aid.startsWith("wr-"))){const el=$("#"+aid);if(el&&!el.disabled){el.focus();try{el.setSelectionRange(pos,pos);}catch(e){}}}
 const sec=hub?null:SECTIONS[ST.sec],raw=at&&at.panel?at.panel:null,isS=typeof raw==="string",tp=raw&&!isS?raw:null,want=at?(isS?raw:tp?"task":sec.model):(sec?sec.model:"lab");
 const key=hub?"hub":at?at.id:"sum"+ST.sec;if(key!==taskShown){taskShown=key;showTaskPanel(tp);setPanel(want);}else{renderTabs();if(wk.key==="mystery")wRender();}
 renderNav();save();if(scroll)$("#tasks").scrollIntoView({behavior:"smooth",block:"start"});}

function resolveCheck(t,usedSupport){delete ST.lost[t.id];ST.res[t.id]=usedSupport||ST.hint[t.id]||ST.peek[t.id]?"sup":"ind";}
$("#tasks").addEventListener("change",e=>{const i=e.target;
 if(i.type==="radio")ST.pick[i.name]=+i.value;
 if(i.dataset.multi){const a=ST.pick[i.dataset.multi]=(ST.pick[i.dataset.multi]||[]).filter(x=>x!==+i.value);if(i.checked)a.push(+i.value);}
 if(i.dataset.self){const s=ST.self[i.dataset.self];s.ticks=(s.ticks||[]).filter(x=>x!==+i.value);if(i.checked)s.ticks.push(+i.value);}
 save();});
let saveT=null;$("#tasks").addEventListener("input",e=>{const i=e.target;if(i.id&&i.id.startsWith("in-")){const t=find(i.id.slice(3));ST.txt[t.id+":"+(ST.vr[t.id]||0)]=i.value;}if(i.id&&i.id.startsWith("wr-"))ST.txt[i.id.slice(3)]=i.value;clearTimeout(saveT);saveT=setTimeout(save,300);});
addEventListener("pagehide",save);
$("#tasks").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id&&e.target.id.startsWith("in-")){const b=e.target.parentNode.querySelector("button");if(b)b.click();}});
function toLab(){setPanel("lab");const col=$(".col-app");if(col&&getComputedStyle(col).position==="sticky")col.scrollTo({top:0,behavior:"smooth"});else col.scrollIntoView({behavior:"smooth",block:"start"});}
$("#tasks").addEventListener("click",e=>{const b=e.target.closest("button[data-act]");if(!b)return;const act=b.dataset.act,t=b.dataset.id?find(b.dataset.id):null;
 if(act==="meas"){measureCheck(t);return;}if(act==="jump"){const k=typeof t.panel==="object"?"task":t.panel;setPanel(k);$(".col-app").scrollIntoView({behavior:RM.matches?"auto":"smooth",block:"start"});return;}
 if(act==="hub"){ST.area="explore";ST.sec=null;renderTasks(true);return;}
 if(act==="goarea"){goArea(b.dataset.a);return;}
 if(act==="open"){ST.area="explore";ST.sec=+b.dataset.sec;const s=SECTIONS[ST.sec];if(s.start&&!secStarted(ST.sec))applyStart(s);renderTasks(true);return;}
 if(act==="start"){applyStart(SECTIONS[ST.sec]);toLab();renderTasks();return;}
 if(act==="adv"){ST.adv[t.id]=true;if(t.onAdv)t.onAdv();if(!ST.res[t.id])ST.res[t.id]="seen";renderTasks(true);return;}
 if(act==="hint"||act==="teach"||act==="ans"){ // opened in place, so a chosen option or a typed answer is kept
  if(act==="hint"&&!ST.hint[t.id])hintAt[t.id]=Date.now();
  const S=act==="hint"?ST.hint:(ST[act]=ST[act]||{}),box=$("#"+act+"-"+t.id),btn=$(`#tasks .rt-row button[data-act="${act}"][data-id="${t.id}"]`),open=box.hidden;
  box.hidden=!open;btn.setAttribute("aria-expanded",open);if(act==="hint"){if(open)S[t.id]=true;}else S[t.id]=open;(open?box:btn).focus({preventScroll:open});save();if(act==="hint")ansWait(t);return;}
 if(act==="setup"){cApply(t.need);toLab();renderTasks();return;}
 if(act==="rebind"){const r=newerRun(t);if(r){ST.bind[t.id]=r.id;showRun=r;}renderTasks();return;}
 if(act==="lock"){if(ST.pick[t.id+"o"]==null||ST.pick[t.id+"r"]==null){$("#m-"+t.id).textContent="Choose a prediction and a reason first.";return;}
  ST.lock[t.id]=cId;renderTasks();return;}
 if(act==="corr"){const oo=t.out[ST.pick[t.id+"o"]],rr=t.why[ST.pick[t.id+"r"]],co=oo.ok?null:ST.pick[t.id+"co"],cw=rr.ok?null:ST.pick[t.id+"cr"];
  if((!oo.ok&&co==null)||(!rr.ok&&cw==null)){$("#m-"+t.id).textContent="Choose your corrected answer first.";return;}
  const bad=[];if(!oo.ok&&!t.out[co].ok)bad.push(t.out[co].fb||"That outcome does not match what you observed.");if(!rr.ok&&!t.why[cw].ok)bad.push(t.why[cw].fb||"That reason does not explain it.");
  if(bad.length){$("#m-"+t.id).textContent="Not quite. "+bad.join(" ");return;}
  ST.res[t.id]="sup";fresh=t.id;renderTasks();say("Corrected.");return;}
 if(act==="check"){const vi=ST.vr[t.id]||0,key=t.id+":"+vi,p=ST.pick[key],w=ST.wr[key]||[];if(p==null||w.includes(p)){$("#m-"+t.id).textContent="Choose an answer first.";return;}
  fresh=t.id;const ok=t.v[vi].opts[p].ok,anyWrong=Object.keys(ST.wr).some(k=>k.startsWith(t.id+":")&&ST.wr[k].length);
  if(ok)resolveCheck(t,anyWrong||vi>0);else(ST.wr[key]=w).push(p);
  renderTasks();say(ok?"Correct.":"Not quite. "+t.v[vi].opts[p].fb);return;}
 if(act==="freshq"){ST.vr[t.id]=(ST.vr[t.id]||0)+1;delete ST.hint[t.id];if(ST.teach)delete ST.teach[t.id];if(ST.ans)delete ST.ans[t.id];delete hintAt[t.id];renderTasks();return;}
 if(act==="retry"){const key=t.id+":"+(ST.vr[t.id]||0);ST.rt[key]=(ST.wr[key]||[]).length;renderTasks();return;}
 if(act==="multi"){const sel=ST.pick[t.id]||[];if(!sel.length){$("#m-"+t.id).textContent="Select at least one.";return;}fresh=t.id;
//@@ alevel
  const issues=[];let missing=false;t.opts.forEach((o,i)=>{const s=sel.includes(i);if(o.ok&&!s)missing=true;if(!o.ok&&s)issues.push(`Not this one: ${o.t}. ${o.fb}`);});if(missing)issues.push("Some correct choices are still missing. Revisit the question and hint.");
//@@ human
  const issues=[];t.opts.forEach((o,i)=>{const s=sel.includes(i);if(o.ok&&!s)issues.push(`Missing: ${o.t}. ${o.fb}`);if(!o.ok&&s)issues.push(`Not this one: ${o.t}. ${o.fb}`);});
//@@ end
  if(issues.length){ST.wr[t.id]=issues;ST.tried[t.id]=1;}else{delete ST.wr[t.id];resolveCheck(t,!!ST.tried[t.id]);}
  renderTasks();say(issues.length?"Not quite. "+issues.join(" "):"Correct.");return;}
 if(act==="ctl"){const v=t.get();fresh=t.id;if(v===t.ok){resolveCheck(t,!!ST.tried[t.id]);delete ST.wr[t.id];}else{ST.wr[t.id]=t.fb[v]||"Not quite.";ST.tried[t.id]=1;}renderTasks();say(ST.res[t.id]?"Correct.":"Not quite. "+ST.wr[t.id]);return;}
 if(act==="num"){const vi=ST.vr[t.id]||0,V=t.v?t.v[vi]:t,r=t.m?taskRun(t):null,v=parseNum(ST.txt[t.id+":"+vi]),key=t.id+":"+vi;fresh=t.id;
  if(isNaN(v)){ST.wr[key]="Type a number. Standard form such as 7.8 × 10^-3 or 7.8e-3 is fine.";renderTasks();return;}
  const a=V.ans(r),tol=t.rel?Math.abs(a)*t.rel:t.tol;
  if(a!=null&&Math.abs(v-a)<=tol+1e-12){const anyWrong=Object.keys(ST.wr).some(k=>k.startsWith(t.id+":"));resolveCheck(t,anyWrong||vi>0);}
  else{const hit=(V.errs?V.errs(r):[]).find(([x])=>x!=null&&Math.abs(v-x)<=Math.max(tol,Math.abs(x)*.02)+1e-12);ST.wr[key]=hit?hit[1]:t.generic||"Check your working, one step at a time.";}
  renderTasks();say(ST.res[t.id]?"Correct.":"Not quite. "+ST.wr[key]);return;}
 if(act==="write"){const txt=(ST.txt[t.id]||"").trim();if(txt.length<20){$("#m-"+t.id).textContent="Write a little more first: at least one full sentence.";return;}
  ST.self[t.id]={ticks:(ST.self[t.id]&&ST.self[t.id].ticks)||[]};delete ST.res[t.id];renderTasks();return;}
 if(act==="revise"){ST.self[t.id]={...(ST.self[t.id]||{}),rev:true};delete ST.res[t.id];renderTasks();return;}
 if(act==="selfdone"){const n=(ST.self[t.id].ticks||[]).length;ST.res[t.id]=`self:${n}/${t.crit.length}`;fresh=t.id;renderTasks();return;}});
function applyStart(s){cApply(s.start);}
function onRun(m,r){for(const t of ALL()){if(t.type==="predict"&&t.m===m&&t.id in ST.lock&&!ST.seen[t.id]&&r.id>ST.lock[t.id]&&cmatch(r.s,t.need)&&(!t.filt||t.filt(r))){
  const oo=t.out[ST.pick[t.id+"o"]],rr=t.why[ST.pick[t.id+"r"]];ST.seen[t.id]=r;delete ST.lost[t.id];if(oo.ok&&rr.ok)ST.res[t.id]=ST.hint[t.id]?"sup":"ind";fresh=t.id;}}renderTasks();}

