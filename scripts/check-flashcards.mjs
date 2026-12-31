import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const root="public/";
function read(path){return readFileSync(root+path,"utf8");}
const data=new Map();
const elements={};
function el(id){return elements[id]||(elements[id]={checked:false,hidden:false,value:"",readOnly:false,focus(){},setAttribute(){},click(){if(this.onclick)this.onclick();}});}
const box={
 history:{state:null,replaceState(state){this.state=state;}},
 window:{},localStorage:{
  getItem(k){return data.get(k)||null;},setItem(k,v){data.set(k,v);},removeItem(k){data.delete(k);}
 },
 document:{getElementById:el,querySelector(){return null;}},console
};
const context=vm.createContext(box);
function load(path){vm.runInContext(read(path),context,{filename:path});}
load("assets/learning-feedback.js");
load("assets/spaced-review.js");
load("gcse/cards-biology.js");
load("gcse/cards-chemistry.js");
load("gcse/cards-physics.js");
load("assets/flashcard-match.js");
load("gcse/flashcard-rules.js");
load("gcse/flashcards-app.js");
load("assets/flashcard-runner.js");
const decks=box.window.KeystoneGcseDecks;
const topics=["b1","b2","b3","b4","b5","b6","b7","c1","c2","c3","c4","c5","c6","c7","c8","c9","c10","p1","p2","p3","p4","p5","p6","p7"];
const allTopics=[...topics,"p8"];
assert.deepEqual(Object.keys(decks).sort(),allTopics.slice().sort(),"All Combined topics and Triple Space physics must have cards");
const count=allTopics.reduce((sum,topic)=>{
 const rows=decks[topic];assert(rows.length>=9,"Too few cards for "+topic);
 rows.forEach((row,i)=>{
  assert(typeof row[0]==="string"&&row[0].length>7&&row[0].length<175,"Invalid prompt "+topic+" "+i);
  assert(typeof row[1]==="string"&&row[1].length>0&&row[1].length<175,"Invalid answer "+topic+" "+i);
  if(row[3])assert(row[3]==="F"||row[3]==="H","Unrecognised tier");
  if(row[4])assert(row[4]==="triple","Unrecognised course scope");
  if(row[2])assert(Array.isArray(row[2]),"Alternatives must be array");
 });
 return sum+rows.length;
},0);
assert(count>=240,"Expected at least 240 starter flashcards");
const engine=box.window.KeystoneReview.open("test");
assert.equal(engine.stats(["a","b"]).new,2);
const t0=1730000000000;
engine.mark("a",false,t0);
assert(engine.weak("a"),"Incorrect answer not flagged weak");
engine.mark("a",true,t0+1000);
assert.equal(engine.get("a").stage,1);
engine.mark("a",true,t0+2000);
assert.equal(engine.get("a").stage,1,"Same-day repeat should not advance review stage");
engine.mark("a",true,t0+86400000+2000);
assert.equal(engine.get("a").stage,2);
engine.mark("a",true,t0+4*86400000+2000);
assert.equal(engine.get("a").stage,3);
assert.equal(engine.stats(["a"],t0+4*86400000+2000).retained,1);
assert(!engine.secure("a"),"Stage 3 (next gap 7 days) must not count as secure");
engine.mark("a",true,t0+12*86400000);
assert.equal(engine.get("a").stage,4);
assert(engine.secure("a"),"A card recalled on four separate days is secure");
assert(!engine.secure("never-seen"),"Unseen cards are never secure");
engine.mark("a",false,t0+30*86400000);
assert(!engine.secure("a"),"A miss returns a secure card to the normal pile");
assert(engine.matches("S","S phase",["S"]),"Explicitly approved alias not accepted");
assert(!engine.matches("ion","iron",[]),"Unsafe fuzzy acceptance");
assert(!engine.matches("H+","H-",[]),"Meaningful chemical charges should not be normalised away");
const co=Object.values(decks).flat().find(row=>row[1]==="Carbon monoxide");
for(const answer of ["CO","carbon monoxide"])assert(engine.matches(answer,co[1],co[2]));
for(const answer of ["Co","co","CO₂"])assert(!engine.matches(answer,co[1],co[2]));
assert(!engine.matches("j","Joule",["J"]));assert(engine.matches("J","Joule",["J"]));
const oldReview={first:{one:true,two:false}};
assert.match(box.window.KeystoneReview.firstReviewText(oldReview),/2 earlier ratings/);
// Mock presentation scaffolding: menu, session, reveal and rating must all run.
const SCI=[
 {name:"Biology",topics:topics.filter(x=>x.startsWith("b")).map(x=>[x,"","Biology "+x])},
 {name:"Chemistry",topics:topics.filter(x=>x.startsWith("c")).map(x=>[x,"","Chemistry "+x])},
 {name:"Physics",topics:topics.filter(x=>x.startsWith("p")).map(x=>[x,"","Physics "+x])}
];
const PAPERS=["b1","b2","c1","c2","p1","p2"].map(id=>({id,name:id.toUpperCase()+" paper",topics: id[0]==="b"?(id==="b1"?["b1","b2","b3","b4"]:["b5","b6","b7"]):id[0]==="c"?(id==="c1"?["c1","c2","c3","c4","c5"]:["c6","c7","c8","c9","c10"]):(id==="p1"?["p1","p2","p3","p4"]:["p5","p6","p7"])}));
let last="",guards=0,renders=0;
const display=(html)=>{last=html;renders++;};
const GCSE=box.window.KeystoneGcseFlash.create({
 SCI,PAPERS,render:display,esc:s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;"),
 getTier:()=>"FH",isTriple:()=>false
});
assert.equal(GCSE.count(),count);
GCSE.route("flashcards");
assert(last.includes("Flashcard review")&&last.includes("paperflash-b1")&&last.includes("More ways to practise"),"GCSE review home uses the shared layout");
assert(/<details class="kr-more">[\s\S]*Type it[\s\S]*Flip it[\s\S]*<\/details>/.test(last)&&last.includes('data-krmode="type" aria-pressed="true"'),"GCSE: modes sit under the disclosure and Type it is the default");
assert(!last.includes("Type my answers")&&!last.includes("Review for today"),"GCSE: the old checkbox and heading are gone");
const gNext=()=>{el("kr-result").hidden=true;el("kr-checkrow").hidden=false;el("kr-input").readOnly=false;el("kr-retype").value="";};
const gAnswer=()=>/class="kr-answer">([^<]*)</.exec(last)[1].replaceAll("&amp;","&").replaceAll("&lt;","<");
const gFlipStep=()=>{el("kr-reveal").click();el("kr-good").click();};
const gStep=()=>{if(last.includes('id="kr-reveal"'))return gFlipStep();el("kr-input").value=gAnswer();el("kr-form").onsubmit({preventDefault(){}});el("kr-next").click();gNext();};
GCSE.route("cards-b1","#topic-b1");
assert.equal(box.history.state.deckReturn,"#topic-b1");
// Long definitions cannot be typed word for word, so those cards use Flip it; short answers use Type it.
for(let i=0;i<40&&GCSE.isActive()&&!last.includes("Type your answer");i++)gFlipStep();
assert(GCSE.isActive()&&last.includes("Type your answer")&&last.includes("Check")&&!last.includes('id="kr-reveal"'),"GCSE: a short-answer card uses Type it by default");
assert(!last.includes("Needs more work"),"GCSE: a card with no misses is not labelled");
el("kr-input").value="definitely not an answer";el("kr-form").onsubmit({preventDefault(){}});
assert.equal(el("kr-result").hidden,false,"GCSE: a wrong typed answer shows the expected answer");
assert.equal(el("kr-claim").hidden,false,"GCSE: a miss offers my answer was right too");
// After a miss the expected answer must be typed once before Next moves on.
{const held=last,right=gAnswer();
 assert.equal(el("kr-retype-form").hidden,false,"GCSE: a miss asks for the answer to be typed");
 el("kr-next").click();assert.equal(last,held,"GCSE: Next does not move on until the answer is typed");
 assert(el("kr-retype-msg").textContent.includes(right),"GCSE: an empty try names the answer");
 el("kr-retype").value="definitely not an answer";el("kr-retype-form").onsubmit({preventDefault(){}});assert.equal(last,held,"GCSE: a wrong copy does not move on");
 el("kr-retype").value=right.toUpperCase();el("kr-next").click();assert.notEqual(last,held,"GCSE: typing the answer moves on; capitals do not matter");}
