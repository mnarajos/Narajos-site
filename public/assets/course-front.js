/* Course front pages: the greeting, the heading with its hand-drawn underline,
 * the Flashcards card and the small section labels.
 * One copy for every course, so the four fronts stay alike.
 * See docs/course-skin-standard.md, "Course front pages".
 */
(function(){
 "use strict";
 var squiggle='<svg class="cf-squiggle" viewBox="0 0 220 12" aria-hidden="true" focusable="false"><path d="M2 8c18-7 30 5 48-1s30-6 46 0 30 5 46-1 32-5 44 0 22 4 30 0"/></svg>';
 var drawings={
  b:'<path d="M10 38c2-16 10-26 28-28-1 16-9 26-27 28zM11 37c7-9 14-15 23-21M19 29l1-7M25 24l6 1"/>',
  c:'<path d="M19 8h10M21 8v12L10 38c-1 3 1 4 3 4h22c2 0 4-1 3-4L27 20V8M15 31h18M20 35h.5M27 37h.5"/>',
  p:'<path d="M27 6 12 27h10l-3 15 17-23H25z"/>'
 };
 var cards='<svg class="cf-flash-drawing" viewBox="0 0 56 48" aria-hidden="true" focusable="false"><path d="M9 14 33 8l7 26-24 6zM22 12l22 4-4 25-9-2M17 22l12-3M19 28l9-2"/></svg>';

 // Morning from 5 am, afternoon from midday, evening from 6 pm, by the clock on the device.
 function greeting(date){
  var hour=(date||new Date()).getHours();
  return hour>=5&&hour<12?"Good morning":hour>=12&&hour<18?"Good afternoon":"Good evening";
 }
 function heading(text,sub){
  return '<p class="cf-greet">'+greeting()+'</p><h1 class="cf-title">'+text+squiggle+'</h1>'+
   (sub?'<p class="cf-sub">'+sub+'</p>':'');
 }
 function label(text,gap){
  return '<p class="cf-label'+(gap?' cf-gap':'')+'">'+text+'</p>';
 }
 // When cards are due, the card says how many and goes straight to them, so no second bar is needed.
 function flashcards(href,due){
  var n=due&&due.count||0, note=n?n+(n===1?" flashcard":" flashcards")+" to review today":"Practise little and often.";
  if(n)href=due.href;
  // The link is named "Flashcards"; the line under it is read as its description.
  return '<a class="cf-flash" href="'+href+'" aria-labelledby="cf-flash-name" aria-describedby="cf-flash-note">'+cards+
   '<span class="cf-flash-text"><strong id="cf-flash-name">Flashcards</strong>'+
   '<small id="cf-flash-note">'+note+'</small></span><span class="cf-flash-arrow" aria-hidden="true">→</span></a>';
 }
 function drawing(key){
  return drawings[key]?'<span class="cf-drawing" aria-hidden="true"><svg viewBox="0 0 48 48" focusable="false">'+drawings[key]+'</svg></span>':"";
 }
 // A front written as plain HTML (Key Stage 3) marks where the greeting and underline go.
 function fill(){
  document.querySelectorAll("[data-cf-greet]").forEach(function(node){node.textContent=greeting();node.hidden=false;});
  document.querySelectorAll("h1[data-cf-title]").forEach(function(node){
   if(!node.querySelector(".cf-squiggle"))node.insertAdjacentHTML("beforeend",squiggle);
  });
 }

 /* One photograph at the top of each course front and each GCSE subject page: the photograph the course colours
    come from. The round button shows a short note over the photo (also shown on hover). */
 var photoDir="/assets/own-photos/banners/";
 var photos={
  turtle:{alt:"A sea turtle swimming over a reef, seen from above.",note:"A young hawksbill turtle in the Philippines. Turtle haemoglobin generally has a lower oxygen affinity than mammalian haemoglobin, which may help unload oxygen to tissues during dives."},
  tarsier:{alt:"A tarsier with large round eyes holding a bamboo stem.",note:"A Philippine tarsier, one of the world’s smallest primates. Its huge eyes are an adaptation for voracious nocturnal insect-hunting."},
  moss:{alt:"Moss on a stone wall with green capsules on thin stalks.",note:"The rootless mosses on this Italian stone wall have leaves mostly one cell thick, with no stomata or mesophyll. They photosynthesise using water absorbed directly by osmosis."},
  damselfly:{alt:"A blue damselfly on lavender flowers.",note:"A blue damselfly perched on fragrant lavender. Its scent comes from volatile simple molecules, with only weak intermolecular forces between them."},
  "sea-and-sky":{alt:"A blue sea and sky seen over green bushes.",note:"Sea and sky viewed from a hillside. Sunlight reaches this scene by travelling through the vacuum of space as electromagnetic waves."},
  "kayaker-at-sunset":{alt:"A person paddling a kayak at sunset, with boats and hills behind.",note:"A kayaker paddling at sunset. Each powerful stroke depends on contracting muscles, sustained by energy transferred during respiration. Two photos combined."},
  "sea-urchins":{alt:"A pile of orange sea urchins with long spines.",note:"A cluster of sea urchins. Their formidable spines deter hungry predators."}
 };
 function photoKey(){
  var body=document.body,list=body.classList,sci=body.dataset.sci;
  if(list.contains("course-alevel"))return "turtle";
  if(list.contains("course-human-biology"))return "kayaker-at-sunset";
  if(list.contains("course-ks3"))return "sea-urchins";
  if(!list.contains("course-gcse"))return "";
  if(/^#subject-/.test(location.hash))return sci==="b"?"moss":sci==="c"?"damselfly":sci==="p"?"sea-and-sky":"";
  return "tarsier";
 }
 function photoMarkup(key){
  var p=photos[key],file=photoDir+key;
  return '<figure class="cf-photo" data-cf-photo="'+key+'"><img src="'+file+'-900.webp" srcset="'+file+'-900.webp 900w, '+file+'-1800.webp 1800w" sizes="(min-width: 48rem) 46rem, 100vw" width="1800" height="600" alt="'+p.alt+'" decoding="async">'+
   '<button type="button" class="cf-photo-button" aria-expanded="false" aria-controls="cf-photo-note" aria-label="About this photo"><span aria-hidden="true">i</span></button>'+
   '<figcaption class="cf-photo-note" id="cf-photo-note">'+p.note+' <a href="/terms/">Author’s own photograph</a></figcaption></figure>';
 }
 function placePhoto(){
  var main=document.querySelector("main");if(!main)return;
  var key=photoKey(),old=main.querySelector(".cf-photo"),subject=/^#subject-/.test(location.hash);
  var anchor=key?(subject&&document.body.classList.contains("course-gcse")?main.querySelector("p.crumb"):main.querySelector(".cf-front .cf-greet")):null;
  if(old&&(!anchor||old.dataset.cfPhoto!==key)){old.remove();old=null;}
  if(!anchor||old)return;
  anchor.insertAdjacentHTML(subject?"afterend":"beforebegin",photoMarkup(key));
 }
 function watchPhoto(){
  var main=document.querySelector("main");if(!main)return;
  placePhoto();
  new MutationObserver(placePhoto).observe(main,{childList:true,subtree:true});
  new MutationObserver(placePhoto).observe(document.body,{attributes:true,attributeFilter:["data-sci"]});
  window.addEventListener("hashchange",function(){setTimeout(placePhoto,0);});
  document.addEventListener("click",function(event){
   var button=event.target.closest&&event.target.closest(".cf-photo-button");if(!button)return;
   var open=button.parentNode.classList.toggle("is-open");
   button.setAttribute("aria-expanded",String(open));button.firstChild.textContent=open?"×":"i";
  });
  document.addEventListener("keydown",function(event){
   var figure=event.key==="Escape"&&document.querySelector(".cf-photo.is-open");
   if(figure)figure.querySelector(".cf-photo-button").click();
  });
 }
 function start(){fill();watchPhoto();}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
 window.NarajosCourseFront={greeting:greeting,heading:heading,label:label,flashcards:flashcards,drawing:drawing};
})();
