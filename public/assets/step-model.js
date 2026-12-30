/* Step-by-step model: the controls, captions, prediction questions and saving shared by the summation and drug effects models.
   StepModel({steps,questions,store,lesson,alt,full,pin,svg,draw,after}) builds the page parts and returns {A,STEPS,QS,at}.
   A model file supplies only its science: the steps, the questions, the fixed drawing (svg) and draw(step, progress).
   StepModel.board is "ocr" when the address ends ?board=ocr (the same setting as the cardiac cycle model), otherwise "aqa".
   Elements with the class aqa-only or ocr-only show for that board only. See docs/summation-simulation.md. */
(function(){
"use strict";
const $=s=>document.querySelector(s);
const RM=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
window.StepModel=function(cfg){
const STEPS=cfg.steps,QS=cfg.questions,KEY=cfg.store;
/* ---------- state, saving ---------- */
const A={k:0,p:0,play:false,gate:false,mode:"learn"};
const runDone={};
let ST={checked:{}};
try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&r.checked&&typeof r.checked==="object")ST={checked:r.checked};}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST));$("#save-warning").hidden=true;}catch(e){$("#save-warning").hidden=false;}}

/* ---------- questions ---------- */
let gateSel=-1,gateChecked=false;
function padPin(){document.documentElement.style.scrollPaddingTop=$("#pin").classList.contains("on")?($("#pin").offsetHeight+12)+"px":"";}
function pinCrop(on){$("#pin").classList.toggle("on",on);$("#ssvg").setAttribute("viewBox",on?cfg.pin:cfg.full);const g=$("#graph");if(g)g.style.display=on?"none":"";padPin();}
window.addEventListener("resize",padPin);
function showGate(){
 const q=A.mode==="test"?QS[A.k]:null,box=$("#gate");
 if(!A.gate||!q){box.hidden=true;box.innerHTML="";box.dataset.q="";pinCrop(false);return;}
 if(box.dataset.q===q.id&&!box.hidden)return;
 gateSel=-1;gateChecked=false;box.dataset.q=q.id;box.hidden=false;
 box.innerHTML=`<fieldset class="q"><legend><span class="badge">Predict first</span><br>${q.stem}</legend><div id="gopts">`+
  q.order.map(oi=>`<label class="opt"><input type="radio" name="gq" value="${oi}"><span class="otext">${q.opts[oi][0]}<span class="mark"></span></span></label>`).join("")+
  `</div><div class="row" id="grow"><button type="button" class="btn primary" id="gcheck" disabled>Check</button></div><div id="gfb" aria-live="polite"></div></fieldset>`;
 box.querySelectorAll("input").forEach(i=>i.addEventListener("change",()=>{gateSel=+i.value;$("#gcheck").disabled=gateChecked;}));
 $("#gcheck").onclick=checkGate;
 pinCrop(true);
}
function checkGate(){
 if(gateSel<0||gateChecked)return;const q=QS[A.k],ok=gateSel===0;gateChecked=true;
 ST.checked[q.id]=true;save();runDone[q.id]=true;
 $("#gate").querySelectorAll(".opt").forEach(l=>{const i=l.querySelector("input"),v=+i.value;l.classList.add("out");i.disabled=true;
  if(v===0){l.classList.add("right");l.querySelector(".mark").textContent="Correct answer";}
  if(v===gateSel&&v!==0){l.classList.add("wrong");l.querySelector(".mark").textContent="Your answer";}});
 $("#gfb").innerHTML=`<div class="fb ${ok?"good":"bad"} new"><h3>${ok?"Yes":"Not quite"}</h3><p>${q.opts[gateSel][1]}</p>${ok?"":`<p>${q.opts[0][1]}</p>${cfg.lesson?`<p><a href="${cfg.lesson}" target="_blank" rel="noopener noreferrer">Revise this in the lesson (opens in a new tab)</a></p>`:""}`}<p><button type="button" class="btn primary" id="gcont">Continue</button></p></div>`;
 $("#grow").hidden=true;$("#gcont").onclick=endGate;
 renderList();ui();
 try{$("#gcont").focus({preventScroll:true});}catch(e){}
}
function endGate(){
 A.gate=false;A.play=true;if(RM){A.p=1;A.play=false;}
 $("#gate").dataset.q="";refresh();
 try{$(".figcard").scrollIntoView({block:"start",behavior:RM?"auto":"smooth"});$("#snext").focus({preventScroll:true});}catch(e){}
}
function renderList(){
 const ids=Object.keys(QS).map(k=>QS[k]).filter(q=>ST.checked[q.id]);
 $("#checked").innerHTML=ids.length?`<p><b>Answers checked:</b></p><ul>${ids.map(q=>`<li>${q.stem}</li>`).join("")}</ul>`:"";
}

