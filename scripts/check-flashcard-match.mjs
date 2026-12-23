// Unit checks for the shared typed-answer matcher (public/assets/flashcard-match.js) and the per-course rules files.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const read=p=>readFileSync(new URL("../public/"+p,import.meta.url),"utf8");
const ctx={window:{}};vm.createContext(ctx);
vm.runInContext(read("assets/flashcard-match.js"),ctx);
const {create,norm,lev,conceal}=ctx.window.KeystoneFlashMatch;
assert.equal(norm(" α-Glucose "),"alphaglucose");assert.equal(lev("maltose","moltose"),1);assert.equal(lev("form","from"),1);

const terms=["maltose","maltase","antibody","clonal selection","glucose","glycogen","haemoglobin","80S ribosome","70S ribosome","pH 7","cytokinesis"];
const data={alts:{ok:[["antibody",["antibodies","immunoglobulin"]],["clonal selection",["clonal division"]]],avoid:[["haemoglobin",["Hb"]]],reject:[["antibody",["antigen"]],["concentration",["amount"],"Paper 1 June 2023 Q04"]]},
 strict:["glucose","glycogen"],twins:[["maltose","maltase"]],hintAuto:["Clonal selection"],board:"AQA",terms:()=>terms};
const m=create(data);
const is=(typed,answers,result,reject,label)=>{assert.equal(m.match(typed,answers),result,label||typed);assert.equal(m.reject(),reject,(label||typed)+" reject flag");};
is("Antibody",["antibody"],"exact",false);
is("immunoglobulin",["antibody"],"exact",false,"accepted alternative");
is("clonal division",["clonal selection"],"exact",false);
is("antibodey",["antibody"],"near",false,"a slip is right with a note");
is("antigen",["antibody"],"",true,"a listed wrong answer is a definite reject");assert.equal(m.note(),"","and is not called a wording AQA refuses");
is("amount",["concentration"],"",true,"a wording with a source is a definite reject");assert.match(m.note(),/AQA does not credit “amount”\. Write concentration\./);
is("Hb",["haemoglobin"],"exact",false,"avoided wording is accepted with a note");assert.match(m.note(),/in full/);
is("maltase",["maltose"],"",true,"a near twin is a definite reject");
is("moltose",["maltose"],"near",false,"an unambiguous slip is still right");
is("glucos",["glucose"],"",true,"a strict word must be exact");
is("glycogen",["glucose"],"",true,"another real term is a definite reject");
is("something else",["antibody"],"",false,"an ordinary miss can be claimed");
is("",["antibody"],"",false,"blank");
is("70S ribosome",["80S ribosome"],"",true,"another term");
is("90S ribosome",["80S ribosome"],"",false,"an answer with a digit gets no spelling tolerance");
is("pH 8",["pH 7"],"",false,"short answers must be exact");
is("the haemoglobin",["haemoglobin"],"exact",false,"an article in front does not matter");
is("paper",["The paper"],"exact",false,"nor does leaving one out");
assert.equal(norm("A band"),"aband","the A of A band is part of the name");
is("-1",["−1"],"exact",false,"either kind of minus sign");is("− 1",["−1"],"exact",false);
is("1",["−1","negative 1"],"",false,"the sign is part of the answer");is("+1",["−1"],"",false);
is("80 S ribosome",["80S ribosome"],"exact",false,"a hyphen or space inside an answer still does not matter");
assert.equal(m.hintAuto("clonal selection"),true);assert.equal(m.hintAuto("antibody"),false);

// A clue made from a dictionary definition does not give its own term away.
for(const [clue,answer,shown] of [
 ["A single-celled living thing. Some bacteria cause disease.","bacterium","A single-celled living thing. Some … cause disease."],
 ["A cell belonging to a eukaryote, so its DNA is contained in a nucleus.","eukaryotic cell","A cell belonging to a …, so its DNA is contained in a nucleus."],
 ["Also known as EM. It uses a beam of electrons.","electron microscope","Also known as …. It uses a beam of …."],
 ["A test where metal ions give characteristic colours when heated in a flame.","flame test","A test where metal ions give characteristic colours when heated in a …."],
 ["A solution that resists changes in pH.","buffer solution","A solution that resists changes in pH."],
 ["Diffusion of water through a partially permeable membrane.","osmosis","Diffusion of water through a partially permeable membrane."],
 ["Water is lost; ADH acts on the kidney.","ADH","Water is lost; … acts on the kidney."]
])assert.equal(conceal(clue,answer),shown,answer);

// A course whose lists are not filled in yet: another real term is wrong but may be claimed; strict words and twins stay definite.
const soft=create({...data,otherTermRejects:false});
assert.equal(soft.match("cytokinesis",["antibody"]),"");assert.equal(soft.reject(),false);
assert.equal(soft.match("maltase",["maltose"]),"");assert.equal(soft.reject(),true);
assert.equal(soft.match("glycogen",["haemoglobin"]),"");assert.equal(soft.reject(),true);
assert.equal(soft.match("antigen",["antibody"]),"");assert.equal(soft.reject(),true);

// Special cases stay with the course.
const sp=create({terms:()=>["Fe2+"],special:(t,a)=>a[0]==="Fe2+"?(t==="Fe2+"?"exact":""):undefined,noNear:t=>t==="blocked"});
assert.equal(sp.match("fe2+",["Fe2+"]),"");assert.equal(sp.match("Fe2+",["Fe2+"]),"exact");
assert.equal(sp.match("blocked",["blocker"]),"");assert.equal(sp.match("blockar",["blocker"]),"near");

