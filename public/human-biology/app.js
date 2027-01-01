/* Keystone Human Biology: independent learning only. No coursework functions or submissions. */
(function(){
"use strict";
var D=window.KeystoneHumanData, scheduler=window.KeystoneReview;
var main=document.getElementById("main");
if(!D||!scheduler||!main){if(main)main.textContent="This revision app could not load. Please refresh the page.";return;}
var areas=D.areas, sections=[],bySection={},cards=[],byCard={},areaById={};
areas.forEach(function(area){
 areaById[area.id]=area;
 area.sections.forEach(function(section){
  section.areaId=area.id;section.areaTitle=area.title;
  bySection[section.id]=section;sections.push(section);
  section.cards.forEach(function(card){card.sectionId=section.id;card.areaId=area.id;byCard[card.id]=card;cards.push(card);});
 });
});
/* The same topic names as the Health and disease unit page (companion.js loads first). */
const f171Areas=window.KeystoneHumanCatchup?.unitList?.find(unit=>unit.id==="f171")?.areas||[];
const f171TopicTitles=[1,2,3,4,5].map(n=>f171Areas.find(area=>area.code==="a"+n)?.title||"Topic Area "+n);
function f171CardTopic(scope){return /^f171-a([1-5])$/.exec(scope)?.[1];}
function flashcardReturn(scope){
 const topic=f171CardTopic(scope);
 if(topic)return ["unit/f171/a"+topic+"?route=learn",f171TopicTitles[Number(topic)-1]];
 return scope.startsWith("f171")?["flashcards/f171","F171 flashcards"]:["flashcards","Flashcards"];
}
const f171Decks=window.KeystoneF171Recall||[];
/* A null row is a retired card: it keeps the later cards’ IDs, which come from their position. */
const f171Cards=f171Decks.flatMap(([sectionId,sectionTitle,items])=>items.map((row,index)=>{
 if(!row)return null;
 const [q,a,aliases,explain]=row;
 const id="f171-"+sectionId+"-"+(index+1);
 const card={id,sectionId,sectionTitle,q,a,aliases:aliases||[],explain:explain||""};
 byCard[id]=card;
 return card;
}).filter(Boolean));
/* Both exam units share one review: what is due, new cards from ticked topics, the Secure pile and the reminder. */
/* Photo cards have their own IDs, so adding one never moves another card. */
(window.KeystoneFlashPhotos?window.KeystoneFlashPhotos.cards("human"):[]).forEach(function(p){
 const f171=p.deck.startsWith("f171-"),sectionId=p.deck.replace(/^f171-/,""),known=f171?f171Decks.find(d=>d[0]===sectionId):bySection[sectionId];
 if(!known)return;
 const card={id:(f171?"f171-":"f170-")+sectionId+"-photo"+p.key,sectionId,q:p.front,a:p.back,aliases:p.aliases,photos:p.photos};
 if(f171)card.sectionTitle=known[1];else card.areaId=known.areaId;
 byCard[card.id]=card;(f171?f171Cards:cards).push(card);
});
const allFlashCards=cards.concat(f171Cards);
function flashTopicOf(c){return c.areaId||"f171-a"+String(c.sectionId).split(".")[0];}
var review=scheduler.open("ocr-human-biology-f170");
var sessionKey="narajos-human-biology-session-v1",practiceKey="narajos-human-biology-practice-v1";
var progress={};try{var raw=JSON.parse(localStorage.getItem(practiceKey)||"null");if(raw&&typeof raw==="object"&&!Array.isArray(raw))progress=raw;}catch(_){}
var active=null,previousRoute="",previousEntry=0,pending=null;
function hbHash(t){var x=2166136261;for(var i=0;i<t.length;i++){x^=t.charCodeAt(i);x=Math.imul(x,16777619);}return(x>>>0).toString(36);}
/* The card screen, Type it / Flip it, hints, "my answer was right too" and the end screen are the shared flashcard runner. */
/* Typed answers: the shared matcher, with this course's answer rules from /human-biology/flashcard-rules.js. */
var flashRules=window.KeystoneHumanBiologyFlashRules||{},FM=window.KeystoneFlashMatch?window.KeystoneFlashMatch.create({alts:flashRules.ALTS,strict:flashRules.STRICT,twins:flashRules.TWINS,hintAuto:flashRules.FHINT_AUTO,flip:flashRules.FLIP,board:"OCR",
 terms:function(){var t=[];Object.keys(byCard).forEach(function(id){var c=byCard[id];[c.a].concat(c.aliases||[]).forEach(function(w){t.push(w);});});return t;}}):null;
var runner=window.KeystoneFlashRunner?window.KeystoneFlashRunner.create({
 engineId:"ocr-human-biology-f170",storageKey:sessionKey,modeKey:"narajos-human-biology-review-mode-v1",
 render:render,esc:esc,fmt:esc,
 lookup:function(id){var c=byCard[id];return c?{id:c.id,deck:"hbio",front:c.q,back:c.a,aliases:c.aliases||[],note:c.explain||"",photos:c.photos}:null;},
 /* Long answers cannot be typed word for word, so those cards use Flip it even in Type it mode. */
 typeable:function(base){return String(base.back).trim().split(/\s+/).length<=5;},
 /* F170: the card's own lesson. F171: the topic area's lessons, because some F171 sections have no lesson of their own. */
 learn:function(base){var c=byCard[base.id];if(!c)return null;if(!/^f171-/.test(c.id))return {href:"#catchup/f170/"+c.sectionId};var t=String(c.sectionId).split(".")[0];return /^[1-5]$/.test(t)?{href:"#unit/f171/a"+t+"?route=learn"}:null;},
 requireAttempt:function(base){return String(base.id).startsWith("f171-");},
 get leaveHref(){return "#"+(active?flashcardReturn(active.scope)[0]:"flashcards");},
 leaveLabel:"✕ Leave flashcards",
 context:function(base){var c=byCard[base.id];return c?c.sectionId+" · "+(c.sectionTitle||(bySection[c.sectionId]||{}).title||""):"";},
 fmatch:FM?FM.match:null,fnote:FM?FM.note:null,freject:FM?FM.reject:null,fhintAuto:FM?FM.hintAuto:null,flipOnly:FM?FM.flipOnly:null,
 reportsUrl:function(){return "/api/answer-reports";},
 reportRef:function(base){return {deck:"hbio",id:"hbio:"+hbHash(String(base.id))};},
 quips:["Well done, future clinician! 🩺","Another set secured! 🌟","Recall power activated! ⚡","That is learning sticking! 🧠"],
 finishLinks:function(ctx){
  var back="#"+(active?flashcardReturn(active.scope)[0]:"flashcards");
  /* A set started from the F171 page carries on with F171. */
  var next=active&&active.scope.startsWith("f171")?"f171-new":"new",fresh=cardsFor(next).length;
  return {back:back,more:ctx.good&&fresh>0?{href:"#cards/"+next,label:"Learn "+Math.min(12,fresh)+" new cards"}:null};
 },
 onFinish:function(){active=null;},
 onUndo:function(session){active=session;}
}):null;
function secureIds(){return allFlashCards.filter(function(c){return review.secure(c.id);}).map(function(c){return c.id;});}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(x){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x];});}
function slugArea(id){return id==="all"?"all":(id||"").replace(/^area-/,"");}
function shuffle(input){var a=input.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),v=a[i];a[i]=a[j];a[j]=v;}return a;}
function storePractice(){try{localStorage.setItem(practiceKey,JSON.stringify(progress));}catch(_){}}
function saveSession(){try{if(active)localStorage.setItem(sessionKey,JSON.stringify(active));else localStorage.removeItem(sessionKey);}catch(_){}}
function restoreSession(){try{var old=JSON.parse(localStorage.getItem(sessionKey)||"null");if(!old||!Array.isArray(old.queue)||!old.queue.length||old.complete===true)return null;
 if(old.type==="cards"&&!old.queue.every(function(id){return !!byCard[id];}))return null;
 if(old.type==="practice"&&!old.queue.every(function(id){return !!bySection[id];}))return null;
 return old;}catch(_){return null;}}
