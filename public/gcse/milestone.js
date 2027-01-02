/* GCSE Milestone: a timed test on one block of lessons. All questions are answered first; feedback comes at the end.
   Time allowed follows the GCSE papers: 75 minutes for 70 marks. Extra time is 25%, chosen when the countdown ends.
   Everything is kept on this device only. */
(function(){
"use strict";
var KEY="narajos-gcse-milestone-v1",PER_MARK=75*60/70,EXTRA=0.25;
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{};}catch(e){return {};}}
function create(ctx){
 var DATA=window.GcseMilestoneData||{},esc=ctx.esc,rich=ctx.rich,T=null,tick=null,endAt=0,store=load();
 function save(){try{localStorage.setItem(KEY,JSON.stringify(store));return true;}catch(e){return false;}}
 function $(s,r){return (r||document).querySelector(s);}
 function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
 function higher(){return ctx.getTier()!=="F";}
 function icon(){return '<svg class="ms-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M6 21V9a6 6 0 0 1 12 0v12z" fill="var(--ms-stone)" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M3 21h18M9.500 12h5M9.500 15.500h5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';}
 function shuffle(n){var a=[];for(var i=0;i<n;i++)a.push(i);for(i=n-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
 function clock(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+("0"+s%60).slice(-2);}
 function mins(s){var m=Math.round(s/60);return m+(m===1?" minute":" minutes");}
 function pm(p){return p.marks||1;}
 /* The questions for a set at the pupil's tier: a Higher-only question is replaced by its Foundation partner. */
 function questions(M,setId,H){var set=M.sets.filter(function(s){return s.id===setId;})[0]||M.sets[0];
  return set.q.map(function(q){return q.tier==="H"&&!H?q.f:q;}).filter(Boolean);}
 function qMarks(q){return q.parts.reduce(function(n,p){return n+pm(p);},0);}
 function total(qs){return qs.reduce(function(n,q){return n+qMarks(q);},0);}
 function nextSet(id){var M=DATA[id],done=(store.done&&store.done[id]||[]).map(function(d){return d.set;});
  for(var i=0;i<M.sets.length;i++)if(done.indexOf(M.sets[i].id)<0)return {id:M.sets[i].id,seen:false};
  var last=done[done.length-1],k=M.sets.map(function(s){return s.id;}).indexOf(last);
  return {id:M.sets[(k+1)%M.sets.length].id,seen:true};}

 /* ---------- Progress across Milestones (kept on this device) ---------- */
 var WEEK=7*24*3600*1000,SUBJECT={b:"Biology",c:"Chemistry",p:"Physics"};
 function day(t){return new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"long"});}
 function lastOf(id){return store.last&&store.last[id]||null;}
 function retestAt(id){var l=lastOf(id);return l?l.when+WEEK:0;}
 function todoOf(id){return store.todo&&store.todo[id]||[];}
 function todoLeft(id){return todoOf(id).filter(function(x){return !x.done;}).length;}
 function status(id){var c=store.cur&&store.cur.id===id,l=lastOf(id);
  if(c)return {k:"going",text:"In progress · "+clock(store.cur.left)+" left",go:"Carry on"};
  if(!l)return {k:"new",text:"Not started",go:"Start"};
  var due=Date.now()>=retestAt(id);
  return {k:due?"due":"done",text:"Last time: "+fmtMarks(l.score)+" out of "+l.total+" on "+day(l.when)+(due?" · Ready to take again":" · Take it again from "+day(retestAt(id))),go:due?"Take it again":"Open"};}
 function nextUp(skip){var ids=Object.keys(DATA),i;
  for(i=0;i<ids.length;i++)if(store.cur&&store.cur.id===ids[i])return {id:ids[i],why:"Carry on where you stopped."};
  for(i=0;i<ids.length;i++)if(ids[i]!==skip&&lastOf(ids[i])&&todoLeft(ids[i]))return {id:ids[i],why:"Finish your Do next list first.",feedback:true};
  for(i=0;i<ids.length;i++)if(ids[i]!==skip&&lastOf(ids[i])&&Date.now()>=retestAt(ids[i]))return {id:ids[i],why:"It is a week since you took this. Take it again to see what has stuck."};
  for(i=0;i<ids.length;i++)if(ids[i]!==skip&&!lastOf(ids[i]))return {id:ids[i],why:"You have not tried this one yet."};
  return null;}
 function todoHTML(id){var t=todoOf(id);if(!t.length)return "";
  return '<ul class="ms-todo" data-todo="'+id+'">'+t.map(function(x,i){return '<li><label><input type="checkbox" data-i="'+i+'"'+(x.done?" checked":"")+'> <span class="sr-only">Done: </span></label><a href="'+x.h+'">'+esc(x.l)+'</a></li>';}).join("")+'</ul>';}
 function wireTodo(){$$(".ms-todo input").forEach(function(b){b.addEventListener("change",function(){var id=b.closest(".ms-todo").dataset.todo;store.todo[id][+b.dataset.i].done=b.checked;save();});});}
 function overview(focus){var ids=Object.keys(DATA),up=nextUp(),h='<p class="crumb"><a href="#">← GCSE Science</a></p><h1 tabindex="-1" class="ms-h">'+icon()+'Milestones</h1><p class="lead">A Milestone is a timed test on one part of the course: 30 marks in 32 minutes. Then you get feedback and a short list of what to do next.</p>';
  if(up)h+='<section class="ms-up" aria-labelledby="ms-up-h"><h2 id="ms-up-h">Next for you</h2><p><a class="btn primary big" href="#milestone-'+up.id+(up.feedback?"-feedback":"")+'">'+esc(DATA[up.id].title)+'</a></p><p class="ms-how">'+up.why+'</p></section>';
  ["b","c","p"].forEach(function(sc){var mine=ids.filter(function(id){return id.charAt(0)===sc;});if(!mine.length)return;
   h+='<section aria-labelledby="ms-s-'+sc+'"><h2 id="ms-s-'+sc+'">'+SUBJECT[sc]+'</h2><ul class="ms-list">'+mine.map(function(id){var st=status(id);
    return '<li class="st-'+st.k+'"><a class="ms-name" href="#milestone-'+id+'">'+esc(DATA[id].title)+'</a><span class="ms-st">'+st.text+'</span>'+(lastOf(id)?'<a class="ms-fbl" href="#milestone-'+id+'-feedback">My feedback'+(todoLeft(id)?' · '+todoLeft(id)+' to do':'')+'</a>':'')+'<a class="ms-fbl ms-printl" href="#milestone-'+id+'-print">Print (for teachers)<span class="sr-only">: '+esc(DATA[id].title)+'</span></a></li>';}).join("")+'</ul></section>';});
  h+='<p class="ms-how">More Milestones are being written. Your marks stay on this device.</p>';
  ctx.render(h,focus);}

 /* ---------- Marking ---------- */
 function norm(v){return String(v==null?"":v).trim().toLowerCase().replace(/,/g,"").replace(/\s+/g," ");}
 function numOf(v){var m=/^-?\d+(?:\.\d+)?/.exec(norm(v).replace(/^\+/,""));return m?parseFloat(m[0]):NaN;}
 function slipOf(p,v){var s=p.slips&&p.slips[norm(v).replace(/[^\d.\-].*$/,"")];return s?(typeof s==="string"?{m:0,why:s}:s):null;}
 /* One typed answer: spaces are ignored; capitals matter only for formulae (cs). */
 function wnorm(p,v){var t=String(v==null?"":v).trim().replace(/[−–]/g,"-").replace(/\s+/g,"").replace(/[₀-₉]/g,function(c){return "₀₁₂₃₄₅₆₇₈₉".indexOf(c);});return p.cs?t:t.toLowerCase();}
 function wordSlip(p,v){for(var k in p.slips||{})if(wnorm(p,k)===wnorm(p,v))return p.slips[k];return "";}
 /* A typed word counts when it is spelt as an accepted answer. */
 function canon(p,g){if(p.a.indexOf(g)>-1)return g;for(var k in p.alt||{})if(p.alt[k].indexOf(g)>-1)return k;return g;}
 function near(a,b){if(Math.abs(a.length-b.length)>2)return false;var d=[],i,j;for(i=0;i<=a.length;i++){d[i]=[i];}for(j=1;j<=b.length;j++)d[0][j]=j;
  for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]>0&&d[a.length][b.length]<=2;}
 function markPart(p,v){
  if(p.t==="mcq")return v===p.a?pm(p):0;
  if(p.t==="multi")return (v||[]).filter(function(i){return p.a.indexOf(i)>-1;}).length*(pm(p)/p.a.length);
  if(p.t==="num"){if(Math.abs(numOf(v)-p.a)<=(p.tol||0))return pm(p);var sl=slipOf(p,v);return sl&&sl.m||0;}
  if(p.t==="word")return p.a.some(function(a){return wnorm(p,a)===wnorm(p,v);})?pm(p):0;
  if(p.t==="gap"){var got=(v||[]).map(norm),sw=p.swap||[],n=0,pair=sw.map(function(i){return p.a[i];}),seen=[];
   p.a.forEach(function(w,i){var g=canon(p,got[i]);if(sw.indexOf(i)<0){if(g===w)n++;}else if(pair.indexOf(g)>-1&&seen.indexOf(g)<0){seen.push(g);n++;}});
   return p.link?(n===p.a.length?pm(p):0):n*(pm(p)/p.a.length);}
  return 0;}
 function blank(p,v){if(p.t==="mcq")return typeof v!=="number";if(p.t==="multi")return !(v&&v.length);if(p.t==="num"||p.t==="word")return norm(v)==="";
  if(p.t==="gap")return !v||p.a.some(function(_,i){return !norm(v[i]);});return true;}
 function score(qs,ans){var n=0;qs.forEach(function(q){q.parts.forEach(function(p,i){n+=markPart(p,ans[q.id+"."+i]);});});return n;}
 function blanks(qs,ans){var n=0;qs.forEach(function(q){q.parts.forEach(function(p,i){if(blank(p,ans[q.id+"."+i]))n++;});});return n;}

 /* ---------- Figures ---------- */
 function curveY(c,x){if(c.kind==="peak"){var w=x<=c.p?c.w:c.w2;return c.max*Math.exp(-Math.pow(x-c.p,2)/(2*w*w));}return c.max*(1-Math.exp(-c.k*x));}
 function figure(f){if(!f)return "";
  if(f.type==="table")return '<div class="ms-tablewrap"><table class="ms-table"><thead><tr>'+f.head.map(function(h){return '<th scope="col">'+esc(h)+'</th>';}).join("")+'</tr></thead><tbody>'+f.rows.map(function(r){return '<tr>'+r.map(function(c,i){return i?'<td>'+esc(c)+'</td>':'<th scope="row">'+esc(c)+'</th>';}).join("")+'</tr>';}).join("")+'</tbody></table></div>';
  var X0=46,X1=306,Y0=176,Y1=18,xmax=f.xt?f.xt[f.xt.length-1]:100;
  function px(x){return X0+(X1-X0)*x/xmax;}function py(y){return Y0-(Y0-Y1)*y/100;}
  var s='<figure class="ms-fig"><svg viewBox="0 0 320 222" role="img" aria-label="'+esc(f.alt)+'"><path class="ms-axis" d="M'+X0+' '+Y1+'V'+Y0+'H'+X1+'"/>';
  (f.xt||[]).forEach(function(t){s+='<path class="ms-axis" d="M'+px(t)+' '+Y0+'v5"/><text class="ms-tick" x="'+px(t)+'" y="'+(Y0+17)+'" text-anchor="middle">'+t+'</text>';});
  f.curves.forEach(function(c){var d="";for(var i=0;i<=60;i++){var x=xmax*i/60;d+=(i?"L":"M")+px(x).toFixed(1)+" "+py(curveY(c,x)).toFixed(1);}
   s+='<path class="ms-line'+(c.dash?" dash":"")+'" d="'+d+'"/>';
   if(c.label)s+='<text class="ms-lab" x="'+(X1-2)+'" y="'+(py(curveY(c,xmax))-8)+'" text-anchor="end">'+esc(c.label)+'</text>';});
  (f.points||[]).forEach(function(p){var c=f.curves[p.c],x=px(p.x),y=py(curveY(c,p.x));
   s+='<circle class="ms-pt" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="4.500"/><text class="ms-ptl" x="'+(x+9).toFixed(1)+'" y="'+(y+17).toFixed(1)+'">'+esc(p.label)+'</text>';});
  s+='<text class="ms-axl" x="'+((X0+X1)/2)+'" y="'+(f.xt?214:198)+'" text-anchor="middle">'+esc(f.x)+'</text><text class="ms-axl" transform="translate(16 '+((Y0+Y1)/2)+') rotate(-90)" text-anchor="middle">'+esc(f.y)+'</text></svg></figure>';
  return s;}

 /* ---------- Start page ---------- */
 function start(id,focus){var M=DATA[id],H=higher(),set=nextSet(id),qs=questions(M,set.id,H),tot=total(qs),secs=Math.round(tot*PER_MARK/60)*60;
  var cur=store.cur&&store.cur.id===id?store.cur:null,last=store.last&&store.last[id];
  var h='<p class="crumb"><a href="#milestones">← All Milestones</a></p><h1 tabindex="-1" class="ms-h">'+icon()+'Milestone: '+esc(M.title)+'</h1>';
  if(cur){h+='<p class="lead">You have a Milestone in progress, with '+clock(cur.left)+' left'+(cur.phase==="x"?" of your extra time":"")+'.</p><p><button class="btn primary big" type="button" id="ms-go">Carry on</button></p><p><button class="btn" type="button" id="ms-new">Start again</button></p>';}
  else{h+='<ul class="ms-facts"><li><b>'+tot+' marks</b> · '+qs.length+' questions · '+(H?"Higher":"Foundation")+'</li><li><b>'+mins(secs)+'</b>, the same time for each mark as your GCSE papers</li><li>No hints. You see your marks and feedback at the end.</li><li>Extra time in exams? You can add it when the countdown ends.</li>'+(M.sheet?'<li>You can open the '+esc(M.sheet[0]).toLowerCase()+' at any time, as in the exam: '+sheetLink(M)+'</li>':'')+'</ul>'+
   (last&&Date.now()<retestAt(id)?'<p class="ms-note">You took this on '+day(last.when)+'. It is best to take it again from '+day(retestAt(id))+', after your Do next list.</p>':'')+
   (set.seen?'<p class="ms-note">You have seen these questions before. New sets are being written.</p>':'')+
   '<p><button class="btn primary big" type="button" id="ms-go">Start the countdown</button></p>';}
  if(last)h+='<section class="ms-last" aria-labelledby="ms-last-h"><h2 id="ms-last-h">Last time: '+fmtMarks(last.score)+' out of '+last.total+'</h2><p><a class="btn" href="#milestone-'+id+'-feedback">See my feedback</a></p></section>';
  ctx.render(h,focus);
  $("#ms-go").addEventListener("click",function(){if(!cur)begin(id,set.id,H,secs);run(id);});
  var nw=$("#ms-new");if(nw)nw.addEventListener("click",function(){store.cur=null;save();start(id);});}
 function begin(id,setId,H,secs){var M=DATA[id],order={};
  questions(M,setId,H).forEach(function(q){q.parts.forEach(function(p,i){if((p.t==="mcq"||p.t==="multi")&&!p.fixed)order[q.id+"."+i]=shuffle(p.opts.length);});});
  store.cur={id:id,set:setId,H:H,order:order,ans:{},i:0,left:secs,secs:secs,phase:"run",reg:null};save();}

 /* ---------- The test ---------- */
 function sheetLink(M){return M.sheet?'<a class="ms-sheet" href="'+M.sheet[1]+'" target="_blank" rel="noopener">'+esc(M.sheet[0])+'<span aria-hidden="true"> ↗</span><span class="sr-only"> (opens in a new tab)</span></a>':'';}
 /* A question may carry context before it: lines split by "\n". The last line is the question or instruction itself. */
 function qHTML(p){var L=String(p.q||"").split("\n"),last=L.pop();return L.map(function(x){return '<span class="ms-ctx">'+rich(esc(x))+'</span>';}).join("")+rich(esc(last));}
 function qOne(p){return String(p.q||"").replace(/\n/g," ");}
 function partHTML(q,p,i,c,review){var k=q.id+"."+i,v=c.ans[k],h="",ord=c.order[k]||p.opts&&p.opts.map(function(_,n){return n;});
  var label=qHTML(p)+' <span class="ms-marks">['+pm(p)+(pm(p)===1?" mark":" marks")+']</span>';
  if(p.t==="mcq"||p.t==="multi"){var multi=p.t==="multi";
   h+='<fieldset class="q ms-part" data-k="'+k+'"><legend>'+label+'</legend>'+(multi?'<p class="ms-how">Choose '+(p.pick===2?"two":p.pick)+'.</p>':'');
   ord.forEach(function(o){var on=multi?(v||[]).indexOf(o)>-1:v===o;
    h+='<label class="opt"><input type="'+(multi?"checkbox":"radio")+'" name="'+k+'" value="'+o+'"'+(on?" checked":"")+'><span class="otext">'+rich(esc(p.opts[o]))+'</span></label>';});
   return h+'</fieldset>';}
  if(p.t==="num")return '<div class="ms-part" data-k="'+k+'"><label class="ms-numl" for="in-'+k+'">'+label+'</label><p class="ms-numrow"><input class="ms-num" id="in-'+k+'" inputmode="decimal" autocomplete="off" value="'+esc(v||"")+'">'+(p.unit?' <span>'+esc(p.unit)+'</span>':'')+'</p></div>';
  if(p.t==="word")return '<div class="ms-part" data-k="'+k+'"><label class="ms-numl" for="in-'+k+'">'+label+'</label><p class="ms-numrow"><input class="ms-word" id="in-'+k+'" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" value="'+esc(v||"")+'">'+(p.unit?' <span>'+esc(p.unit)+'</span>':'')+'</p><p class="ms-how">'+esc(p.how||"Type your answer. Spelling counts.")+'</p></div>';
  if(p.t==="gap"){var text=p.text.split("\n").map(function(line){return '<span class="ms-eqline">'+esc(line).replace("→",p.arrow?'<span class="ms-arrow"><small>'+esc(p.arrow)+'</small>→</span>':"→").replace(/\[(\d)\]/g,function(_,g){
     return '<input class="ms-word gap" data-g="'+g+'" aria-label="Gap '+(+g+1)+'" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" value="'+esc(v&&v[g]||"")+'">';})+'</span>';}).join("");
   return '<div class="ms-part" data-k="'+k+'" role="group" aria-label="'+esc(qOne(p))+'"><p class="ms-q">'+label+'</p><p class="ms-gaptext">'+text+'</p><p class="ms-how">Type each word. Spelling counts.</p></div>';}
  return "";}
 function read(q,c){q.parts.forEach(function(p,i){var k=q.id+"."+i,box=$('[data-k="'+k+'"]');if(!box)return;
   if(p.t==="mcq"){var r=$("input:checked",box);if(r)c.ans[k]=+r.value;}
   if(p.t==="multi")c.ans[k]=$$("input:checked",box).map(function(x){return +x.value;});
   if(p.t==="num"||p.t==="word")c.ans[k]=$("input",box).value;
   if(p.t==="gap")c.ans[k]=$$("input",box).map(function(s){return s.value;});});}
 function stopClock(){if(tick){clearInterval(tick);tick=null;}}
 function run(id){var c=store.cur,M=DATA[id];if(!c||c.id!==id)return start(id);
  T={id:id,qs:questions(M,c.set,c.H)};document.body.dataset.view="lesson";
  if(c.phase==="over")return timeUp();
  stopClock();endAt=Date.now()+c.left*1000;tick=setInterval(function(){if(!store.cur)return stopClock();var c=store.cur,was=c.left;c.left=Math.max(0,Math.ceil((endAt-Date.now())/1000));
   var el=$("#ms-clock");if(el){el.textContent=clock(c.left);el.classList.toggle("low",c.left<=60);}
   if((was>300&&c.left<=300)||(was>60&&c.left<=60))ctx.say(mins(c.left)+" left.");
   if(c.left%5===0||was-c.left>1)save();
   if(c.left<=0){var q=T.qs[c.i];if($("#msf"))read(q,c);if(c.phase==="run")timeUp();else finish();}},1000);
  draw();}
 function draw(){var c=store.cur,qs=T.qs,q=qs[c.i],last=c.i===qs.length-1,tot=total(qs);
  var h='<div class="ltop ms-top"><button class="ms-pause" type="button" id="ms-pause">Pause</button>'+sheetLink(DATA[T.id])+'<span class="ms-clockwrap">'+(c.phase==="x"?"Extra time ":"Time left ")+'<span id="ms-clock" class="ms-clock" role="timer">'+clock(c.left)+'</span></span></div>'+
   '<p class="ms-count">Question '+(c.i+1)+' of '+qs.length+'</p><form id="msf" novalidate><h1 class="sr-only" tabindex="-1">Question '+(c.i+1)+'</h1>'+
   (q.stem?'<p class="ms-stem">'+rich(esc(q.stem))+'</p>':'')+figure(q.fig)+q.parts.map(function(p,i){return partHTML(q,p,i,c);}).join("")+
   '<div class="ms-nav">'+(c.i?'<button class="btn" type="button" id="ms-back">Back</button>':'<span></span>')+'<button class="btn primary" type="submit">'+(last?"Finish":"Next")+'</button></div></form>'+
   '<nav class="ms-map" aria-label="All questions">'+qs.map(function(x,n){var done=!x.parts.some(function(p,i){return blank(p,c.ans[x.id+"."+i]);});
    return '<button type="button" data-n="'+n+'"'+(n===c.i?' aria-current="true"':'')+' class="'+(done?"done":"")+'" aria-label="Question '+(n+1)+(done?", answered":", not answered")+'">'+(n+1)+'</button>';}).join("")+'</nav><p class="ms-how">'+tot+' marks in total. You can go back and change any answer.</p><div id="ms-panel"></div>';
  ctx.render(h);
  function go(n){read(q,c);c.i=n;save();draw();}
  $("#msf").addEventListener("change",function(e){var b=e.target.closest(".ms-part");if(b){var p=q.parts[+b.dataset.k.split(".")[1]];
    if(p.t==="multi"&&$$("input:checked",b).length>p.pick){e.target.checked=false;ctx.say("Choose "+p.pick+" only.");}}read(q,c);save();});
  $("#msf").addEventListener("submit",function(e){e.preventDefault();read(q,c);save();if(!last)return go(c.i+1);
   var n=blanks(qs,c.ans);if(!n)return finish();
   panel('<h2>'+n+(n===1?" answer is":" answers are")+' blank</h2><p>Blank answers score no marks.</p><p><button class="btn" type="button" id="ms-stay">Go back</button> <button class="btn primary" type="button" id="ms-end">Finish anyway</button></p>');
   $("#ms-stay").addEventListener("click",function(){var f=0;qs.some(function(x,n){if(x.parts.some(function(p,i){return blank(p,c.ans[x.id+"."+i]);})){f=n;return true;}});go(f);});
   $("#ms-end").addEventListener("click",finish);});
  $("#ms-pause").addEventListener("click",function(){var id=T.id;pause();document.body.dataset.view="page";start(id);});
  var b=$("#ms-back");if(b)b.addEventListener("click",function(){go(c.i-1);});
  $$(".ms-map button").forEach(function(x){x.addEventListener("click",function(){go(+x.dataset.n);});});}
 function panel(h){var p=$("#ms-panel");p.innerHTML='<section class="ms-panel" role="alertdialog" aria-labelledby="ms-panel-h" tabindex="-1">'+h.replace("<h2>",'<h2 id="ms-panel-h">')+'</section>';p.firstChild.focus();p.firstChild.scrollIntoView({block:"center"});}
 function timeUp(){var c=store.cur;stopClock();c.phase="over";c.left=0;if(c.reg==null)c.reg=score(T.qs,c.ans);save();
  var extra=Math.round(c.secs*EXTRA/60)*60;draw();$("#msf").inert=true;$$(".ms-map button").forEach(function(b){b.disabled=true;});
  panel('<h2>Time is up</h2><p>Do you have extra time in your exams?</p><p><button class="btn" type="button" id="ms-extra">Yes: add 25% ('+mins(extra)+')</button></p><p><button class="btn primary" type="button" id="ms-end">No: finish and see my marks</button></p>');
  ctx.say("Time is up.");
  $("#ms-extra").addEventListener("click",function(){c.phase="x";c.left=extra;save();run(c.id);});
  $("#ms-end").addEventListener("click",finish);}
 function finish(){var c=store.cur;if(!c)return;stopClock();var qs=T.qs,sc=score(qs,c.ans);
  var res={set:c.set,H:c.H,order:c.order,ans:c.ans,score:sc,reg:c.reg==null?sc:c.reg,usedExtra:c.reg!=null&&c.phase!=="over",total:total(qs),when:Date.now()};
  store.last=store.last||{};store.last[c.id]=res;store.done=store.done||{};(store.done[c.id]=store.done[c.id]||[]).push({set:c.set,score:sc,total:res.total,when:res.when});
  var id=c.id,M=DATA[id],byL={};qs.forEach(function(q){q.parts.forEach(function(p,i){var L=byL[q.l]=byL[q.l]||{got:0,of:0};L.got+=markPart(p,c.ans[q.id+"."+i]);L.of+=pm(p);});});
  store.todo=store.todo||{};store.todo[id]=M.lessons.filter(function(l){return byL[l[0]]&&byL[l[0]].got/byL[l[0]].of<0.8;}).map(function(l){var pc=byL[l[0]].got/byL[l[0]].of;return {pc:pc,l:(pc>=0.4?"Revise: ":"Learn again: ")+l[1],h:pc>=0.4?"#lesson-"+M.topic+"-"+l[0]:"#subtopic-"+M.topic+"-"+l[0]+"?route=learn",done:false};}).sort(function(a,b){return a.pc-b.pc;}).slice(0,3);
  store.cur=null;save();T=null;document.body.dataset.view="page";
  if(location.hash==="#milestone-"+id+"-feedback")feedback(id);else location.hash="#milestone-"+id+"-feedback";}

 /* ---------- Feedback ---------- */
 function fmtMarks(n){return Math.round(n*10)/10;}
 var SKILL={calc:"calculations",graph:"reading graphs",practical:"practical work",recall:"recalling facts",apply:"new contexts"};
 function reviewPart(q,p,i,r){var k=q.id+"."+i,v=r.ans[k],got=markPart(p,v),full=got===pm(p),isBlank=blank(p,v),h='<div class="ms-rev '+(full?"good":"bad")+'">';
  h+='<p class="ms-revq">'+qHTML(p)+' <span class="ms-marks">'+fmtMarks(got)+' / '+pm(p)+'</span></p>';
  function line(cls,lab,t){return '<p class="ms-ans '+cls+'"><b>'+lab+'</b> '+t+'</p>';}
  if(p.t==="mcq"){if(full)h+=line("right","✓ Your answer:",rich(esc(p.opts[p.a])));
   else h+=(isBlank?line("wrong","✗","No answer"):line("wrong","✗ Your answer:",rich(esc(p.opts[v])))+(p.fb&&p.fb[v]?'<p class="ms-why">'+rich(esc(p.fb[v]))+'</p>':''))+line("right","✓ Correct:",rich(esc(p.opts[p.a])));}
  if(p.t==="multi"){(v||[]).forEach(function(o){var ok=p.a.indexOf(o)>-1;h+=line(ok?"right":"wrong",ok?"✓ Your answer:":"✗ Your answer:",rich(esc(p.opts[o])))+(!ok&&p.fb[o]?'<p class="ms-why">'+rich(esc(p.fb[o]))+'</p>':'');});
   if(isBlank)h+=line("wrong","✗","No answer");
   p.a.filter(function(o){return (v||[]).indexOf(o)<0;}).forEach(function(o){h+=line("right","✓ Also correct:",rich(esc(p.opts[o])));});}
  function spell(g,want){g=norm(g);return want.some(function(w){return near(g,w);})?'<p class="ms-why">Check your spelling. You typed “'+esc(g)+'”.</p>':'';}
  if(p.t==="num"){var slip=slipOf(p,v);
   if(full)h+=line("right","✓ Your answer:",esc(v));else h+=line("wrong",isBlank?"✗":"✗ Your answer:",isBlank?"No answer":esc(v))+(slip?'<p class="ms-why">'+esc(slip.why)+'</p>':'')+line("right","✓ Working:",esc(p.work));}
  if(p.t==="word"){var ws=isBlank?"":wordSlip(p,v),caps=!isBlank&&!ws&&p.cs&&p.a.some(function(a){return a.toLowerCase()===wnorm(p,v).toLowerCase();});
   if(full)h+=line("right","✓ Your answer:",esc(v));
   else h+=line("wrong",isBlank?"✗":"✗ Your answer:",isBlank?"No answer":esc(v))+(ws?'<p class="ms-why">'+rich(esc(ws))+'</p>':caps?'<p class="ms-why">Check your capital letters. A symbol starts with one capital letter.</p>':isBlank||p.cs?"":spell(v,p.a))+line("right","✓ Correct:",rich(esc(p.a[0].replace(/([A-Za-z])(\d)/g,"$1_$2").replace(/([A-Za-z])([+-])$/,"$1^$2"))))+'<p class="ms-why">'+rich(esc(p.why))+'</p>';}
  if(p.t==="gap"){var g=(v||[]).map(norm),sw=p.swap||[],pair=sw.map(function(n){return p.a[n];}),used=[],sp="";
   var filled=esc(p.text).replace(/\n/g," ").replace(/\[(\d)\]/g,function(_,n){n=+n;var c=canon(p,g[n]||""),ok=sw.indexOf(n)<0?c===p.a[n]:pair.indexOf(c)>-1&&used.indexOf(c)<0;if(ok&&sw.indexOf(n)>-1)used.push(c);
    if(!ok&&g[n])sp=sp||spell(g[n],sw.indexOf(n)<0?[p.a[n]]:pair);return '<span class="ms-fill '+(ok?"right":"wrong")+'">'+(ok?"✓ ":"✗ ")+esc(g[n]||"blank")+'</span>';});
   h+='<p class="ms-ans">'+filled+'</p>'+(full?'':sp+line("right","✓ Correct:",esc(p.text.replace(/\n/g," ").replace(/\[(\d)\]/g,function(_,n){return p.a[n];})))+'<p class="ms-why">'+esc(p.why)+(p.link?" Both words must be right for the mark.":"")+'</p>');}
  return h+'</div>';}
 function feedback(id,focus){var M=DATA[id],r=store.last&&store.last[id];if(!r)return start(id,focus);
  var qs=questions(M,r.set,r.H),byL={},bySkill={},wrongQ=[];
  qs.forEach(function(q){var lost=false;q.parts.forEach(function(p,i){var got=markPart(p,r.ans[q.id+"."+i]);
    var L=byL[q.l]=byL[q.l]||{got:0,of:0};L.got+=got;L.of+=pm(p);var S=bySkill[p.skill]=bySkill[p.skill]||{got:0,of:0};S.got+=got;S.of+=pm(p);if(got<pm(p))lost=true;});if(lost)wrongQ.push(q);});
  var h='<p class="crumb"><a href="#milestones">← All Milestones</a></p><h1 tabindex="-1" class="ms-h">'+icon()+'Milestone: '+esc(M.title)+'</h1>'+
   '<p class="ms-score"><b>'+fmtMarks(r.score)+'</b> out of '+r.total+'</p>';
  if(r.usedExtra)h+='<p class="ms-time">In the normal time: <b>'+fmtMarks(r.reg)+'</b> · With 25% extra time: <b>'+fmtMarks(r.score)+'</b></p>';
  else h+='<p class="ms-time">All in the normal time.</p>';
  var rows=M.lessons.filter(function(l){return byL[l[0]];}).map(function(l){var L=byL[l[0]],pc=L.got/L.of;return {id:l[0],name:l[1],L:L,pc:pc,band:pc>=0.8?2:pc>=0.4?1:0};});
  h+='<section aria-labelledby="ms-les"><h2 id="ms-les">Your marks by lesson</h2><ul class="ms-lessons">'+rows.map(function(x){
   var learn='#subtopic-'+M.topic+'-'+x.id+'?route=learn',rev='#lesson-'+M.topic+'-'+x.id;
   return '<li class="band'+x.band+'"><span class="ms-ln">'+esc(x.name)+'</span><span class="ms-lm">'+fmtMarks(x.L.got)+' / '+x.L.of+'</span><span class="ms-lnext">'+
    (x.band===2?'✓ Secure for now':x.band===1?'<a href="'+rev+'">Revise this lesson</a>':'<a href="'+learn+'">Learn it again, with the video</a>, then <a href="'+rev+'">Revise</a>')+'</span></li>';}).join("")+'</ul></section>';
  var weak=Object.keys(bySkill).filter(function(s){var S=bySkill[s];return S.of-S.got>=2&&S.got/S.of<=0.5;}).sort(function(a,b){return (bySkill[b].of-bySkill[b].got)-(bySkill[a].of-bySkill[a].got);}).slice(0,2);
  if(weak.length)h+='<p class="ms-pattern"><b>A pattern:</b> you lost most marks on '+weak.map(function(s){var S=bySkill[s];return SKILL[s]+' ('+fmtMarks(S.got)+' of '+S.of+')';}).join(" and ")+'.'+(weak.indexOf("calc")>-1?' <a href="#practice">Skills practice</a> will help.':'')+'</p>';
  var nx=nextUp(id),again='Take this Milestone again from <b>'+day(retestAt(id))+'</b>, with <a href="#milestone-'+id+'">'+(M.sets.length>1?"new questions":"the same questions for now")+'</a>.';
  h+='<section class="ms-do" aria-labelledby="ms-do-h"><h2 id="ms-do-h">Do next</h2>'+(todoOf(id).length?'<p class="ms-how">Tick each one when you have done it.</p>'+todoHTML(id)+'<p>'+again+'</p>':'<p>Every lesson is secure for now. '+again+'</p>')+
   (nx&&!nx.feedback?'<p>Next Milestone: <a href="#milestone-'+nx.id+'">'+esc(DATA[nx.id].title)+'</a></p>':'')+'</section>';
  if(r.score/r.total>=0.8&&M.stretch)h+='<section class="ms-stretch" aria-labelledby="ms-st-h"><h2 id="ms-st-h">Ready for harder questions</h2><p>You know this content well. A Milestone mostly checks what you know. The exam also asks you to use it in situations you have not seen.</p><ul>'+M.stretch.map(function(x){return '<li><a href="'+x[0]+'">'+esc(x[1])+'</a>: '+esc(x[2])+'</li>';}).join("")+'</ul></section>';
  h+='<section aria-labelledby="ms-go-h"><h2 id="ms-go-h">'+(wrongQ.length?"Go over these ("+wrongQ.length+")":"Every answer was right")+'</h2>'+wrongQ.map(function(q){return qReview(q,r,qs);}).join("")+'</section>';
  var right=qs.filter(function(q){return wrongQ.indexOf(q)<0;});
  if(right.length&&wrongQ.length)h+='<details class="ms-right"><summary>The '+right.length+' you got right</summary>'+right.map(function(q){return qReview(q,r,qs);}).join("")+'</details>';
  ctx.render(h,focus);wireTodo();}
 function qReview(q,r,qs){return '<article class="ms-qrev"><h3>Question '+(qs.indexOf(q)+1)+'</h3>'+(q.stem?'<p class="ms-stem">'+rich(esc(q.stem))+'</p>':'')+figure(q.fig)+q.parts.map(function(p,i){return reviewPart(q,p,i,r);}).join("")+'<p class="ms-tip"><b>Next time:</b> '+esc(q.tip)+'</p></article>';}

 /* ---------- Print: a paper and its mark scheme, made from the same questions as the online test ---------- */
 /* Online the choices are shuffled each time. On paper each question has one fixed shuffle, shared with the mark scheme. */
 function paperOrder(p,key){var a=p.opts.map(function(_,n){return n;});if(p.fixed)return a;
  var h=2166136261;for(var i=0;i<key.length;i++)h=Math.imul(h^key.charCodeAt(i),16777619)>>>0;
  for(i=a.length-1;i>0;i--){h=(Math.imul(h,1664525)+1013904223)>>>0;var j=(h>>>16)%(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
 function mk(n){return '<span class="ms-pm">['+n+(n===1?" mark":" marks")+']</span>';}
 function formula(a){return rich(esc(a.replace(/([A-Za-z])(\d)/g,"$1_$2").replace(/([A-Za-z])([+-])$/,"$1^$2")));}
 var NUM=["no","one","two","three","four"];
 var LET="abcdefgh";
 /* An answer line. A short answer gets a shorter line, so a line never runs far past what is written on it. */
 function rule(a){return '<span class="ms-blank'+(a!=null&&String(a).length<=5?" short":"")+'"></span>';}
 function paperPart(q,p,i,n){var L=String(p.q||"").split("\n"),last=L.pop();
  var h='<div class="ms-pp">'+(q.parts.length>1?'<b class="ms-pn">'+n+'.'+(i+1)+'</b>':'')+L.map(function(x){return '<p class="ms-pctx">'+rich(esc(x))+'</p>';}).join("")+'<p class="ms-pq"><span>'+rich(esc(last))+'</span>'+mk(pm(p))+'</p>';
  if(p.t==="mcq"||p.t==="multi")h+='<div class="ms-tick"><p class="ms-pi">Tick (✓) <b>'+(p.t==="multi"?NUM[p.pick]+" boxes":"one box")+'</b>.</p><ul class="ms-po">'+paperOrder(p,q.id+"."+i).map(function(o,j){return '<li><b class="ms-ol">'+LET[j]+'</b><span class="ms-box"></span><span class="ms-ot">'+rich(esc(p.opts[o]))+'</span></li>';}).join("")+'</ul></div>';
  if(p.t==="num")h+='<div class="ms-work'+(pm(p)>1?"":" small")+'"></div><p class="ms-ansline">Answer = '+rule()+(p.unit?" "+esc(p.unit):"")+'</p>';
  if(p.t==="word")h+='<p class="ms-ansline">'+rule()+(p.unit?" "+esc(p.unit):"")+'</p>';
  if(p.t==="gap")h+='<p class="ms-gl'+(p.text.indexOf("→")>-1?" ms-eq":"")+'">'+esc(p.text.replace(/\n/g," ")).replace(/\[(\d)\]/g,function(_,g){return rule(p.a[g]);})+'</p>';
  return h+'</div>';}
 /* One line for each thing that earns marks, with its marks beside it. */
 function schemePart(p,key){var lines=[],notes=[];
  function line(h,m){lines.push('<div class="ms-kline"><span class="ms-kans">'+h+'</span><span class="ms-km">'+fmtMarks(m)+'</span></div>');}
  if(p.t==="mcq"||p.t==="multi"){var ord=paperOrder(p,key),each=p.t==="mcq"?pm(p):pm(p)/p.a.length;
   (p.t==="mcq"?[p.a]:p.a).map(function(o){return ord.indexOf(o);}).sort().forEach(function(n){line('<b>'+LET[n]+'</b> '+rich(esc(p.opts[ord[n]])),each);});}
  if(p.t==="num"){line(esc(String(p.a))+(p.unit?" "+esc(p.unit):""),pm(p));var part=false;
   Object.keys(p.slips||{}).forEach(function(k){var sl=p.slips[k];if(sl&&sl.m){part=true;line("or "+esc(k)+" (part marks)",sl.m);}});
   if(p.tol)notes.push("Accept ± "+p.tol+".");if(pm(p)>1&&!part)notes.push((pm(p)===2?"Both":"All "+pm(p))+" marks are for the answer.");}
  if(p.t==="word"){line(p.a.filter(function(x){return !/[A-Za-z]1[+-]/.test(x);}).map(formula).join(" / "),pm(p));if(p.cs)notes.push("Capital letters must be correct.");}
  if(p.t==="gap"){var words=p.a.map(function(w){return [w].concat(p.alt&&p.alt[w]||[]).map(esc).join(" / ");});
   if(p.link)line(words.join(" <i>and</i> ")+(words.length>1?" (both needed)":""),pm(p));else words.forEach(function(w){line(w,pm(p)/p.a.length);});
   if(p.swap)notes.push("Gaps "+p.swap.map(function(n){return n+1;}).join(" and ")+" in either order.");}
  return lines.join("")+(notes.length?'<span class="ms-note2">'+notes.join(" ")+'</span>':'');}
 function paperHTML(id,setId,H,scheme){var M=DATA[id],qs=questions(M,setId,H),tot=total(qs),secs=Math.round(tot*PER_MARK/60)*60,extra=Math.round(secs*EXTRA/60)*60;
  var title="Milestone test: "+esc(M.title),sub="AQA GCSE Combined Science: "+SUBJECT[id.charAt(0)]+" · Set "+setId+" · "+(H?"Higher":"Foundation")+" tier";
  var h='<h2 class="ms-ptitle">'+title+(scheme?": mark scheme":"")+'</h2><p class="ms-psub">'+sub+'</p>';
  if(scheme){h+='<p class="ms-rules">Spelling must be correct. No mark if more boxes are ticked than asked for. Letters are the boxes on the paper. The number on the right of each line is the marks it earns.</p><div class="ms-key">'+qs.map(function(q,n){return '<section class="ms-kq">'+q.parts.map(function(p,i){return '<div class="ms-kp"><b class="ms-kn">'+(n+1)+(q.parts.length>1?"."+(i+1):"")+'</b><div class="ms-kb">'+schemePart(p,q.id+"."+i)+'</div></div>';}).join("")+'</section>';}).join("")+'</div>';
   return h+'<p class="ms-end">Total: '+tot+' marks</p>';}
  h+='<p class="ms-name2"><span>Name</span><span class="ms-blank ms-grow"></span><span>Class</span><span class="ms-blank ms-cls"></span><span>Date</span><span class="ms-blank ms-date"></span></p><ul class="ms-pfacts"><li><b>'+tot+' marks</b>. Time: <b>'+mins(secs)+'</b> ('+mins(secs+extra)+' with 25% extra time).</li>'+(M.sheet?'<li>You may use the '+esc(M.sheet[0]).toLowerCase()+'.</li>':'')+'</ul>';
  return h+qs.map(function(q,n){return '<section class="ms-pqn'+(q.parts.length>1&&!q.stem&&!q.fig?" ms-nohead":"")+'"><h3>'+(n+1)+'</h3><div>'+(q.stem?'<p class="ms-stem">'+rich(esc(q.stem))+'</p>':'')+figure(q.fig)+q.parts.map(function(p,i){return paperPart(q,p,i,n+1);}).join("")+'</div></section>';}).join("")+'<p class="ms-end">Total: <span class="ms-blank short"></span> / '+tot+'</p>';}
 function printPage(id,focus){var M=DATA[id],set=M.sets[0].id,H=higher(),scheme=false;
  function pick(name,lab,items,val){return '<fieldset class="ms-pick"><legend>'+lab+'</legend>'+items.map(function(x){return '<label><input type="radio" name="'+name+'" value="'+x[0]+'"'+(x[0]===val?" checked":"")+'> '+x[1]+'</label>';}).join("")+'</fieldset>';}
  ctx.render('<div class="ms-noprint"><p class="crumb"><a href="#milestones">← All Milestones</a></p><h1 tabindex="-1" class="ms-h">'+icon()+'Print: '+esc(M.title)+'</h1><p class="ms-how">For teachers. The same questions and marking as the online test.</p>'+
   pick("ms-set","Set",M.sets.map(function(x){return [x.id,"Set "+x.id];}),set)+pick("ms-tier","Tier",[["H","Higher"],["F","Foundation"]],H?"H":"F")+pick("ms-doc","Document",[["p","Question paper"],["m","Mark scheme"]],"p")+
   '<p><button type="button" class="btn primary big" id="ms-print">Print or save as PDF</button></p></div><div class="ms-paper" id="ms-paper"></div>',focus);
  document.body.classList.add("ms-printing");
  function draw(){$("#ms-paper").innerHTML=paperHTML(id,set,H,scheme);}
  $$(".ms-pick input").forEach(function(x){x.addEventListener("change",function(){if(x.name==="ms-set")set=x.value;else if(x.name==="ms-tier")H=x.value==="H";else scheme=x.value==="m";draw();});});
  $("#ms-print").addEventListener("click",function(){var t=document.title;document.title=M.title+" Set "+set+" "+(H?"Higher":"Foundation")+(scheme?" mark scheme":" paper");window.print();document.title=t;});
  draw();}

 /* ---------- Hooks for the course page ---------- */
 function route(h,focus){if(h==="milestones"){pause();document.body.dataset.sci="";document.body.dataset.view="page";overview(focus);return true;}
  var m=/^milestone-([bcp]\d+-[a-z0-9]+?)(-feedback|-print)?$/.exec(h);if(!m||!DATA[m[1]])return false;
  pause();document.body.dataset.sci=m[1].charAt(0);document.body.dataset.view="page";
  if(m[2]==="-print")printPage(m[1],focus);else if(m[2])feedback(m[1],focus);else start(m[1],focus);return true;}
 function pause(){if(tick&&store.cur&&T){var q=T.qs[store.cur.i];if($("#msf"))read(q,store.cur);save();}stopClock();T=null;document.body.classList.remove("ms-printing");}
 function topicLinks(t){var ids=Object.keys(DATA).filter(function(id){return DATA[id].topic===t;});if(!ids.length)return "";
  return '<nav class="ms-links" aria-label="Milestones">'+ids.map(function(id){return '<a class="btn" href="#milestone-'+id+'">'+icon()+'Milestone: '+esc(DATA[id].title)+'</a>';}).join("")+'</nav>';}
 function homeLink(){var ids=Object.keys(DATA),n=ids.filter(function(id){return lastOf(id)&&(todoLeft(id)||Date.now()>=retestAt(id));}).length;
  return '<a href="#milestones">Milestones'+(n?' <span class="ms-badge">'+n+'</span><span class="sr-only"> with something to do</span>':'')+'</a>';}
 return {homeLink:homeLink,route:route,leave:pause,isActive:function(){return !!tick;},topicLinks:topicLinks,_mark:markPart,_data:DATA,_perMark:PER_MARK};
}
window.GcseMilestone={create:create};
})();