gNext();
// A spelling slip on a short answer is counted as right, with a note (shared matcher; the same in every course).
{const right=gAnswer();if(/^[A-Za-z]{8,}$/.test(right)){el("kr-input").value=right.slice(0,3)+right.slice(4);el("kr-form").onsubmit({preventDefault(){}});
  assert.equal(el("kr-claim").hidden,true,"GCSE: a near spelling of "+right+" is accepted, so no claim button");el("kr-next").click();gNext();}}
gStep();
assert(box.window.KeystoneReview.open("gcse-trilogy-8464").stats(Array.from({length:11},(_,i)=>"b1-"+String(i+1).padStart(3,"0"))).seen>=1);
// Reverse definitions were removed: the review home must not offer them.
GCSE.route("flashcards");assert(!last.includes("reverse")&&!last.includes("Reverse"),"GCSE review must not offer reverse definitions");
GCSE.route("cards-b1");
for(let i=0;i<300&&GCSE.isActive();i++)gStep();
assert(last.includes("Review complete")&&last.includes('href="#topic-b1" class="btn">Back to review')||last.includes('href="#topic-b1" class="btn primary">Back to review'),"GCSE: end screen returns to the deck's origin");
// Flip it still works in GCSE.
box.localStorage.setItem("narajos-gcse-review-mode-v1","flip");
GCSE.route("cards-b2");assert(GCSE.isActive()&&last.includes("Reveal answer"),"GCSE: Flip it shows Reveal answer");
el("kr-reveal").click();assert.equal(el("kr-result").hidden,false);el("kr-good").click();
box.localStorage.removeItem("narajos-gcse-review-mode-v1");data.delete("narajos-gcse-fc-active-v1");
// A-level: previously existing deck references contribute to the same engine.
const a1=[["Definition of mitochondrion","mitochondrion",[],1],["Definition of allele","allele",[],1]];
const A=box.window.KeystoneAlevelReview.create({CARDS:{a1},render:display,esc:s=>s,fmt:s=>s,guardOn:()=>{guards++;}});
assert.equal(A.count(),2);
A.trackExisting("a1",a1[0],false,false);
assert.equal(A.progress().weak,1);
A.route("spaced");assert(last.includes("Flashcard review"));
A.route("spaced");assert(!last.includes("Reverse")&&!last.includes("reverse"),"A-level review must not offer reverse definitions");assert(last.includes("More ways to practise")&&last.includes("A card becomes secure when you recall it on four separate days"),"The dashboard must explain the Secure pile before any card is secure");assert(!last.includes("Spaced flashcard review")&&last.includes("Flashcard review"),"The review home uses the shared heading");
A.route("spaced-secure");assert(!A.isActive()&&last.includes("No secure cards are ready"),"An empty Secure check must say so");
A.route("spaced");assert(last.includes("Type it")&&last.includes("I check your answer")&&last.includes("Flip it")&&last.includes("Tap to see the answer then mark yourself"),"The two answer modes must be named in the disclosure");
assert(/<details class="kr-more">[\s\S]*Type it[\s\S]*<\/details>/.test(last),"The mode switch must sit inside the More ways to practise disclosure");
assert(last.includes('data-krmode="type" aria-pressed="true"'),"Type it must be the default");
// Type it (default): the site marks the answer, there is no self-rating.
const ACTIVE="narajos-alevel-spaced-active-v1";
const nextCard=()=>{el("kr-result").hidden=true;el("kr-checkrow").hidden=false;el("kr-input").readOnly=false;el("kr-retype").value="";};
const shownAnswer=()=>/class="kr-answer">([^<]*)</.exec(last)[1];
A.route("spaced-new");assert(A.isActive()&&last.includes("Type your answer")&&last.includes("Check")&&!last.includes("Reveal answer")&&!last.includes("I knew it"));
el("kr-input").value="definitely not it";el("kr-form").onsubmit({preventDefault(){}});
assert.equal(el("kr-result").hidden,false,"A wrong typed answer must show the expected answer");
const missed=shownAnswer();
// There is no way past the retype, and an accepted alternative counts.
{const held=renders;el("kr-next").click();assert.equal(renders,held);assert(!last.includes("Continue without typing"),"There is no way past typing the answer");
 el("kr-retype").value=missed;el("kr-next").click();assert.equal(renders,held+1,"Typing the answer moves on");}
