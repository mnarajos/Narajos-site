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
var CLASS="units-together",HOST="units-together-host",
 // Units a value is joined to. Built from small parts so that compound units ("m/s²", "kJ/mol", "mol dm⁻³",
 // "µL g⁻¹ min⁻¹") and spelled-out units ("24 centimetres", "0 degrees Celsius") are joined whole.
 pattern=buildPattern(),
 SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1,OPTION:1,SELECT:1,CODE:1,PRE:1,TITLE:1,SVG:1,MATH:1},
 XHTML="http://www.w3.org/1999/xhtml";

function buildPattern(){
 function esc(u){return u.replace(/[.*+?^${}()|[\]\\\/]/g,"\\$&");}
 function longestFirst(list){return list.slice().sort(function(a,b){return b.length-a.length;}).map(esc).join("|");}
 // Symbols that follow a number. A compound is a symbol plus "/symbol" or " symbol⁻¹" parts.
 var ATOMS=longestFirst([
  "mol","mmol","µmol","μmol","nmol","pmol","kmol","g","kg","mg","µg","μg","ng","pg","Da","kDa",
  "L","mL","ml","µL","μL","dm³","cm³","mm³","m³","m","cm","mm","µm","μm","nm","km","dm","cm²","mm²","m²",
  "s","ms","min","h","Pa","kPa","MPa","mmHg","Hz","kHz","MHz","J","kJ","MJ","N","kN","W","kW","MW","V","mV","kV","A","mA",
  "Bq","kBq","bp","kbp","bpm","rpm","ppm","kcal","cal","IU","AU","M","mM","°C","°F","%","dL","U","Ω","kΩ","MΩ","lux","beats","breaths"
 ]),
  SUP="[⁻−]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+|\\^[-−]?\\d",
  TERM="(?:"+ATOMS+")(?:"+SUP+")?",
  TERMEXP="(?:"+ATOMS+")(?:"+SUP+")",
  PER=" per (?:minute|second|hour|day|week|month|year|min|s|h|100 g|100 mL|100 cells|cm³|dm³|m²|cm²|kg|litre)",
  COMPOUND="(?:/"+TERM+"|[ ]"+TERMEXP+")*",
  WORDS=longestFirst([
   "metres","metre","centimetres","centimetre","millimetres","millimetre","micrometres","micrometre","nanometres","nanometre","kilometres","kilometre",
   "grams","gram","kilograms","kilogram","milligrams","milligram","micrograms","microgram","litres","litre","millilitres","millilitre",
   "newtons","newton","joules","joule","kilojoules","kilojoule","watts","watt","kilowatts","kilowatt","volts","volt","amperes","ampere","amps","amp","ohms","ohm",
   "moles","mole","hertz","pascals","pascal","kilopascals","kilopascal","degrees Celsius","cubic centimetres","cubic centimetre","cubic decimetres",
   "arbitrary units","percentage points","per cent","percent",
   "minutes","minute","seconds","second","hours","hour","days","day","weeks","week","months","month","years","year",
   "pixels","pixel","degrees","degree","breaths per minute","beats per minute"
  ]),
  UNIT="(?:mL/min/1\\.73 m²|"+TERM+COMPOUND+"(?:"+PER+")?|"+WORDS+")",
  BASE="\\d+(?:[.,]\\d+)*",
  NUMBER="[+\\u2212-]?"+BASE+"(?:\\/\\d+(?:[.,]\\d+)*)?(?:\\s?[\\u2013\\u2212-]\\u2060?\\s?"+BASE+")?(?:\\s?±\\s?"+BASE+")?(?:\\s?[×x]\\s?10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?";
 return new RegExp("(^|[^\\p{L}\\d.,])("+NUMBER+"[ \\u00a0\\u202f]"+UNIT+")(?![\\p{L}\\d⁰¹²³⁴⁵⁶⁷⁸⁹⁻])","gu");
}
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
 var found=null,m,last=0,host=null;
 while((m=pattern.exec(text))){
  var start=m.index+m[1].length,end=start+m[2].length;
  // The whole text node is replaced by one host span that holds the text and the joined pairs. Inside a flex or grid
  // box (an answer option laid out as a row, say) each loose text run becomes its own item, with the gap between
  // items and its trailing space trimmed; one host keeps the original single item, so the layout does not change.
  if(!host){host=document.createElement("span");host.className=HOST;}
  if(start>last)host.appendChild(document.createTextNode(text.slice(last,start)));
  var span=document.createElement("span");
  span.className=CLASS;span.style.whiteSpace="nowrap";span.textContent=m[2];
  host.appendChild(span);
  last=end;found=true;
  pattern.lastIndex=end;
 }
 if(!found)return;
 if(last<text.length)host.appendChild(document.createTextNode(text.slice(last)));
 node.parentNode.replaceChild(host,node);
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
