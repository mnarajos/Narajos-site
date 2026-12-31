/* GCSE Combined Science flashcards. Uses KeystoneReview and the topic-specific data files. */
(function(root){
"use strict";
function create(env){
 var E=env, engine=root.KeystoneReview.open("gcse-trilogy-8464");
 var prefKey="narajos-gcse-fc-pref-v1", activeKey="narajos-gcse-fc-active-v1", pref={typed:false};
 try{Object.assign(pref,JSON.parse(localStorage.getItem(prefKey)||"{}"));}catch(_){}
 var cards=[],byId={},active=null;
 var topicInfo={};
 E.SCI.forEach(function(sc){sc.topics.forEach(function(t){topicInfo[t[0]]={name:t[2],subject:sc.name};});});
 /* Flashcard topics that exist only in Triple. A deck listed here joins its subject and paper once it has cards,
    and is offered only while Triple is on. Every card in it must be marked "triple". */
 var TRIPLE_DECKS=[{id:"p8",name:"Space physics",subject:"Physics",paper:"p2"}];
 TRIPLE_DECKS=TRIPLE_DECKS.filter(function(d){return (root.KeystoneGcseDecks||{})[d.id];});
 TRIPLE_DECKS.forEach(function(d){topicInfo[d.id]={name:d.name,subject:d.subject,triple:true};});
 function topicsOn(list){return list.filter(function(id){return !(topicInfo[id]&&topicInfo[id].triple)||E.isTriple();});}
 function papersNow(){return E.PAPERS.map(function(p){return Object.assign({},p,{topics:topicsOn(p.topics.concat(TRIPLE_DECKS.filter(function(d){return d.paper===p.id&&p.topics.indexOf(d.id)<0;}).map(function(d){return d.id;})))});});}
 Object.keys(root.KeystoneGcseDecks||{}).forEach(function(t){
  (root.KeystoneGcseDecks[t]||[]).forEach(function(row,i){
   var card={id:t+"-"+String(i+1).padStart(3,"0"),topic:t,front:row[0],back:row[1],
    aliases:row[2]||[],tier:row[3]||"F",triple:row[4]==="triple"};
   cards.push(card);byId[card.id]=card;
  });
 });
 /* Photo cards have their own IDs, so adding one never moves another card. */
 (root.KeystoneFlashPhotos?root.KeystoneFlashPhotos.cards("gcse"):[]).forEach(function(p){
  var c={id:p.deck+"-photo"+p.key,topic:p.deck,front:p.front,back:p.back,aliases:p.aliases,tier:p.tier,photos:p.photos};
  cards.push(c);byId[c.id]=c;
 });
 /* My topics: new cards come only from the topics the student has ticked. */
 var topics=root.KeystoneFlashTopics?root.KeystoneFlashTopics.create({key:"narajos-gcse-flashcard-topics-v1",
  groups:E.SCI.map(function(sc){
   var all=sc.topics.filter(function(t){return (root.KeystoneGcseDecks||{})[t[0]]&&!TRIPLE_DECKS.some(function(d){return d.id===t[0];});}).map(function(t){return {id:t[0],label:t[2]};})
    .concat(TRIPLE_DECKS.filter(function(d){return d.subject===sc.name;}).map(function(d){return {id:d.id,label:d.name+" (Triple only)"};}));
   /* "all" keeps a Triple tick while Combined is on; "topics" is what is offered now. */
   return {title:sc.name,subject:sc.topics[0][0].charAt(0),all:all,get topics(){var on=topicsOn(all.map(function(t){return t.id;}));return all.filter(function(t){return on.indexOf(t.id)>=0;});}};
  }),
  started:function(t){return cards.some(function(c){return c.topic===t&&!!engine.get(c.id);});}}):null;
 function isNew(c){return !engine.get(c.id)&&(!topics||topics.has(c.topic));}
 function valid(card){return card&&!(card.tier==="H"&&E.getTier()==="F")&&!(card.triple&&!E.isTriple());}
 function subjectForRoute(route){return (/^flash(?:cards|review|weak|mixed|resume|secure)-([bcp])$|^(?:cards|paperflash)-([bcp])\d+$/.exec(route)||[]).slice(1).find(Boolean);}
 function menuLink(subject){return "#flashcards"+(subject?"-"+subject:"");}
 function reviewPool(subject){return cards.filter(function(c){return valid(c)&&(!subject||c.topic.startsWith(subject));});}
 function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
 /* Reverse definitions were removed (21 December 2026); saved sets that contain them are ignored. */
 function card(id){return Object.prototype.hasOwnProperty.call(byId,id)?byId[id]:null;}
 function storePrefs(){try{localStorage.setItem(prefKey,JSON.stringify(pref));}catch(_){}}
 function saveActive(){try{if(active&&!active.over)localStorage.setItem(activeKey,JSON.stringify(active));else localStorage.removeItem(activeKey);}catch(_){}}
 function restored(){
  try{var a=JSON.parse(localStorage.getItem(activeKey)||"null");if(!a||a.over||!Array.isArray(a.queue)||!a.queue.length||!a.route||!Array.isArray(a.original))return null;
   if(!a.queue.every(function(id){return !!card(id);})){return null;}return a;
  }catch(_){return null;}
 }
 function stats(subject){return engine.stats(reviewPool(subject).map(function(c){return c.id;}));}
 function secureIds(){return cards.filter(function(c){return engine.secure(c.id);}).map(function(c){return c.id;});}
 function menu(subject){
  active=null;
  var suffix=subject?"-"+subject:"";
  var sc=subject&&E.SCI.find(function(item){return item.topics[0][0].startsWith(subject);});
  var pool=reviewPool(subject),ids=pool.map(function(c){return c.id;}),resume=restored();
  var only=subject?function(g){return g.subject===subject;}:null,idle=topics?topics.idle(only):"You are all caught up. Come back tomorrow.";
  var hasResume=resume&&(!subject||subjectForRoute(resume.route)===subject);
  var due=pool.filter(function(c){return engine.due(c.id)&&!engine.secure(c.id);}).length;
  var secureAll=pool.filter(function(c){return engine.secure(c.id);}),secDue=secureAll.filter(function(c){return engine.due(c.id);}).length;
  var fresh=pool.filter(isNew).length,st=engine.stats(ids),weak=st.weak;
  var papers=papersNow().filter(function(p){return !subject||p.id.startsWith(subject);});
  var acts=[];
  if(hasResume)acts.push({id:"resume",href:"#flashresume"+suffix,label:"Resume your review ("+resume.queue.length+" left)"});
  if(due)acts.push({id:"due",href:"#flashreview"+suffix,label:"Start today’s review ("+due+" due)"});
  if(fresh)acts.push({id:"new",href:"#flashmixed"+suffix,label:"Learn new cards"});
  if(secDue)acts.push({id:"secure",href:"#flashsecure"+suffix,label:"Check secure cards ("+secDue+" ready)"});
  if(weak)acts.push({id:"weak",href:"#flashweak"+suffix,label:"My weak cards"});
  var main=acts[0]&&acts[0].id!=="weak"?acts[0]:null,visible=acts.filter(function(a){return a!==main&&a.id==="secure";}),more=acts.filter(function(a){return a!==main&&a.id!=="secure";});
  var h='<p class="crumb"><a href="#">← GCSE Science</a></p><h1>'+(sc?E.esc(sc.name)+' flashcards':'Flashcards')+'</h1>'+
   (E.subjectShortcuts?.(subject,"flashcards")||"")+(subject?"":(E.toolSubjects?.("flashcards")||""))+
   (subject?'<nav class="gcse-study-shortcuts" aria-label="Flashcards by paper">'+papers.map(function(p){
    return '<a class="btn" href="#paperflash-'+p.id+'">'+E.esc(p.name.replace(sc.name+" ",""))+'</a>';
   }).join("")+'</nav>':'')+
   '<section class="kr-entry kr-lively"><h2>Flashcard review</h2>'+(st.seen?'<p class="kr-metrics"><span><strong>'+due+'</strong> due</span><span><strong>'+secureAll.length+'</strong> secure</span></p>':'')+
   (main?'<div class="kr-actions"><a href="'+main.href+'" class="btn primary">'+E.esc(main.label)+'</a>'+visible.map(function(a){return '<a href="'+a.href+'" class="btn">'+E.esc(a.label)+'</a>';}).join("")+'</div>':(idle?'<p>'+idle+'</p>':''))+
   (topics?topics.markup(E.esc,{only:only,start:fresh?"#flashmixed"+suffix:""}):'')+
   '<details class="kr-more"><summary>More ways to practise</summary>'+runner.modeButtons()+
   (more.length?'<div class="kr-actions">'+more.map(function(a){return '<a href="'+a.href+'" class="btn">'+E.esc(a.label)+'</a>';}).join("")+'</div>':'')+
   '<p class="kr-subtle">A card becomes secure when you recall it on four separate days. Secure cards are checked less often. If you miss one, it returns to your daily review.</p>'+runner.backup(function(){menu(subject);})+'</details></section>';
  papers.forEach(function(p){
   var pcs=pool.filter(function(c){return p.topics.indexOf(c.topic)>=0;});
   h+='<section class="kr-section"><h2>'+E.esc(p.name)+'</h2><p class="kr-subtle">'+pcs.length+' recall cards</p>'+
     (subject?'':'<div class="kr-actions"><a href="#paperflash-'+p.id+'" class="btn">Mixed cards for this paper</a></div>')+'<div class="kr-decks">';
   p.topics.forEach(function(t){
    var info=topicInfo[t],list=pool.filter(function(c){return c.topic===t;}),n=engine.stats(list.map(function(c){return c.id;}));
    if(info)h+='<a class="kr-deck" href="#cards-'+t+'"><strong>'+E.esc(info.name)+'</strong><small>'+list.length+' cards · '+n.seen+' practised · '+n.due+' due</small></a>';
   });
   h+='</div></section>';
  });
  E.render(h);
  if(topics)topics.bind(document,function(){menu(subject);});
  var box=document.querySelector(".kr-mode");
  if(box)box.onclick=function(ev){var b=ev.target.closest?ev.target.closest("[data-krmode]"):null;if(!b)return;runner.setMode(b.getAttribute("data-krmode"));menu(subject);var d=document.querySelector(".kr-more");if(d)d.open=true;};
 }
 function select(route){
  var base=reviewPool(subjectForRoute(route)),ids=[];
  if(/^flashreview(?:-[bcp])?$/.test(route)){
   ids=base.filter(function(c){return engine.due(c.id)&&!engine.secure(c.id);});
   return shuffle(ids).slice(0,20).map(function(c){return c.id;});
  }
  else if(/^flashsecure(?:-[bcp])?$/.test(route)){
   ids=base.filter(function(c){return engine.secure(c.id)&&engine.due(c.id);});
   return shuffle(ids).slice(0,20).map(function(c){return c.id;});
  }
  else if(/^flashweak(?:-[bcp])?$/.test(route)){
   ids=base.filter(function(c){return engine.weak(c.id);});
   return shuffle(ids).map(function(c){return c.id;});
  }
  else if(/^flashmixed(?:-[bcp])?$/.test(route))ids=root.KeystoneFlashRunner.distinct(shuffle(base.filter(isNew)),function(c){return c.back;}).slice(0,12);
  else if(/^cards-[bcp]\d+$/.test(route))ids=base.filter(function(c){return c.topic===route.slice(6);});
  else if(/^paperflash-[bcp]\d$/.test(route)){
   var p=papersNow().filter(function(p){return p.id===route.slice(11);})[0];ids=p?base.filter(function(c){return p.topics.indexOf(c.topic)>=0;}):[];
   ids=shuffle(ids).slice(0,15);
  }
  return shuffle(ids).map(function(c){return c.id;});
 }
 function applyTier(session){
  if(!session)return session;
  var allowed=function(id){return valid(card(id));};
  var oldFront=session.queue[0];
  if(!session.original.every(allowed))delete session.undo;
  session.queue=session.queue.filter(allowed);
  if(oldFront!==session.queue[0]){session.phase="front";delete session.draftId;delete session.draft;}
  session.original=session.original.filter(allowed);
  session.complete=Math.min(session.complete,session.original.length);
  return session;
 }
 var deckReturn;
 /* The card screen, Type it / Flip it, hints, "my answer was right too" and the end screen are the shared flashcard runner. */
 /* Typed answers: the shared matcher, with this course's answer rules from /gcse/flashcard-rules.js. */
 var rules=root.KeystoneGcseFlashRules||{},FM=root.KeystoneFlashMatch.create({alts:rules.ALTS,strict:rules.STRICT,twins:rules.TWINS,hintAuto:rules.FHINT_AUTO,flip:rules.FLIP,board:"AQA",
  terms:function(){var t=[];cards.forEach(function(c){[c.back].concat(c.aliases||[]).forEach(function(w){t.push(w);});});return t;}});
 var runner=root.KeystoneFlashRunner.create({
  engineId:"gcse-trilogy-8464",storageKey:activeKey,modeKey:"narajos-gcse-review-mode-v1",
  render:E.render,esc:E.esc,fmt:E.esc,lookup:function(id){var c=card(id);return c?{id:c.id,deck:c.topic,front:c.front,back:c.back,aliases:c.aliases||[],note:"",photos:c.photos}:null;},
  get leaveHref(){return deckReturn;},
  /* Long definitions cannot be typed word for word, so those cards use Flip it even in Type it mode. */
  typeable:function(base){return String(base.back).trim().split(/\s+/).length<=5;},
  learn:function(base){var c=card(base.id);return c&&c.topic?{href:"#topic-"+c.topic}:null;},
  leaveLabel:"✕ Leave flashcards",
  context:function(base){var c=card(base.id),t=c&&topicInfo[c.topic],paper=active&&E.PAPERS.find(function(p){return active.route==="paperflash-"+p.id;});return [paper&&paper.name,t?t.name:"Mixed science"].filter(Boolean).join(" · ");},
  fmatch:FM.match,fnote:FM.note,freject:FM.reject,fhintAuto:FM.hintAuto,flipOnly:FM.flipOnly,
  reportsUrl:function(){return "/api/answer-reports";},
  reportRef:function(base){var m=/^([a-z0-9]+)-([a-z0-9]+)$/.exec(base.id)||[];return {deck:m[1]||"gcse",id:(m[1]||"gcse")+":"+(m[2]||"0")};},
  quips:["Science-tific! 🔬","You’re on a roll! 🧪","Another set secured! 🌟","Recall power activated! ⚡"],
  finishLinks:function(ctx){
   var subject=active?subjectForRoute(active.route):"",suffix=subject?"-"+subject:"";
   var fresh=reviewPool(subject).filter(isNew).length;
   return {back:deckReturn||menuLink(subject),more:ctx.good&&fresh>0?{href:"#flashmixed"+suffix,label:"Learn "+Math.min(12,fresh)+" new cards"}:null};
  }
 });
 function session(route,previousHash){
  var subjectCode=subjectForRoute(route);
  var fallback=route.startsWith("paperflash-")?"#paper-"+route.slice(11):menuLink(subjectCode);
  var previousIsOrigin=previousHash===menuLink(subjectCode)||previousHash==="#flashcards"||
   previousHash===fallback||route.startsWith("cards-")&&previousHash?.split("?")[0]==="#topic-"+route.slice(6);
  deckReturn=history.state?.deckReturn||(previousIsOrigin?previousHash:fallback);
  history.replaceState({...history.state,deckReturn:deckReturn},"");
  var prior=applyTier(restored()),subject=subjectForRoute(route);
  /* Nothing ticked yet: show the flashcards page, where the topics are chosen, instead of an empty set. */
  if(/^flashmixed(?:-[bcp])?$/.test(route)&&topics&&!topics.any(subject?function(g){return g.subject===subject;}:null))return menu(subject);
  if(/^flashresume(?:-[bcp])?$/.test(route)){
   if(!prior||!prior.queue.length||subject&&subjectForRoute(prior.route)!==subject)return empty("There is no unfinished flashcard session for this subject and tier.",subject);
   active=prior;
   return show();
  }
  if(prior&&prior.route===route&&prior.queue.length){active=prior;return show();}
  var ids=select(route);
  if(!ids.length)return empty(route.startsWith("flashreview")?"No reviews are due yet. Choose a topic to learn new cards.":route.startsWith("flashsecure")?"No secure cards are ready for a check yet.":route.startsWith("flashweak")?"No weak cards recorded yet. Practise some flashcards first.":"No cards are available for this selection.",subject);
  active={route:route,original:ids.slice(),queue:ids.slice(),first:{},complete:0,over:false,phase:"front",mode:runner.getMode(),secureAtStart:secureIds()};
  saveActive();
  show();
 }
 function empty(message,subject){
  active=null;
  var back=menuLink(subject);
  E.render('<p class="crumb"><a href="'+E.esc(back)+'">← Flashcards</a></p><h1>Flashcards</h1><div class="kr-empty"><p>'+E.esc(message)+'</p><a class="btn primary" href="'+E.esc(back)+'">Choose cards</a></div>');
 }
 function show(){
  if(!active||!active.queue.length)return finished();
  var c=card(active.queue[0]);if(!c||!valid(c)){var excluded=active.queue.shift();active.original=active.original.filter(function(id){return id!==excluded;});saveActive();return show();}
  runner.adopt(active);
 }
 function finished(){
  if(!active)return menu();
  runner.adopt(active);
 }
 function route(hash,previousHash){
  if(/^flashcards(?:-[bcp])?$/.test(hash))return menu(subjectForRoute(hash));
  if(/^flash(?:review|weak|mixed|resume|secure)(?:-[bcp])?$/.test(hash)||/^cards-[bcp]\d+$/.test(hash)||/^paperflash-[bcp]\d$/.test(hash))return session(hash,previousHash);
  menu();
 }
 function isActive(){return !!(active&&!active.over);}
 return {route:route,leave:function(){active=null;},isActive:isActive,stats:stats,dueCount:function(){return reviewPool().filter(function(c){return engine.due(c.id)&&!engine.secure(c.id);}).length;},topicButton:function(t){return topics?topics.button(t,E.esc):"";},hasContent:function(){return cards.length>0;},count:function(){return cards.length;}};
}
root.KeystoneGcseFlash={create:create};
})(window);
