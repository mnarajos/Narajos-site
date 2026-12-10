/* Human Biology key-term rounds: Untimed, Timed, Reverse and Quick 2 minutes.
   One clue, one word. Typed answers are marked automatically; Reverse is self-marked.
   Progress is kept in this browser only. */
(function(){
"use strict";
var DATA=window.KeystoneHumanKeyTermData,Review=window.KeystoneReview;
if(!DATA||!Review)return;
var review=Review.open("ocr-human-biology-keyterms");
var KEY="narajos-human-keyterms-v1";
var LEVELS=[{n:"Easy",s:150},{n:"Medium",s:120},{n:"Hard",s:90},{n:"Harder",s:60},{n:"Hardest",s:30}];
var UNITS={f170:{name:"F170",back:"flashcards"},f171:{name:"F171",back:"flashcards/f171"}};
var MODES=[["u","Untimed","Cards you miss or pass come back at the end, until you have them all."],
 ["t","Timed","Ten clues against the clock. Aim for 80% or more, then try a faster level."],
 ["r","Reverse","See the key word and recall its meaning, then reveal and mark yourself."]];
var decks=DATA.map(function(d){return {unit:d[0],id:d[1],title:d[2],cards:d[3].map(function(c,i){return {id:"kt-"+d[0]+"-"+d[1]+"-"+(i+1),q:c[0],a:c[1],alt:c[2]||[],diff:typeof c[3]==="number"?c[3]:3,deck:d[1]};})};});
var main=document.getElementById("main"),draw=null,timer=null,run=0,S=load();
function load(){var s={};try{s=JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(_){}
 s.mode=/^[utr]$/.test(s.mode)?s.mode:"u";s.sel=s.sel&&typeof s.sel==="object"?s.sel:{};
 var t=s.tf&&typeof s.tf==="object"?s.tf:{};s.tf={skill:typeof t.skill==="number"?t.skill:2,lv:+t.lv||0,recent:Array.isArray(t.recent)?t.recent:[],best:t.best&&typeof t.best==="object"?t.best:{}};return s;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(_){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(x){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x];});}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),v=a[i];a[i]=a[j];a[j]=v;}return a;}
function secs(s){var m=Math.floor(s/60),r=s%60;return m?m+" min"+(r?" "+r+" s":""):s+" s";}
function unitDecks(u){return decks.filter(function(d){return d.unit===u;});}
function selected(u){var ok=unitDecks(u).map(function(d){return d.id;}),s=(S.sel[u]||[]).filter(function(k){return ok.indexOf(k)>=0;});return s.length?s:ok;}
function poolFor(u,ids){var out=[];unitDecks(u).forEach(function(d){if(ids.indexOf(d.id)>=0)out=out.concat(d.cards);});
 var seen={};return out.filter(function(c){var k=c.q+"|"+c.a;if(seen[k])return false;seen[k]=1;return true;});}
