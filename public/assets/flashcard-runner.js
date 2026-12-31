/* A-level Biology spaced reviews, alongside the existing untimed and timed decks. */
(function(root){
"use strict";
/* First letter of each word with the rest hidden: "clonal selection" becomes "c_____ s_______". */
function hintPattern(answer){return String(answer).replace(/[A-Za-z]+/g,function(w){return w.charAt(0)+new Array(w.length).join("_");});}
function hintLabel(answer){var w=String(answer).match(/[A-Za-z]+/g)||[];return "Hint: "+w.length+(w.length===1?" word, starting with ":" words, starting with ")+w.map(function(x){return x.charAt(0);}).join(", ");}
/* A card is typed only when its answer can be typed on an ordinary keyboard and is not an equation. Anything else
   (Greek letters, superscripts, arrows, fractions, equations) uses Flip it, so a student is never asked to type
   something their keyboard cannot produce. An accepted alternative that is plain text keeps the card typed:
   "Hydrogen ions (H⁺)" stays typed because "H+" is accepted. */
function plainKeys(text){return /^[A-Za-z0-9 \-'’,.()\/+%:;&]+$/.test(String(text).trim());}
function keyboardable(answer,aliases){
 if(/[=→⟦]/.test(String(answer)))return false;
 return plainKeys(answer)||(aliases||[]).some(plainKeys);
}
function create(E){
 /* A host may supply its own record store (the Science Dictionary keeps review history with each saved card). */
 var engine=E.engine||root.KeystoneReview.open(E.engineId||"aqa-alevel-biology-7402");
 var storageKey=E.storageKey||"narajos-alevel-spaced-active-v1", cards=[],byId={},byRef=new WeakMap(),active=null;
 function hash(s){var x=2166136261;for(var i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619);}return(x>>>0).toString(36);}
 Object.keys(E.CARDS||{}).forEach(function(deck){
  E.CARDS[deck].forEach(function(c){
   /* The ID comes from the wording the card was first published with. A reworded card carries that wording in c[4].was
      ([clue, answer]), so a student's progress, saved set and backup file still find it. */
   var first=c[4]&&c[4].was||c,id=deck+":"+hash(String(first[0])+"|"+String(first[1]));
   var o={id:id,deck:deck,front:String(c[0]),back:String(c[1]),aliases:Array.isArray(c[2])?c[2]:[],note:typeof c[3]==="string"?c[3]:""};
   if(!byId[id]){byId[id]=o;cards.push(o);}
   byRef.set(c,id);
  });
 });
 /* Photo cards (/assets/flashcard-photos.js) have their own IDs, so adding one never moves or renames another card. */
 (E.photoCards||[]).forEach(function(p){
  var o={id:p.deck+":photo"+p.key,deck:p.deck,front:p.front,back:p.back,aliases:p.aliases||[],note:"",photos:p.photos};
  byId[o.id]=o;cards.push(o);
 });
 function allIds(){return cards.map(function(c){return c.id;});}
 /* Reverse definitions were removed (21 December 2026); an old saved set that contains them is ignored. */
 function lookup(id){if(E.lookup)return E.lookup(id);return Object.prototype.hasOwnProperty.call(byId,id)?byId[id]:null;}
 /* A card missed four or more times that is not yet secure is labelled, and after its answer is shown it offers
    a way back to the lesson where the course supplies one (E.learn). No count is shown to the student. */
 function needsWork(id){var n=engine.get(id);return !!(n&&(n.again||0)>=4&&!engine.secure(id));}
 function learnLink(base){if(!needsWork(base.id)||!E.learn)return "";var l=E.learn(base);return l&&l.href?'<p class="kr-relearn"><a class="kr-linkbtn" href="'+E.esc(l.href)+'">'+E.esc(l.label||"Go back to the lesson")+'</a></p>':"";}
 function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x;}return a;}
 function progress(){return engine.stats(allIds());}
 function secureCards(){return cards.filter(function(c){return engine.secure(c.id);});}
 function dueCards(){return cards.filter(function(c){return engine.due(c.id)&&!engine.secure(c.id);});}
 function secureDue(){return secureCards().filter(function(c){return engine.due(c.id);});}
 function nextSecureDays(){var soon=secureCards().map(function(c){return engine.get(c.id).due;}).sort(function(x,y){return x-y;})[0];return soon?Math.max(1,Math.ceil((soon-Date.now())/86400000)):0;}
 function trackExisting(deck,c,good){
  var id=byRef.get(c);if(!id&&c){var d=E.CARDS[deck]||[];var match=d.filter(function(x){return x[0]===c[0]&&x[1]===c[1];})[0];if(match)id=byRef.get(match);}
  if(id)engine.mark(id,!!good);
 }
 function saveActive(){try{if(active&&!active.over)localStorage.setItem(storageKey,JSON.stringify(active));else localStorage.removeItem(storageKey);}catch(_){}}
 function restore(){try{var a=JSON.parse(localStorage.getItem(storageKey)||"null");if(a&&a.queue&&Array.isArray(a.queue)&&a.queue.length&&a.queue.every(function(id){return !!lookup(id);})&&Array.isArray(a.original)&&a.route&&!a.over)return a;}catch(_){}return null;}
 var HALF=["Halfway there! 🎉","Halfway! You’re flying 🚀","Half done, brilliant going 🧠"];
 var CHEERS=["Brilliant work! 🎉","Fantastic! 🎉","Superb! 🎉","Great going! 🎉"];
 var QUIPS=["Cell-ebration time! 🧬","ATP-solutely brilliant! ⚡","You’ve got the active recall spark! 🧠","Another set secured! 🌟"];
 function pickOne(list,seed){return list[Math.abs(seed)%list.length];}
 function reducedMotion(){try{return !!(root.matchMedia&&root.matchMedia("(prefers-reduced-motion: reduce)").matches);}catch(_){return true;}}
 function confetti(){
  if(reducedMotion()||!root.document||!root.document.body)return;
  var accent=(root.getComputedStyle?root.getComputedStyle(root.document.body).getPropertyValue("--skin-accent"):"").trim()||"#0a6b66";
  var colours=[accent,"#e97620","#f5b82e","#7fd6cd","#6a6fd8"],box=root.document.createElement("div");
  box.className="kr-confetti";box.setAttribute("aria-hidden","true");
  for(var i=0;i<36;i++){var p=root.document.createElement("span");p.style.left=(Math.random()*100)+"%";p.style.background=colours[i%colours.length];p.style.animationDelay=(Math.random()*0.8)+"s";p.style.animationDuration=(2.2+Math.random()*1.6)+"s";p.style.transform="rotate("+Math.floor(Math.random()*360)+"deg)";box.appendChild(p);}
  root.document.body.appendChild(box);
  root.setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box);},4500);
 }
 var modeKey=E.modeKey||"narajos-alevel-review-mode-v1";
 function getMode(){try{return localStorage.getItem(modeKey)==="flip"?"flip":"type";}catch(_){return "type";}}
 function setMode(m){try{localStorage.setItem(modeKey,m);}catch(_){}}
 function modeButtons(){var m=getMode();
  return '<div class="kr-mode" role="group" aria-label="How you answer"><p class="kr-subtle">How do you want to answer? This applies to your next set.</p>'+
   '<button type="button" class="btn kr-modebtn" data-krmode="type" aria-pressed="'+(m==="type")+'"><strong>Type it</strong><span>I check your answer</span></button>'+
   '<button type="button" class="btn kr-modebtn" data-krmode="flip" aria-pressed="'+(m==="flip")+'"><strong>Flip it</strong><span>Tap to see the answer then mark yourself</span></button></div>';}
 /* New cards come only from the topics the student has ticked, when the course lists its topics (E.topicGroups,
    a function so the course can build the list after its own data has loaded). */
 var topicList;
 function topics(){
  if(topicList===undefined)topicList=E.topicGroups&&root.KeystoneFlashTopics?root.KeystoneFlashTopics.create({key:E.topicsKey||storageKey+"-topics",groups:E.topicGroups(),
   started:function(deck){return cards.some(function(c){return c.deck===deck&&!!engine.get(c.id);});}}):null;
  return topicList;
 }
 function newCards(){var t=topics();return cards.filter(function(c){return !engine.get(c.id)&&(!t||t.has(c.deck));});}
 function plural(n,one,many){return n+" "+(n===1?one:many);}
 /* Where "Leave review" and "Back to review" go: the course's own flashcards page if it has one (E.homeHref). */
 function homeHref(){return E.homeHref||"#spaced";}
 /* The review box: what is due, one main button, "My topics", and the other ways to practise. A course whose
    flashcards page shows more than the review (A-level) puts this first, then calls bindPanel after rendering. */
 function panel(){
  active=null;var r=restore(),due=dueCards().length,sec=secureCards().length,secDue=secureDue().length,fresh=newCards().length,t=topics();
  var acts=[];
  if(r)acts.push({id:"resume",href:"#spaced-resume",label:"Resume your review ("+r.queue.length+" left)"});
  if(due)acts.push({id:"due",href:"#spaced-due",label:"Start today’s review ("+due+" due)"});
  if(fresh)acts.push({id:"new",href:"#spaced-new",label:"Learn new cards"});
  if(secDue)acts.push({id:"secure",href:"#spaced-secure",label:"Check secure cards ("+secDue+" ready)"});
  var st=engine.stats(allIds());
  if(st.weak)acts.push({id:"weak",href:"#spaced-weak",label:"My weak cards"});
  /* Weak cards are extra practice, never the main button: once nothing is due, the message is that the student is done for today. */
  var main=acts[0]&&acts[0].id!=="weak"?acts[0]:null,visible=acts.filter(function(a){return a!==main&&a.id==="secure";}),more=acts.filter(function(a){return a!==main&&a.id!=="secure";});
  var idle=t?t.idle():"You are all caught up. Come back tomorrow for your next review.";
  return '<section class="kr-entry kr-lively"><h2>Flashcard review</h2>'+(st.seen?'<p class="kr-metrics"><span><strong>'+due+'</strong> due</span><span><strong>'+sec+'</strong> secure</span></p>':'')+
   (main?'<div class="kr-actions"><a href="'+main.href+'" class="btn primary">'+E.esc(main.label)+'</a>'+visible.map(function(a){return '<a href="'+a.href+'" class="btn">'+E.esc(a.label)+'</a>';}).join("")+'</div>':idle?'<p>'+idle+'</p>':'')+(t?t.markup(E.esc,{start:fresh?"#spaced-new":""}):'')+
   '<details class="kr-more"><summary>More ways to practise</summary>'+modeButtons()+
   (more.length?'<div class="kr-actions">'+more.map(function(a){return '<a href="'+a.href+'" class="btn">'+E.esc(a.label)+'</a>';}).join("")+'</div>':'')+
   '<p class="kr-subtle">A card becomes secure when you recall it on four separate days. Secure cards are checked less often. If you miss one, it returns to your daily review.</p>'+backup()+'</details></section>';
 }
 function backup(redraw){var B=root.KeystoneFlashBackup;if(B&&redraw)B.bind(redraw);return B?B.markup():"";}
 function bindPanel(redraw){
  backup(redraw);if(topics())topics().bind(document,redraw);
  var box=document.querySelector(".kr-mode");
  if(box)box.onclick=function(ev){var b=ev.target.closest?ev.target.closest("[data-krmode]"):null;if(!b)return;setMode(b.getAttribute("data-krmode"));redraw();var d=document.querySelector(".kr-more");if(d)d.open=true;};
 }
 function menu(){
  if(E.home){active=null;return E.home();}
  E.render('<h1>Flashcards</h1>'+panel());bindPanel(menu);
 }
 /* A new set never asks for the same answer twice: the second would only be copied from the first. */
 function pick(route){
  var list=cards;
  if(route==="spaced-due")list=dueCards();
  else if(route==="spaced-secure")list=secureDue();
  else if(route==="spaced-weak")list=list.filter(function(c){return engine.weak(c.id);});
  else if(route==="spaced-new")list=distinct(shuffle(newCards()),function(c){return c.back;});
  return shuffle(list).slice(0,route==="spaced-due"||route==="spaced-secure"?20:12).map(function(c){return c.id;});
 }
 function start(route){
  /* Nothing ticked yet: show the review page, where the topics are chosen, instead of an empty set. */
  if(route==="spaced-new"&&topics()&&!topics().any())return menu();
  var old=restore();
  if(route==="spaced-resume"){if(!old)return empty("There is no unfinished set.");active=old;if(E.guardOn)E.guardOn();return show();}
  if(old&&old.route===route){active=old;if(E.guardOn)E.guardOn();return show();}
  var ids=pick(route);
  if(!ids.length)return empty(route==="spaced-due"?"No reviews are due today. You can study new cards instead.":route==="spaced-secure"?"No secure cards are ready for a check yet.":route==="spaced-weak"?"You have no recorded weak cards yet.":route==="spaced-new"?"You have started every card in the topics you ticked.":"No cards available in this selection.");
  active={route:route,original:ids.slice(),queue:ids.slice(),first:{},complete:0,over:false,phase:"front",mode:getMode(),secureAtStart:cards.filter(function(c){return engine.secure(c.id);}).map(function(c){return c.id;})};
  saveActive();if(E.guardOn)E.guardOn();show();
 }
 function empty(message){
  active=null;E.render('<p class="crumb"><a href="'+E.esc(homeHref())+'">← Flashcards</a></p><h1>Flashcard review</h1><div class="kr-empty"><p>'+E.esc(message)+'</p><a class="btn primary" href="'+E.esc(homeHref())+'">Choose another set</a></div>');
 }
 /* A photo card with several photos shows the next one at each review, so students learn the feature and not the picture. */
 function photoOf(base){if(!base.photos||!base.photos.length)return null;var n=engine.get(base.id);return base.photos[(n&&n.seen||0)%base.photos.length];}
 function photoMarkup(p){return p?'<img class="kr-photo" src="'+E.esc(p.src)+'" width="'+p.width+'" height="'+p.height+'" alt="'+E.esc(p.alt)+'">':"";}
 /* The credit waits for the answer, because the title of a photo often names it. */
 function creditMarkup(p){
  if(!p)return "";
  var c=p.credit,a=function(text,href){return '<a href="'+E.esc(href)+'"'+(href.charAt(0)==="/"?'':' target="_blank" rel="noopener"')+'>'+E.esc(text)+'</a>';};
  return '<p class="kr-credit">'+(c==="own"?a("Author’s own photograph","/terms/"):c==="meade"?"Mr R Meade, with permission":c==="gray"?"Miss Gray, with permission":c==="generated"?a("Image generated by author","/terms/"):
   "Photo: "+a(c[0],c[1])+" · "+(c[2]?E.esc(c[2])+" · ":"")+a(c[3],c[4])+(c[5]?" · "+E.esc(c[5]):""))+'</p>';
 }
 /* On a phone, the keyboard would cover the photo, so the answer box is not opened until the student taps it. */
 function lookFirst(){var c=document.querySelector(".kr-with-photo");if(c)c.focus({preventScroll:true});}
 /* The setting is set apart from the question, which is the last sentence. */
 function questionMarkup(base){
  var m=base.photos&&/^(.*[.!?])\s+([^.!?]+\?)$/.exec(base.front);
  return (m?'<p class="kr-setting">'+E.fmt(m[1])+'</p>':'')+'<p class="kr-question">'+E.fmt(m?m[2]:base.front)+'</p>';
 }
 function show(){
  if(!active||!active.queue.length)return finish();
  var id=active.queue[0],base=lookup(id);if(!base){active.queue.shift();saveActive();return show();}
  var front=base.front,answer=base.back,photo=photoOf(base);
  var pattern=hintPattern(answer),autoHint=!!(E.fhintAuto&&E.fhintAuto(answer));
  /* Typed only if there is one answer a student could be expected to type: short enough, on the keyboard, and not in the course's FLIP list.
     That list is for loosely worded word cards, so photo cards ignore it: each has one agreed answer. */
  var typeMode=active.mode==="type"&&(!E.typeable||E.typeable(base))&&!(E.flipOnly&&!base.photos&&E.flipOnly(answer))&&keyboardable(answer,base.aliases),total=active.original.length,toast=active.toast;delete active.toast;
  var h='<p class="crumb"><a href="'+E.esc(E.leaveHref||homeHref())+'">'+E.esc(E.leaveLabel||"✕ Leave review")+'</a></p><h1>Flashcard review</h1>'+(E.context&&E.context(base)?'<p class="kr-subtle">'+E.esc(E.context(base))+'</p>':"")+(toast?'<p class="kr-toast" role="status">'+E.esc(toast)+'</p>':'')+
    '<p class="kr-subtle">'+Math.min(total,active.complete)+' of '+total+' done'+(active.undo&&active.phase!=="back"?undoButton:'')+'</p>'+
    '<div class="kr-progress" role="progressbar" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+Math.min(total,active.complete)+'" aria-label="Cards completed"><div style="width:'+(100*Math.min(1,active.complete/total))+'%"></div></div>'+
    '<section class="kr-review-card kr-lively'+(photo?' kr-with-photo" tabindex="-1':'')+'">'+(needsWork(id)?'<p class="kr-flag">Needs more work <span aria-hidden="true">💪🏼</span></p>':'')+'<p class="kr-label">'+(/\?\s*$/.test(front)?"Recall the answer":"Recall the key term")+'</p>'+
    photoMarkup(photo)+questionMarkup(base)+
    (typeMode?
     '<form id="kr-form" novalidate><label for="kr-input" class="kr-subtle">Type your answer</label><input type="text" class="kr-typed" id="kr-input" autocomplete="off" autocapitalize="off" spellcheck="false">'+
     (autoHint?'<p class="kr-hintline" id="kr-hintline" aria-label="'+E.esc(hintLabel(answer))+'">Hint: <span class="kr-pattern">'+E.esc(pattern)+'</span></p>':'<p class="kr-hintline" id="kr-hintline" hidden></p><button type="button" class="kr-linkbtn" id="kr-hintbtn">Hint</button>')+
     '<p class="kr-typed-feedback" id="kr-hint" aria-live="polite"></p>'+
     '<div class="kr-grade" id="kr-checkrow"><button type="button" class="btn" id="kr-idk">I don’t know</button><button type="submit" class="btn primary" id="kr-check">Check</button></div></form>'+
     '<div class="kr-result" id="kr-result" hidden><p class="kr-label">Expected answer</p><p class="kr-answer">'+E.esc(answer)+'</p>'+
     (base.note?'<p class="kr-subtle">'+E.esc(base.note)+'</p>':'')+
     '<p class="kr-typed-feedback" id="kr-comparison" aria-live="polite"></p>'+creditMarkup(photo)+
     learnLink(base)+
     '<form id="kr-retype-form" class="kr-retype" novalidate hidden><label for="kr-retype" class="kr-subtle">Type the answer to continue</label><input type="text" class="kr-typed" id="kr-retype" autocomplete="off" autocapitalize="off" spellcheck="false"><p class="kr-typed-feedback" id="kr-retype-msg" aria-live="polite"></p></form>'+
     '<div class="kr-actions"><button type="button" class="btn primary" id="kr-next">Next</button>'+
     '<button type="button" class="btn kr-claim" id="kr-claim" hidden>my answer was right too</button></div></div></section>':
     '<label for="kr-input" class="kr-subtle">Your answer (optional)</label><input type="text" class="kr-typed" id="kr-input" autocomplete="off" spellcheck="false">'+
     '<button type="button" class="btn primary" id="kr-reveal">Reveal answer</button>'+
     '<div class="kr-result" id="kr-result" data-simple="1" hidden><p class="kr-label">Expected answer</p><p class="kr-answer">'+E.esc(answer)+'</p>'+
     (base.note?'<p class="kr-subtle">'+E.esc(base.note)+'</p>':'')+
     '<p class="kr-typed-feedback" id="kr-comparison" aria-live="polite"></p>'+creditMarkup(photo)+learnLink(base)+
     '<div class="kr-grade"><button type="button" class="btn" id="kr-again">Not yet</button><button type="button" class="btn primary" id="kr-good">I knew it</button></div></div></section>');
  E.render(h,false);bindUndo();
  /* Fetch the next photo now, so it is ready when its card opens. */
  var after=active.queue[1]&&lookup(active.queue[1]),soon=after&&photoOf(after);if(soon&&root.Image)new root.Image().src=soon.src;
  /* Flip it is two buttons side by side, so a wrong tap is easy: keep what is needed to take the last one back. A typed
     answer was marked by the site and has shown the answer, so it has no undo. */
  var kept=!typeMode&&typeof engine.restore==="function"?{id:id,record:engine.get(id),queue:active.queue.slice(),complete:active.complete,first:Object.assign({},active.first),evidence:Object.assign({},active.firstEvidence),half:!!active.halfShown}:null;
  var advance=function(outcome){
   var before=active.complete;if(kept){kept.draft=active.draft||"";active.undo=kept;}else delete active.undo;
   root.KeystoneReview.recordReview(active,engine,outcome);
   var total2=active.original.length,mid=Math.ceil(total2/2);
   if(total2>=6&&!active.halfShown&&before<mid&&active.complete>=mid&&active.queue.length){active.halfShown=true;active.toast=pickOne(HALF,total2);}
   saveActive();
   if(active.queue.length)show();else finish();
  };
  if(!typeMode){
   root.KeystoneReview.bindReview(active,active.queue[0],function(value){return engine.matches(value,answer,base.aliases);},saveActive,advance);
   var rv=document.getElementById("kr-reveal"),reveal=rv&&rv.onclick,gate=function(){};
   /* Some decks (Human Biology F171) never credit a blank reveal: "I knew it" stays hidden until something was typed. */
   if(E.requireAttempt&&E.requireAttempt(base)){
    var gd=document.getElementById("kr-good"),inp=document.getElementById("kr-input");
    gate=function(){if(active&&active.phase==="back"&&gd){var typed=!!(inp&&inp.value.trim());gd.hidden=!typed;var cmp=document.getElementById("kr-comparison");if(!typed&&cmp)cmp.textContent="Read the model, then try typing it from memory. Choose “Not yet” and it will come back.";}};
    gate();
   }
   if(base.photos&&active.phase!=="back")lookFirst();
   if(reveal)rv.onclick=function(ev){reveal.call(this,ev);dropUndo();gate();};
   return;
  }
  bindTyped(base,answer,advance);
 }
 /* "Undo last answer" sits by the progress line of the next card until that card's answer is shown, and on the end screen. */
 var undoButton=' <button type="button" class="kr-linkbtn" id="kr-undo">Undo last answer</button>';
 function dropUndo(){var b=document.getElementById("kr-undo");if(b)b.hidden=true;}
 function bindUndo(session){
  var b=document.getElementById("kr-undo");
  if(b)b.onclick=function(){
   if(session){active=session;session.over=false;if(E.onUndo)E.onUndo(session);if(E.guardOn)E.guardOn();}
   var u=active&&active.undo;if(!u||active.phase==="back")return;
   engine.restore(u.id,u.record);
   active.queue=u.queue;active.complete=u.complete;active.first=u.first;active.firstEvidence=u.evidence;active.halfShown=u.half;
   active.phase="back";active.draftId=u.id;active.draft=u.draft;delete active.undo;delete active.toast;saveActive();show();
  };
 }
  function reportsOn(){return !!(E.reportsUrl&&E.reportsUrl());}
 function sendReport(base,typed){
  /* Only the card, the expected answer and the typed word are sent: no identifier, cookie or referrer. */
  try{
   if(!reportsOn()||!root.fetch)return;
   var ref=E.reportRef?E.reportRef(base):{deck:base.deck,id:base.id};var body=JSON.stringify({v:1,deck:ref.deck,id:ref.id,clue:base.front.slice(0,300),answer:base.back.slice(0,120),typed:String(typed).replace(/\s+/g," ").trim().slice(0,80)});
   root.fetch(E.reportsUrl(),{method:"POST",headers:{"content-type":"application/json"},body:body,credentials:"omit",referrerPolicy:"no-referrer",keepalive:true}).catch(function(){});
  }catch(_){}
 }
 /* "Type it": the site marks the answer, so there is no self-rating by default. A near spelling counts as right with a spelling note.
    "My answer was right too" appears only after a miss that is not a definite reject, and only once reports are switched on. */
 function bindTyped(base,answer,advance){
  var input=document.getElementById("kr-input"),form=document.getElementById("kr-form"),hint=document.getElementById("kr-hint");
  var result=document.getElementById("kr-result"),comparison=document.getElementById("kr-comparison"),row=document.getElementById("kr-checkrow"),next=document.getElementById("kr-next");
  var claim=document.getElementById("kr-claim"),hintBtn=document.getElementById("kr-hintbtn"),hintLine=document.getElementById("kr-hintline");
  var id=active.queue[0],done=false,auto=!!(E.fhintAuto&&E.fhintAuto(answer)),pattern=hintPattern(answer);
  /* After a miss the student types the expected answer once before moving on. It is shown just above, so this is
     copying for spelling, not recall, and the card is still recorded as a miss. Any accepted alternative counts
     (for example GP). There is no way past: only cards a keyboard can type are typed at all (see keyboardable). */
  var reForm=document.getElementById("kr-retype-form"),reInput=document.getElementById("kr-retype"),reMsg=document.getElementById("kr-retype-msg");
  function plain(x){return String(x).toLowerCase().replace(/\s+/g," ").trim();}
  function retypeNeeded(){return !!reForm&&active.checked==="again";}
  function retypeOk(){var t=reInput.value.trim();if(!t)return false;if(plain(t)===plain(answer))return true;var j=judge(t);return !!j.r&&j.r!=="near";}
  function judge(typed){
   var r=E.fmatch?E.fmatch(typed,[answer].concat(base.aliases)):(engine.matches(typed,answer,base.aliases)?"exact":"");
   return {r:r,note:E.fnote?E.fnote():"",reject:!!(E.freject&&E.freject())};
  }
  function showHint(){
   if(!hintLine)return;
   hintLine.hidden=false;hintLine.setAttribute("aria-label",hintLabel(answer));hintLine.innerHTML='Hint: <span class="kr-pattern">'+E.esc(pattern)+'</span>';
   if(hintBtn)hintBtn.hidden=true;
  }
  function showChecked(fresh){
   var c=active.checked,ok=c==="matched"||c==="hinted"||c==="claimed";
   form.hidden=false;row.hidden=true;hint.textContent="";input.readOnly=true;result.hidden=false;if(hintBtn)hintBtn.hidden=true;
   var j=active.checkedNear?"Check the spelling: "+answer+".":"";
   var msg=c==="claimed"?"Counted as right this time. The word will be checked for next time.":active.skipped?"No problem. Here is the answer. This card will come back soon.":c==="hinted"?"Right, with a hint. This card will come back to check you without one.":ok?j:"Not quite. This card will come back soon.";
   if(active.checkedNote&&!active.skipped&&c!=="claimed")msg+=" "+active.checkedNote;
   if(ok&&c!=="claimed"&&root.KeystoneFeedback)comparison.innerHTML=root.KeystoneFeedback.markup("correct",{key:active.complete,animate:fresh})+" "+E.esc(msg);else comparison.textContent=msg;
   if(claim)claim.hidden=!(c==="again"&&!active.skipped&&!active.checkedReject&&reportsOn()&&String(active.checkedTyped||"").trim());
   if(reForm)reForm.hidden=!retypeNeeded();
   if(retypeNeeded())reInput.focus();else next.focus();
  }
  function record(matched,near,skipped,note,reject,typed){
   var used=!!(active.hinted&&active.hinted[id])&&!auto;
   dropUndo();active.phase="back";active.checked=matched?(used?"hinted":"matched"):"again";active.checkedNear=!!near;active.skipped=!!skipped;active.checkedNote=note||"";active.checkedReject=!!reject;active.checkedTyped=typed||"";active.draftId=id;active.draft=input.value;saveActive();showChecked(true);
  }
  input.value=active.draftId===id?active.draft||"":"";
  if(active.hinted&&active.hinted[id])showHint();
  if(hintBtn)hintBtn.onclick=function(){if(active.phase==="back")return;(active.hinted||(active.hinted={}))[id]=true;saveActive();showHint();input.focus();};
  input.oninput=function(){active.draftId=id;active.draft=input.value;saveActive();hint.textContent="";};
  form.onsubmit=function(ev){
   ev.preventDefault();if(active.phase==="back")return;
   var typed=input.value.trim();
   if(!typed){hint.textContent="Type an answer, or choose “I don’t know”.";input.focus();return;}
   var j=judge(typed);record(!!j.r,j.r==="near",false,j.note,j.reject,typed);
  };
  document.getElementById("kr-idk").onclick=function(){if(active.phase==="back")return;record(false,false,true,"",true,"");};
  if(claim)claim.onclick=function(){
   if(active.phase!=="back"||active.checked!=="again"||active.checkedReject||done)return;
   sendReport(base,active.checkedTyped);active.checked="claimed";saveActive();showChecked(false);
  };
  next.onclick=function(){if(done||active.phase!=="back"||!active.checked)return;
   if(retypeNeeded()&&!retypeOk()){reMsg.textContent=reInput.value.trim()?"Not quite. Copy the answer shown above: "+answer+".":"Type the answer shown above: "+answer+".";reInput.focus();return;}
   done=true;var o=active.checked;["checked","checkedNear","skipped","checkedNote","checkedReject","checkedTyped"].forEach(function(k){delete active[k];});if(active.hinted)delete active.hinted[id];advance(o);};
  if(reForm){reForm.onsubmit=function(ev){ev.preventDefault();next.onclick();};reInput.oninput=function(){reMsg.textContent="";};}
  if(active.phase==="back"&&active.checked)showChecked(false);else if(base.photos)lookFirst();else input.focus();
 }
 function finish(){
  if(!active)return menu();
  var ids=active.original.filter(function(id){return !id.endsWith(":reverse");}),total=ids.length;
  var right=ids.filter(function(id){return active.first&&active.first[id]===true;}).length;
  var before=Array.isArray(active.secureAtStart)?active.secureAtStart:null;
  var gained=before?ids.filter(function(id){return engine.secure(id)&&before.indexOf(id)<0;}).length:0;
  var completion=root.KeystoneFeedback.markup("complete",{animate:!active.over,label:"Review complete"});
  var good=total>=10&&right/total>=0.9;
  var fl=E.finishLinks?E.finishLinks({good:good,total:total,right:right}):{back:homeHref(),more:good&&newCards().length>0?{href:"#spaced-new",label:"Learn "+Math.min(12,newCards().length)+" new cards"}:null};
  var breezing=!!fl.more;
  var first=!active.over;
  active.over=true;saveActive();
  var quip=right/Math.max(1,total)<0.6?"Every card you missed comes back soon. That is how memory sticks. 💪":pickOne(E.quips||QUIPS,total+right);
  var tiles='<div class="kr-tiles"><div><strong>'+total+'</strong><span>'+(total===1?"card":"cards")+' done</span></div><div><strong>'+right+'</strong><span>right first time</span></div>'+(gained?'<div><strong>'+gained+'</strong><span>now secure</span></div>':'')+'</div>';
  E.render('<p class="crumb"><a href="'+E.esc(fl.back)+'">← Flashcard review</a></p><h1 class="kr-big">'+completion+'</h1><div class="kr-entry kr-lively kr-celebrate"><p class="kr-cheer">'+E.esc(pickOne(CHEERS,total))+'</p><p class="kr-done">'+E.esc(quip)+'</p>'+tiles+'<div class="kr-actions">'+
   (breezing?'<a href="'+E.esc(fl.more.href)+'" class="btn primary">'+E.esc(fl.more.label)+'</a><a href="'+E.esc(fl.back)+'" class="btn">Back to review</a>':'<a href="'+E.esc(fl.back)+'" class="btn primary">Back to review</a>')+'</div>'+(active.undo?'<p class="kr-subtle">'+undoButton+'</p>':'')+'</div>');
  bindUndo(active);
  if(first)confetti();
  if(E.onFinish)E.onFinish();
  active=null;
 }
 function route(hash){if(hash==="spaced")return menu();if(/^spaced-(?:due|new|weak|secure|resume)$/.test(hash))return start(hash);menu();}
 function isActive(){return !!(active&&!active.over);}
 function adopt(session){active=session;if(E.guardOn)E.guardOn();return show();}
 return {route:route,isActive:isActive,adopt:adopt,panel:panel,bindPanel:bindPanel,backup:backup,topics:topics,dueCount:function(){return dueCards().length;},getMode:getMode,setMode:setMode,modeButtons:modeButtons,trackExisting:trackExisting,progress:progress,count:function(){return cards.length;}};
}
function distinct(list,answer){var seen={};return list.filter(function(c){var k=String(answer(c)).toLowerCase();if(seen[k])return false;seen[k]=true;return true;});}
root.KeystoneAlevelReview=root.KeystoneFlashRunner={create:create,hintPattern:hintPattern,keyboardable:keyboardable,distinct:distinct};
})(window);