function render(html){
 /* The same page may already be showing from start.js. Then the student keeps their place on it. */
 var start=window.KeystoneHumanStart,keep=start&&start.takeOver(currentRoute());
 main.innerHTML=html;
 if(keep)keep();else{window.scrollTo(0,0);main.focus({preventScroll:true});}
}
function link(h,label,cls){return '<a class="button '+(cls||"secondary")+'" href="#'+esc(h)+'">'+esc(label)+'</a>';}
function metric(n,label){return '<div class="metric"><strong>'+esc(n)+'</strong><span>'+esc(label)+'</span></div>';}
function stats(){var ids=cards.map(function(c){return c.id;}),r=review.stats(ids);var done=Object.keys(progress).filter(function(id){return progress[id]&&progress[id].good>0;}).length;
 return {cards:cards.length,areas:areas.length,sections:sections.length,done:done,due:r.due,weak:r.weak,seen:r.seen,newCards:r.new};}
function topicLabel(s){return '<span class="tag">'+esc(s.id)+' · '+esc(s.areaTitle)+'</span>';}
function crumb(dest,label){return '<p class="crumb"><a href="#'+esc(dest)+'">← '+esc(label)+'</a></p>';}
function sourceNote(){return '<p class="source-note">Mapped to the <a href="'+esc(D.specUrl)+'" target="_blank" rel="noopener">Cambridge OCR Human Biology specification, version 8 (October 2026)</a>.</p>';}
function scopeName(scope){
 if(scope==="all")return "All F170 topics";
 if(areaById[scope])return "Topic Area "+areaById[scope].number+": "+areaById[scope].title;
 if(bySection[scope])return bySection[scope].id+": "+bySection[scope].title;
 const topic=f171CardTopic(scope);
 if(topic)return "F171 · "+f171TopicTitles[Number(topic)-1];
 if(scope.startsWith("f171"))return "F171 · Active recall";
 if(scope==="due")return "Due flashcards";
 if(scope==="weak")return "Weak flashcards";
 if(scope==="new")return "New flashcards";
 return "F170";
}
function areaHtml(a){
 var count=a.sections.reduce(function(n,s){return n+cards.filter(function(c){return c.sectionId===s.id;}).length;},0);
 return '<article class="paper area-card"><span class="number">TOPIC AREA '+a.number+'</span><h3>'+esc(a.title)+'</h3><p>'+esc(a.intro)+'</p><p class="summary">'+a.sections.length+' learning sections · '+count+' flashcards</p><div class="area-actions">'+link("area/"+a.id,"Explore topics","primary")+link("cards/"+a.id,"Flashcards")+link("practice/"+a.id,"Practice")+'</div></article>';
}
function kIcon(name){var E=window.KeystoneHumanChallenge;return E&&E.icon?E.icon(name):"▤";}
function savedActivities(){
 const old=restoreSession();
 const questions=window.KeystoneHumanChallenge?.resumeActivities()||[];
 questions.push(...(window.KeystoneHumanCatchup?.resumeActivities()||[]));
 if(!old)return questions;
 const f171=old.type==="cards"?old.queue.filter(id=>id.startsWith("f171-")).length:0;
 const unit=old.type==="cards"&&f171===old.queue.length?"F171":f171?"F170 and F171":"F170";
 // The shared review counts finished flashcards in "complete"; practice prompts and older saved sets use "completed".
 const done=old.type==="cards"&&Number.isInteger(old.complete)?old.complete:old.completed;
 return [{route:"resume",unit,title:old.type==="cards"?"Flashcards":"Explanation practice",
  position:Number.isInteger(done)&&Number.isInteger(old.initial)?done+" of "+old.initial+" completed":""},...questions];
}
function continueLearning(){
 const [first,...others]=savedActivities();
 if(!first)return "";
 const description=item=>esc(item.unit)+" · "+esc(item.title)+(item.position?" · "+esc(item.position):"");
 return '<section class="hb-continue" aria-labelledby="hb-continue-heading"><h2 id="hb-continue-heading">Continue learning</h2>'+
  '<div class="hb-continue-row"><p>'+description(first)+'</p><a class="button primary" href="#'+esc(first.route)+'">'+kIcon("play")+
  'Resume<span class="sr-only"> '+esc(first.unit+" "+first.title)+'</span></a></div>'+
  (others.length?'<details class="hb-saved-list"><summary>Other saved activities</summary><ul class="hb-link-list">'+
   others.map(item=>'<li><a href="#'+esc(item.route)+'"><span>'+description(item)+'</span><span>Resume</span></a></li>').join("")+'</ul></details>':"")+'</section>';
}
function unitLinks(units){
 const [f170,f171,...nea]=units;
 const exams=[f170,f171].filter(Boolean);
 return '<div class="hb-unit-list" id="hb-units" tabindex="-1"><section aria-labelledby="hb-exams-heading"><h2 id="hb-exams-heading">Externally assessed units</h2><div class="k-home-units">'+
  exams.map((unit,i)=>'<a class="k-home-unit '+(i?"blue":"teal")+'" href="#challenge/'+unit.id+'"><span class="k-unit-symbol">'+
   kIcon(i?"flask":"brain")+'</span><span class="k-unit-copy"><small>'+unit.id.toUpperCase()+'</small><strong>'+esc(unit.title)+
   '</strong></span><span class="k-unit-chev" aria-hidden="true">›</span></a>').join("")+'</div>'+
  // Flashcards has its own card on the course home, as in A-level and GCSE; every exam date sits under it.
  window.NarajosCourseFront.flashcards("#flashcards",{count:cardsFor("due").length,href:"#cards/due"})+'<exam-countdown data-course="human" data-layout="panel" hidden></exam-countdown></section>'+
  (nea.length?'<section aria-labelledby="hb-nea-heading"><h2 id="hb-nea-heading">NEA units <span class="hb-heading-note">Knowledge support</span></h2>'+
   '<p class="hb-section-note">Study the biology behind your NEA units. For assessed coursework, follow your school or college’s guidance.</p>'+
   '<ul class="hb-link-list hb-nea-list">'+nea.map(unit=>'<li><a href="#challenge/'+unit.id+'"><span class="hb-unit-code">'+
    unit.id.toUpperCase()+'</span><strong>'+esc(unit.title)+'</strong>'+kIcon("chevron")+'</a></li>').join("")+'</ul></section>':"")+'</div>';
}
function showHome(section){
 const units=window.KeystoneHumanCatchup?.unitList||[
  {id:"f170",title:"Fundamentals of human biology"},{id:"f171",title:"Health and disease"}];
 var front=window.NarajosCourseFront;
 var h='<div class="k-wrap hb-overview cf-front">'+front.heading("What are we revising today?","Cambridge OCR AAQ");
 h+=continueLearning()+unitLinks(units);
 h+='<section class="hb-skills-home" aria-labelledby="hb-skills-heading"><h2 id="hb-skills-heading">Skills practice</h2><p class="hb-section-note">Maths, data and exam-answer skills for F170 and F171: calculations, comparing results, command words and precise wording.</p><ul class="hb-link-list"><li><a href="#skills/f170"><span class="hb-unit-code">F170</span><strong>Fundamentals skills</strong>'+kIcon("chevron")+'</a></li><li><a href="#skills/f171"><span class="hb-unit-code">F171</span><strong>Health and disease skills</strong>'+kIcon("chevron")+'</a></li></ul></section>';
 if(window.NarajosTopicFinder)h+=front.label("Looking for something?")+window.NarajosTopicFinder.markup;
 h+='<p class="k-privacy-small">Your progress stays in this browser.</p></div>';
 render(h);
 window.KeystoneHumanStart?.remember();
 mountStudyFinder();
 const focus=section==="find"?main.querySelector("[data-topic-finder] input"):section==="units"?document.getElementById("hb-units"):null;
 if(focus)focus.focus();
}
function mountStudyFinder(){
 const finder=window.NarajosTopicFinder,companion=window.KeystoneHumanCatchup;
 if(!finder||!companion)return;
 const groups=companion.unitList.map(unit=>({id:unit.id,label:unit.id.toUpperCase()+" · "+unit.title}));
 const entries=companion.searchTopics();
 const lessonsByRoute=new Map(entries.filter(entry=>entry.actions[0][1].startsWith("#catchup/")).map(entry=>[entry.actions[0][1],entry]));
 for(const point of window.KeystoneHumanProgressions?.points||[]){
  const route=companion.linkFor(point);
  const lesson=lessonsByRoute.get("#"+route);
  if(lesson?.actions.some(([,href])=>href.split("?")[0].endsWith("/"+point.id)))lesson.keywords+=" "+point.statement;
  else entries.push({group:point.unit,title:point.statement,context:point.unit.toUpperCase()+" · Build Understanding",
   concept:true,actions:[["Challenge","#challenge/"+point.unit+"/"+point.id]]});
 }
 for(const skill of window.KeystoneHumanSkills?.definitions||[]){
  entries.push({group:skill.unit,title:skill.name,context:skill.unit.toUpperCase()+" · Skills Practice",
   concept:true,keywords:skill.description,actions:[["Practise","#skills/"+skill.unit+"/"+skill.id]]});
 }
 finder.mount(main,{groups,entries});
}
function showTopics(){render(crumb("home","Overview")+'<div class="hero"><div class="eyebrow">F170 topic map</div><h1>Explore the specification</h1><p class="lead">Select an area to study its learning sections. This pilot does not yet cover every individual breadth-and-depth statement.</p></div><div class="grid">'+areas.map(areaHtml).join("")+'</div>'+sourceNote());}
function fcRemind(){
 if(!window.KeystoneFlashReminder)return "";
 return KeystoneFlashReminder.markup({count:cardsFor("due").length,href:"#cards/due",key:"narajos-human-biology-flashcard-reminder-hidden-v1",esc:esc});
}
function showArea(id){
 var a=areaById[id];if(!a)return notFound();
 var h=fcRemind()+crumb("topics","All topic areas")+(window.NarajosTopicFinder?window.NarajosTopicFinder.markup:"")+'<div class="k-compact-hero"><div class="eyebrow">F170 · Topic Area '+a.number+'</div><h1>'+esc(a.title)+'</h1></div>';
 h+='<div class="k-quick-buttons"><a class="k-shortcut primary" href="#challenge/f170/a'+a.number+'"><span class="k-mini-symbol">'+kIcon("bolt")+'</span><span><strong>Practise questions</strong><small>Different formats and feedback</small></span></a><a class="k-shortcut secondary" href="#cards/'+a.id+'"><span class="k-mini-symbol">▤</span><span><strong>Flashcards</strong><small>Active recall</small></span></a></div>';
 if(flashTopics)h+=flashTopics.button(a.id,esc);
 h+='<h2 class="k-subhead">Learn a specific topic</h2><div class="lesson-list">';
 a.sections.forEach(function(s){h+='<article class="paper lesson"><div><span class="num">'+esc(s.id)+'</span><h3>'+esc(s.title)+'</h3></div><div class="right">'+link("learn/"+s.id,"Open topic")+'</div></article>';});
 render('<div class="k-wrap">'+h+'</div></div>');
 mountStudyFinder();
}
function showLearn(id){
 var s=bySection[id];if(!s)return notFound();
 var h='<div class="learning">'+crumb("area/"+s.areaId,"Topic Area "+areaById[s.areaId].number)+'<div class="eyebrow">Learning · '+esc(s.id)+'</div><h1>'+esc(s.title)+'</h1><p class="lead">'+esc(s.summary)+'</p><section class="paper"><h2>What you need to understand</h2><ul class="keylines">'+s.points.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul><div class="callout"><strong>Check your understanding</strong><p>Can you explain these ideas without looking? If not, read again before attempting the flashcards.</p></div><div class="actions">'+link("cards/"+s.id,"Recall with flashcards","primary")+link("practice/"+s.id,"Apply to a question")+'</div></section><div class="session-tools">'+link("area/"+s.areaId,"Back to topic area")+'</div></div>'+sourceNote();
 render(h);
}
/* My topics: new cards come only from the F170 and F171 topic areas the student has ticked. */
var flashTopics=window.KeystoneFlashTopics?window.KeystoneFlashTopics.create({key:"narajos-human-biology-flashcard-topics-v1",
 groups:[{id:"f170",title:"F170: Fundamentals of human biology",topics:areas.map(function(a){return {id:a.id,label:"Topic Area "+a.number+": "+a.title};})}].concat(f171Cards.length?[
  {id:"f171",title:"F171: Health and disease",topics:f171TopicTitles.map(function(title,i){return {id:"f171-a"+(i+1),label:"Topic Area "+(i+1)+": "+title};})}]:[]),
 started:function(id){return allFlashCards.some(function(c){return flashTopicOf(c)===id&&!!review.get(c.id);});}}):null;