nextCard();
// Only answers an ordinary keyboard can type are typed; symbols and equations use Flip it.
{const kb=box.window.KeystoneFlashRunner.keyboardable;
 for(const [a,al] of [["phosphorylation",[]],["glycerate 3-phosphate",["GP"]],["GLUT4",[]],["Hydrogen ions (H⁺)",["H+ ions","H+"]],["−1",["-1","negative 1"]],["50 Hz",[]],["78%",[]],["kg/m³",["kilograms per cubic metre"]]])assert(kb(a,al),a+" should be typed");
 for(const [a,al] of [["Glucose → lactic acid",[]],["Ek = ½mv²",["0.5 × mass × speed²"]],["ΔE = mcΔθ",[]],["Density = ⟦mass|volume⟧",["ρ = m/V"]],["Power = ⟦energy transferred|time⟧",["P = E/t"]],["6.02 × 10²³ mol⁻¹",["6.02 x 10^23 per mol"]]])assert(!kb(a,al),a+" should use Flip it");
 // Every typed card in every deck must be answerable from a keyboard: the retype step has no way past.
 let typed=0;const plain=/^[A-Za-z0-9 \-'’,.()\/+%:;&]+$/;
 for(const row of Object.values(decks).flat().concat(Object.values(new Function(read("alevel/flashcard-data.js")+";return CARDS;")()).flat()))if(kb(row[1],row[2])){typed++;assert([row[1]].concat(row[2]||[]).some(x=>plain.test(String(x).trim())),row[1]);}
 assert(typed>200);}
el("kr-input").value="";el("kr-form").onsubmit({preventDefault(){}});assert.equal(el("kr-result").hidden,true,"An empty answer must not be checked");
el("kr-input").value=shownAnswer();el("kr-form").onsubmit({preventDefault(){}});assert.equal(el("kr-result").hidden,false);assert.equal(el("kr-retype-form").hidden,true,"A right answer is not typed again");el("kr-next").click();nextCard();
assert.match(last,/data-learning-feedback="complete"[^>]*>.*Review complete/);
assert(missed&&box.localStorage.getItem(ACTIVE)===null,"A finished set must be cleared");
// "I don't know" counts as not yet and shows the answer.
data.delete(ACTIVE);nextCard();A.route("spaced-weak");assert(A.isActive()&&last.includes("I don’t know"));
el("kr-idk").onclick();assert.equal(el("kr-result").hidden,false);assert.equal(el("kr-retype-form").hidden,false,"I don’t know also asks for the answer to be typed");el("kr-retype").value=shownAnswer();el("kr-next").click();nextCard();
data.delete(ACTIVE);
// Hints, "My answer was right too", definite rejects and the reports switch.
assert.equal(box.window.KeystoneAlevelReview.hintPattern("clonal selection"),"c_____ s________");
assert.equal(box.window.KeystoneAlevelReview.hintPattern("ATP synthase"),"A__ s_______");
const posts=[];box.window.fetch=(url,opts)=>{posts.push({url,opts});return Promise.resolve();};
let rejectNext=false,reportsOn="/api/answer-reports";
const A2=box.window.KeystoneAlevelReview.create({CARDS:{a1},render:display,esc:s=>s,fmt:s=>s,guardOn(){},
 fmatch:(t,a)=>a[0]===t?"exact":"",fnote:()=>"",freject:()=>rejectNext,fhintAuto:()=>false,reportsUrl:()=>reportsOn});
const eng=()=>box.window.KeystoneReview.open("aqa-alevel-biology-7402");
data.delete(ACTIVE);nextCard();A2.route("spaced-weak");assert(A2.isActive());
el("kr-hintbtn").onclick();assert(el("kr-hintline").innerHTML.includes("_"),"The hint shows the starting letters");
el("kr-input").value=shownAnswer();el("kr-form").onsubmit({preventDefault(){}});
assert.match(last,/kr-answer/);assert.equal(el("kr-claim").hidden,true,"A right answer never offers the claim button");
const hintedId=(()=>{el("kr-next").click();return null;})();nextCard();
data.delete(ACTIVE);nextCard();A2.route("spaced-weak");assert(A2.isActive());
rejectNext=true;el("kr-input").value="mitosis";el("kr-form").onsubmit({preventDefault(){}});
assert.equal(el("kr-claim").hidden,true,"A definite reject must not offer the claim button");el("kr-retype").value=shownAnswer();el("kr-next").click();
data.delete(ACTIVE);nextCard();rejectNext=false;A2.route("spaced-weak");assert(A2.isActive());
el("kr-input").value="my own wording";el("kr-form").onsubmit({preventDefault(){}});
assert.equal(el("kr-claim").hidden,false,"A miss that is not a reject offers the claim button");
el("kr-claim").click();assert.equal(posts.length,1);assert.equal(el("kr-retype-form").hidden,true,"A claimed answer is not typed again");
const sent=JSON.parse(posts[0].opts.body);
assert.deepEqual(Object.keys(sent).sort(),["answer","clue","deck","id","typed","v"],"Only the card, the answer and the typed word are sent");
assert.equal(sent.typed,"my own wording");assert.equal(posts[0].opts.credentials,"omit");assert.equal(posts[0].opts.referrerPolicy,"no-referrer");
assert.equal(el("kr-claim").hidden,true);el("kr-next").click();
assert.equal(eng().get(sent.id).lastEvidence,"claimed");assert(!eng().secure(sent.id),"A claimed answer never makes a card secure");
// A card missed four times that is not secure is labelled, and offers the way back to its lesson after the answer.
{const A3=box.window.KeystoneAlevelReview.create({CARDS:{a1},render:display,esc:s=>s,fmt:s=>s,guardOn(){},learn:base=>({href:"#topic-"+base.deck})});
 data.delete(ACTIVE);nextCard();A3.route("spaced-weak");assert(A3.isActive());
 const ids=JSON.parse(box.localStorage.getItem(ACTIVE)).original;
 for(const id of ids){const before=eng().get(id)?.again||0;for(let i=before;i<4;i++)eng().mark(id,false,Date.now());assert(eng().get(id).again>=4);}
 // A review reads its records when it is created, so make a fresh one after the misses are recorded.
 const A4=box.window.KeystoneAlevelReview.create({CARDS:{a1},render:display,esc:s=>s,fmt:s=>s,guardOn(){},learn:base=>({href:"#topic-"+base.deck})});
 data.delete(ACTIVE);nextCard();A4.route("spaced-weak");
 assert(last.includes('<p class="kr-flag">Needs more work <span aria-hidden="true">💪🏼</span></p>'),"a card missed four times is labelled");
 assert(last.includes('<p class="kr-relearn"><a class="kr-linkbtn" href="#topic-a1">Go back to the lesson</a></p>'),"the labelled card links back to its lesson");
 assert(last.indexOf("kr-relearn")>last.indexOf('id="kr-result"'),"the link sits with the answer, not before it");
 assert(!/missed|4 times|\b4\b misses/i.test(last),"no count is shown");
 const plain=box.window.KeystoneAlevelReview.create({CARDS:{a1},render:display,esc:s=>s,fmt:s=>s,guardOn(){}});
 data.delete(ACTIVE);nextCard();plain.route("spaced-weak");assert(last.includes("kr-flag")&&!last.includes("kr-relearn"),"without a lesson to link to, only the label shows");
 data.delete(ACTIVE);nextCard();}
// With reports switched off the button stays hidden.
data.delete(ACTIVE);nextCard();reportsOn="";A2.route("spaced-weak");assert(A2.isActive());
el("kr-input").value="another wording";el("kr-form").onsubmit({preventDefault(){}});
assert.equal(el("kr-claim").hidden,true,"No claim button until the reports endpoint is switched on");assert.equal(posts.length,1);
data.delete(ACTIVE);nextCard();
// Flip it: reveal then mark yourself.
box.localStorage.setItem("narajos-alevel-review-mode-v1","flip");
A.route("spaced-weak");assert(A.isActive()&&last.includes("Reveal answer")&&!last.includes("Type your answer"));
for(let n=0;n<5&&A.isActive();n++){el("kr-reveal").click();el("kr-good").click();}
assert.match(last,/data-learning-feedback="complete"[^>]*>.*Review complete/);
data.delete("narajos-alevel-review-mode-v1");
// The report button may only be switched on while the privacy page says so.
if(/var ANSWER_REPORTS_URL="\/api\/answer-reports"/.test(read("alevel/index.html")))assert(read("privacy/index.html").includes("My answer was right too"),"Privacy page must describe the answer report before the button is switched on");
console.log("Flashcard checks passed:",count,"GCSE cards across",allTopics.length,"topics; scheduler, aliases and review controls verified.");
