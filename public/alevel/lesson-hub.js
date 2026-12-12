/* Lesson hub pilot (A-level Topic 2, December 2026).
   Topic page: one row per lesson – the title opens the lesson, with one Revise shortcut beside it.
   Learn page: "More for this lesson" under the route tabs, and an Independent Practice button after the teaching.
   Navigation only: no address, saved answer or lesson content changes. See docs/learning-and-ui-standards.md. */
(function(){
 "use strict";
 var TOPICS=["a2"];
 var IMMUNITY={href:"/alevel/independent-practice/immunity-evidence/",name:"specific immunity and evidence"};
 /* Independent Practice and required practical for each lesson, where one exists. */
 var EXTRAS={a2:{
  active:{practice:{href:"/alevel/independent-practice/co-transport/",name:"co-transport",time:"approximately 20–25 minutes"}},
  cellmed:{practice:IMMUNITY},humoral:{practice:IMMUNITY},vaccines:{practice:IMMUNITY},
  hiv:{practice:{href:"/alevel/independent-practice/hiv-evidence/",name:"HIV evidence"}},
  fract:{practice:{href:"/alevel/independent-practice/fractionation-evidence/",name:"cell fractionation evidence"}},
  membrane:{practical:4},osmosis:{practical:3},mitindex:{practical:2}
 }};
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
 function active(t){return TOPICS.indexOf(t)>-1;}
 function extras(t,id){return (EXTRAS[t]&&EXTRAS[t][id])||{};}

 /* One lesson row on a topic page. o: {t,id,title,href,revise,second,spec,status,best,stretch,challenge,questionsOnly} */
 function row(o){
  var x=extras(o.t,o.id),also=[];
  if(o.challenge)also.push("Challenge");
  if(x.practice)also.push("Independent Practice");
  if(x.practical)also.push("required practical "+x.practical);
  var second=o.second||{href:o.revise,label:"Revise"};
  return '<li class="concept lesson-row '+esc(o.cls||"ready")+'">'+
   '<div class="chead"><h3><a class="lesson-row-title" href="'+esc(o.href)+'">'+esc(o.title)+'</a></h3></div>'+
   '<a class="lesson-row-revise" href="'+esc(second.href)+'">'+esc(second.label)+'<span class="sr-only">: '+esc(o.title)+'</span></a>'+
   '<p class="lesson-row-meta">'+[o.stretch?'<span class="badge">Stretch</span>':'',o.spec?'<em>AQA spec '+esc(o.spec)+'</em>':'',o.questionsOnly?'Questions only':'',o.status?esc(o.status):'',o.best!=null?'Recorded best '+o.best+'%':''].filter(Boolean).join(' · ')+'</p>'+
   (also.length?'<p class="lesson-row-also">Also: '+esc(also.join(", "))+'</p>':'')+
   '</li>';
 }

 function lessonFromHash(){
  var h=location.hash.slice(1),m;
  if((m=/^catchup-([a-z0-9]+)-([a-z0-9]+)$/.exec(h)))return {t:m[1],id:m[2],bottom:true};
  if(/^theory-a2-osmosis(\?route=learn.*)?$/.test(h))return {t:"a2",id:"osmosis"};
  if((m=/^immunity-([a-z0-9]+)(\?route=learn.*)?$/.exec(h)))return {t:"a2",id:m[1]};
  return null;
 }
 function practiceLink(p,cls,label){
  return '<a class="'+cls+'" href="'+esc(p.href)+'">'+label+'<span class="sr-only">: '+esc(p.name)+'</span></a>';
 }
 /* Adds the extras to a Topic 2 Learn page. Safe to call repeatedly: it only writes when something is missing or stale. */
 function place(main){
  if(!main)return;
  var lesson=lessonFromHash(),x=lesson&&active(lesson.t)?extras(lesson.t,lesson.id):{};
  var nav=main.querySelector("nav.learning-routes,.osm-routes");
  var key=lesson&&nav&&(x.practice||x.practical)?lesson.t+"-"+lesson.id:"";
  var old=main.querySelector(".lesson-more");
  if(old&&old.dataset.lesson===key&&old.previousElementSibling===nav)return;
  main.querySelectorAll(".lesson-more,.lesson-next").forEach(function(el){el.remove();});
  if(!key)return;
  var links=[];
  if(x.practice)links.push(practiceLink(x.practice,"al-quiet-link","Independent Practice"));
  if(x.practical)links.push('<a class="al-quiet-link" href="#practical-'+x.practical+'">Required practical '+x.practical+'</a>');
  nav.insertAdjacentHTML("afterend",'<nav class="lesson-more" data-lesson="'+key+'" aria-label="More for this lesson"><span class="lesson-more-label">More for this lesson:</span> '+links.join(" ")+'</nav>');
  /* The page's own one-line links to the same places are replaced by the line above, so nothing is offered twice. */
  var same=[];if(x.practice)same.push('a[href="'+x.practice.href+'"]');if(x.practical)same.push('a[href="#practical-'+x.practical+'"]');
  main.querySelectorAll(same.join(",")).forEach(function(a){
   if(a.closest(".lesson-more,.lesson-next,.learning-routes,.lesson-pager"))return;
   var p=a.parentElement;
   if(p&&p.tagName==="P"&&p.querySelectorAll("a").length===1&&p.textContent.trim().length<80)p.remove();
  });
  if(lesson.bottom&&x.practice){
   var html='<section class="lesson-next" aria-labelledby="lesson-next-heading"><h2 id="lesson-next-heading">After this lesson</h2><p>Practise on your own, in your exercise book, without your notes.</p><p>'+practiceLink(x.practice,"btn primary","Next: Independent Practice")+(x.practice.time?' <span class="lesson-next-time">'+esc(x.practice.time)+'</span>':'')+'</p></section>';
   var pager=main.querySelector(".lesson-pager");
   if(pager)pager.insertAdjacentHTML("beforebegin",html);else main.insertAdjacentHTML("beforeend",html);
  }
 }
 /* Pages and step-by-step lessons redraw themselves, so keep the extras in place after each redraw. */
 function watch(){
  var main=document.getElementById("main");if(!main)return;
  var queued=false;
  function run(){queued=false;observer.disconnect();try{place(main);}finally{observer.observe(main,{childList:true,subtree:true});}}
  var observer=new MutationObserver(function(){if(!queued){queued=true;setTimeout(run,0);}});
  observer.observe(main,{childList:true,subtree:true});
  window.addEventListener("hashchange",function(){if(!queued){queued=true;setTimeout(run,0);}});
  run();
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",watch);else watch();
 window.ALevelLessonHub={active:active,row:row,place:place,extras:extras};
})();
