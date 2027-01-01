/* Explore, Guided and Practice: the three ways to use a simulation (owner decision, 31 December 2026; the rule is in
   docs/learning-and-ui-standards.md, "The three modes of a simulation").
   - Explore: the model only. Nothing asks for an answer, and no control waits for one.
   - Guided: short checks with the model. No question stops a run: where the model plays a process, the questions come after it.
     Every check can be skipped.
   - Practice: the question sets.
   A page opens in Explore. A link from a lesson adds ?mode=guided, so the page opens in Guided; ?mode=practice opens the question
   sets. Choosing a mode puts it in the address, so a teacher can copy the link for the mode on screen. The choice is not saved.
   A page calls simModes once and passes:
     host    the element, or its id, that the switch is drawn in (default "sim-modes")
     now     what the student does in each mode, one short sentence each: {explore:"…", guided:"…", practice:"…"}.
             A function is called each time, so the sentence can follow the view on screen.
     change  called with the mode at the start and after each change: change(mode, start)
     modes   leave out a mode that the page does not have, for example ["explore","practice"]
     first   the mode that is drawn first and that a plain address opens, where it is not Explore: "guided". The other modes
             are then named in the address, Explore as ?mode=explore
     subs    the second line of a mode's button, where the page's mode holds something else: {guided:"Predict, watch, explain"}
   It returns {mode, set(mode), refresh()}. document.body.dataset.simMode always holds the mode, for the page's stylesheet.
   The sentence is written under the switch, in an element with the id "sim-now".
   Keyboard: a mode chosen on the switch keeps the focus on its button, so the next Tab goes into what the mode shows. If a
   button elsewhere on the page changes the mode and is then removed (for example "Go to Practice"), and the page puts the
   focus nowhere itself, the focus goes to the button of the mode now in use, not back to the top of the page. */
(function(){
"use strict";
const ALL=[["explore","Explore","Try the model"],["guided","Guided","Short checks"],["practice","Practice","Question sets"]];
window.simModes=function({host="sim-modes",now={},change=()=>{},modes,subs={},first}={}){
 const el=typeof host==="string"?document.getElementById(host):host;
 let list=ALL.filter(m=>!modes||modes.includes(m[0]));const has=m=>list.some(x=>x[0]===m);
 if(first&&has(first))list=[...list.filter(m=>m[0]===first),...list.filter(m=>m[0]!==first)];
 const home=first&&has(first)?first:"explore";
 let mode=home;
 try{const asked=new URLSearchParams(location.search).get("mode");if(has(asked))mode=asked;}catch(e){}
 if(!has(mode))mode=list[0][0];
 el.innerHTML=`<div class="sim-modes" role="group" aria-label="How to use this simulation" data-n="${list.length}">${list.map(([k,name,sub])=>`<button type="button" data-sim-mode="${k}" aria-pressed="false"><b>${name}</b><span>${subs[k]||sub}</span></button>`).join("")}</div><p class="sim-now" id="sim-now" role="status"></p>`;
 const say=el.querySelector(".sim-now");
 function refresh(){
  document.body.dataset.simMode=mode;
  for(const b of el.querySelectorAll("[data-sim-mode]"))b.setAttribute("aria-pressed",String(b.dataset.simMode===mode));
  const text=typeof now==="function"?now(mode):now[mode];
  say.innerHTML=text?`<b>${list.find(m=>m[0]===mode)[1]}:</b> ${text}`:"";say.hidden=!text;
 }
 function set(next,start){
  if(!has(next)||(next===mode&&!start))return;
  mode=next;refresh();
  if(!start)try{const u=new URL(location.href);if(mode===home)u.searchParams.delete("mode");else u.searchParams.set("mode",mode);history.replaceState(history.state,"",u);}catch(e){}
  change(mode,!!start);
  if(!start&&(!document.activeElement||document.activeElement===document.body)){const b=el.querySelector('[aria-pressed="true"]');if(b)b.focus({preventScroll:true});}
 }
 el.addEventListener("click",e=>{const b=e.target.closest("[data-sim-mode]");if(!b)return;set(b.dataset.simMode);b.focus({preventScroll:true});});
 set(mode,true);
 return{get mode(){return mode;},set:m=>set(m),refresh};
};
})();