function isNewCard(c){return !review.get(c.id)&&(!flashTopics||flashTopics.has(flashTopicOf(c)));}
/* The unit and topic pages (challenge.js) show the same reminder and "Add this topic" button. */
window.KeystoneHumanFlash={remind:fcRemind,topicButton:function(id){return flashTopics?flashTopics.button(id,esc):"";}};
function cardsFor(scope){
 /* The review piles, for both units or (f171-…) for F171 alone. */
 const pile=/^(f171-)?(due|secure|weak|new)$/.exec(scope);
 if(pile)return (pile[1]?f171Cards:allFlashCards).filter({
  due:c=>review.due(c.id)&&!review.secure(c.id),
  secure:c=>review.secure(c.id)&&review.due(c.id),
  weak:c=>review.weak(c.id),
  new:isNewCard}[pile[2]]);
 if(scope==="f171")return f171Cards.slice();
 const topic=f171CardTopic(scope);
 if(topic)return f171Cards.filter(c=>c.sectionId.startsWith(topic+"."));
 if(scope.startsWith("f171-"))return f171Cards.filter(c=>c.sectionId===scope.slice(5));
 if(scope==="all")return cards.slice();
 if(areaById[scope])return cards.filter(function(c){return c.areaId===scope;});
 if(bySection[scope])return cards.filter(function(c){return c.sectionId===scope;});
 return [];
}
function sectionsFor(scope){
 if(scope==="all")return sections.slice();
 if(areaById[scope])return areaById[scope].sections.slice();
 if(bySection[scope])return [bySection[scope]];
 return [];
}
function practiceChooser(){
 return '<div class="grid">'+areas.map(function(a){return '<div class="paper area-card"><span class="number">TOPIC AREA '+a.number+'</span><h3>'+esc(a.title)+'</h3><p>'+a.sections.length+' practice prompts</p><div class="area-actions">'+link("practice/"+a.id,"Start practice","primary")+'</div></div>';}).join("")+'</div>';
}
/* One compact row per deck, the same for both units. */
function deckRows(rows){
 return '<div class="kr-decks">'+rows.map(([scope,title])=>'<a class="kr-deck" href="#cards/'+esc(scope)+'"><strong>'+esc(title)+'</strong><small>'+cardsFor(scope).length+' cards</small></a>').join("")+'</div>';
}
/* The flashcards page: both exam units, or F171 alone (where the Health and disease pages link). */
function f171Group(group){return group.id==="f171";}
function showFlashMenu(unit){
 const f171=unit==="f171",pre=f171?"f171-":"",pool=f171?f171Cards:allFlashCards,only=f171?f171Group:null;
 const due=cardsFor(pre+"due").length,secure=pool.filter(c=>review.secure(c.id)).length,secDue=cardsFor(pre+"secure").length,fresh=cardsFor(pre+"new").length;
 const old=restoreSession(),acts=[],idle=flashTopics?flashTopics.idle(only):"You are all caught up. Come back tomorrow.";
 if(old&&old.type==="cards"&&(!f171||old.scope.startsWith("f171")))acts.push({id:"resume",href:"#resume",label:"Resume your review ("+old.queue.length+" left)"});
 if(due)acts.push({id:"due",href:"#cards/"+pre+"due",label:"Start today’s review ("+due+" due)"});
 if(fresh)acts.push({id:"new",href:"#cards/"+pre+"new",label:"Learn new cards"});
 if(secDue)acts.push({id:"secure",href:"#cards/"+pre+"secure",label:"Check secure cards ("+secDue+" ready)"});
 if(cardsFor(pre+"weak").length)acts.push({id:"weak",href:"#cards/"+pre+"weak",label:"My weak cards"});
 const lead=acts[0]&&acts[0].id!=="weak"?acts[0]:null,visible=acts.filter(a=>a!==lead&&a.id==="secure"),more=acts.filter(a=>a!==lead&&a.id!=="secure");
 const button=(href,label,primary)=>'<a href="'+href+'" class="btn'+(primary?" primary":"")+'">'+esc(label)+'</a>';
 let h=(f171?crumb("flashcards","All flashcards"):crumb("home","Overview"))+'<div class="k-compact-hero"><div class="eyebrow">'+(f171?"F171":"F170 and F171")+' · Active recall</div><h1>'+(f171?"F171 flashcards":"Flashcards")+'</h1></div>';
 h+='<section class="kr-entry kr-lively"><h2>Flashcard review</h2>'+(review.stats(pool.map(c=>c.id)).seen?'<p class="kr-metrics"><span><strong>'+due+'</strong> due</span><span><strong>'+secure+'</strong> secure</span></p>':"")+
  (lead?'<div class="kr-actions">'+button(lead.href,lead.label,true)+visible.map(a=>button(a.href,a.label)).join("")+'</div>':(idle?'<p>'+idle+'</p>':''))+
  (flashTopics?flashTopics.markup(esc,{only,start:fresh?"#cards/"+pre+"new":""}):"")+
  '<details class="kr-more"><summary>More ways to practise</summary>'+(runner?runner.modeButtons():"")+
  '<div class="kr-actions">'+more.map(a=>button(a.href,a.label)).join("")+
  (f171?"":button("#cards/all","Mixed revision across F170")+button("#keyterms/f170","F170 key-term rounds"))+
  (f171Cards.length?button("#cards/f171","Mixed revision across F171")+button("#keyterms/f171","F171 key-term rounds"):"")+'</div>'+
  '<p class="kr-subtle">A card becomes secure when you recall it on four separate days. Secure cards are checked less often. If you miss one, it returns to your daily review.</p>'+(runner?runner.backup(()=>showFlashMenu(unit)):"")+'</details></section>';
 if(f171)f171TopicTitles.forEach((title,index)=>{
  const decks=f171Decks.filter(([section])=>section.startsWith((index+1)+"."));
  if(decks.length)h+='<h2 class="k-subhead">'+esc(title)+'</h2>'+deckRows(decks.map(([section,name])=>["f171-"+section,name]));
 });
 else{
  h+='<h2 class="k-subhead">F170 by topic</h2>'+deckRows(areas.map(a=>[a.id,a.title]));
  if(f171Cards.length)h+='<h2 class="k-subhead">F171 by topic</h2>'+deckRows(f171TopicTitles.map((title,i)=>["f171-a"+(i+1),title]));
 }
 render('<div class="k-wrap">'+h+'</div>');
 const redraw=()=>showFlashMenu(unit);
 if(flashTopics)flashTopics.bind(main,redraw);
 const box=main.querySelector(".kr-mode");
 if(box)box.onclick=ev=>{const b=ev.target.closest?ev.target.closest("[data-krmode]"):null;if(!b)return;runner.setMode(b.getAttribute("data-krmode"));redraw();const d=main.querySelector(".kr-more");if(d)d.open=true;};
}
function showPracticeMenu(){
 var st=stats();
 render('<div class="k-wrap">'+crumb("home","Overview")+'<div class="k-compact-hero"><div class="eyebrow">F170 · Explanation practice</div><h1>Explain the biology</h1><p>Write a short answer, then check the key points.</p></div><div class="k-quick-buttons"><a class="k-shortcut primary" href="#challenge/f170/all"><span class="k-mini-symbol">⚡</span><span><strong>Varied exam questions</strong><small>Choose, order, calculate, and explain</small></span></a><a class="k-shortcut secondary" href="#practice/all"><span class="k-mini-symbol">'+kIcon("book")+'</span><span><strong>Explanation-only practice</strong><small>'+st.sections+' independent prompts</small></span></a></div><h2 class="k-subhead">Choose a topic</h2>'+practiceChooser()+'</div>');
}
function createSession(type,scope){
 /* Nothing ticked yet: show the flashcards page, where the topics are chosen, instead of an empty set. */
 if(type==="cards"&&scope==="new"&&flashTopics&&!flashTopics.any())return showFlashMenu();
 if(type==="cards"&&scope==="f171-new"&&flashTopics&&!flashTopics.any(f171Group))return showFlashMenu("f171");
 var selected=type==="cards"?cardsFor(scope).map(function(x){return x.id;}):sectionsFor(scope).map(function(x){return x.id;});
 if(!selected.length)return empty("No items are available in this selection. Try another topic or review mode.");
 var n=(areaById[scope]||scope==="all")?10:12;
 selected=shuffle(selected);
 if(type==="cards"&&runner&&/^(?:f171-)?new$/.test(scope))selected=window.KeystoneFlashRunner.distinct(selected,id=>byCard[id].a);
 selected=selected.slice(0,n);
 active={type:type,scope:scope,queue:selected,initial:selected.length,completed:0,phase:"question",draft:"",first:{},correctFirst:0,started:Date.now()};
 if(type==="cards"&&runner)Object.assign(active,{route:"hb-"+scope,original:selected.slice(),complete:0,over:false,phase:"front",mode:runner.getMode(),secureAtStart:secureIds()});
 saveSession();drawSession();
}
function showCard(){
 var id=active.queue[0],c=byCard[id];if(!c){active.queue.shift();saveSession();return drawSession();}
 var h='<div class="flash-panel">'+crumb(...flashcardReturn(active.scope))+'<div class="eyebrow">'+esc(scopeName(active.scope))+'</div><h1>Recall the biology</h1>';
 h+='<section class="paper"><div class="flash-brow"><span>'+esc(c.sectionId)+' · '+esc(c.sectionTitle||bySection[c.sectionId].title)+'</span><span>'+active.completed+' / '+active.initial+' completed</span></div><div class="progress-track" role="progressbar" aria-label="Flashcards completed" aria-valuemin="0" aria-valuemax="'+active.initial+'" aria-valuenow="'+Math.min(active.completed,active.initial)+'"><div style="width:'+(100*active.completed/active.initial)+'%"></div></div>';
 h+='<div class="eyebrow">Question</div><p class="question">'+esc(c.q)+'</p><label for="typed" class="small muted">Your answer (optional)</label><input id="typed" class="typed" autocomplete="off" spellcheck="false" placeholder="Try to recall before revealing">';
 h+='<div class="action-row"><button class="button primary" type="button" data-action="reveal">Reveal answer</button>'+
  (c.id.startsWith("f171-")?'<button class="button quiet" type="button" data-action="recalled">I recalled it without typing</button>':'')+'</div>';
 h+='<div class="answer-box" id="answer-box" hidden><div class="eyebrow">Expected answer</div><p class="answer">'+esc(c.a)+'</p>'+(c.explain?'<p class="small">'+esc(c.explain)+'</p>':'')+'<p id="comparison" class="feedback" aria-live="polite"></p><div class="action-row"><button class="button secondary" data-action="again" type="button">Not yet · show again</button><button class="button primary" data-action="got-it" type="button">Got it</button></div></div></section>';
 h+='<p class="source-note">Equivalent accurate scientific wording may be acceptable. Use the expected answer to judge the underlying concept, not spelling alone.</p></div>';
 render(h);var input=document.getElementById("typed");if(input){input.value=active.draft||"";input.focus();input.addEventListener("input",function(){active.draft=input.value;saveSession();});input.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();var b=main.querySelector('[data-action="reveal"]');if(b)b.click();}});}
 if(active.phase==="answer")reveal(true);
}
function showPractice(){
 var id=active.queue[0],s=bySection[id];if(!s){active.queue.shift();saveSession();return drawSession();}
 var h='<div class="flash-panel">'+crumb("practice","Practice")+'<div class="eyebrow">'+esc(scopeName(active.scope))+'</div><h1>Apply your knowledge</h1>';
 h+='<section class="paper"><div class="flash-brow"><span>'+esc(s.id)+' · '+esc(s.title)+'</span><span>'+active.completed+' / '+active.initial+' completed</span></div><div class="progress-track" role="progressbar" aria-label="Practice prompts completed" aria-valuemin="0" aria-valuemax="'+active.initial+'" aria-valuenow="'+Math.min(active.completed,active.initial)+'"><div style="width:'+(100*active.completed/active.initial)+'%"></div></div>';
 h+='<div class="eyebrow">Independent question</div><p class="question">'+esc(s.scenario.prompt)+'</p><label class="small muted" for="typed">Write an explanation, then compare it with the suggested response</label><textarea id="typed" class="typed" rows="4" placeholder="Write your explanation before revealing the suggested response"></textarea>';
 h+='<button type="button" class="button primary" data-action="reveal">Compare with suggested response</button><div class="answer-box" id="answer-box" hidden><div class="eyebrow">Suggested response</div><p class="answer">'+esc(s.scenario.answer)+'</p><p>'+esc(s.scenario.explain)+'</p><p class="feedback">Consider whether your answer contains the key biological point. This is not an OCR mark scheme.</p><div class="action-row"><button type="button" class="button secondary" data-action="again">Need more practice</button><button type="button" class="button primary" data-action="got-it">Understood</button></div></div></section></div>';
 render(h);var input=document.getElementById("typed");if(input){input.value=active.draft||"";input.addEventListener("input",function(){active.draft=input.value;saveSession();});input.addEventListener("keydown",function(e){if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();var b=main.querySelector('[data-action="reveal"]');if(b)b.click();}});}
 if(active.phase==="answer")reveal(true);
}
function reveal(restored,silentRecall){
 if(!active||(!restored&&active.phase!=="question"))return;
 var box=document.getElementById("answer-box"),button=main.querySelector('[data-action="reveal"]'),field=document.getElementById("typed");
 if(!box||!button||!field)return;
 var answer=active.type==="cards"?byCard[active.queue[0]].a:"";
 var exact=active.type==="cards"?review.matches(field.value,answer,byCard[active.queue[0]].aliases):false;
 if(active.type==="cards"){
  const f171=active.queue[0].startsWith("f171-");
  const recalled=main.querySelector('[data-action="recalled"]');
  if(f171){
   if(!restored||active.retrievalAttempt===undefined)active.retrievalAttempt=Boolean(field.value.trim()||silentRecall);
   if(recalled)recalled.hidden=true;
   box.querySelector('[data-action="got-it"]').hidden=!active.retrievalAttempt;
  }
  var comp=document.getElementById("comparison");
  if(comp){
   if(exact){
    const animate=!restored&&!Object.hasOwn(active.first,active.queue[0]);
    comp.innerHTML=window.KeystoneFeedback.markup("correct",{label:"Your response matches an approved wording.",animate});
    comp.append(" Check your understanding before selecting Got it.");
   }else{
    comp.textContent=f171&&!active.retrievalAttempt?"Read the model, then try retrieving it again.":!field.value.trim()?"Compare what you recalled with the model answer.":"This is not an exact listed wording. A scientifically equivalent answer may still be correct: compare the meaning before grading.";
   }
  }
 }
 field.readOnly=true;box.hidden=false;button.hidden=true;active.draft=field.value;active.phase="answer";saveSession();
 if(!restored){var first=box.querySelector("button");if(first)first.focus();}
}
function rate(success){
 if(!active||active.phase!=="answer")return;
 if(success&&active.type==="cards"&&active.queue[0].startsWith("f171-")&&!active.retrievalAttempt)return;
 var id=active.queue.shift();if(!id)return;
 if(active.type==="cards"){review.mark(id,success);}else{var p=progress[id]||{seen:0,good:0};p.seen++;if(success)p.good++;progress[id]=p;storePractice();}
 if(!(id in active.first)){active.first[id]=success;if(success)active.correctFirst++;}
 if(success){active.completed++;}else{active.queue.push(id);}
 active.phase="question";active.draft="";delete active.retrievalAttempt;saveSession();drawSession();
}
function drawSession(){
 if(!active)return showHome();
 if(active.type==="cards"&&runner){
  /* A set saved before the shared review screens existed is converted so it can be resumed. */
  if(!Array.isArray(active.original)){active.original=active.queue.slice();active.complete=active.completed||0;active.over=false;active.phase="front";active.mode="flip";active.first=active.first||{};}
  return runner.adopt(active);
 }
 if(!active.queue.length)return finish();
 if(active.type==="cards")showCard();else showPractice();
}
function finish(){
 var old=active;if(!old)return showHome();active=null;saveSession();
 const cards=old.type==="cards";
 const heading=window.KeystoneFeedback.markup("complete",{label:"Session complete",animate:old.initial>=4});
 const [returnRoute,returnLabel]=cards?flashcardReturn(old.scope):["practice","Explanation practice"];
 var h='<div class="flash-panel">'+crumb(returnRoute,returnLabel)+'<h1>'+heading+'</h1><div class="paper panel"><h2>'+old.initial+' '+(cards?"flashcards":"questions")+' completed</h2><p>'+old.correctFirst+' marked “'+(cards?"Got it":"Understood")+'” on the first attempt. Items marked “'+(cards?"Not yet":"Need more practice")+'” were revisited in this set.</p>';
 if(cards)h+='<p>Cards you marked “Got it” are scheduled to return after an interval. Your review progress stays in this browser.</p>';
 h+='<div class="actions">'+link(returnRoute,"Back to "+returnLabel,"primary")+link("home","Back to overview")+'</div></div></div>';
 render(h);
}
function empty(message){render(crumb("home","Overview")+'<div class="empty"><h2>Nothing to review here</h2><p>'+esc(message)+'</p><div class="actions">'+link("flashcards","Choose flashcards","primary")+link("practice","Practice instead")+'</div></div>');}
function notFound(){render('<div class="empty"><h1>Topic not found</h1><p>Open the Human Biology overview to choose a unit.</p>'+link("home","Browse units","primary")+'</div>');}
function currentRoute(){
 const route=location.hash.slice(1)||"home";
 try{return decodeURIComponent(route);}catch(_){return route;}
}
function hasActiveActivity(){return !!active||!!window.KeystoneHumanChallenge?.isActive();}
function recordEntry(){
 if(typeof history==="undefined")return;
 const position=history.state?.humanBiologyEntry;
 if(Number.isInteger(position))previousEntry=position;
 else history.replaceState({...history.state,humanBiologyEntry:++previousEntry},"");
}
function runRoute(){
 var r=currentRoute();previousRoute=r;recordEntry();
 if(r==="home"||r==="units"||r==="find"){showHome(r);return;}
 if(r==="catchup"||r.startsWith("catchup/")){
  if(window.KeystoneHumanCatchup){
   window.KeystoneHumanCatchup.route(r,render);
   window.KeystoneHumanChallenge?.confirmReteach(r,!!main.querySelector(".k-catchup-concept"));
   return;
  }
  return notFound();
 }
 if(r==="knowledge"||r.startsWith("unit/")||r==="challenge"||r.startsWith("challenge/")||r.startsWith("revise/f170/")||r==="skills"||r.startsWith("skills/")){if(window.KeystoneHumanChallenge)return window.KeystoneHumanChallenge.route(r,render);return notFound();}
 if(r==="topics"){showTopics();return;}
 if(r==="keyterms"||r.startsWith("keyterms/")){if(window.KeystoneHumanKeyTerms)return window.KeystoneHumanKeyTerms.route(r,render);return notFound();}
 if(r==="flashcards"){showFlashMenu();return;}
 if(r==="flashcards/f171"){showFlashMenu("f171");return;}
 if(r==="practice"){showPracticeMenu();return;}
 if(r==="resume"){active=restoreSession();if(active){drawSession();}else empty("There is no unfinished set to resume.");return;}
 var m=/^(area|learn|cards|practice)\/([a-zA-Z0-9.-]+)$/.exec(r);
 if(!m)return notFound();
 if(m[1]==="area")return showArea(m[2]);
 if(m[1]==="learn"&&["1.1.1","1.1.3","1.2.1","3.3.2"].includes(m[2])&&window.KeystoneHumanCatchup){location.replace("#catchup/f170/"+m[2]);return;}
 if(m[1]==="learn")return showLearn(m[2]);
 if(m[1]==="cards"||m[1]==="practice"){var type=m[1]==="cards"?"cards":"practice";if(!active){var old=restoreSession();if(old&&old.type===type&&old.scope===m[2])active=old;}if(!active||active.type!==type||active.scope!==m[2])createSession(type,m[2]);else drawSession();return;}
}
function showLeave(callback,stay,reteachTo){
 var modal=document.getElementById("leave-dialog");
 pending=callback;var returnFocus=document.activeElement;modal.hidden=false;
 var keep=document.getElementById("leave-stay"),go=document.getElementById("leave-confirm");
 if(window.KeystoneHumanChallenge?.isActive())window.KeystoneHumanChallenge.prepareLeave();
 var failed=window.KeystoneHumanChallenge?.isActive()&&window.KeystoneHumanChallenge.saveFailed();
 // Work is saved as the pupil goes, so leaving needs no confirmation. Only warn when this device could not save.
 if(!failed){modal.hidden=true;pending=null;active=null;if(window.KeystoneHumanChallenge){if(reteachTo)window.KeystoneHumanChallenge.prepareReteach(reteachTo);window.KeystoneHumanChallenge.pause();}if(callback)callback();return;}
 document.getElementById("leave-desc").textContent=failed
  ? "Your work could not be saved on this device. It may be lost if you leave or reload this page or close the tab."
  : "Your work is saved in this browser. You can resume from the Human Biology overview.";
 keep.focus();
 keep.onclick=function(){modal.hidden=true;pending=null;if(stay)stay();if(returnFocus&&returnFocus.isConnected)returnFocus.focus();};
 go.onclick=function(){var cb=pending;pending=null;modal.hidden=true;active=null;if(window.KeystoneHumanChallenge){if(reteachTo)window.KeystoneHumanChallenge.prepareReteach(reteachTo);window.KeystoneHumanChallenge.pause();}if(cb)cb();};
}
document.addEventListener("keydown",function(e){
 var modal=document.getElementById("leave-dialog");
 if(!modal||modal.hidden)return;
 var keep=document.getElementById("leave-stay"),go=document.getElementById("leave-confirm");
 if(e.key==="Escape"){e.preventDefault();keep.click();return;}
 if(e.key==="Tab"&&((e.shiftKey&&document.activeElement===keep)||(!e.shiftKey&&document.activeElement===go))){
  e.preventDefault();(e.shiftKey?go:keep).focus();
 }
});
document.addEventListener("click",function(e){
 var action=e.target.closest("[data-action]");
 if(action){if(action.getAttribute("data-action")==="reveal")reveal(false);if(action.getAttribute("data-action")==="recalled")reveal(false,true);if(action.getAttribute("data-action")==="again")rate(false);if(action.getAttribute("data-action")==="got-it")rate(true);return;}
 var a=e.target.closest("a[href]");
 if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button>0)return;
 var href=a.getAttribute("href")||"";
 if(href==="#main"){e.preventDefault();main.focus();return;}
 if(!hasActiveActivity()||href==="#"+previousRoute)return;
 if(href.startsWith("#")||href.startsWith("/")){
  e.preventDefault();
  showLeave(function(){location.assign(href);},null,a.dataset.reteachTo);
 }
});
window.addEventListener("hashchange",function(){
 const next=currentRoute();
 if(hasActiveActivity()){
  if(next===previousRoute)return;
  const position=typeof history==="undefined"?null:history.state?.humanBiologyEntry;
  showLeave(runRoute,function(){
   if(Number.isInteger(position)&&position!==previousEntry)history.go(previousEntry-position);
   else if(typeof history!=="undefined"){
    history.replaceState({...history.state,humanBiologyEntry:++previousEntry},"","#"+previousRoute);
   }else location.hash="#"+previousRoute;
  });
  return;
 }
 runRoute();
});
window.addEventListener("beforeunload",function(e){if(hasActiveActivity()){e.preventDefault();e.returnValue="";}});
function replaceRoute(route){
 if(typeof history==="undefined")return;
 history.replaceState(history.state,"","#"+route);
 previousRoute=route;
}
window.KeystoneHumanApp={stats:stats,replaceRoute:replaceRoute,hasResume:()=>!!restoreSession(),content:function(){return {areas:areas.length,sections:sections.length,cards:cards.length};}};
runRoute();
})();
