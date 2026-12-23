/* Shared typed-answer matcher for flashcards in every course.
   Engine code: the per-course wording data (accepted answers, definite rejects, strict spellings, near twins)
   lives beside each course's cards. See docs/flashcard-wording-instructions.md.

   KeystoneFlashMatch.create(options) -> { match, note, reject, hintAuto, flipOnly, bank, norm, lev }
   match(typed, answers) returns "exact", "near" (right, with a spelling note) or "" (wrong).
   After a match, note() gives any message for the student and reject() says whether the miss is a
   definite reject, for which "my answer was right too" must not be offered.
   KeystoneFlashMatch.conceal(clue, answer) hides the answer, and word forms that give it away, in a clue.
   flipOnly(answer) says whether a card uses Flip it because no one typed answer is the only right one. */
(function(root){
"use strict";
/* Capitals, spaces and punctuation do not matter, nor does "a", "an" or "the" at the start ("paper", "the paper").
   A minus sign in front of a number does: −1 and 1 are different answers. */
function norm(s){return String(s).normalize("NFKC").toLowerCase().replace(/<[^>]+>/g,"").trim().replace(/^(?:the|an?)\s+(?!band\b)(?=[a-z]{3})/,"").replace(/^[-−–]\s?(?=\d)/,"minus").replace(/α/g,"alpha").replace(/β/g,"beta").replace(/[’'`]/g,"").replace(/[^a-z0-9+]/g,"");}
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
    definite reject. Any other real term is a definite reject too unless the course sets otherTermRejects:false,
    which a course does until its accepted-answer lists have been filled in. */
 var otherRejects=o.otherTermRejects!==false;
 function marked(w){if(!MARKED){MARKED={};strict.forEach(function(x){MARKED[x]=1;});twins.forEach(function(g){g.forEach(function(x){MARKED[norm(x)]=1;});});}return !!MARKED[w];}
 /* Every real term the course knows: a typed word that is one of these, but not this card's answer, is a different term, not a slip. */
 function bank(){
  if(BANK)return BANK;var t={};
  (o.terms?o.terms():[]).forEach(function(w){var k=norm(w);if(k)t[k]=1;});
  strict.forEach(function(w){t[w]=1;});twins.forEach(function(g){g.forEach(function(w){t[norm(w)]=1;});});
  BANK=Object.keys(t);return BANK;
 }
 function listed(list,A,g){for(var i=0;i<list.length;i++){var k=list[i];if(A.indexOf(norm(k[0]))>=0&&k[1].some(function(x){return norm(x)===g;}))return k;}return null;}
 function match(typed,answers){
  NOTE="";REJ=false;var g=norm(typed);if(!g)return "";var A=answers.map(norm),k;
  /* A reject with a source is a wording the exam board refuses, and the student is told so. Without one it is simply a wrong answer. */
  if((k=listed(rejects,A,g))){if(k[2])NOTE="Not accepted: "+board+" does not credit “"+String(typed).trim()+"”. Write "+k[0]+".";REJ=true;return "";}
  if((k=listed(avoid,A,g))){NOTE="This card accepts that wording. Use “"+k[0]+"” in full when the question asks for the name.";return "exact";}
  ok.forEach(function(k){if(A.indexOf(norm(k[0]))>=0)k[1].forEach(function(x){A.push(norm(x));});});
  /* A course can settle special cases itself (for example ionic symbols, where case and charge matter). */
  if(o.special){var s=o.special(typed,answers);if(s==="exact"||s==="near"||s==="")return s;}
  if(A.indexOf(g)>=0)return "exact";
  if(bank().indexOf(g)>=0){REJ=otherRejects||marked(g);return "";}
  if(o.noNear&&o.noNear(typed,answers))return "";
  var best=1e9,bi=-1;A.forEach(function(a,i){var d=lev(g,a);if(d<best){best=d;bi=i;}});
  /* Short words and anything with a digit in it must be exact: one wrong character changes the meaning. */
  var a=A[bi],tol=(a.length<=4||/\d/.test(a))?0:a.length<=7?1:2;
  if(best>tol)return "";
  if(strict.indexOf(a)>=0||strict.indexOf(g)>=0){REJ=true;return "";}
  var b=bank();for(var n=0;n<b.length;n++){var w=b[n];if(A.indexOf(w)>=0)continue;if(w===g||lev(g,w)<=best){REJ=otherRejects||marked(w);return "";}}
  return "near";
 }
 return {match:match,note:function(){return NOTE;},reject:function(){return REJ;},hintAuto:function(answer){return hints.indexOf(norm(answer))>=0;},flipOnly:function(answer){return flips.indexOf(norm(answer))>=0;},bank:bank,norm:norm,lev:lev};
}
root.KeystoneFlashMatch={create:create,norm:norm,lev:lev,conceal:conceal};
})(typeof window!=="undefined"?window:globalThis);
