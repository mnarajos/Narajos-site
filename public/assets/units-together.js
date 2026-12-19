/* Keeps a number with its unit on one line, on every page.
   Owner decision, 19 December 2026 (docs/visual-conventions.md, "Numbers and units").
   As the page draws, "190 µmol/L", "60–110 µmol/L", "37 °C" or "2 hours" is wrapped in a span that cannot
   break across lines. The wording is not changed: the span holds the same characters, so copying,
   searching and scripts that read the text see exactly what was written, and an ordinary space is fine in
   the source. Content added later (lessons, questions, feedback) is wrapped as it appears.
   A number and unit in different elements cannot be joined; put them in one text node or add white-space:nowrap yourself.
   Opt out for a block with data-units-together="off". Checked by scripts/check-units-together.mjs.
   Safety valve: if the page would scroll sideways because of a pair (very narrow phone, enlarged text), that pair may wrap. */
(function(){
"use strict";
if(typeof document==="undefined"||window.NarajosUnitsTogether)return;
var CLASS="units-together",
 // Units a value is joined to. Longest first, so "mmol/L" wins over "mmol" and "min" over "m".
 UNITS=[
  "mL/min/1.73 m²","µmol/L","μmol/L","mmol/L","nmol/L","pmol/L","mol/dm³","mol/L","mg/dL","mg/mL","mg/L","µg/mL","μg/mL","µg/L","μg/L","ng/mL","pg/mL","g/dm³","g/dL","g/L","IU/L","U/L",
  "mL/min","mL/s","cm³/min","cm³/s","dm³/min","L/min","L/s","km/h","m/s","cm/s","mm/s","breaths per minute","beats per minute",
  "mmHg","kPa","MPa","Pa","bpm","rpm","ppm","kcal","kJ","kDa","kHz","MHz","Hz","mmol","µmol","μmol","nmol","pmol","mol",
  "mg","µg","μg","kg","ng","pg","mL","ml","dm³","cm³","mm³","m³","cm²","mm²","m²","µm","μm","nm","mm","cm","km","mV","mA","ms",
  "minutes","minute","min","seconds","second","hours","hour","days","day","weeks","week","months","month","years","year",
  "°C","°F","%","Da","g","L","m","s","h","V","A","W","J","N"
 ].sort(function(a,b){return b.length-a.length;}),
 NUMBER="[+\\u2212-]?\\d+(?:[.,]\\d+)*(?:\\/\\d+(?:[.,]\\d+)*)?(?:\\s?[\\u2013\\u2212-]\\u2060?\\s?\\d+(?:[.,]\\d+)*)?",
 JOIN="[ \\u00a0\\u202f]",
 pattern=new RegExp("(^|[^\\p{L}\\d.,])("+NUMBER+JOIN+"(?:"+UNITS.map(function(u){return u.replace(/[.*+?^${}()|[\]\\\/]/g,"\\$&");}).join("|")+"))(?![\\p{L}\\d²³])","gu"),
 SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1,OPTION:1,SELECT:1,CODE:1,PRE:1,TITLE:1,SVG:1,MATH:1},
 XHTML="http://www.w3.org/1999/xhtml";

function skipped(node){
 for(var el=node.parentNode;el&&el.nodeType===1;el=el.parentNode){
  if(el.namespaceURI!==XHTML||SKIP[el.nodeName]||el.classList.contains(CLASS))return true;
  if(el.getAttribute("data-units-together")==="off"||el.isContentEditable)return true;
 }
 return false;
}
function wrapText(node){
 var text=node.nodeValue;
 if(!text||text.length<3||skipped(node))return;
 pattern.lastIndex=0;
 var found=null,m,last=0,frag=null;
 while((m=pattern.exec(text))){
  var start=m.index+m[1].length,end=start+m[2].length;
  if(!frag)frag=document.createDocumentFragment();
  if(start>last)frag.appendChild(document.createTextNode(text.slice(last,start)));
  var span=document.createElement("span");
  span.className=CLASS;span.style.whiteSpace="nowrap";span.textContent=m[2];
  frag.appendChild(span);
  last=end;found=true;
  pattern.lastIndex=end;
 }
 if(!found)return;
 if(last<text.length)frag.appendChild(document.createTextNode(text.slice(last)));
 node.parentNode.replaceChild(frag,node);
}
function walk(root){
 if(!root||!root.parentNode&&root!==document.body)return;
 if(root.nodeType===3){wrapText(root);return;}
 if(root.nodeType!==1||root.namespaceURI!==XHTML||SKIP[root.nodeName]||root.classList.contains(CLASS))return;
 var texts=[],walker=document.createTreeWalker(root,4,null,false),n;
 while((n=walker.nextNode()))texts.push(n);
 texts.forEach(wrapText);
}

/* Safety valve. A pair that cannot fit would make the whole page scroll sideways, which is worse than a split
   value. Only when the page does scroll sideways, pairs in (or inside) a box that reaches past the right edge of
   the screen, and not inside a box that scrolls by itself, are allowed to wrap. They are made unbreakable again
   whenever the layout changes. */
var RELAXED="data-units-relaxed",relaxTimer=0,relaxing=false;
function scrolls(el){
 for(var p=el.parentElement;p&&p!==document.documentElement;p=p.parentElement){
  var o=window.getComputedStyle(p).overflowX;
  if(o==="auto"||o==="scroll")return true;
 }
 return false;
}
function relax(){
 relaxTimer=0;relaxing=true;
 var spans=document.getElementsByClassName(CLASS),i,el,over=[];
 for(i=0;i<spans.length;i++){el=spans[i];if(el.hasAttribute(RELAXED)){el.removeAttribute(RELAXED);el.style.whiteSpace="nowrap";}}
 var limit=document.documentElement.clientWidth;
 if(document.documentElement.scrollWidth>limit+1){
  // The page scrolls sideways: find pairs that sit in (or are) a box reaching past the right edge.
  for(i=0;i<spans.length;i++){
   var box=spans[i],depth=0;
   while(box&&box!==document.body&&depth<4){
    var r=box.getBoundingClientRect();
    if(r.width>0&&r.right>limit+1){over.push(spans[i]);break;}
    box=box.parentElement;depth++;
   }
  }
 }
 over.forEach(function(e){if(!scrolls(e)){e.setAttribute(RELAXED,"");e.style.whiteSpace="normal";}});
 relaxing=false;
}
function relaxLater(){
 if(relaxTimer)return;
 relaxTimer=window.requestAnimationFrame?window.requestAnimationFrame(relax):setTimeout(relax,0);
}

var queue=[],timer=0;
function flush(){
 timer=0;
 var batch=queue;queue=[];
 batch.forEach(function(n){if(n.isConnected!==false)walk(n);});
 relaxLater();
}
function later(n){
 queue.push(n);
 if(!timer)timer=window.requestAnimationFrame?window.requestAnimationFrame(flush):setTimeout(flush,0);
}
function start(){
 walk(document.body);
 relaxLater();
 window.addEventListener("resize",relaxLater);
 window.addEventListener("load",relaxLater);
 document.addEventListener("toggle",relaxLater,true);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(relaxLater);
 if(typeof ResizeObserver!=="undefined")new ResizeObserver(function(){if(!relaxing)relaxLater();}).observe(document.documentElement);
 if(typeof MutationObserver==="undefined")return;
 new MutationObserver(function(records){
  records.forEach(function(r){
   if(r.type==="attributes")relaxLater();
   else if(r.type==="characterData"){
    if(r.target.parentNode&&!r.target.parentNode.classList?.contains(CLASS))later(r.target);
   }else r.addedNodes.forEach(function(n){if(n.nodeType===3||n.nodeType===1)later(n);});
  });
 }).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["hidden","open","aria-hidden"]});
}
window.NarajosUnitsTogether={process:walk,className:CLASS};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
