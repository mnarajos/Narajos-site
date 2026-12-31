/* A steady bar at the top of a course's home and topic pages when flashcards are due for review today.
   It shows only when something is due, never on lesson, question or review screens, and "×" hides it for the rest
   of the day in this browser. No animation, no streaks and no "you missed yesterday". */
(function(root){
"use strict";
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function hidden(key){try{return root.localStorage.getItem(key)===today();}catch(_){return false;}}
function markup(o){
 var n=o.count||0;
 if(n<1||hidden(o.key))return "";
 return '<aside class="kr-remind" data-kr-remind="'+o.esc(o.key)+'" aria-label="Flashcards due today"><a class="kr-remind-go" href="'+o.esc(o.href)+'"><strong>'+n+(n===1?" flashcard":" flashcards")+' to review today</strong><span>Review now</span></a>'+
  '<button type="button" class="kr-remind-hide" data-kr-remind-hide aria-label="Hide this reminder for today">×</button></aside>';
}
if(root.document&&root.document.addEventListener)root.document.addEventListener("click",function(ev){
 var b=ev.target&&ev.target.closest?ev.target.closest("[data-kr-remind-hide]"):null;if(!b)return;
 var bar=b.closest("[data-kr-remind]");if(!bar)return;
 try{root.localStorage.setItem(bar.getAttribute("data-kr-remind"),today());}catch(_){}
 var next=bar.nextElementSibling;bar.remove();
 /* Keep keyboard users where they were: move focus to the page's main heading or first link. */
 var to=root.document.querySelector("main h1, #main h1, main a, #main a");if(to){if(!to.hasAttribute("tabindex")&&to.tagName==="H1")to.setAttribute("tabindex","-1");to.focus();}
});
root.KeystoneFlashReminder={markup:markup};
})(typeof window!=="undefined"?window:globalThis);