function lev(a,b){var m=a.length,n=b.length,p=[],i,j;for(j=0;j<=n;j++)p[j]=j;for(i=1;i<=m;i++){var prev=p[0];p[0]=i;for(j=1;j<=n;j++){var t=p[j];p[j]=Math.min(p[j]+1,p[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=t;}}return p[n];}
/* "ok" = accepted answer; "near" = one slip in a long word (spelling); false = wrong */
function check(v,c){if(review.matches(v,c.a,c.alt))return "ok";var n=review.normal(v);if(n.length<6||/\d/.test(n))return false;
 return [c.a].concat(c.alt).some(function(x){var y=review.normal(x);return y.length>=6&&Math.abs(y.length-n.length)<=1&&lev(n,y)<=1;})?"near":false;}
function stop(){if(timer){clearInterval(timer);timer=null;}run++;}
function show(html){stop();draw(html);}
function crumbBtn(id,label){return '<p class="crumb"><button type="button" class="kt-link" id="'+id+'">'+esc(label)+'</button></p>';}
function chooser(){return '<div class="k-wrap"><p class="crumb"><a href="#flashcards">← Flashcards</a></p><div class="k-compact-hero"><div class="eyebrow">Active recall</div><h1>Key-term rounds</h1><p>One clue, one word. Play untimed, against the clock, or in reverse.</p></div><div class="grid">'+
 Object.keys(UNITS).map(function(u){var n=unitDecks(u).reduce(function(t,d){return t+d.cards.length;},0);return '<div class="paper area-card"><span class="number">'+UNITS[u].name+'</span><h3>'+UNITS[u].name+' key terms</h3><p>'+n+' clue cards in '+unitDecks(u).length+' decks</p><div class="area-actions"><a class="button primary" href="#keyterms/'+u+'">Choose decks</a></div></div>';}).join("")+'</div></div>';}
function hub(u){stop();var ds=unitDecks(u),sel=selected(u),mode=S.mode,tf=S.tf;
 var h='<div class="k-wrap"><p class="crumb"><a href="#keyterms">← Key-term rounds</a></p><div class="k-compact-hero"><div class="eyebrow">'+UNITS[u].name+' · Active recall</div><h1>'+UNITS[u].name+' key terms</h1><p>Read the clue and type the word. Not every spec section has a deck yet.</p></div>'+
 '<section class="paper kt-quick"><h2>Quick 2 minutes</h2><p>Ten words from the decks ticked below, against a 2 minute clock.</p><button type="button" class="button primary" id="ktq">Start Quick 2 minutes</button></section>'+
 '<fieldset class="kt-fs"><legend>How to play</legend><div class="kt-seg">'+MODES.map(function(m){return '<label><input type="radio" name="ktm" value="'+m[0]+'"'+(m[0]===mode?" checked":"")+'><span>'+m[1]+'</span></label>';}).join("")+'</div><p class="small" id="ktd"></p></fieldset>'+
 '<fieldset class="kt-fs"><legend>Decks to include</legend><p class="small"><button type="button" class="kt-link" id="ktall">Tick all</button> · <button type="button" class="kt-link" id="ktnone">Untick all</button></p>'+
 ds.map(function(d){return '<label class="kt-opt"><input type="checkbox" name="ktd" value="'+esc(d.id)+'"'+(sel.indexOf(d.id)>=0?" checked":"")+'><span>'+esc(d.id)+' · '+esc(d.title)+' <span class="small">('+d.cards.length+')</span></span></label>';}).join("")+'</fieldset>'+
 '<p id="ktmsg" class="small" aria-live="polite"></p><div class="action-row" id="ktgo"></div></div>';
 draw(h);
 function chosen(){return Array.prototype.map.call(main.querySelectorAll("input[name=ktd]:checked"),function(x){return x.value;});}
 function keep(){S.sel[u]=chosen();save();}
 function paint(){var m=main.querySelector("input[name=ktm]:checked").value,go=document.getElementById("ktgo");S.mode=m;save();main.querySelector("#ktd").textContent=MODES.filter(function(x){return x[0]===m;})[0][2];document.getElementById("ktmsg").textContent="";
  if(m==="t"){go.innerHTML=LEVELS.map(function(L,i){var b=tf.best[i];return '<button type="button" class="button'+(i===tf.lv?" primary":" secondary")+'" data-l="'+i+'">'+L.n+': 10 words in '+secs(L.s)+(b!==undefined?" · best "+b+"%":"")+'</button>';}).join("");
   Array.prototype.forEach.call(go.querySelectorAll("button"),function(b){b.onclick=function(){var ids=chosen();if(!ids.length)return warn();keep();timed(u,ids,+b.dataset.l);};});return;}
  var n=poolFor(u,chosen()).length;go.innerHTML='<button type="button" class="button primary" id="ktstart">Start'+(n?" ("+n+" cards)":"")+'</button>';
  document.getElementById("ktstart").onclick=function(){var ids=chosen();if(!ids.length)return warn();keep();(m==="r"?reverse:untimed)(u,ids);};}
 function warn(){document.getElementById("ktmsg").textContent="Tick at least one deck.";}
 Array.prototype.forEach.call(main.querySelectorAll("input[name=ktm]"),function(x){x.onchange=paint;});
 Array.prototype.forEach.call(main.querySelectorAll("input[name=ktd]"),function(x){x.onchange=function(){keep();paint();};});
 document.getElementById("ktall").onclick=function(){main.querySelectorAll("input[name=ktd]").forEach(function(x){x.checked=true;});keep();paint();};
 document.getElementById("ktnone").onclick=function(){main.querySelectorAll("input[name=ktd]").forEach(function(x){x.checked=false;});keep();paint();};
 document.getElementById("ktq").onclick=function(){var ids=chosen();if(!ids.length)return warn();keep();timed(u,ids,1);};
 paint();}
function countdown(label,go,back){stop();var me=run,n=3;
 draw('<div class="k-wrap kt-count"><p class="crumb"><button type="button" class="kt-link" id="ktx">✕ Leave</button></p><p class="small" id="ktcl">'+esc(label)+'</p><div class="kt-big" id="ktn" aria-live="polite">'+n+'</div></div>');
 document.getElementById("ktx").onclick=back;
 timer=setInterval(function(){if(me!==run)return;n--;if(n<=0){clearInterval(timer);timer=null;go();return;}document.getElementById("ktn").textContent=n;},800);}
function rec(c,ok){review.mark(c.id,ok);}
/* ---------- Untimed: misses and passes come back at the end ---------- */
function untimed(u,ids){var all=shuffle(poolFor(u,ids));if(!all.length)return hub(u);var back=function(){hub(u);};
 countdown("Untimed · "+all.length+" cards",function(){var q=all.slice(),done=0,first={},got=0,me=run;
  function card(){if(!q.length)return end();var c=q[0];
   show('<div class="k-wrap flash-panel">'+crumbBtn("ktx","✕ Leave")+'<div class="eyebrow">'+esc(UNITS[u].name+" · "+c.deck)+' · '+done+' of '+all.length+' done · '+q.length+' left in the queue</div><section class="paper"><p class="question">'+esc(c.q)+'</p><form id="ktf" novalidate><label class="small muted" for="ktin">Type the word</label><input id="ktin" class="typed" autocomplete="off" autocapitalize="off" spellcheck="false"><p id="ktfb" class="feedback" aria-live="assertive"></p><div class="action-row"><button class="button primary" type="submit" id="ktchk">Check</button><button class="button quiet" type="button" id="ktpass">Pass</button></div></form></section></div>');
   document.getElementById("ktx").onclick=back;var inp=document.getElementById("ktin");inp.focus();me=run;
   function advance(ok,fresh){var f=document.getElementById("ktfb");document.getElementById("ktchk").disabled=true;document.getElementById("ktpass").disabled=true;inp.readOnly=true;
    if(first[c.id]===undefined){first[c.id]=ok;rec(c,ok);if(ok)got++;}
    q.shift();if(ok)done++;else q.push(c);
    f.textContent=ok?(fresh==="near"?"Correct. Check the spelling: "+c.a:"Correct."):"The answer is: "+c.a;var m2=run;setTimeout(function(){if(m2!==run)return;card();},ok?650:1600);}
   document.getElementById("ktf").onsubmit=function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;var r=check(v,c);advance(!!r,r);};
   document.getElementById("ktpass").onclick=function(){advance(false);};}
  function end(){show('<div class="k-wrap flash-panel"><div class="paper panel"><h1>Deck complete</h1><p>'+all.length+' cards done. '+got+' right the first time.</p><div class="action-row"><button class="button primary" id="ktagain">Play again</button><button class="button secondary" id="ktback">Back to decks</button></div></div></div>');
   document.getElementById("ktagain").onclick=function(){untimed(u,ids);};document.getElementById("ktback").onclick=back;}
  card();},back);}
/* ---------- Reverse: see the word, recall the meaning, self-mark ---------- */
function reverse(u,ids){var all=shuffle(poolFor(u,ids)),back=function(){hub(u);};if(!all.length)return hub(u);
 countdown("Reverse · "+all.length+" cards",function(){var q=all.slice(),done=0,first={};
  function card(){if(!q.length)return end();var c=q[0];
   show('<div class="k-wrap flash-panel">'+crumbBtn("ktx","✕ Leave")+'<div class="eyebrow">Reverse · '+esc(UNITS[u].name+" "+c.deck)+' · '+done+' of '+all.length+' done · '+q.length+' left</div><section class="paper"><p class="small muted">What does this key word mean?</p><p class="question kt-term">'+esc(c.a)+'</p><div class="action-row"><button class="button primary" id="ktrev">Reveal</button></div><div id="ktans" hidden><div class="answer-box"><div class="eyebrow">The clue</div><p class="answer">'+esc(c.q)+'</p></div><div class="action-row"><button class="button secondary" id="ktno">Not yet</button><button class="button primary" id="ktyes">Got it</button></div></div></section></div>');
   document.getElementById("ktx").onclick=back;
   document.getElementById("ktrev").onclick=function(){this.hidden=true;document.getElementById("ktans").hidden=false;document.getElementById("ktyes").focus();};
   function mark(ok){if(first[c.id]===undefined){first[c.id]=ok;rec(c,ok);}q.shift();if(ok)done++;else q.push(c);card();}
   document.getElementById("ktyes").onclick=function(){mark(true);};document.getElementById("ktno").onclick=function(){mark(false);};}
  function end(){var g=Object.keys(first).filter(function(k){return first[k];}).length;show('<div class="k-wrap flash-panel"><div class="paper panel"><h1>Reverse complete</h1><p>'+all.length+' cards done. '+g+' marked "Got it" the first time.</p><div class="action-row"><button class="button primary" id="ktagain">Play again</button><button class="button secondary" id="ktback">Back to decks</button></div></div></div>');
   document.getElementById("ktagain").onclick=function(){reverse(u,ids);};document.getElementById("ktback").onclick=back;}
  card();},back);}
/* ---------- Timed: ten words against the clock; difficulty adapts ---------- */
function pickRound(pool){var tf=S.tf,used={},out=[],rec0={};tf.recent.forEach(function(k){rec0[k]=1;});
 for(var i=0;i<10&&pool.length;i++){var target=1+(tf.skill-1)*i/9,best=null,bs=1e9;
  shuffle(pool).forEach(function(c){if(used[c.id])return;var sc=Math.abs(c.diff-target)+(rec0[c.id]?0.6:0)+(c.diff>target+0.5?0.5:0);if(sc<bs){bs=sc;best=c;}});
  if(!best)break;used[best.id]=1;out.push(best);}
 return out.sort(function(a,b){return a.diff-b.diff;});}
function timed(u,ids,lv){var back=function(){hub(u);},pool=poolFor(u,ids);if(!pool.length)return hub(u);
 countdown(LEVELS[lv].n+" · 10 words in "+secs(LEVELS[lv].s),function(){S.tf.lv=lv;save();
  var G={cards:pickRound(pool),i:0,got:0,log:[],left:LEVELS[lv].s,over:false,busy:false},me;
  show('<div class="k-wrap flash-panel">'+crumbBtn("ktx","✕ Stop")+'<div class="kt-bar"><span class="kt-time" id="kttm">'+secs(G.left)+'</span><span id="ktgot"></span></div><div class="progress-track"><div id="ktfill" style="width:100%"></div></div><section class="paper"><p class="question" id="ktq"></p><form id="ktf" novalidate><input id="ktin" class="typed" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type the word"><p id="ktfb" class="feedback" aria-live="assertive"></p><div class="action-row"><button class="button primary" type="submit">Check</button><button class="button quiet" type="button" id="ktpass">Pass</button></div></form></section></div>');
  me=run;document.getElementById("ktx").onclick=back;
  function showCard(){G.cur=G.cards[G.i];document.getElementById("ktq").textContent=G.cur.q;document.getElementById("ktgot").textContent="Card "+(G.i+1)+" of "+G.cards.length+" · "+G.got+" right";var i=document.getElementById("ktin");i.value="";i.readOnly=false;i.focus();}
  function next(){G.i++;if(G.i>=G.cards.length)return end();showCard();}
  function reveal(){G.busy=true;document.getElementById("ktfb").textContent="The answer is: "+G.cur.a;document.getElementById("ktin").readOnly=true;setTimeout(function(){if(me!==run||G.over)return;G.busy=false;document.getElementById("ktfb").textContent="";next();},1600);}
  document.getElementById("ktpass").onclick=function(){if(G.busy||G.over)return;rec(G.cur,false);G.log.push({c:G.cur,r:"pass"});reveal();};
  document.getElementById("ktf").onsubmit=function(e){e.preventDefault();if(G.busy||G.over)return;var v=document.getElementById("ktin").value.trim();if(!v)return;var r=check(v,G.cur);
   if(r){rec(G.cur,true);G.got++;G.log.push({c:G.cur,r:"ok",note:r==="near"?"Spelling: "+G.cur.a:""});document.getElementById("ktfb").textContent=r==="near"?"Correct. Check the spelling: "+G.cur.a:"";next();}
   else{rec(G.cur,false);G.log.push({c:G.cur,r:"wrong",a:v});reveal();}};
  timer=setInterval(function(){if(me!==run||G.over)return;G.left--;var t=document.getElementById("kttm");if(t){t.textContent=secs(Math.max(G.left,0));t.classList.toggle("low",G.left<=10);document.getElementById("ktfill").style.width=(100*Math.max(G.left,0)/LEVELS[lv].s)+"%";}if(G.left<=0)end();},1000);
  function end(){if(G.over)return;G.over=true;stop();var n=G.cards.length,pct=Math.round(100*G.got/n),tf=S.tf,old=tf.skill;
   for(var k=G.log.length;k<n;k++)G.log.push({c:G.cards[k],r:"none"});
   tf.recent=G.cards.map(function(c){return c.id;}).concat(tf.recent).slice(0,30);
   if(pct>=80)tf.skill=Math.min(5,tf.skill+0.5);else if(pct>=50)tf.skill=Math.max(1,tf.skill-0.25);else tf.skill=Math.max(1,tf.skill-0.75);
   if(tf.best[lv]===undefined||pct>tf.best[lv])tf.best[lv]=pct;save();
   var good=pct>=80,nx=lv+1<LEVELS.length?lv+1:-1,ez=lv>0?lv-1:-1;
   var h='<div class="k-wrap flash-panel"><div class="paper panel"><h1>Round complete</h1><p>'+pct+'% correct · '+G.got+' of '+n+' words right'+(G.left>0?", with "+secs(G.left)+" to spare":"")+'. Level: '+LEVELS[lv].n+' ('+secs(LEVELS[lv].s)+').</p><p>'+(good?(tf.skill>old?"Great. The next round will use harder words.":"Great. You are on the hardest words."):(tf.skill<old?"The next round will use easier words so you can build up.":"Keep going. Aim for 80%."))+'</p><div class="action-row">'+
    (good&&nx>=0?'<button class="button primary" id="ktnx">Next: '+LEVELS[nx].n+' ('+secs(LEVELS[nx].s)+')</button>':"")+'<button class="button '+(good&&nx>=0?"secondary":"primary")+'" id="ktag">Play '+LEVELS[lv].n+' again</button>'+(!good&&pct<50&&ez>=0?'<button class="button secondary" id="ktez">Try '+LEVELS[ez].n+'</button>':"")+'<button class="button quiet" id="ktch">Change decks or level</button></div></div>'+
    '<h2>Your answers</h2><ol class="kt-log">'+G.log.map(function(e){var m=e.r==="ok"?'<span class="kt-ok">✓</span>':e.r==="wrong"?'<span class="kt-no">✗</span>':e.r==="pass"?'<span class="kt-no">Passed</span>':'<span class="kt-no">Not reached</span>';
     return '<li><p class="small">'+esc(e.c.q)+'</p><p>'+m+' <strong>'+esc(e.c.a)+'</strong>'+(e.r==="wrong"?" – you wrote “"+esc(e.a)+"”":"")+(e.note?' <span class="small">('+esc(e.note)+')</span>':"")+'</p></li>';}).join("")+'</ol></div>';
   show(h);document.getElementById("ktag").onclick=function(){timed(u,ids,lv);};document.getElementById("ktch").onclick=back;
   var a=document.getElementById("ktnx");if(a)a.onclick=function(){timed(u,ids,nx);};var b=document.getElementById("ktez");if(b)b.onclick=function(){timed(u,ids,ez);};}
  showCard();},back);}
function route(r,render){draw=function(html){render(html);};
 if(r==="keyterms"){stop();draw(chooser());return;}
 var m=/^keyterms\/(f170|f171)$/.exec(r);if(!m){draw('<div class="empty"><h1>Key terms not found</h1><p><a class="button primary" href="#keyterms">Choose key terms</a></p></div>');return;}
 hub(m[1]);}
window.addEventListener("hashchange",stop);
window.KeystoneHumanKeyTerms={route:route,decks:decks,check:check,LEVELS:LEVELS,pickRound:pickRound};
})();
