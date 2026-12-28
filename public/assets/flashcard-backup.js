/* A copy of a student's flashcard progress as a file, to use on another device or keep safe. Progress lives only in
   the browser, so a cleared browser, a new phone or a different computer would otherwise start again from nothing.
   The file holds card references, dates and counts, ticked topics and saved dictionary words. No name, and nothing is
   sent to Narajos. Opening a file only ever adds: for each card the more recent review is kept. */
(function(root){
"use strict";
var COURSES=["aqa-alevel-biology-7402","gcse-trilogy-8464","ocr-human-biology-f170","ocr-human-biology-keyterms","ocr-biology-a-h420"];
var TOPICS=["narajos-alevel-flashcard-topics-v1","narajos-gcse-flashcard-topics-v1","narajos-human-biology-flashcard-topics-v1","narajos-ocr-biology-a-flashcard-topics-v1"];
var DICTIONARY="narajos-dictionary-cards-v1",LIMIT=3000000,DAY=86400000,redraw=null;
var EVIDENCE=["matched","hinted","claimed","self-rated","revealed","again"];
function plain(x){return !!x&&typeof x==="object"&&!Array.isArray(x);}
function whole(n,low,high){return Number.isInteger(n)&&n>=low&&n<=high;}
function stored(key){try{return JSON.parse(root.localStorage.getItem(key)||"null");}catch(_){return null;}}
function collect(){
 var out={narajos:"flashcards",v:1,saved:new Date().toISOString(),reviews:{},topics:{},dictionary:[]};
 COURSES.forEach(function(c){var cards=root.KeystoneReview.open(c).snapshot();if(Object.keys(cards).length)out.reviews[c]=cards;});
 TOPICS.forEach(function(k){var t=stored(k);if(t&&Array.isArray(t.ids))out.topics[k]=t.ids;});
 var d=stored(DICTIONARY);if(d&&Array.isArray(d.cards))out.dictionary=d.cards;
 return out;
}
/* Rebuild a review from the fields it should have. Anything out of place and the whole record is left out. */
function record(r){
 var now=Date.now(),first=Date.UTC(2025,0,1),last=now+DAY,out;
 if(!plain(r)||!whole(r.seen,1,1e5)||!whole(r.good,0,r.seen)||!whole(r.again,0,r.seen)||!whole(r.stage,0,7))return null;
 if(!whole(r.last,first,last)||!whole(r.due,first,now+200*DAY)||(r.first!==undefined&&!whole(r.first,first,last)))return null;
 out={seen:r.seen,good:r.good,again:r.again,last:r.last,stage:r.stage,due:r.due,lastGood:r.lastGood===true,first:r.first||r.last};
 if(plain(r.evidence)){out.evidence={};EVIDENCE.forEach(function(k){if(whole(r.evidence[k],1,1e5))out.evidence[k]=r.evidence[k];});}
 if(EVIDENCE.indexOf(r.lastEvidence)>=0)out.lastEvidence=r.lastEvidence;
 return out;
}
/* Returns a clean copy of a file's contents, or null if it is not one of these files. */
function read(text){
 var d;if(typeof text!=="string"||text.length>LIMIT)return null;
 try{d=JSON.parse(text);}catch(_){return null;}
 if(!plain(d)||d.narajos!=="flashcards"||d.v!==1||!plain(d.reviews))return null;
 var out={reviews:{},topics:{},dictionary:[]};
 COURSES.forEach(function(c){
  if(!Object.prototype.hasOwnProperty.call(d.reviews,c)||!plain(d.reviews[c]))return;
  var cards={};Object.keys(d.reviews[c]).slice(0,5000).forEach(function(id){var r=/^[a-z0-9][a-z0-9:.-]{0,119}$/i.test(id)?record(d.reviews[c][id]):null;if(r)cards[id]=r;});
  out.reviews[c]=cards;
 });
 if(plain(d.topics))TOPICS.forEach(function(k){if(Array.isArray(d.topics[k]))out.topics[k]=d.topics[k].filter(function(id){return typeof id==="string"&&/^[a-z0-9-]{1,40}$/.test(id);}).slice(0,100);});
 if(Array.isArray(d.dictionary))d.dictionary.slice(0,3000).forEach(function(c){
  if(!plain(c)||!/^SCI-\d{4}$/.test(c.id)||typeof c.course!=="string"||!/^[a-z0-9-]{2,40}$/.test(c.course))return;
  var one={id:c.id,course:c.course},r=c.review?record(c.review):null;if(r)one.review=r;out.dictionary.push(one);
 });
 return out;
}
function newer(a,b){return !!a&&(!b||a.last>b.last);}
/* Add a file's contents to this browser. Resolves to how many cards changed, and whether the dictionary words could be added. */
function restore(data){
 var changed=0;
 Object.keys(data.reviews).forEach(function(c){changed+=root.KeystoneReview.open(c).merge(data.reviews[c]);});
 Object.keys(data.topics).forEach(function(k){
  var mine=stored(k),ids=(mine&&Array.isArray(mine.ids)?mine.ids:[]).slice();
  data.topics[k].forEach(function(id){if(ids.indexOf(id)<0)ids.push(id);});
  if(ids.length)try{root.localStorage.setItem(k,JSON.stringify({v:1,ids:ids}));}catch(_){}
 });
 if(!data.dictionary.length)return Promise.resolve({changed:changed,dictionary:true});
 return import("/assets/dictionary-storage.js").then(function(store){return store.change(function(latest){
  var moved=0;
  data.dictionary.forEach(function(c){
   var mine=latest.find(function(x){return x.id===c.id&&x.course===c.course;});
   if(!mine){latest.push(c);moved++;}else if(newer(c.review,mine.review)){mine.review=c.review;moved++;}
  });
  changed+=moved;return moved?undefined:false;
 });}).then(function(){return {changed:changed,dictionary:true};},function(){return {changed:changed,dictionary:false};});
}
function name(){var d=new Date();return "narajos-flashcards-"+d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")+".txt";}
function say(text){var m=document.querySelector("[data-krbackup-message]");if(m)m.textContent=text;}
function save(){
 var file=new File([JSON.stringify(collect())],name(),{type:"text/plain"}),phone=!!(root.matchMedia&&root.matchMedia("(pointer:coarse)").matches);
 function download(){
  var a=document.createElement("a"),url=URL.createObjectURL(file);a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove();
  root.setTimeout(function(){URL.revokeObjectURL(url);},60000);say("Saved as "+file.name+". Open it on your other device from this same page.");
 }
 /* On a phone the share sheet offers Files, OneDrive, email and nearby devices. Closing it is not an error. */
 if(phone&&navigator.canShare&&navigator.canShare({files:[file]}))navigator.share({files:[file]}).then(function(){say("Copy sent. Open it on your other device from this same page.");},function(e){if(!e||e.name!=="AbortError")download();});
 else download();
}
function choose(){
 var input=document.createElement("input");input.type="file";input.accept=".txt,.json,text/plain,application/json";
 input.onchange=function(){
  var file=input.files&&input.files[0];if(!file)return;
  if(file.size>LIMIT)return say("That is not a Narajos flashcards file.");
  file.text().then(function(text){
   var data=read(text);if(!data)return say("That is not a Narajos flashcards file.");
   return restore(data).then(function(done){
    var n=done.changed;
    if(redraw)redraw();var more=document.querySelector(".kr-more");if(more)more.open=true;
    say((n?"Done. "+n+(n===1?" card":" cards")+" brought up to date.":done.dictionary?"Everything in that file is already here.":"")+(done.dictionary?"":" Your saved dictionary words could not be added."));
    var b=document.querySelector('[data-krbackup="open"]');if(b)b.focus();
   });
  }).catch(function(){say("That file could not be opened. Nothing has been changed.");});
 };
 input.click();
}
function markup(){
 return '<div class="kr-backup"><h3>Use your flashcards on another device</h3><p class="kr-subtle">Your progress is kept only in this browser. Save a copy here, then open it on the other device.</p>'+
  '<div class="kr-actions"><button type="button" class="btn" data-krbackup="save">Save a copy</button><button type="button" class="btn" data-krbackup="open">Open a saved copy</button></div>'+
  '<p class="kr-subtle" role="status" data-krbackup-message></p></div>';
}
/* The page that shows the buttons says how to draw itself again after a copy has been opened. */
function bind(draw){redraw=draw;}
if(root.document&&root.document.addEventListener)root.document.addEventListener("click",function(ev){
 var b=ev.target&&ev.target.closest?ev.target.closest("[data-krbackup]"):null;if(!b)return;
 if(b.getAttribute("data-krbackup")==="save")save();else choose();
});
root.KeystoneFlashBackup={markup:markup,bind:bind,collect:collect,read:read,restore:restore};
})(window);