// Every course's rules file loads, has the expected lists, and only names answers that exist.
const shape=r=>{assert(r&&r.ALTS&&["ok","avoid","reject"].every(k=>Array.isArray(r.ALTS[k]))&&["STRICT","TWINS","FHINT_AUTO","FLIP"].every(k=>Array.isArray(r[k])),"rules file shape");
 for(const k of ["ok","avoid","reject"])for(const e of r.ALTS[k])assert(typeof e[0]==="string"&&Array.isArray(e[1])&&e[1].length,"each "+k+" entry is [answer,[wordings]]");
 for(const g of r.TWINS)assert(Array.isArray(g)&&g.length>=2,"each TWINS entry is a group of two or more");};
// Type it is only fair when one answer is right. These are the signs that a card has several, or needs a sentence:
// the clue asks for one of many, a reason or a description, or the answer is a phrase rather than a name.
const openClue=/^(?:why|how(?! many| much)|define|explain|describe|suggest|name (?:one|two|three)|give (?:one|two|an example)|what (?:happens|causes|do|does|are (?:the )?two|is the (?:function|role|purpose))|one (?:major |important )?(?:limitation|factor|benefit|advantage|reason|example|way|cause)|a benefit|a limitation|an advantage|a disadvantage|potential|purpose|major limitation)\b/i;
const phrase=/\b(?:of|that|and|to|by|with|or|may|it|they|loses?|increases?|decreases?|stays)\b/i;
const names=new Set(["Nodes of Ranvier","Plaster of Paris"]);
let typedCards=0;
for(const [file,name,cards] of [
 ["gcse/flashcard-rules.js","KeystoneGcseFlashRules",w=>Object.values(w.KeystoneGcseDecks).flat().map(r=>[r[0],r[1],r[2]||[]])],
 ["human-biology/flashcard-rules.js","KeystoneHumanBiologyFlashRules",w=>[...w.KeystoneHumanData.areas.flatMap(a=>a.sections.flatMap(s=>s.cards.map(c=>[c.q,c.a,c.aliases||[]]))),...w.KeystoneF171Recall.flatMap(([,,rows])=>rows.map(r=>[r[0],r[1],r[2]||[]]))]]]){
 const c={window:{},localStorage:{getItem:()=>null,setItem(){}}};c.window.window=c.window;vm.createContext(c);vm.runInContext(read(file),c);const rules=c.window[name];shape(rules);
 for(const f of file.startsWith("gcse")?["gcse/cards-biology.js","gcse/cards-chemistry.js","gcse/cards-physics.js"]:["human-biology/content-f170.js","human-biology/cards-f171.js"])vm.runInContext(read(f),c);
 vm.runInContext(read("assets/flashcard-match.js"),c);vm.runInContext(read("assets/flashcard-runner.js"),c);
 const list=cards(c.window),answers=new Set(list.map(r=>r[1])),{flipOnly}=c.window.KeystoneFlashMatch.create({flip:rules.FLIP});
 clues(file,list);
 for(const answer of rules.FLIP)assert(answers.has(answer),file+": FLIP names an answer no card has: "+answer);
 for(const [clue,answer,others] of list){
  if(String(answer).trim().split(/\s+/).length>5||flipOnly(answer)||!c.window.KeystoneFlashRunner.keyboardable(answer,others))continue;
  typedCards++;
  assert(!openClue.test(clue)&&(names.has(answer)||!phrase.test(answer)),file+": this card would be typed, but a student could be right in other words. Add its answer to FLIP, or reword the clue so one name is right: "+clue+" → "+answer);
 }
}
const a={};vm.createContext(a);vm.runInContext(read("alevel/flashcard-data.js"),a);
shape({ALTS:{ok:a.ALTS.ok,avoid:a.ALTS.avoid,reject:a.ALTS.reject||[]},STRICT:a.STRICT,TWINS:a.TWINS,FHINT_AUTO:a.FHINT_AUTO,FLIP:[]});
// In every course a clue may hold its own answer only when it offers a choice ("Codon or anticodon?"), and one clue has one answer.
function clues(name,rows){
 const seen=new Map(),flat=s=>" "+String(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()+" ";
 for(const [clue,answer] of rows){
  assert(flat(answer).length<5||!flat(clue).includes(flat(answer))||/\bor\b[^?]*\?/i.test(clue),name+": the clue gives its answer away: "+clue+" → "+answer);
  const other=seen.get(flat(clue));assert(!other||flat(other)===flat(answer),name+": one clue has two different answers: "+clue+" → "+other+" / "+answer);seen.set(flat(clue),answer);
 }
}
clues("A-level",Object.values(a.CARDS).flat());
const total=Object.values(a.CARDS).reduce((n,d)=>n+d.length,0);assert(total>=381,"A-level cards must not be lost: "+total);
for(const [deck,rows] of Object.entries(a.CARDS))for(const r of rows)assert(typeof r[0]==="string"&&r[0]&&typeof r[1]==="string"&&r[1]&&(r[2]===undefined||Array.isArray(r[2])),"card shape in "+deck);
// A rule must not make a card's own answer a definite reject.
const am=create({alts:a.ALTS,strict:a.STRICT,twins:a.TWINS});
for(const rows of Object.values(a.CARDS))for(const r of rows)for(const w of [r[1],...(r[2]||[])])assert(am.match(w,[r[1],...(r[2]||[])]),"A-level card must accept its own answer: "+w);
console.log("Flashcard matcher checks passed: shared matcher, 3 rules files, "+total+" A-level cards, and "+typedCards+" typed GCSE and Human Biology cards with one right answer each.");
