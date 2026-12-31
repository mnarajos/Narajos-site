/* "My topics" for flashcards: a student ticks the topics they have studied, and new cards come only from those.
   Cards already started still come back for review whatever is ticked. Used by every course's flashcard home.
   Until the student changes anything, the topics they have already started count as ticked. */
(function(root){
"use strict";
function create(O){
 var key=O.key,groups=O.groups||[],home=O.home||"#flashcards",all=[],unsaved=null;
 groups.forEach(function(g){(g.all||g.topics).forEach(function(t){all.push(t.id);});});
 function known(ids){return ids.filter(function(id){return all.indexOf(id)>=0;});}
 function stored(){try{var v=JSON.parse(root.localStorage.getItem(key)||"null");return v&&Array.isArray(v.ids)?known(v.ids):null;}catch(_){return null;}}
 function chosen(){var s=unsaved||stored();return s||all.filter(function(id){return !!(O.started&&O.started(id));});}
 function has(id){return all.indexOf(id)<0||chosen().indexOf(id)>=0;}
 /* "only" limits a question to some of the groups: a subject's own flashcards page shows that subject alone. */
 function listed(only){var ids=[];groups.forEach(function(g){if(!only||only(g))g.topics.forEach(function(t){ids.push(t.id);});});return ids;}
 function chosenIn(only){var mine=chosen();return listed(only).filter(function(id){return mine.indexOf(id)>=0;});}
 function any(only){return chosenIn(only).length>0;}
 /* One topic or several at once. If the browser will not save, the choice still holds until the page closes. */
 function set(id,on){
  var ids=known(Array.isArray(id)?id:[id]);if(!ids.length)return;
  var now=chosen().filter(function(x){return ids.indexOf(x)<0;});if(on)now=now.concat(ids);
  now=all.filter(function(x){return now.indexOf(x)>=0;});
  try{root.localStorage.setItem(key,JSON.stringify({v:1,ids:now}));unsaved=null;}catch(_){unsaved=now;}
 }
 function groupMarkup(g,index,esc,mine,fold,first){
  var ids=g.topics.map(function(t){return t.id;}),n=ids.filter(function(id){return mine.indexOf(id)>=0;}).length,full=n===ids.length;
  var word=(full?"Untick all ":"Tick all ")+ids.length;
  var rows=(ids.length>2?'<button type="button" class="kr-linkbtn kr-topic-all" data-krtopic-all="'+index+'" aria-label="'+esc(word+": "+g.title)+'">'+word+'</button>':"")+
   g.topics.map(function(t){
    return '<label class="kr-topic"><input type="checkbox" data-krtopic="'+esc(t.id)+'"'+(mine.indexOf(t.id)>=0?" checked":"")+'><span>'+esc(t.label)+'</span></label>';
   }).join("");
  if(!fold)return '<fieldset class="kr-topic-group"><legend>'+esc(g.title)+'</legend>'+rows+'</fieldset>';
  return '<details class="kr-topic-group kr-topic-fold" data-krgroup="'+index+'"'+(n||first?" open":"")+'><summary><span>'+esc(g.title)+'</span> <span class="kr-topic-count">'+n+' of '+ids.length+'</span></summary><div role="group" aria-label="'+esc(g.title)+'">'+rows+'</div></details>';
 }
 /* Before anything is ticked the list is the main thing on the page; afterwards it folds away as "My topics".
    A long list with several headings (GCSE has 24 topics) folds by heading, with the first one open.
    o.only: which groups to show. o.start: address of a new set, given only when ticked topics have cards left. */
 function markup(esc,o){
  o=o||{};
  var mine=chosen(),total=listed(o.only).length,n=chosenIn(o.only).length,k=0;
  var shown=groups.filter(function(g){return !o.only||o.only(g);}).length,fold=shown>1&&total>10;
  var lists=groups.map(function(g,index){return o.only&&!o.only(g)?"":groupMarkup(g,index,esc,mine,fold,!n&&k++===0);}).join("");
  if(!n)return '<section class="kr-topics kr-topics-first" id="kr-topics"><h2>Choose your topics</h2><p class="kr-subtle">Tick the topics you have studied. New cards only come from these. You can change this at any time.</p>'+lists+'</section>';
  return '<details class="kr-topics" id="kr-topics"><summary>My topics ('+n+' of '+total+')</summary><p class="kr-subtle">New cards only come from ticked topics. Cards you have already started still come back.</p>'+lists+
   (o.start?'<div class="kr-topics-go"><a class="btn primary" href="'+esc(o.start)+'">Start with these topics</a></div>':"")+'</details>';
 }
 /* What to say when nothing is due and every card in the ticked topics has been started. */
 function idle(only){
  var n=chosenIn(only).length;
  return !n?"":n<listed(only).length?"You are all caught up. Tick another topic to learn more, or come back tomorrow.":"You are all caught up. Come back tomorrow.";
 }
 /* A tick redraws the host's page. Keep the lists that were open open, keep focus on the same control, and keep
    that control where it was on the screen, so the page does not jump under the student's finger. */
 function bind(scope,redraw){
  var from=scope||root.document,box=from.querySelector("#kr-topics");if(!box)return;
  function change(control,selector,act){
   var open=Array.prototype.filter.call(box.querySelectorAll("[data-krgroup]"),function(d){return d.open;}).map(function(d){return d.getAttribute("data-krgroup");});
   var top=control.getBoundingClientRect().top;
   act();redraw();
   var again=from.querySelector("#kr-topics");if(!again)return;
   if(again.tagName==="DETAILS")again.open=true;
   Array.prototype.forEach.call(again.querySelectorAll("[data-krgroup]"),function(d){if(open.indexOf(d.getAttribute("data-krgroup"))>=0)d.open=true;});
   var same=again.querySelector(selector);if(!same)return;
   same.focus({preventScroll:true});
   var y=(root.pageYOffset||0)+same.getBoundingClientRect().top-top;
   try{root.scrollTo({top:y,behavior:"instant"});}catch(_){root.scrollTo(0,y);}
  }
  box.addEventListener("change",function(ev){
   var t=ev.target,id=t&&t.getAttribute&&t.getAttribute("data-krtopic");if(!id)return;
   var on=t.checked;change(t,'[data-krtopic="'+id+'"]',function(){set(id,on);});
  });
  box.addEventListener("click",function(ev){
   var b=ev.target&&ev.target.closest?ev.target.closest("[data-krtopic-all]"):null;if(!b)return;
   var index=b.getAttribute("data-krtopic-all"),g=groups[Number(index)];if(!g)return;
   var ids=g.topics.map(function(t){return t.id;}),mine=chosen(),full=ids.every(function(id){return mine.indexOf(id)>=0;});
   change(b,'[data-krtopic-all="'+index+'"]',function(){set(ids,!full);});
  });
 }
 /* On a topic's own page: one button that adds the topic to, or takes it out of, the student's flashcards. Once it is
    in, a link beside it opens their flashcards, so the next step is in view. */
 function label(on){return on?"\u2713 In my flashcards":"+ Add this topic to my flashcards";}
 function openLink(){return '<a class="kr-linkbtn kr-topic-open" href="'+home+'">Open my flashcards</a>';}
 function button(id,esc){
  if(all.indexOf(id)<0)return "";
  var on=chosen().indexOf(id)>=0;
  return '<div class="kr-topic-add-row"><button type="button" class="btn kr-topic-add" data-krtopic-add="'+esc(id)+'" data-krtopic-key="'+esc(key)+'" aria-pressed="'+on+'">'+label(on)+'</button>'+(on?" "+openLink():"")+'</div>';
 }
 if(root.document&&root.document.addEventListener)root.document.addEventListener("click",function(ev){
  var b=ev.target&&ev.target.closest?ev.target.closest("[data-krtopic-add]"):null;
  if(!b||b.getAttribute("data-krtopic-key")!==key)return;
  var id=b.getAttribute("data-krtopic-add"),on=chosen().indexOf(id)<0;
  set(id,on);b.setAttribute("aria-pressed",String(on));b.textContent=label(on);
  var link=b.parentNode.querySelector(".kr-topic-open");
  if(on&&!link)b.insertAdjacentHTML("afterend"," "+openLink());else if(!on&&link)link.remove();
 });
 return {chosen:chosen,has:has,any:any,set:set,markup:markup,idle:idle,bind:bind,button:button,count:function(){return all.length;}};
}
root.KeystoneFlashTopics={create:create};
})(typeof window!=="undefined"?window:globalThis);
