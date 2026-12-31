/* Hint, Reteach and Show answer for the A-level practical simulations.
   The help row sits under the main action: Hint and Reteach side by side, then Show answer on its own line. Each opens in
   place below the row, so a chosen option or a typed answer is kept, and none of them marks the question.
   - Reteach is there from the start (site rule U4). Its worked examples use different values from the question (L5).
   - Show answer appears 10 seconds after Hint is opened, with no countdown (U3). A question with no hint offers it after a
     wrong answer. Predictions are settled by running the method, and written answers have a checklist, so neither has it.
   A page calls simHelp once and passes: st (returns the saved state), save, say, run (the run a question uses), teach
   (explanations by question id: [heading, [steps], closing line, true for a plain list]). host is the id of the element that
   holds the questions, if it is not "tasks". */
window.simHelp=function({st,save,say,run,teach,host="tasks"}){
 const SHOW_AFTER=10000,hintAt={},root=()=>document.getElementById(host),bag=k=>st()[k]||(st()[k]={});
 const V=t=>t.v?t.v[st().vr[t.id]||0]:t,hintOf=t=>V(t).hint||t.hint,teachOf=t=>teach[t.id]||null;
 const kind=t=>(["mcq","multi","num","control"].includes(t.type)||!!t.answer)&&!st().res[t.id];
 const wrong=t=>{const S=st(),w=S.wr[t.id+":"+(S.vr[t.id]||0)]||S.wr[t.id];return!!(w&&w.length)||!!(S.tried&&S.tried[t.id]);};
 const ready=t=>hintOf(t)?!!st().hint[t.id]&&Date.now()-(hintAt[t.id]||0)>=SHOW_AFTER:wrong(t);
 const btn=(t,act,label,open,extra="",cls="")=>`<button type="button" class="btn${cls}" data-act="${act}" data-id="${t.id}" aria-expanded="${open}" aria-controls="${act}-${t.id}"${extra}>${label}</button>`;
 const box=(t,act,heading,body)=>`<section class="rt-box" id="${act}-${t.id}" tabindex="-1" aria-labelledby="${act}h-${t.id}"${bag(act)[t.id]?"":" hidden"}><h4 id="${act}h-${t.id}">${heading}</h4>${body}<button type="button" class="btn" data-act="${act}" data-id="${t.id}">Back to the question</button></section>`;
 const teachBtn=t=>teachOf(t)?btn(t,"teach","Reteach",!!bag("teach")[t.id]):"";
 const teachBox=t=>{const T=teachOf(t);return T?box(t,"teach",T[0],`<ol${T[3]?' class="plain"':""}>${T[1].map(x=>`<li>${x}</li>`).join("")}</ol><p>${T[2]}</p>`):"";};
 function answer(t){const q=V(t);
  if(t.answer)return t.answer();
  if(t.type==="mcq")return`<p><b>${q.opts.find(o=>o.ok).t}</b></p><p>${q.why||t.why}</p>`;
  if(t.type==="multi")return`<ul>${t.opts.filter(o=>o.ok).map(o=>`<li>${o.t}</li>`).join("")}</ul><p>${t.why}</p>`;
  if(t.type==="num")return`<p>${q.why(t.m?run(t):null)}</p>`;
  return`<p>${t.why}</p>`;}
 const ansBtn=t=>kind(t)?btn(t,"ans","Show answer",!!bag("ans")[t.id],ready(t)?"":" hidden"," rt-ans"):"";
 const ansBox=t=>kind(t)?box(t,"ans","Answer",answer(t)):"";
 function helpRow(t){const H=st().res[t.id]?"":hintOf(t),open=!!st().hint[t.id],row=(H?btn(t,"hint","Hint",open):"")+teachBtn(t)+ansBtn(t);
  return row?`<div class="rt-row">${row}</div>${H?`<p class="hint" id="hint-${t.id}" tabindex="-1"${open?"":" hidden"}><b>Hint:</b> ${H}</p>`:""}${teachBox(t)}${ansBox(t)}`:"";}
 /* After a wrong answer the page offers a retry, and after a right one it offers Next: no Hint there. */
 const afterRow=t=>{const row=teachBtn(t)+ansBtn(t);return row?`<div class="rt-row">${row}</div>${teachBox(t)}${ansBox(t)}`:"";};
 function wait(t){if(ready(t)||!hintOf(t)||!hintAt[t.id])return;setTimeout(()=>{const b=root().querySelector(`.rt-ans[data-id="${t.id}"]`);if(b&&b.hidden&&ready(t)){b.hidden=false;say("Show answer is available.");}},SHOW_AFTER-(Date.now()-hintAt[t.id])+20);}
 /* Returns true when the press was one of these three. */
 function press(act,t){if(act!=="hint"&&act!=="teach"&&act!=="ans")return false;
  const S=bag(act),el=document.getElementById(act+"-"+t.id),b=root().querySelector(`.rt-row button[data-act="${act}"][data-id="${t.id}"]`),open=el.hidden;
  if(act==="hint"&&!S[t.id])hintAt[t.id]=Date.now();
  el.hidden=!open;b.setAttribute("aria-expanded",open);if(act!=="hint"||open)S[t.id]=open;(open?el:b).focus({preventScroll:open});save();if(act==="hint")wait(t);return true;}
 /* A fresh question on the same idea starts with everything closed. */
 function reset(t){for(const k of ["hint","teach","ans"])delete bag(k)[t.id];delete hintAt[t.id];}
 return{helpRow,afterRow,press,reset};
};
