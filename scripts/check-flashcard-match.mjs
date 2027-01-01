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
assert.equal(norm("the I band"),"iband");assert.equal(norm("a T cell"),"tcell");assert.equal(norm("an S phase"),"sphase");assert.equal(norm("the A band"),"aband");assert.equal(norm("a H+ ion"),"h+ion");
is("-1",["−1"],"exact",false,"either kind of minus sign");is("− 1",["−1"],"exact",false);
is("1",["−1","negative 1"],"",false,"the sign is part of the answer");is("+1",["−1"],"",false);
is("80 S ribosome",["80S ribosome"],"exact",false,"a hyphen or space inside an answer still does not matter");

// Numbers, units and symbols: [the card's answer, ways of writing the same thing, answers that say something else].
for(const [answer,right,wrong] of [
 ["1000",["1,000","1 000","1000.0"],["100","10000","1000 m"]],
 ["1000 µm",["1000 um","1000μm","1000 micrometres","1000 micrometers"],["1000 m","1000 mm","1000"]],
 ["×400",["x400","400x","400 times","400"],["×40","4000"]],
 ["78%",["78","78 %","78 per cent","about 78%"],["7.8%","0.78"]],
 ["0.5",[".5","0.50"],["5","05"]],
 ["7.0",["7"],["70"]],["pH 7.4",["pH7.4"],["pH 74","pH 7","7.4"]],
 ["10³",["10^3","1000"],["103","10²"]],["10⁻⁹",["10^-9","10-9"],["109","10⁹"]],
 ["3 × 10⁸ m/s",["3 x 10^8 m/s","300 000 000 m/s","3x10^8 ms-1"],["3 × 10⁷ m/s","3 × 10⁸ m"]],
 ["kg/m³",["kg/m3","kg/m^3","kg m-3","kgm⁻³","(kg/m3)","the kg/m3","kilograms per cubic metre","kilogram per metre cubed"],["kg m3","kgm³","kg/m²","g/m³","kg"]],
 ["m/s",["m s-1","ms⁻¹","metres per second","meters per second"],["ms","m s","s/m","m/s²"]],
 ["m/s²",["m/s2","ms-2","m/s/s","metres per second squared"],["m/s","m s2"]],
 ["s⁻¹",["s-1","1/s","per second"],["s","s1","s2"]],
 ["J/kg °C",["J/kg°C","J/kg/°C","J kg-1 °C-1","J/kg C","joules per kilogram per degree Celsius"],["J/kg","J kg °C"]],
 ["J/kg",["joules per kilogram"],["Jkg","J kg","J/g"]],
 ["N m",["Nm","newton metres","newton-metres"],["N/m","N"]],["kg m/s",["kgm/s","kg m s-1"],["kg m","kg/m s"]],
 ["37 °C",["37°C","37 C","37 degrees C","37 degrees Celsius"],["37","3.7 °C","-37 °C"]],
 ["230 V",["230v","230 volts"],["230","230 A","23 V"]],["beats per minute",["beats/min"],["beats"]],
 ["Volt",["volts","a volt"],["ampere","J/C"]],["Ampere",["amps","an amp"],["volt"]],["Ohm",["Ω","ohms"],["V","omega"]],
 ["−1",["-1","1-","minus 1","negative 1"],["1","+1"]],["+1",["1+","plus 1"],["1","-1"]],
 ["120/80",["120 over 80"],["12080","80/120"]],["3:1",["3 : 1","3 to 1"],["31","1:3"]],["½",["1/2"],["12","2/1"]],
 ["2,8,1",["2, 8, 1","2.8.1","2 8 1"],["2,8,2","21"]],
 ["Cl⁻",["Cl-"],["Cl","Cl+"]],["OH⁻ ions",["OH- ions"],["OH"]],["SO₄²⁻",["SO42-","SO4 2-"],["SO4"]],["CO₂",["CO2"],["CO","CO3"]],
 ["γ radiation",["gamma radiation"],["beta radiation","radiation"]],
 // Names, not quantities: the punctuation in these never mattered and still does not.
 ["C4",["C-4","c4"],["C3"]],["N-15",["N15"],["N-14"]],["G1",["G1"],["G","G2"]],["S",["s"],["seconds","second"]],
 ["C G T G",["CGTG","C-G-T-G"],["C G G T","C T G G","C G T"]],["A–T",["AT","A T","A/T"],["A–G"]],["T-cell",["T cell"],["B cell"]]
]){
 const other=create({otherTermRejects:false,terms:()=>[answer]});
 for(const typed of [answer,...right])assert.equal(other.match(typed,[answer]),"exact",typed+" is right for "+answer);
 for(const typed of wrong)assert.equal(other.match(typed,[answer]),"",typed+" is wrong for "+answer);
}
// A slip is still right with a note, but a letter or Roman numeral standing alone is part of the name.
for(const [answer,near,wrong] of [
 ["I band",["I bannd"],["H band","band","J band"]],["H zone",["H zonne"],["I zone","zone"]],["S phase",["S phasse"],["G phase","M phase","phase"]],
 ["vitamin C",["vitamn C"],["vitamin D","vitamin"]],["T lymphocyte",["T lymphocite"],["B lymphocyte","lymphocyte"]],["X-linked inheritance",["X linked inheritence"],["Y-linked inheritance"]],
 ["meiosis I",["meosis I"],["meiosis II","meiosis"]],["Bowman's capsule",["Bowmans capsul","a Bowman's capsul"],[]],["pressure of a gas",["presure of a gas","presure of gas"],[]],["plasma of blood",["plasma o blood"],[]]
]){
 const other=create({otherTermRejects:false,terms:()=>[answer]});
 for(const typed of near)assert.equal(other.match(typed,[answer]),"near",typed+" is a slip for "+answer);
 for(const typed of wrong)assert.equal(other.match(typed,[answer]),"",typed+" is not a slip for "+answer);
}
// Co is cobalt.
const gas=create({alts:{ok:[["Carbon monoxide",["CO"]]],avoid:[],reject:[]},terms:()=>["Carbon monoxide"]});
for(const [typed,result,reject] of [["CO","exact",false],["co","exact",false],["Co","",true],["carbon monoxide","exact",false]]){assert.equal(gas.match(typed,["Carbon monoxide"]),result,typed);assert.equal(gas.reject(),reject,typed+" reject flag");}
assert.equal(gas.match("Co",["Cobalt","Co"]),"exact");
// The lists read numbers and units in the same way.
const lists=create({alts:{ok:[["20 times",["20"]],["Newton",["N"]]],avoid:[],reject:[["230 V",["110 V"]],["Mole",["gram"]]]},otherTermRejects:false,terms:()=>[]});
for(const [typed,answer,result,reject] of [["x20","20 times","exact",false],["n","Newton","exact",false],["110 volts","230 V","",true],["grams","Mole","",true]]){assert.equal(lists.match(typed,[answer]),result,typed+" for "+answer);assert.equal(lists.reject(),reject,typed+" reject flag");}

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
const shape=r=>{assert(r&&r.ALTS&&["ok","avoid","reject"].every(k=>Array.isArray(r.ALTS[k]))&&["STRICT","TWINS","FHINT_AUTO","FLIP"].every(k=>Array.isArray(r[k]))&&Array.isArray(r.TYPED||[]),"rules file shape");
 for(const k of ["ok","avoid","reject"])for(const e of r.ALTS[k])assert(typeof e[0]==="string"&&Array.isArray(e[1])&&e[1].length,"each "+k+" entry is [answer,[wordings]]");
 for(const g of r.TWINS)assert(Array.isArray(g)&&g.length>=2,"each TWINS entry is a group of two or more");};
