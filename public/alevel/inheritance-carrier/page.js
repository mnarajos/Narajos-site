(function () {
'use strict';
const tasks = window.GeneticCrossesTasks;
const host = document.getElementById('activity');
const menu = document.getElementById('task-menu');
const storageStatus = document.getElementById('storage-status');
const progress = document.getElementById('progress-summary');
const key = 'narajos-alevel-genetic-crosses-v1';
let data = {tasks:{}};
let storageOK = true;
try { const raw=localStorage.getItem(key); if(raw){const parsed=JSON.parse(raw); if(parsed && parsed.tasks && typeof parsed.tasks==='object') data=parsed;} localStorage.setItem(key,JSON.stringify(data)); }
catch(e) { storageOK=false; }
function storageMessage(){ storageStatus.textContent=storageOK?'Responses and work history save on this device only. No account is needed.':'Device storage is unavailable. Your work stays on this page while it remains open, but will not be restored after leaving or reloading.'; }
function save(){ try { localStorage.setItem(key,JSON.stringify(data)); storageOK=true; } catch(e){storageOK=false;} storageMessage(); }
storageMessage();
// Only known course routes are accepted; arbitrary URLs cannot become return links.
const learnOrigins = {
 genterms:'Genetic terms and monohybrid crosses', codom:'Codominance and multiple alleles',
 sexlink:'Sex linkage', dihybrid:'Dihybrid crosses', linkage:'Autosomal linkage',
 epistasis:'Epistasis', pedigree:'Family trees', chisq:'The chi-squared test'
};
const origin = new URLSearchParams(location.search).get('return');
if (Object.hasOwn(learnOrigins, origin)) {
 const container = document.getElementById('learn-return');
 const link = document.createElement('a');
 link.href = '/alevel/#catchup-a7-' + origin;
 link.textContent = '← Return to ' + learnOrigins[origin] + ' Learn';
 link.addEventListener('click', event => {
  const hasWork = Object.values(data.tasks).some(task => Object.values(task.values || {}).some(value => String(value).trim()));
  if (!storageOK && hasWork && !window.confirm('Device storage is unavailable. Your practice work will be lost if you leave. Leave practice?')) { event.preventDefault(); return; }
  try { if (window.opener && !window.opener.closed && window.opener.location.origin === location.origin && window.opener.location.hash === '#catchup-a7-' + origin) { event.preventDefault(); window.opener.focus(); window.close(); } } catch (_) {}
 });
 container.append(link);
 container.hidden = false;
}
function state(task){ return data.tasks[task.id] ||= {values:{},attempts:0,hinted:false,helped:false,reviewed:false,feedback:{}}; }
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
// Superscript symbols and caret notation are equivalent to the plain entry examples.
function clean(s){return String(s).replace(/[ᴬᴮᴼᴿᵂᴴᴺʰⁿ]/g,c=>({'ᴬ':'A','ᴮ':'B','ᴼ':'O','ᴿ':'R','ᵂ':'W','ᴴ':'H','ᴺ':'N','ʰ':'h','ⁿ':'n'}[c])).replace(/[\s^{}()]/g,'');}
function alleles(value,tokens){
 let s=clean(value), parts=[]; const sorted=[...tokens].sort((a,b)=>b.length-a.length);
 while(s.length){const token=sorted.find(t=>s.startsWith(t));if(!token)return null;parts.push(token);s=s.slice(token.length);}
 return parts.length?parts.sort().join('|'):null;
}
function numeric(value){
 let s=value.trim().replace(/\s/g,''); if(!s)return null;
 let m=s.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\/([+-]?(?:\d+(?:\.\d*)?|\.\d+))$/);
 if(m){let n=Number(m[1]),d=Number(m[2]);return d===0?null:{value:n/d,tolerance:1e-9};}
 m=s.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(%)?$/);if(!m)return null;
 let n=Number(m[1]),pct=!!m[2],dp=(m[1].split('.')[1]||'').length;
 // Decimal and percentage answers may be rounded to the displayed precision.
 return {value:pct?n/100:n,tolerance:1e-4};
}
function checkField(field,value){
 if(!String(value||'').trim()) return {ok:false,empty:true};
 let ok=false;
 if(field.type==='word') ok=field.answer.some(a=>a.toLowerCase()===String(value).trim().toLowerCase());
 if(field.type==='alleles') {const found=alleles(value,field.tokens);ok=!!found && field.answer.some(a=>alleles(a,field.tokens)===found);}
 if(field.type==='set') {
  const values=String(value).split(/[,;]+/).map(v=>alleles(v,field.tokens));
  const expected=field.answer.map(v=>alleles(v,field.tokens)).sort();
  ok=values.length===expected.length && values.every(Boolean) && values.sort().every((v,i)=>v===expected[i]);
 }
 if(field.type==='ratio') {
  const numbers=String(value).trim().split(':').map(x=>x.trim());
  if(numbers.length===field.answer.length && numbers.every(x=>/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(x))){
   const ns=numbers.map(Number), factor=ns[0]/field.answer[0]; ok=factor>0&&ns.every((n,i)=>Math.abs(n-field.answer[i]*factor)<1e-8);
  }
 }
 if(field.type==='probability'){const n=numeric(value);ok=!!n && n.value>=0 && n.value<=1 && (Math.abs(n.value-field.answer)<=n.tolerance || (Math.abs(field.answer-2/3)<1e-9 && (Math.abs(n.value-0.67)<1e-9 || Math.abs(n.value-0.667)<1e-9)));}
 return {ok};
}
// Exposed for the repository's deterministic validation of all authored answers.
window.GeneticCrossesCheck={checkField,alleles,numeric};
function current(){const id=decodeURIComponent(location.hash.slice(1));return tasks.find(t=>t.id===id)||tasks[0];}
function renderMenu(task){
 let stage=''; let html='';
 for(const t of tasks){if(t.stage!==stage){if(stage)html+='</ul>'; stage=t.stage;html+='<h3>'+esc(stage)+'</h3><ul>';}
  html+='<li><a href="#'+esc(t.id)+'"'+(t.id===task.id?' aria-current="step"':'')+'>'+esc(t.title)+'</a></li>';}
 menu.innerHTML=html+'</ul>';
}
function renderProgress(){
 const records=Object.values(data.tasks); const independent=records.filter(s=>s.result==='independent').length;
 const supported=records.filter(s=>s.result==='supported').length; const retried=records.filter(s=>s.result==='retried').length;
 const reviewed=records.filter(s=>s.reviewed).length;
 progress.textContent=`Checked on first attempt without support: ${independent}. Checked after hint or help: ${supported}. Checked after a retry without support: ${retried}. Models compared by you: ${reviewed}.`;
}
function feedbackHtml(field,result){if(!result)return ''; if(result.empty)return '<span class="wrong">Enter a response before checking this part.</span>';
 if(result.ok)return '<span class="right">'+(window.KeystoneFeedback?window.KeystoneFeedback.markup('correct',{key:field.id}):'Correct!')+' '+esc(field.correct)+'</span>';
 return '<span class="wrong">Not quite. '+esc(field.wrong)+' Try again.</span>';
}
function getFigure(t){try {if(t.figure?.[0]==='pedigree')return window.ALevelPedigreeFigures?.render('a7',t.figure[1],t.figure[2])||''; if(t.figure?.[0]==='inheritance')return window.ALevelInheritanceDetails?.render('a7',t.figure[1],t.figure[2])||''; if(t.figure?.[0]==='population')return window.ALevelPopulationFigures?.render('a7',t.figure[1],t.figure[2])||'';}catch(e){}return '';}
let helpTimer;
function render(focus=false){
 clearTimeout(helpTimer);const t=current(), s=state(t), idx=tasks.indexOf(t);renderMenu(t);renderProgress();
 const fields=(t.fields||[]).map(field=>'<div class="field"><label for="field-'+esc(field.id)+'">'+field.label+'</label><input type="text" id="field-'+esc(field.id)+'" data-field="'+esc(field.id)+'" autocomplete="off" spellcheck="false" value="'+esc(s.values[field.id]||'')+'" aria-describedby="feedback-'+esc(field.id)+'"><p class="field-feedback" id="feedback-'+esc(field.id)+'">'+feedbackHtml(field,s.feedback?.[field.id])+'</p></div>').join('');
 const review=t.type==='review';
 const figure=getFigure(t);
 host.innerHTML='<section class="practice-card" aria-labelledby="step-title"><p class="step-meta">'+esc(t.stage)+' · '+esc(t.kind)+' · Step '+(idx+1)+' of '+tasks.length+'</p><h2 id="step-title" tabindex="-1">'+esc(t.title)+'</h2><div class="scenario"><p>'+t.context+'</p>'+(figure?'<details><summary>View a related visual</summary>'+(t.figureNote?'<p>'+esc(t.figureNote)+'</p>':'')+figure+'</details>':'')+'</div><p>'+t.prompt+'</p>'+
 (review?'<label for="draft">Your working (optional; you can use paper)</label><textarea id="draft" rows="5">'+esc(s.values.draft||'')+'</textarea><p class="small">Your response is for your own comparison; the site does not mark written diagrams or explanations.</p>':'<form id="answer-form" novalidate><div class="fields">'+fields+'</div><div class="actions"><button type="submit" class="primary">Check</button></div><p id="check-status" role="status">'+esc(s.checkMessage||'')+'</p><button type="button" id="retry"'+(s.checkMessage && Object.values(s.feedback).some(x=>!x.ok)?'':' hidden')+'>Try again</button></form>')+
 '<div class="support"><details id="hint"'+(s.hintOpen?' open':'')+'><summary>Hint</summary><p>'+t.hint+'</p></details>'+
 (!review?'<div id="help-slot"></div>':'<details id="review"'+(s.modelOpen?' open':'')+'><summary>Review answer: show model and criteria</summary><div class="model">'+t.model+'</div><button type="button" id="reviewed">I have compared my answer</button><p id="review-status" role="status">'+(s.reviewed?'Recorded: compared by you.':'')+'</p></details>')+
 '<p><a href="/alevel/#catchup-a7-'+esc(t.teach)+'" target="_blank" rel="noopener noreferrer">Reteach: '+esc(t.teach==='chisq'?'chi-squared':t.teach==='pedigree'?'family trees':t.teach==='genterms'?'genetic terms and crosses':t.teach==='codom'?'codominance and ABO':t.teach==='sexlink'?'sex linkage':t.teach==='dihybrid'?'dihybrid crosses':t.teach==='linkage'?'autosomal linkage':'epistasis')+' (opens in a new tab)</a><br><span class="small">Return to this tab to continue at this step.</span></p></div>'+
 '<div class="step-nav">'+(idx?'<a href="#'+esc(tasks[idx-1].id)+'">← Back: '+esc(tasks[idx-1].title)+'</a>':'<a href="/alevel/#topic-a7">← Return to Topic 7</a>')+(idx<tasks.length-1?'<a id="continue" class="button-link'+((s.checkMessage||'').startsWith('All parts checked')||s.reviewed?' primary':'')+'" href="#'+esc(tasks[idx+1].id)+'">Continue: '+esc(tasks[idx+1].title)+' →</a>':'<a id="continue" class="button-link'+(s.reviewed?' primary':'')+'" href="/alevel/#topic-a7">Finish: return to Topic 7</a>')+'</div></section>';
 if(focus) document.getElementById('step-title').focus();
 host.querySelectorAll('[data-field]').forEach(el=>el.addEventListener('input',()=>{s.values[el.dataset.field]=el.value;delete s.feedback[el.dataset.field];document.getElementById('feedback-'+el.dataset.field).innerHTML='';s.checkMessage='';document.getElementById('check-status').textContent='';document.getElementById('continue').classList.remove('primary');save();}));
 const draft=document.getElementById('draft');if(draft)draft.addEventListener('input',()=>{s.values.draft=draft.value;save();});
 const hint=document.getElementById('hint');hint.addEventListener('toggle',()=>{s.hintOpen=hint.open;if(hint.open&&!s.hinted){s.hinted=true;s.hintTime=Date.now();}save(); if(!review)renderHelp(t,s);});
 const form=document.getElementById('answer-form');if(form)form.addEventListener('submit',event=>{
  event.preventDefault();s.attempts++;let all=true;
  for(const field of t.fields){const result=checkField(field,s.values[field.id]||'');s.feedback[field.id]=result;all=all&&result.ok;document.getElementById('feedback-'+field.id).innerHTML=feedbackHtml(field,result);}
  if(all){if(!s.result)s.result=(s.hinted||s.helped)?'supported':s.attempts===1?'independent':'retried';s.checkMessage='All parts checked. Continue to the next step when ready.';}
  else s.checkMessage='Review the feedback beside each part and try again. Your responses are still here.';
  document.getElementById('check-status').textContent=s.checkMessage;document.getElementById('retry').hidden=all;document.getElementById('continue').classList.toggle('primary',all);renderProgress();save();
 });
 const retry=document.getElementById('retry');if(retry)retry.addEventListener('click',()=>{const field=t.fields.find(f=>!s.feedback[f.id]?.ok);document.getElementById('field-'+(field||t.fields[0]).id).focus();});
 const reviewEl=document.getElementById('review');if(reviewEl){reviewEl.addEventListener('toggle',()=>{s.modelOpen=reviewEl.open;if(reviewEl.open)s.modelViewed=true;save();});document.getElementById('reviewed').addEventListener('click',()=>{s.reviewed=true;document.getElementById('review-status').textContent='Recorded: compared by you.';document.getElementById('continue').classList.add('primary');renderProgress();save();});}
 if(!review)renderHelp(t,s);
}
function renderHelp(t,s){
 clearTimeout(helpTimer);const slot=document.getElementById('help-slot');if(!slot)return;
 if(!s.hinted){slot.innerHTML='';return;}
 const delay=Math.max(0,10000-(Date.now()-(s.hintTime||Date.now())));
 if(delay>0){slot.innerHTML='';helpTimer=setTimeout(()=>renderHelp(t,s),delay);return;}
 slot.innerHTML='<details id="help"'+(s.helpOpen?' open':'')+'><summary>Help: reveal and explain this answer</summary><div class="model">'+t.model+'</div></details>';
 const help=document.getElementById('help');help.addEventListener('toggle',()=>{s.helpOpen=help.open;if(help.open)s.helped=true;save();});
}
window.addEventListener('storage',event=>{if(event.key===key && event.newValue===null){data={tasks:{}};render();storageStatus.textContent='Genetic crosses work was cleared by the A-level progress reset in another tab.';}});
window.addEventListener('hashchange',()=>render(true));render();
})();