/* ---------- controls: Play and Next step each play one step, then wait ---------- */
function refresh(){draw();say();showGate();ui();}
function run(){A.play=true;if(RM){A.p=1;A.play=false;}}
function arrive(k){
 A.k=k;A.p=0;const q=A.mode==="test"?QS[k]:null;
 if(q&&!runDone[q.id]){A.gate=true;A.play=false;}else{A.gate=false;run();}
}
function toNext(){
 if(A.gate)return;
 if(A.p===0&&!A.play)run();
 else if(A.p<1){A.p=1;A.play=false;}
 else if(A.k<STEPS.length-1)arrive(A.k+1);
 refresh();
}
function toBack(){
 A.play=false;
 if(!A.gate&&A.p>0&&(A.p<1||A.k===0))A.p=0;else if(A.k>0){A.k--;A.p=1;}
 A.gate=false;refresh();
}
function toPlay(){if(A.gate)return;if(A.play)A.play=false;else{if(A.p>=1)A.p=0;run();}refresh();}
function restart(){A.k=0;A.p=0;A.play=false;A.gate=false;for(const id in runDone)delete runDone[id];}
function toReset(){restart();refresh();}
function jump(k){A.k=k;A.p=1;A.play=false;A.gate=false;refresh();}
function setMode(m){
 if(m===A.mode)return;
 A.mode=m;restart();refresh();
 try{$(".figcard").scrollIntoView({block:"nearest",behavior:RM?"auto":"smooth"});}catch(e){}
}
function ui(){
 const b=$("#splay");b.innerHTML=`<span class="pi" aria-hidden="true">${A.play?"\u23f8":"\u25b6"}</span>${A.play?"Pause":"Play"}`;b.setAttribute("aria-label",A.play?"Pause":"Play");
 b.disabled=A.gate;
 $("#sback").disabled=A.k===0&&A.p===0;
 $("#snext").disabled=A.gate||(A.k===STEPS.length-1&&A.p>=1);
 document.querySelectorAll("#jump button").forEach((x,i)=>x.setAttribute("aria-current",i===A.k?"step":"false"));
 document.querySelectorAll("#modes button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.m===A.mode?"true":"false"));
 $("#mnote").textContent=A.mode==="learn"?"Watch each step and read what it shows.":"Predict what happens next, then watch it.";
}
let lastCap="",lastBan="";
function say(){
 const s=STEPS[A.k],n=`Step ${A.k+1} of ${STEPS.length}`,t=A.gate?"Predict what happens next":s.t,last=A.k===STEPS.length-1&&A.p>=1,end=A.mode==="learn"&&last,more=A.mode==="test"&&last&&cfg.after;
 const html=A.gate?`<h3 class="sr-only">${n}: predict what happens next</h3>`:`<h3 class="sr-only">${n}: ${s.t}</h3><p>${s.c}</p><p class="tip"><b>Exam tip:</b> ${s.tip}</p>`+(end?`<p class="endcta"><button type="button" class="btn primary" id="totest">Test yourself</button></p>`:"")+(more?`<p class="endcta"><button type="button" class="btn primary" id="toafter">${cfg.after.label}</button></p>`:"");
 $("#scap").classList.toggle("short",A.gate);
 if(html!==lastCap){lastCap=html;$("#scap").innerHTML=html;}
 const tp=$("#scap .tip");if(tp)tp.classList.toggle("on",A.p>=1);
 $("#bn").textContent=n;$("#bt").textContent=t;
 const bars=$("#bar").children;for(let i=0;i<bars.length;i++)bars[i].className=i<A.k?"on":i===A.k?"cur":"";
 const key=n+t;if(lastBan&&key!==lastBan&&!RM){const b=$("#banner");b.classList.remove("flash");void b.offsetWidth;b.classList.add("flash");}lastBan=key;
 $("#ssvg").setAttribute("aria-label",A.gate?`${cfg.alt}, step ${A.k+1} of ${STEPS.length}: waiting for your prediction.`:`${cfg.alt}, step ${A.k+1} of ${STEPS.length}: ${s.t}.`);
}
let lastTs=0;
function tick(ts){
 const dt=lastTs?Math.min(ts-lastTs,100):0;lastTs=ts;
 if(A.play&&A.p<1){A.p=Math.min(1,A.p+dt/STEPS[A.k].dur);if(A.p>=1){A.play=false;say();ui();}draw();}
 requestAnimationFrame(tick);
}
function build(){
 $("#ssvg").innerHTML=cfg.svg;
 $("#bar").innerHTML=STEPS.map(()=>"<i></i>").join("");
 $("#jump").innerHTML=STEPS.map((s,i)=>`<li><button type="button" class="chip" data-k="${i}" aria-label="Go to step ${i+1}: ${s.t}">${i+1}</button></li>`).join("");
 document.querySelectorAll("#jump button").forEach(b=>b.onclick=()=>jump(+b.dataset.k));
 document.querySelectorAll("#modes button").forEach(b=>b.onclick=()=>setMode(b.dataset.m));
 $("#scap").addEventListener("click",e=>{if(e.target&&e.target.id==="totest")setMode("test");if(e.target&&e.target.id==="toafter")cfg.after.open();});
 $("#sback").onclick=toBack;$("#snext").onclick=toNext;$("#splay").onclick=toPlay;$("#sreset").onclick=toReset;
 renderList();refresh();requestAnimationFrame(tick);
}
const draw=()=>cfg.draw(A.k,A.p);
build();
return {A,STEPS,QS,at:(k,p)=>{A.k=k;A.p=p;A.play=false;A.gate=false;refresh();}};
};
window.StepModel.board=document.body.dataset.board||"aqa";
})();
