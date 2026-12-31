/* Shared typed-answer matcher for flashcards in every course.
   Engine code: the per-course wording data (accepted answers, definite rejects, strict spellings, near twins)
   lives beside each course's cards. See docs/flashcard-wording-instructions.md.

   KeystoneFlashMatch.create(options) -> { match, note, reject, hintAuto, flipOnly, bank, norm, lev }
   KeystoneFlashMatch.quantity(text) gives one form for a number, a unit or both, and "" for anything else.
   match(typed, answers) returns "exact", "near" (right, with a spelling note) or "" (wrong).
   After a match, note() gives any message for the student and reject() says whether the miss is a
   definite reject, for which "my answer was right too" must not be offered.
   KeystoneFlashMatch.conceal(clue, answer) hides the answer, and word forms that give it away, in a clue.
   flipOnly(answer) says whether a card uses Flip it because no one typed answer is the only right one. */
(function(root){
"use strict";
/* One plain form for signs, Greek letters and powers. "10³" and "10^3" both become 10^3, so that neither is 103.
   μ is read as u, because um is how a keyboard writes μm, and Ω as ohm. */
var GREEK="alpha beta gamma delta epsilon zeta eta theta iota kappa lambda u nu xi omicron pi rho sigma sigma tau upsilon phi chi psi omega".split(" ");
function plain(s){
 return String(s).replace(/(\d)([⁺⁻]?[⁰¹²³⁴-⁹]+)/g,"$1^$2").normalize("NFKC").replace(/Ω/g,"ohm").toLowerCase().replace(/<[^>]+>/g,"")
  .replace(/[−–]/g,"-").replace(/⁄/g,"/").replace(/[α-ω]/g,function(c){return GREEK[c.charCodeAt(0)-945];}).trim();
}
/* "a", "an" and "the" at the start do not matter ("paper", "the paper", "a T cell", "an H+ ion"). The A of A band is not one of these. */
function bare(s){return plain(s).replace(/^(?:the\s+|an\s+|a\s+(?!band\b)(?=[a-z]{3}|[a-z][\s+-]+[a-z]{3}))/,"");}
/* Capitals, spaces and punctuation do not matter.
   Punctuation that changes the meaning does matter: −1 is not 1, pH 7.4 is not pH 74, 120/80 is not 12080, 3:1 is not 31, 10³ is not
   103, and OH⁻ is not OH. */
function norm(s){
 return bare(s).replace(/^-\s?(?=\d)/,"minus")
  .replace(/(^|[\s(])((?:a|ab|b|br|cl|co|coo|e|f|h|hco|i|n|no|o|oh|po|rh|s|so)\d*\s?\d?\s?)-(?=$|\)|\s+ions?\b)/g,"$1$2minus")
  .replace(/(^|[^\d.])(\d+)\.(?=\d+(?![\d.]))/g,"$1$2dot").replace(/(\d)\s*\/\s*(?=\d)/g,"$1over").replace(/(\d)\s*:\s*(?=\d)/g,"$1to")
  .replace(/([a-z])\^/g,"$1").replace(/\^\s?-/g,"powerminus").replace(/\^/g,"power")
  .replace(/[’'`]/g,"").replace(/[^a-z0-9+]/g,"");
}
/* A number, a unit, or a number with its unit is compared by what it says, so 1000 µm is not 1000 m and kg/m³ is not kg m³, but
   every ordinary way of writing the same thing matches: 1,000 and 1000; um and µm; x400, 400x and 400 times; 78 and 78%; 3 x 10^8
   and 300 000 000; volts and volt; kg/m3, kg m-3 and kilograms per cubic metre. quantity() returns "" for anything else, and that
   is compared as words. */
var UNITS=new Set("kg g mg ug ng km m cm mm um nm dm s ms min h j kj mj w kw mw gw wh kwh n kn pa kpa mpa mmhg v kv mv a ma c k ohm kohm hz khz mhz ghz mol mmol l ml t bq sv msv bpm".split(" "));
var NAMES=new Map("metre:m second:s sec:s minute:min hour:h hr:h gram:g gramme:g newton:n joule:j watt:w volt:v ampere:a coulomb:c pascal:pa hertz:hz ohm:ohm kilohm:kohm mole:mol kelvin:k celsius:c litre:l tesla:t becquerel:bq sievert:sv beat:beat breath:breath count:count".split(" ").map(function(x){return x.split(":");}));
var PREFIXES=new Map([["kilo","k"],["milli","m"],["micro","u"],["nano","n"],["centi","c"],["deci","d"]]);
/* -> { symbol, word } for one unit, or null. word is the unit as it was written, in the singular. */
function unit(w){
 if(UNITS.has(w))return {symbol:w,word:w};
 if(w.length>2&&UNITS.has(w.slice(0,-1))&&w.slice(-1)==="s")return {symbol:w.slice(0,-1),word:w.slice(0,-1)};
 var one=w.replace(/(met|lit)er(s?)$/,"$1re$2").replace(/amp(s?)$/,"ampere$1");if(!NAMES.has(one))one=one.replace(/s$/,"");
 var pre=!NAMES.has(one)&&/^(?:kilo|milli|micro|nano|centi|deci)/.exec(one),base=pre?one.slice(pre[0].length):one;
 return NAMES.has(base)?{symbol:(pre?PREFIXES.get(pre[0]):"")+NAMES.get(base),word:one}:null;
}
/* Only lengths are squared or cubed, and only seconds are squared as well. Anything else with a number after it is a name: G2, C4, N-15. */
function canHave(symbol,power){return Math.abs(power)===1||symbol==="s"&&Math.abs(power)===2||/^[kcdmun]?m$/.test(symbol)&&Math.abs(power)<=3;}
/* Letters run together are units only beside a power or a slash, as in kgm-3, ms-1 and kgm/s. Otherwise they are a word or an abbreviation. */
function units(w,power,slash){
 var u=unit(w);if(u&&canHave(u.symbol,power)&&!(w==="ms"&&power<0))return [[u.symbol,power,u.word]];
 if(power!==1||slash)for(var i=w.length-1;i>(power===1?1:0);i--){var first=unit(w.slice(0,i)),rest=first&&units(w.slice(i),power,slash);if(rest)return [[first.symbol,1,first.word]].concat(rest);}
 return null;
}
function quantity(s){
 var t=bare(s).replace(/^\((.*)\)$/,"$1").replace(/[.,;]$/,"").replace(/^(?:about|around|approximately|roughly|[~≈])\s*(?=[\d.+-])/,"")
  .replace(/^(?:minus|negative)\s+(?=\d)/,"-").replace(/^(?:plus|positive)\s+(?=\d)/,"+").replace(/^(\d+)\s?([+-])$/,"$2$1")
  .replace(/^10\s?(?=-\d)/,"10^").replace(/([a-z])\^/g,"$1").replace(/([a-z])[-.·⋅*](?=[a-z])/g,"$1 ").replace(/\bdegrees?\s+(?:c|celsius)\b|°\s*c\b/g," c")
  .replace(/\b(square|cubic)\s+([a-z]+)/g,function(all,p,w){return w+(p==="cubic"?3:2);}).replace(/([a-z])\s+(squared|cubed)\b/g,function(all,c,p){return c+(p==="cubed"?3:2);})
  .replace(/^1\s*(?=\/)/,"").replace(/^[x×]\s*(?=\d)/,"").replace(/(\d)\s*(?:x|×|times|%|per\s?cent)$/,"$1");
 var m=/^([+-]?)\s*(?:((?:\d{1,3}(?:[, ]\d{3})+|\d+)(?:\.\d+)?|\.\d+)(?:\s*[x×*]\s*10\s?\^?\s?([+-]?\d+)|\^\s?([+-]?\d+))?)?\s*(.*)$/.exec(t);
 var digits=(m[2]||"").replace(/[, ]/g,""),rest=m[5],value="",found=[],under=false,part,list;
 /* A, C, G and T are bases long before they are amperes, coulombs, grams and teslas. */
 if(!digits&&(m[1]||!rest||/^[acgtu](?:[\s\/-]*[acgtu])*$/.test(rest)))return "";
 if(digits)value=String(m[3]?Number(digits+"e"+Number(m[3])):m[4]?(digits==="10"?Number("1e"+Number(m[4])):Math.pow(Number(digits),Number(m[4]))):Number(digits));
 while(rest){
  part=/^(\/|per\b)?\s*([a-z]+)\s?(-?\d+)?\s*/.exec(rest);
  /* A 1 written after a letter is part of a name (G1), not a power. */
  if(!part||part[3]==="1"||!(list=units(part[2],Number(part[3]||1),under||!!part[1]||rest.charAt(part[0].length)==="/")))return "";
  if(part[1])under=true;
  list.forEach(function(u){var power=under?-u[1]:u[1],twice=under&&found.filter(function(f){return f[0]===u[0]&&f[1]<0;})[0];if(twice)twice[1]+=power;else found.push([u[0],power,u[2]]);});
  rest=rest.slice(part[0].length);
 }
 /* A unit on its own keeps the word that was written: "seconds" is not an answer for S phase. */
 if(!digits&&found.length===1&&found[0][1]===1)return "="+found[0][2];
 return "="+m[1]+value+found.map(function(f){return f[0]+(f[1]===1?"":f[1]);}).join("");
}
function same(a,b){var x=quantity(a),y=quantity(b);return x&&y?x===y:norm(a)===norm(b);}
/* The words an answer is compared with. A unit written with a slash or a negative power has none, because as words J/kg and J kg are alike. */
function words(answer){return quantity(answer)&&/\/|-\d/.test(plain(answer).slice(1))?"=":norm(answer);}
/* A letter or a Roman numeral standing alone is part of a name, not a spelling: H band is not I band, and meiosis I is not meiosis II. */
function marks(s){
 return bare(s).replace(/[’'`]s\b/g,"s").split(/[^a-z0-9]+/).filter(Boolean)
  .filter(function(w,i,list){return /^(?:[a-z]|i{2,3}|iv|vi{0,3})$/.test(w)&&!(w==="a"&&i>0&&i<list.length-1);}).join(" ");
}
function lev(a,b){if(a===b)return 0;var m=a.length,n=b.length,d=[],i,j;for(i=0;i<=m;i++){d[i]=[i];}for(j=1;j<=n;j++)d[0][j]=j;
 for(i=1;i<=m;i++)for(j=1;j<=n;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);}return d[m][n];}
/* A dictionary definition is written to explain a term, so it often names it: "Some bacteria cause disease" for bacterium,
   "belonging to a eukaryote" for eukaryotic cell. As a clue, that gives the answer away. Hide the term itself, any form of a
   one-word term, any form of the telling words of a longer one (every word but the last: "A … that uses visible … and
   lenses" would hide too much of light microscope), and its initials (EM). */
var ENDINGS=["ations","ation","ically","ising","izing","ised","ized","ical","ions","ion","ing","ies","ium","ia","ic","ed","ly","es","us","um","is","s","e","y","a","i"];
function stem(word){var w=word.toLowerCase();for(var i=0;i<ENDINGS.length;i++){var e=ENDINGS[i];if(w.length-e.length>=4&&w.slice(-e.length)===e)return w.slice(0,-e.length);}return w;}
function conceal(clue,answer){
 function hide(text,phrase,flags){return text.replace(new RegExp("(?<![\\p{L}\\p{N}])"+phrase.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\p{L}\\p{N}])",flags),"…");}
 var out=hide(String(clue),String(answer),"giu"),words=String(answer).match(/\p{L}+/gu)||[];
 var telling=(words.length===1?words:words.slice(0,-1)).filter(function(w){return w.length>=4&&!/^(?:with|from|into|than|that)$/i.test(w);}).map(stem);
 if(telling.length)out=out.replace(/\p{L}+/gu,function(w){return telling.indexOf(stem(w))>=0?"…":w;});
 return words.length>1?hide(out,words.map(function(w){return w.charAt(0).toUpperCase();}).join(""),"gu"):out;
}
function create(options){
 var o=options||{},alts=o.alts||{},ok=alts.ok||[],avoid=alts.avoid||[],rejects=alts.reject||[];
 var strict=(o.strict||[]).map(norm),twins=o.twins||[],hints=(o.hintAuto||[]).map(norm),flips=(o.flip||[]).map(norm),board=o.board||"The exam board";
 var NOTE="",REJ=false,BANK=null,MARKED=null;
 /* Words the wording data names as strict or as near twins. Typing one of these for a different answer is always a
    definite reject. So is any other real term of the course, unless otherTermRejects is false. The Science Dictionary
    sets that, because its words come from every course and have no lists of accepted answers. */
 var otherRejects=o.otherTermRejects!==false;
 function marked(w){if(!MARKED){MARKED={};strict.forEach(function(x){MARKED[x]=1;});twins.forEach(function(g){g.forEach(function(x){MARKED[norm(x)]=1;});});}return !!MARKED[w];}
 /* Every real term the course knows: a typed word that is one of these, but not this card's answer, is a different term, not a slip. */
 function bank(){
  if(BANK)return BANK;var t={};
  (o.terms?o.terms():[]).forEach(function(w){var k=norm(w);if(k)t[k]=1;});
  strict.forEach(function(w){t[w]=1;});twins.forEach(function(g){g.forEach(function(w){t[norm(w)]=1;});});
  BANK=Object.keys(t);return BANK;
 }
 function listed(list,A,g){for(var i=0;i<list.length;i++){var k=list[i];if(A.indexOf(norm(k[0]))>=0&&k[1].some(function(x){return same(x,g);}))return k;}return null;}
 function match(typed,answers){
  NOTE="";REJ=false;var g=norm(typed);if(!g)return "";var all=answers.map(String),A=all.map(norm),q=quantity(typed),k;
  /* A reject with a source is a wording the exam board refuses, and the student is told so. Without one it is simply a wrong answer. */
  if((k=listed(rejects,A,typed))){if(k[2])NOTE="Not accepted: "+board+" does not credit “"+String(typed).trim()+"”. Write "+k[0]+".";REJ=true;return "";}
  if((k=listed(avoid,A,typed))){NOTE="This card accepts that wording. Use “"+k[0]+"” in full when the question asks for the name.";return "exact";}
  ok.forEach(function(k){if(A.indexOf(norm(k[0]))>=0)k[1].forEach(function(x){all.push(x);A.push(norm(x));});});
  /* Capitals matter in one place: Co is cobalt, not carbon monoxide. "co" is still taken as CO. */
  if(String(typed).trim()==="Co"&&all.indexOf("CO")>=0&&all.indexOf("Co")<0){REJ=true;return "";}
  /* A course can settle special cases itself (for example ionic symbols, where case and charge matter). */
  if(o.special){var s=o.special(typed,answers);if(s==="exact"||s==="near"||s==="")return s;}
  /* A typed number or unit is right only if it says the same as an answer that is one. */
  if(q){if(all.some(function(x){return quantity(x)===q;}))return "exact";all=all.filter(function(x){return !quantity(x);});}
  A=all.map(words);
  if(A.indexOf(g)>=0)return "exact";
  if(bank().indexOf(g)>=0){REJ=otherRejects||marked(g);return "";}
  if(!A.length||o.noNear&&o.noNear(typed,answers))return "";
  var best=1e9,bi=-1;A.forEach(function(a,i){var d=lev(g,a);if(d<best){best=d;bi=i;}});
  /* Short words and anything with a digit in it must be exact: one wrong character changes the meaning. */
  var a=A[bi],tol=(a.length<=4||/\d/.test(a))?0:a.length<=7?1:2;
  if(best>tol)return "";
  var named=marks(all[bi]);if(named&&named!==marks(typed))return "";
  if(strict.indexOf(a)>=0||strict.indexOf(g)>=0){REJ=true;return "";}
  var b=bank();for(var n=0;n<b.length;n++){var w=b[n];if(A.indexOf(w)>=0)continue;if(w===g||lev(g,w)<=best){REJ=otherRejects||marked(w);return "";}}
  return "near";
 }
 return {match:match,note:function(){return NOTE;},reject:function(){return REJ;},hintAuto:function(answer){return hints.indexOf(norm(answer))>=0;},flipOnly:function(answer){return flips.indexOf(norm(answer))>=0;},bank:bank,norm:norm,lev:lev};
}
root.KeystoneFlashMatch={create:create,quantity:quantity,norm:norm,lev:lev,conceal:conceal};
})(typeof window!=="undefined"?window:globalThis);
