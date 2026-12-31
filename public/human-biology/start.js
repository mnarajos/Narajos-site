/* Quick start for Human Biology. The front page is in index.html; the unit and topic lists are in start-pages.js (both
   written by scripts/human-start-pages.mjs). They show at once, while the course itself loads. A page that is not in the
   lists shows "Opening…". When app.js is ready it draws the same page with the student's own progress and takes over. */
(function(){
 "use strict";
 var main=document.getElementById("main"),pages=window.KeystoneHumanStartPages||{},home=main.innerHTML;
 var gapKey="narajos-human-biology-start-room-v1",showing="",over=false;
 function route(hash){return String(hash||"").replace(/^#/,"").replace(/\?route=learn$/,"")||"home";}
 function units(){return document.getElementById("hb-units");}
 function greet(){
  var hour=new Date().getHours(),line=main.querySelector(".cf-greet");
  if(line)line.textContent=hour>=5&&hour<12?"Good morning":hour>=12&&hour<18?"Good afternoon":"Good evening";
 }
 /* The flashcard reminder and "Continue learning" sit above the units. Keep the room they took last time, so that the units
    do not move when they appear. Distances are from the line above, so they do not depend on the font having loaded. */
 function distances(){
  var greet=main.querySelector(".cf-greet"),sub=main.querySelector(".cf-sub"),list=units();
  if(!greet||!sub||!list)return null;
  return {width:window.innerWidth,remind:Math.round(greet.getBoundingClientRect().top-main.getBoundingClientRect().top),
   work:Math.round(list.getBoundingClientRect().top-sub.getBoundingClientRect().bottom)};
 }
 function room(){
  var saved=null;try{saved=JSON.parse(localStorage.getItem(gapKey)||"null");}catch(_){}
  if(!saved||saved.width!==window.innerWidth||!distances())return;
  [["remind",main.querySelector(".cf-greet"),""],["work",units(),"Loading your saved work…"]].forEach(function(part){
   function short(){return saved[part[0]]-distances()[part[0]];}
   var space=short();if(!(space>20&&space<900))return;
   var gap=document.createElement("p");gap.className="start-gap";gap.style.cssText="height:"+space+"px;margin:0";gap.textContent=part[2];
   part[1].before(gap);gap.style.height=Math.max(0,space+short())+"px"; /* the margins around it can overlap */
  });
 }
 function show(first){
  var name=route(location.hash);showing=name;
  if(name==="home"){if(!first)main.innerHTML=home;greet();room();}
  else if(Object.prototype.hasOwnProperty.call(pages,name))main.innerHTML='<div class="start-page">'+pages[name]+'</div>';
  else{showing="";main.innerHTML='<p class="start-opening" role="status">Opening…</p>';}
  document.documentElement.classList.toggle("start-list",/^challenge/.test(showing)) /* unit pages have a Glossary link above them */;
  if(!first)window.scrollTo(0,0);
 }
 function changed(){if(!over)show(false);}
 window.addEventListener("hashchange",changed);
 show(true);
 window.KeystoneHumanStart={
  /* Fetches the course files listed in index.html, in order. */
  load:function(){
   document.querySelectorAll("script[data-late]").forEach(function(tag){
    var file=document.createElement("script");file.async=false;file.src=tag.getAttribute("src");document.body.appendChild(file);
   });
  },
  /* Called by app.js before it draws. Returns what to do afterwards when the same page was already showing. */
  takeOver:function(next){
   if(over)return null;
   over=true;window.removeEventListener("hashchange",changed);
   var same=showing&&route(next)===showing;
   if(!same){document.documentElement.classList.remove("start-list");return null;}
   var links=Array.from(main.querySelectorAll("a[href]")),active=document.activeElement;
   var focused=main.contains(active)&&active!==main?active.getAttribute("href"):null;
   var mark=window.scrollY>0?links.find(function(a){return a.getBoundingClientRect().top>=0;}):null;
   var href=mark&&mark.getAttribute("href"),top=mark&&mark.getBoundingClientRect().top;
   function find(value){return Array.from(main.querySelectorAll("a[href]")).find(function(a){return a.getAttribute("href")===value;});}
   return function(){
    document.documentElement.classList.remove("start-list");
    var now=href&&find(href);if(now)window.scrollBy(0,now.getBoundingClientRect().top-top);
    var back=focused&&find(focused);if(back)back.focus({preventScroll:true});
   };
  },
  /* Called by app.js on the front page: how much room this student's reminder and saved work take. */
  remember:function(){
   var now=distances();if(!now)return;
   try{localStorage.setItem(gapKey,JSON.stringify(now));}catch(_){}
  }
 };
})();
