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
  membrane:{practical:4,simulation:"/alevel/beetroot/"},osmosis:{practical:3,simulation:"/alevel/water-potential/"},mitindex:{practical:2,simulation:"/alevel/root-tip-mitosis/"}
 }};
 /* Lessons are listed in specification order, grouped into parts of the topic. A lesson joins the first part whose
    pattern matches its specification reference. */
 var GROUPS={a2:[
  {label:"2A Cells and cell division",match:/^3\.2\.[12](\.|$)/},
  {label:"2B Transport across membranes",match:/^3\.2\.3(\.|$)/},
  {label:"2C The immune system",match:/^3\.2\.4(\.|$)/}
 ]};
 function groups(t){return active(t)&&GROUPS[t]||null;}
 function groupIndex(t,spec){
  var list=GROUPS[t]||[];
  for(var i=0;i<list.length;i++)if(list[i].match.test(String(spec||"")))return i;
  return Math.max(0,list.length-1);
 }
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
 function active(t){return TOPICS.indexOf(t)>-1;}
 function extras(t,id){return (EXTRAS[t]&&EXTRAS[t][id])||{};}

 /* Small hint icons: they say a lesson has something more, which is reached from the lesson page. They are not links.
    Placeholder drawings until the site's icon set is supplied. */
 var ICONS={
  challenge:["Challenge",'<path d="M3 20 9.5 8l3.5 6 2-3 6 9z"/><path d="M9.5 8V3l3 1.5-3 1.5"/>'],
  practice:["Independent Practice",'<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>'],
  practical:["Required practical",'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 15h9"/>'],
  simulation:["Simulation",'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M10 8l5 2.5-5 2.5zM8 21h8"/>']
 };
 function icon(kind,label){
  var d=ICONS[kind];label=label||d[0];
  return '<span class="lesson-icon" title="'+esc(label)+'"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+d[1]+'</svg><span class="sr-only">'+esc(label)+'</span></span>';
 }
 /* "3.2.1.1" is shown as "2.1.1" and opens that section of the specification on the AQA website. */
 var SPEC_BASE="https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/";
 var SPEC_PAGES={1:"biological-molecules",2:"cells",3:"organisms-exchange-substances-with-their-environment",4:"genetic-information-variation-and-relationships-between-organisms",5:"energy-transfers-in-and-between-organisms-a-level-only",6:"organisms-respond-to-changes-in-their-internal-and-external-environments-a-level-only",7:"genetics-populations-evolution-and-ecosystems-a-level-only",8:"the-control-of-gene-expression-a-level-only"};
 function specLinks(spec){
  return String(spec||"").split("·").map(function(part){
   var m=/^\s*3\.([1-8])((?:\.\d+)+)\s*$/.exec(part);if(!m)return "";
   var full="3."+m[1]+m[2];
   /* The no-break space keeps the reference on the same line as the last word of the title. */
   return '\u00a0<a class="lesson-row-spec" href="'+SPEC_BASE+SPEC_PAGES[m[1]]+'#:~:text='+full+'" target="_blank" rel="noopener" aria-label="AQA specification '+full+' (opens the AQA website in a new tab)">'+m[1]+m[2]+'</a>';
  }).filter(Boolean).join("");
 }

 /* One lesson row on a topic page. The whole box opens the lesson; the specification reference and the Revise shortcut
    sit above it as their own links. o: {t,id,title,href,revise,second,spec,status,best,stretch,challenge} */
 function row(o){
  var x=extras(o.t,o.id),icons=[];
  if(o.challenge)icons.push(icon("challenge"));
  if(x.practice)icons.push(icon("practice"));
  if(x.practical)icons.push(icon("practical","Required practical "+x.practical));
  if(x.simulation)icons.push(icon("simulation"));
  var second=o.second||{href:o.revise,label:"Revise"};
  var notes=[o.stretch?'<span class="badge">Stretch</span>':'',o.status?esc(o.status):'',o.best!=null?'Recorded best '+o.best+'%':''].filter(Boolean).join(' · ');
  return '<li class="concept lesson-row '+esc(o.cls||"ready")+'">'+
   '<div class="chead"><h3><a class="lesson-row-title" href="'+esc(o.href)+'">'+esc(o.title)+'</a></h3>'+specLinks(o.spec)+'</div>'+
   '<a class="lesson-row-revise" href="'+esc(second.href)+'">'+esc(second.label)+'<span class="sr-only">: '+esc(o.title)+'</span></a>'+
   (icons.length||notes?'<p class="lesson-row-meta">'+(icons.length?'<span class="lesson-row-icons"><span class="sr-only">This lesson also has: </span>'+icons.join("")+'</span>':'')+(notes?'<span class="lesson-row-notes">'+notes+'</span>':'')+'</p>':'')+
   '</li>';
 }

 /* Topic page tidy: the count of concepts goes, and Skills practice joins the other whole-topic sections under the lessons. */
 var MORE_NOTES={"Skills practice":"Maths skills for this topic, in levels","More revision":"Exam traps, unfamiliar contexts, passages and flashcards","Prerequisite questions":"Check the GCSE ideas this topic builds on","Exam Skills":"How to read questions and write answers that score"};
 function arrangeTopic(main){
  var m=/^#topic-([a-z0-9]+)$/.exec(location.hash);if(!m||!active(m[1])||main.querySelector(".topic-more"))return;
  var first=main.querySelector("details.al-teaching");if(!first)return;
  var line=main.querySelector("p.spec");if(line)line.textContent=line.textContent.replace(/\s*·\s*\d+ concepts?\s*$/,"");
  var region=document.createElement("section");region.className="topic-more";region.setAttribute("aria-labelledby","topic-more-heading");
  region.innerHTML='<h2 id="topic-more-heading">More for this topic</h2>';
  first.parentNode.insertBefore(region,first);
  var items=[main.querySelector("details.topic-skills")].concat([].slice.call(main.querySelectorAll("details.al-teaching"))).filter(function(d){return d&&d.parentNode===main;});
  items.forEach(function(d){
   var summary=d.querySelector("summary"),note=summary&&MORE_NOTES[summary.textContent.trim()];
   if(note)summary.insertAdjacentHTML("beforeend",'<span class="topic-more-note">'+esc(note)+'</span>');
   region.appendChild(d);
  });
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
  if(x.simulation)links.push('<a class="al-quiet-link" href="'+esc(x.simulation)+'">Open simulation</a>');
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
  function run(){queued=false;observer.disconnect();try{arrangeTopic(main);place(main);}finally{observer.observe(main,{childList:true,subtree:true});}}
  var observer=new MutationObserver(function(){if(!queued){queued=true;setTimeout(run,0);}});
  observer.observe(main,{childList:true,subtree:true});
  window.addEventListener("hashchange",function(){if(!queued){queued=true;setTimeout(run,0);}});
  run();
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",watch);else watch();
 window.ALevelLessonHub={active:active,row:row,place:place,extras:extras,groups:groups,groupIndex:groupIndex};
})();