// Type it is only fair when one answer is right. These are the signs that a card has several, or needs a sentence:
// the clue asks for one of many, a reason or a description, or the answer is a phrase rather than a name.
// A course lists in TYPED the answers that have been read and are fair to type all the same, with the other right wordings accepted.
const openClue=/^(?:why|how(?! many| much)|define|explain|describe|suggest|name (?:one|two|three)|give (?:one|two|an example)|what (?:happens|causes|do|does|are (?:the )?two|is the (?:function|role|purpose))|one (?:major |important )?(?:limitation|factor|benefit|advantage|reason|example|way|cause)|a benefit|a limitation|an advantage|a disadvantage|potential|purpose|major limitation)\b/i;
const phrase=/\b(?:of|that|and|to|by|with|or|may|it|they|loses?|increases?|decreases?|stays)\b/i;
const names=new Set(["Nodes of Ranvier","Plaster of Paris"]);
let typedCards=0;
for(const [file,name,cards] of [
 ["gcse/flashcard-rules.js","KeystoneGcseFlashRules",w=>Object.values(w.KeystoneGcseDecks).flat().map(r=>[r[0],r[1],r[2]||[]])],
 ["human-biology/flashcard-rules.js","KeystoneHumanBiologyFlashRules",w=>[...w.KeystoneHumanData.areas.flatMap(a=>a.sections.flatMap(s=>s.cards.map(c=>[c.q,c.a,c.aliases||[]]))),...w.KeystoneF171Recall.flatMap(([,,rows])=>rows.filter(Boolean).map(r=>[r[0],r[1],r[2]||[]]))]]]){
 const c={window:{},localStorage:{getItem:()=>null,setItem(){}}};c.window.window=c.window;vm.createContext(c);vm.runInContext(read(file),c);const rules=c.window[name];shape(rules);
 for(const f of file.startsWith("gcse")?["gcse/cards-biology.js","gcse/cards-chemistry.js","gcse/cards-physics.js"]:["human-biology/content-f170.js","human-biology/cards-f171.js"])vm.runInContext(read(f),c);
 vm.runInContext(read("assets/flashcard-match.js"),c);vm.runInContext(read("assets/flashcard-runner.js"),c);
 const list=cards(c.window),answers=new Set(list.map(r=>r[1])),live=c.window.KeystoneFlashMatch.create({alts:rules.ALTS,strict:rules.STRICT,twins:rules.TWINS,flip:rules.FLIP,terms:()=>list.flatMap(r=>[r[1],...r[2]])}),{flipOnly}=live;
 clues(file,list);
 for(const answer of rules.FLIP)assert(answers.has(answer),file+": FLIP names an answer no card has: "+answer);
 const fair=rules.TYPED||[],accepted=answer=>list.some(r=>r[1]===answer&&r[2].length)||rules.ALTS.ok.some(k=>k[0]===answer);
 for(const answer of fair){
  assert(answers.has(answer),file+": TYPED names an answer no card has: "+answer);
  assert(!rules.FLIP.includes(answer),file+": this answer is in both TYPED and FLIP: "+answer);
  assert(accepted(answer),file+": TYPED needs the other right wordings accepted first, on the card or in ALTS.ok: "+answer);
 }
 for(const [clue,answer,others] of list){
  if(String(answer).trim().split(/\s+/).length>5||flipOnly(answer)||!c.window.KeystoneFlashRunner.keyboardable(answer,others))continue;
  typedCards++;
  // As on the page: every accepted wording is right, although another card may have the same words for its own answer.
  for(const word of [answer,...others,...rules.ALTS.ok.filter(k=>[answer,...others].some(x=>live.norm(x)===live.norm(k[0]))).flatMap(k=>k[1])])assert.equal(live.match(word,[answer,...others]),"exact",file+": the card must accept its own wording: "+clue+" → "+word);
  assert(fair.includes(answer)||!openClue.test(clue)&&(names.has(answer)||!phrase.test(answer)),file+": this card would be typed, but a student could be right in other words. Add its answer to FLIP, reword the clue so one name is right, or accept the other wordings and add it to TYPED: "+clue+" → "+answer);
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
