/* "My topics" for flashcards: a student ticks the topics they have studied, and new cards come only from those.
   Cards already started still come back for review whatever is ticked. Used by every course's flashcard home.
   Until the student changes anything, the topics they have already started count as ticked. */
(function(root){
"use strict";
function create(O){
 var key=O.key,groups=O.groups||[],all=[];
 groups.forEach(function(g){g.topics.forEach(function(t){all.push(t.id);});});
 function stored(){try{var v=JSON.parse(root.localStorage.getItem(key)||"null");return v&&Array.isArray(v.ids)?v.ids.filter(function(id){return all.indexOf(id)>=0;}):null;}catch(_){return null;}}
 function chosen(){var s=stored();return s||all.filter(function(id){return !!(O.started&&O.started(id));});}
 function has(id){return all.indexOf(id)<0||chosen().indexOf(id)>=0;}
 function any(){return chosen().length>0;}
 function set(id,on){
  if(all.indexOf(id)<0)return;
  var now=chosen().filter(function(x){return x!==id;});if(on)now.push(id);
  try{root.localStorage.setItem(key,JSON.stringify({v:1,ids:all.filter(function(x){return now.indexOf(x)>=0;})}));}catch(_){}
 }
 function boxes(esc,only){
  var mine=chosen();
  return groups.filter(function(g){return !only||only(g);}).map(function(g){
   return '<fieldset class="kr-topic-group"><legend>'+esc(g.title)+'</legend>'+g.topics.map(function(t){
    return '<label class="kr-topic"><input type="checkbox" data-krtopic="'+esc(t.id)+'"'+(mine.indexOf(t.id)>=0?" checked":"")+'><span>'+esc(t.label)+'</span></label>';
   }).join("")+'</fieldset>';
  }).join("");
 }
 /* Before anything is ticked the list is the main thing on the page; afterwards it folds away. */
 function markup(esc,only){
  var n=chosen().length;
  if(!n)return '<section class="kr-topics kr-topics-first" id="kr-topics"><h2>Choose your topics</h2><p class="kr-subtle">Tick the topics you have studied. New cards only come from these. You can change this at any time.</p>'+boxes(esc,only)+'</section>';
  return '<details class="kr-topics" id="kr-topics"><summary>My topics ('+n+' of '+all.length+')</summary><p class="kr-subtle">New cards only come from ticked topics. Cards you have already started still come back.</p>'+boxes(esc,only)+'</details>';
 }
 /* After a tick the host redraws the page; keep the list open and the same box in focus. */
 function bind(scope,redraw){
  var box=(scope||root.document).querySelector("#kr-topics");if(!box)return;
  box.addEventListener("change",function(ev){
   var t=ev.target;if(!t||!t.getAttribute||!t.getAttribute("data-krtopic"))return;
   var id=t.getAttribute("data-krtopic");set(id,t.checked);redraw();
   var again=(scope||root.document).querySelector("#kr-topics");if(again&&again.tagName==="DETAILS")again.open=true;
   var same=again&&Array.prototype.filter.call(again.querySelectorAll("[data-krtopic]"),function(x){return x.getAttribute("data-krtopic")===id;})[0];if(same)same.focus();
  });
 }
 /* On a topic's own page: one button that adds the topic to, or takes it out of, the student's flashcards. */
 function label(on){return on?"\u2713 In my flashcards":"+ Add this topic to my flashcards";}
 function button(id,esc){
  if(all.indexOf(id)<0)return "";
  var on=chosen().indexOf(id)>=0;
  return '<p class="kr-topic-add-row"><button type="button" class="btn kr-topic-add" data-krtopic-add="'+esc(id)+'" data-krtopic-key="'+esc(key)+'" aria-pressed="'+on+'">'+label(on)+'</button></p>';
 }
 if(root.document&&root.document.addEventListener)root.document.addEventListener("click",function(ev){
  var b=ev.target&&ev.target.closest?ev.target.closest("[data-krtopic-add]"):null;
  if(!b||b.getAttribute("data-krtopic-key")!==key)return;
  var id=b.getAttribute("data-krtopic-add"),on=chosen().indexOf(id)<0;
  set(id,on);b.setAttribute("aria-pressed",String(on));b.textContent=label(on);
 });
 return {chosen:chosen,has:has,any:any,set:set,markup:markup,bind:bind,button:button,count:function(){return all.length;}};
}
root.KeystoneFlashTopics={create:create};
})(typeof window!=="undefined"?window:globalThis);
