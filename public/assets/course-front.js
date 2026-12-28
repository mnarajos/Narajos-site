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
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fill);else fill();
 window.NarajosCourseFront={greeting:greeting,heading:heading,label:label,flashcards:flashcards,drawing:drawing};
})();
