/* Keeps a number with its unit, and a short value such as "O = 16", on one line, on every page.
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
 GRAMMAR=buildPattern(),pattern=GRAMMAR.pattern,EXPONENT=/^[−-]?\d+$/,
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
   "pixels","pixel","degrees","degree","breaths per minute","beats per minute","hectares","hectare"
  ]),
  UNIT="(?:mL/min/1\\.73 m²|"+TERM+COMPOUND+"(?:"+PER+")?|"+WORDS+")",
  BASE="\\d+(?:[.,]\\d+)*",
  NUMBER="[+\\u2212-]?"+BASE+"(?:\\/\\d+(?:[.,]\\d+)*)?(?:\\s?[\\u2013\\u2212-]\\u2060?\\s?"+BASE+")?(?:\\s?±\\s?"+BASE+")?(?:\\s?[×x]\\s?10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?";
 var PRE="(^|[^\\p{L}\\d.,])",JOIN="[ \\u00a0\\u202f]",
  // A value given for a symbol: "O = 16", "Cl = 35.5", "Aᵣ = 24", "v = 5 m/s".
  SYMBOL="(?:\\p{Lu}\\p{Ll}|\\p{L})[ᵣₒ₀-₉]? = ";
 return {
  pattern:new RegExp(PRE+"("+SYMBOL+NUMBER+JOIN+UNIT+"|"+NUMBER+JOIN+UNIT+"|"+SYMBOL+"[+\\u2212-]?"+BASE+")(?![\\p{L}\\d⁰¹²³⁴⁵⁶⁷⁸⁹⁻])","gu"),
  valueAfterSub:new RegExp("^[ ]?=[ ]"+NUMBER+"(?:"+JOIN+UNIT+")?(?![\\p{L}\\d⁰¹²³⁴⁵⁶⁷⁸⁹⁻])","u"),
  // The page turns "mol dm^-3" into "mol dm<sup>−3</sup>" and "10^-9 m" into "10<sup>−9</sup> m", so the exponent sits in
  // another element. These match the text before it (a number, then units whose last exponent is in the <sup>) ...
  unitBeforeSup:new RegExp(PRE+"("+NUMBER+JOIN+TERM+"(?:[ ](?:"+ATOMS+")(?:"+SUP+")?)*)$","u"),
  tenBeforeSup:new RegExp(PRE+"((?:"+NUMBER+"\\s?[×x]\\s?)?10)$","u"),
  // ... the text after it, and the " s" between two exponents.
  unitAfterSup:new RegExp("^"+JOIN+"(?:"+UNIT+")(?![\\p{L}\\d⁰¹²³⁴⁵⁶⁷⁸⁹⁻])","u"),
  unitBetweenSups:new RegExp("^[ ](?:"+ATOMS+")$","u")
 };
}
function skipped(node){
 for(var el=node.parentNode;el&&el.nodeType===1;el=el.parentNode){
  if(el.namespaceURI!==XHTML||SKIP[el.nodeName]||el.classList.contains(CLASS))return true;
  if(el.getAttribute("data-units-together")==="off"||el.isContentEditable)return true;
 }
 return false;
}
/* "10 mmol dm<sup>−3</sup> glucose" and "1 × 10<sup>−10</sup> m": the exponent is its own element, so the pair is joined by
   moving the end of the text, the <sup> and the units after it into one span. Not done inside a flex or grid box,
   where the loose pieces would become separate items (the number still stays with the first part of the unit there). */
function joinAcrossSup(node){
 var sup=node.nextSibling;
 if(!sup||sup.nodeType!==1||sup.nodeName!=="SUP"||sup.namespaceURI!==XHTML||!EXPONENT.test(sup.textContent))return;
 var parent=node.parentNode,m,start,end=sup,endNode=null,endOffset=0;
 if(!parent||/flex|grid/.test(window.getComputedStyle(parent).display))return;
 if((m=GRAMMAR.unitBeforeSup.exec(node.nodeValue))){
  start=m.index+m[1].length;
  for(;;){
   var gap=end.nextSibling,again=gap&&gap.nextSibling;
   if(gap&&gap.nodeType===3&&GRAMMAR.unitBetweenSups.test(gap.nodeValue)&&again&&again.nodeName==="SUP"&&EXPONENT.test(again.textContent))end=again;
   else break;
  }
 }else if((m=GRAMMAR.tenBeforeSup.exec(node.nodeValue))){
  var after=sup.nextSibling,u=after&&after.nodeType===3?GRAMMAR.unitAfterSup.exec(after.nodeValue):null;
  if(!u)return;
  start=m.index+m[1].length;endNode=after;endOffset=u[0].length;
 }else return;
 var range=document.createRange(),span=document.createElement("span");
 range.setStart(node,start);
 if(endNode)range.setEnd(endNode,endOffset);else range.setEndAfter(end);
 span.className=CLASS;span.style.whiteSpace="nowrap";
 span.appendChild(range.extractContents());
 range.insertNode(span);
}
function wrapText(node){
 var text=node.nodeValue;
 // A stacked-fraction marker is left whole for fractions.js; the finished fraction is looked at again.
 if(!text||text.length<3||text.indexOf("\u27e6")>-1||skipped(node))return;
 joinAcrossSup(node);
 text=node.nodeValue;
 if(!text||text.length<3)return;
 pattern.lastIndex=0;
 var found=null,m,last=0,host=null,before=node.previousSibling;
 function hold(from,to){
  // The whole text node is replaced by one host span that holds the text and the joined pairs. Inside a flex or grid
  // box (an answer option laid out as a row, say) each loose text run becomes its own item, with the gap between
  // items and its trailing space trimmed; one host keeps the original single item, so the layout does not change.
  if(!host){host=document.createElement("span");host.className=HOST;}
  if(from>last)host.appendChild(document.createTextNode(text.slice(last,from)));
  var span=document.createElement("span");
  span.className=CLASS;span.style.whiteSpace="nowrap";span.textContent=text.slice(from,to);
  host.appendChild(span);
  last=to;found=true;
 }
 // "A<sub>r</sub> = 24": the symbol ends in its own element, so "= 24" is held to it.
 if(before&&before.nodeName==="SUB"&&(m=GRAMMAR.valueAfterSub.exec(text))){hold(0,m[0].length);pattern.lastIndex=last;}
 while((m=pattern.exec(text))){
  var start=m.index+m[1].length,end=start+m[2].length;
  hold(start,end);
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
 // A value can overflow a narrow exam card even when it still fits inside
 // the viewport. In that case, relax only values wider than their available
 // block or flex-item content width; values that fit stay together.
 for(i=0;i<spans.length;i++){
  el=spans[i];var card=el.closest(".exam-traps");if(!card||scrolls(el))continue;
  var available=Infinity,p=el.parentElement;
  while(p&&p!==document.body){
   var style=window.getComputedStyle(p),display=style.display;
   if(display!=="inline"&&p.clientWidth>0){var width=p.clientWidth-(parseFloat(style.paddingLeft)||0)-(parseFloat(style.paddingRight)||0);if(width>0)available=Math.min(available,width);}
   if(p===card)break;p=p.parentElement;
  }
  if(el.getBoundingClientRect().width>available+1&&over.indexOf(el)<0)over.push(el);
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
 // Text-size settings may change the root style without resizing the viewport.
 new MutationObserver(relaxLater).observe(document.documentElement,{attributes:true,attributeFilter:["style","class"]});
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
