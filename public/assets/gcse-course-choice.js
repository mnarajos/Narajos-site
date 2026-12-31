/* GCSE Combined or Triple: one saved choice for the GCSE course and its lesson pages.
 * Combined (AQA Trilogy) is the default. Triple adds the biology-, chemistry- and physics-only
 * content, which carries a "Triple only" tag.
 * See docs/course-skin-standard.md, "GCSE Combined and Triple".
 */
(function(){
 "use strict";
 var KEY="narajos-gcse-course-v1",root=document.documentElement,current="combined";
 var NAMES={combined:"Combined",triple:"Triple"};
 function other(){return current==="triple"?"combined":"triple";}
 function read(){try{return localStorage.getItem(KEY)==="triple"?"triple":"combined";}catch(_){return current;}}
 function store(){try{localStorage.setItem(KEY,current);}catch(_){/* the choice still holds on this page */}}
 function paint(){root.dataset.gcseCourse=current;}
 current=read();
 // A teacher's link (?course=triple) sets the choice once, then leaves the address, so a later switch holds.
 var address=new URL(location.href),asked=address.searchParams.get("course");
 if(asked==="triple"||asked==="combined"){
  current=asked;store();address.searchParams.delete("course");
  history.replaceState(history.state,"",address);
 }
 paint();

 function announce(from){document.dispatchEvent(new CustomEvent("narajos:gcse-course",{detail:{course:current,from:from||""}}));}
 function set(course,from){
  if(course===current||!NAMES[course])return;
  current=course;store();paint();updateBar();announce(from);
 }
 // A page kept by the browser's Back button, or open in another tab, follows the latest choice.
 function catchUp(){var saved=read();if(saved!==current){current=saved;paint();updateBar();announce("elsewhere");}}
 window.addEventListener("pageshow",function(event){if(event.persisted)catchUp();});
 window.addEventListener("storage",function(event){if(event.key===KEY)catchUp();});

 // The two-part switch on the GCSE front and list pages.
 function switchMarkup(){
  return '<div class="gcse-course-switch" role="group" aria-label="My course"><span aria-hidden="true">My course</span><span class="gcse-course-seg">'+
   ["combined","triple"].map(function(course){
    return '<button type="button" data-gcse-course-set="'+course+'" aria-pressed="'+(course===current)+'">'+NAMES[course]+'</button>';
   }).join("")+'</span></div>';
 }
 // The tag looks like a label, not a link, but it is a real button.
 function tagMarkup(){return '<button type="button" class="triple-tag" data-triple-tag aria-haspopup="dialog">Triple only</button>';}

 var box=null;
 function openBox(message){
  if(!box){
   box=document.createElement("dialog");
   box.className="gcse-course-box";
   box.setAttribute("aria-labelledby","gcse-course-box-text");
   box.innerHTML='<p id="gcse-course-box-text"></p><div><button type="button" class="gcse-course-go"></button><button type="button" class="gcse-course-stay"></button></div>';
   document.body.append(box);
   box.querySelector(".gcse-course-stay").addEventListener("click",function(){box.close();});
   box.querySelector(".gcse-course-go").addEventListener("click",function(){box.close();set(other(),"box");});
   box.addEventListener("click",function(event){if(event.target===box)box.close();});
  }
  box.querySelector("p").textContent=message;
  box.querySelector(".gcse-course-go").textContent="Switch to "+NAMES[other()];
  box.querySelector(".gcse-course-stay").textContent="Stay in "+NAMES[current];
  box.showModal();
 }

 // Lesson pages: a button in the top bar, only where the lesson has Triple content.
 // The word is the course the student is on; the boxed arrows mean "switch".
 function updateBar(){
  var bar=document.querySelector(".topbar-inner.course-bar"),button=document.querySelector(".gcse-course-chip");
  if(!button&&bar&&document.querySelector("[data-triple]")){
   button=document.createElement("button");
   button.type="button";
   button.className="gcse-course-chip";
   button.setAttribute("aria-haspopup","dialog");
   button.innerHTML='<span></span><span class="gcse-course-arrows" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/></svg></span>';
   var home=bar.querySelector(":scope > a.narajos-home");
   if(home)home.before(button);else bar.append(button);
   button.addEventListener("click",function(){
    var extra=document.querySelectorAll("[data-triple]").length;
    openBox(current==="triple"?"You are on Triple Science. Switch to Combined?":
     "You are on Combined Science. Triple has "+(extra===1?"1 more part":extra+" more parts")+" in this lesson. Switch to Triple?");
   });
  }
  if(!button)return;
  button.firstElementChild.textContent=NAMES[current];
  button.title="You are on "+NAMES[current]+". Switch to "+NAMES[other()]+"?";
  button.setAttribute("aria-label",NAMES[current]+". Switch to "+NAMES[other()]);
 }
 document.addEventListener("DOMContentLoaded",updateBar);
 document.addEventListener("narajos:triple-content",updateBar);

 document.addEventListener("click",function(event){
  var choice=event.target.closest("[data-gcse-course-set]");
  if(choice){set(choice.dataset.gcseCourseSet,"switch");return;}
  if(event.target.closest("[data-triple-tag]"))openBox("This part is only for Triple Science. Switch to Combined to hide it?");
 });
 window.NarajosGcseCourse={isTriple:function(){return current==="triple";},set:set,switchMarkup:switchMarkup,tagMarkup:tagMarkup};
})();
