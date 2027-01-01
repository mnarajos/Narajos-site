import assert from "node:assert/strict";
import {readFileSync,readdirSync} from "node:fs";
import vm from "node:vm";
const read=path=>readFileSync("public/"+path,"utf8");
/* f170-cirrhosis-missing-links: owner-directed wording of 19 December 2026. All the facts the question needs are given in its stem (CRAS Resources),
   split into three short paragraphs, so the stem is longer than 45 words. */
const LONG_STEMS=["f170-cirrhosis-missing-links","health-care-records","case-sharing-service-data","f170-fractionation-guided","f170-fractionation-transfer","f170-lung-diffusion-compare","f170-organelle-export-evidence","case-f171-peak-flow-pattern","f170-cardiac-delay-timing","case-cast-choice","case-treatment-spread","case-home-monitoring"];
const data=new Map(),events={},mainEvents={};
const main={innerHTML:"",focus(){},addEventListener(name,fn){mainEvents[name]=fn;},querySelector(sel){return null;},querySelectorAll(){return [];}};
const elements={};
function elem(id){if(id==="main")return main;return elements[id]||(elements[id]={hidden:id==="leave-dialog",value:"",readOnly:false,focus(){},blur(){},addEventListener(){},querySelector(){return null;}});}
const document={getElementById:elem,querySelectorAll(){return[];},addEventListener(name,fn){events["doc:"+name]=fn;},createElement(){return {className:"",setAttribute(){},textContent:""};}};
const location={hash:"#home",assign(x){this.hash=x;}};
const window={addEventListener(name,fn){events[name]=fn;},scrollTo(){}};
const store={get length(){return data.size;},key(i){return [...data.keys()][i]||null;},getItem(k){return data.get(k)||null;},setItem(k,v){data.set(k,String(v));},removeItem(k){data.delete(k);}};
const c=vm.createContext({window,document,location,localStorage:store,Date,Math,console,setTimeout:fn=>fn()});
function load(p){vm.runInContext(read(p),c,{filename:p});}
load("assets/option-order.js");
load("assets/science-answer.js");
load("assets/spaced-review.js");
load("assets/learning-feedback.js");
load("human-biology/content-f170.js");
load("human-biology/challenge-bank.js");
load("human-biology/content-knowledge.js");
load("human-biology/knowledge-revise-f172.js");
load("human-biology/knowledge-revise-f173.js");
load("human-biology/knowledge-revise-f174.js");
load("human-biology/knowledge-revise-f175.js");
load("human-biology/knowledge-mark-notes.js");
load("human-biology/challenge-extension.js");
load("human-biology/lesson-sets-f170.js");
load("human-biology/lesson-sets-f170-explain.js");
load("human-biology/lesson-sets-f171.js");
load("human-biology/lesson-sets-nea.js");
load("human-biology/photo-questions.js");
load("human-biology/exam-precision-questions.js");
load("human-biology/examined-points-revise.js");
load("human-biology/lesson-points-revise.js");
load("human-biology/f170-lesson-revise.js");
load("human-biology/f171-lesson-revise.js");
load("human-biology/maths-skills-revise.js");
load("human-biology/fuller-revise-1.js");
load("human-biology/fuller-revise-2.js");
load("human-biology/lesson-challenges-1.js");
load("human-biology/lesson-challenges-2.js");
load("human-biology/fuller-revise-3.js");
load("human-biology/fuller-revise-4.js");
load("human-biology/fuller-revise-5.js");
load("human-biology/fuller-revise-6.js");
load("human-biology/revise-extra-f170.js");
load("human-biology/question-families.js");
load("human-biology/progressions.js");
load("human-biology/challenge-variety.js");
load("human-biology/challenge-variety-2.js");
load("human-biology/challenge-variety-3.js");
load("human-biology/exam-unit-depth.js");
load("human-biology/f171-long-answers.js");
load("human-biology/f170-short-answers.js");
load("human-biology/f171-short-answers.js");
load("human-biology/state-outline-short-answers.js");
load("human-biology/f170-lesson-links.js");
load("human-biology/f171-lesson-links.js");
load("human-biology/mark-notes.js");
load("human-biology/option-feedback.js");
load("human-biology/scaffolds-f170-f171.js");
load("human-biology/challenge.js");
load("human-biology/companion.js");
const db=window.KeystoneHumanChallenges,app=window.KeystoneHumanChallenge,companion=window.KeystoneHumanCatchup;
// Graded support: every written apply and stretch question in F170 and F171 has at least two hints and a sentence frame, none repeating a mark point.
{
  const scaffolds=window.KeystoneHumanScaffolds||{},byId=new Map(db.questions.map(q=>[q.id,q]));
  for(const id of Object.keys(scaffolds))assert(byId.has(id),"Scaffold for a question that does not exist: "+id);
  for(const q of db.questions.filter(q=>["f170","f171"].includes(q.unit)&&["apply","stretch"].includes(q.level)&&q.type==="written")){
    const extra=scaffolds[q.id]||{},hints=[q.hintCue,...(q.hints||[]),...(extra.hints||[])].filter((h,i,a)=>typeof h==="string"&&h.trim()&&a.indexOf(h)===i);
    assert(hints.length>=2,q.id+" needs at least two hints");
    assert(Array.isArray(extra.frame)&&extra.frame.length>=2&&extra.frame.every(f=>/…/.test(f)),q.id+" needs a sentence frame with a gap in each line");
    const points=(q.markPoints||[]).map(p=>p.toLowerCase());
    for(const h of [...hints,...extra.frame])assert(!points.includes(h.toLowerCase()),q.id+" support repeats a mark point");
  }
}
assert(companion,"Human Biology companion not available");
assert.equal(companion.count().units,8,"Both examined and six knowledge-only units need catch-up entry points");
for(const u of ["f170","f171","f172","f173","f174","f175","f176","f177"]){
 let html="";companion.route("catchup/"+u,h=>{html=h;});
 assert(html.includes(" · Learn"),"Missing unit Learn page "+u);
}
let help="";
companion.route("catchup/f170/1.1.1",h=>{help=h;});
assert(help.includes("Human cells and specialisation")&&help.includes("Key idea 1"),"F170 stepwise catch-up missing");
companion.route("catchup/f175/a1",h=>{help=h;});
assert(help.includes("oviduct")&&help.includes("Fallopian tube"),"F175 terminology catch-up missing");
assert.equal(companion.linkFor({unit:"f170",section:"1.1.1",area:1}),"catchup/f170/1.1.1","Concept-specific reteach link missing");
assert.equal(companion.linkFor({unit:"f175",section:"1.1",area:1}),"catchup/f175/a1","NEA unit knowledge catch-up route missing");
assert.equal(companion.linkFor({unit:"f171",section:"3.2.1",area:3}),"catchup/f171/3.2.1","Immune dysfunction reteach route missing");
assert.equal(companion.linkFor({unit:"f171",section:"3.2.2",area:3}),"catchup/f171/3.2.2","Vaccine types reteach route missing");
companion.route("catchup/f171/3.2.2",h=>{help=h;});
assert(help.includes("Vaccine types")&&help.includes("Key idea 1"),"Vaccine type catch-up lesson missing");
companion.route("catchup/f171",h=>{help=h;});
assert(help.includes("Immune dysfunction")&&help.includes("Vaccine types"),"Missing F171 subsections from catch-up navigation");

// Every generated topic practice link must open a queue at the requested scope.
for(const unit of ["f170","f171","f172","f173","f174","f175","f176","f177"]){
 companion.route("catchup/"+unit,h=>{help=h;});
 const topics=[...new Set([...help.matchAll(/href="#(catchup\/f17[0-7]\/[a-z0-9.]+)"/g)].map(m=>m[1]))];
 assert(topics.length>=3,unit);
 for(const topic of topics){
  companion.route(topic,h=>{help=h;});
  const href=help.match(/data-hb-practice href="#(challenge\/f17[0-7]\/[a-z0-9.-]+\?from=catchup[^"]+)"/)?.[1];
  assert(href,"No practice route for "+topic);
  const scope=href.split("?")[0].split("/")[2];
  assert.equal(scope,companion.topicPracticeScope(unit,topic.split("/")[2]),topic);
  app.route(href,h=>{main.innerHTML=h;});
  const state=JSON.parse(data.get("narajos-human-challenge-v2-session-topic-"+unit+"/"+scope));
  assert.equal(state.returnTo,topic);
  assert(main.innerHTML.includes('href="#'+topic+'"')&&main.innerHTML.includes("Return to lesson"));
  assert(state.queue.every(id=>{
   const q=db.questions.find(q=>q.id===id);
   return q&&q.unit===unit&&(/^lesson-.+-revise$/.test(scope)?q.catchup===scope.slice(7,-7)&&q.level!=="stretch":scope.startsWith("a")?q.area===+scope.slice(1):q.id===scope||q.section===scope||(unit==="f170"&&q.catchup===scope)||q.catchup?.startsWith(scope+"."));
  }),topic);
  app.pause();app.route(href,h=>{main.innerHTML=h;});
  assert.deepEqual(JSON.parse(data.get("narajos-human-challenge-v2-session-topic-"+unit+"/"+scope)).queue,state.queue);
  app.discard();
 }
}
// An existing area queue can outlive the lesson link that created it.
{
 const origin="catchup/f172/a1.expression",route="challenge/f172/a1?from="+origin;
 const key="narajos-human-challenge-v2-session-topic-f172/a1";
 const {practiceScope,topicPracticeScope}=companion;
 try {
  companion.practiceScope=companion.topicPracticeScope=()=>"a1";
  app.route(route,html=>{main.innerHTML=html;});
  const original=JSON.parse(data.get(key));
  original.index=1;
  app.pause();
  data.set(key,JSON.stringify(original));
  companion.practiceScope=companion.topicPracticeScope=()=>"lesson-a1.expression-revise";
  app.route(route,html=>{main.innerHTML=html;});
  assert(main.innerHTML.includes("k-question-view"),"The saved area route should resume after remapping");
  assert(main.innerHTML.includes('aria-valuenow="1"'),"Resume at the saved position");
  app.discard();
  app.route(route,html=>{main.innerHTML=html;});
  assert(!main.innerHTML.includes("k-question-view"),"An obsolete lesson link cannot start a new area queue");
 } finally {Object.assign(companion,{practiceScope,topicPracticeScope});app.discard();}
}
// Isolate a lesson scope so a random ten-question draw cannot hide a missing exact match.
{
 const gametes=db.questions.find(q=>q.id==="f170-gamete-contributions");
 const lesson=gametes.catchup;
 assert.equal(lesson,"3.3.1");
 assert.equal(gametes.section,"1.1.1");
 try {
  gametes.catchup="99.1";
  app.route("challenge/f170/99.1?from=catchup/f170/99.1",html=>{main.innerHTML=html;});
  const session=JSON.parse(data.get("narajos-human-challenge-v2-session-topic-f170/99.1"));
  assert.deepEqual(session.queue,[gametes.id],"An exact lesson mapping must work across specification sections");
 } finally { gametes.catchup=lesson;app.discard(); }
}
/* F171: a topic page lists lessons in the order of the specification, so no heading is repeated. Older questions open the lesson that teaches them. */
{
 const parts=id=>(/^\d+(?:\.\d+)*/.exec(id)||["0"])[0].split(".").map(Number);
 const inOrder=(a,b)=>{for(let i=0;i<Math.max(a.length,b.length);i++){const d=(a[i]??-1)-(b[i]??-1);if(d)return d<0;}return true;};
 for(const area of ["a1","a2","a3","a4","a5"]){
  const ids=companion.lessonSequence("f171").filter(item=>item.area===area).map(item=>item.id);
  assert.equal(ids[0],area,"The topic overview comes first: "+area);
  for(let i=2;i<ids.length;i++)assert(inOrder(parts(ids[i-1]),parts(ids[i])),"Lessons out of specification order: "+ids[i-1]+", "+ids[i]);
 }
 // Every applied F170 and F171 lesson (2.1.3.arteries, 4.1.ranges …) has at least four Revise questions of its own and opens them.
 for(const unit of ["f170","f171"])for(const item of companion.lessonSequence(unit))if(/^\d+(?:\.\d+)*\.[a-z]/.test(item.id)){
  assert(db.questions.filter(q=>q.unit===unit&&q.catchup===item.id&&q.level!=="stretch").length>=4,"Fewer than four Revise questions of its own: "+unit+"/"+item.id);
  assert.equal(companion.topicPracticeScope(unit,item.id),"lesson-"+item.id+"-revise",unit+"/"+item.id+" opens its own Revise set");
 }
 // The Revise set of a main lesson has no Challenge questions.
 for(const unit of ["f170","f171"])for(const item of companion.lessonSequence(unit))if(/^\d+(?:\.\d+)+$/.test(item.id)){
  const scope=companion.topicPracticeScope(unit,item.id);if(!/^\d/.test(scope||""))continue;
  app.route("challenge/"+unit+"/"+scope+"?from=catchup/"+unit+"/"+item.id,h=>{main.innerHTML=h;});
  const queue=JSON.parse(data.get("narajos-human-challenge-v2-session-topic-"+unit+"/"+scope)).queue;
  assert(queue.length>=8&&queue.every(id=>db.questions.find(q=>q.id===id).level!=="stretch"),unit+"/"+item.id+": Revise has no Challenge questions");app.discard();
 }
 for(const [lesson,ids] of Object.entries(db.f170LessonLinks))for(const id of ids)assert(db.questions.some(q=>q.id===id&&q.unit==="f170"&&q.catchup===lesson&&q.level!=="stretch"),"Check f170-lesson-links.js: "+lesson+" / "+id);
 assert(db.questions.some(q=>q.unit==="f171"&&q.level==="stretch"&&(q.catchup||q.section)==="1.2.1"),"1.2.1 keeps a Challenge");
 for(const [lesson,ids] of Object.entries(db.f171LessonLinks))for(const id of ids)assert(db.questions.some(q=>q.id===id&&q.catchup),"Unknown question in f171-lesson-links.js: "+lesson+" / "+id);
}
const baselineIds=JSON.parse(readFileSync(new URL("./fixtures/human-question-baseline.json",import.meta.url),"utf8"));
const loadedIds=new Set(db.questions.map(q=>q.id));
for(const id of baselineIds)assert(loadedIds.has(id),"Existing question missing: "+id);
assert(db.questions.length>=baselineIds.length,"Question bank unexpectedly reduced");
assert(db.questions.filter(q=>q.unit==="f170").length>=278,"F170 question bank unexpectedly reduced");
assert(db.questions.filter(q=>q.unit==="f171").length>=240,"F171 question bank unexpectedly reduced");
for(const u of ["f172","f173","f174","f175","f176","f177"])assert(db.questions.filter(q=>q.unit===u).length>=(u==="f175"?15:["f172","f173","f176","f177"].includes(u)?14:13),u+" knowledge bank missing");
assert.deepEqual([...new Set(db.questions.map(q=>q.type))].sort(),["best","diagram","match","multi","number","order","short","single","sort","written"].sort());
const ids=new Set();
const validUnits=new Set(["f170","f171","f172","f173","f174","f175","f176","f177"]);
const map=window.KeystoneHumanData.areas.flatMap(a=>a.sections.map(s=>s.id));
assert(db.questions.some(q=>q.unit==="f170"&&q.section==="1.2.1"),"F170 tissue hierarchy gap remains");
assert(db.questions.some(q=>q.unit==="f170"&&q.section==="2.1.1"),"F170 physiology gap remains");
const f171Sections=["1.1","1.2.1","1.2.2","1.3.1","1.3.2","2.1","2.2","2.3","3.1","3.2.1","3.2.2","4.1","4.2.1","4.2.2","5.1.1","5.1.2","5.2","5.3"];
const validF171=new Set(f171Sections);
for(const q of db.questions.filter(q=>q.unit==="f171")){
 assert(validF171.has(q.section),"F171 question has invalid specification section: "+q.id+" → "+q.section);
 assert(q.section.startsWith(q.area+"."),"F171 topic area and section disagree: "+q.id);
}
for(const section of f171Sections){
 assert(db.questions.some(q=>q.unit==="f171"&&q.section===section),"No varied-format F171 question mapped to section "+section);
}
for(const section of map){
 assert(db.questions.some(q=>q.unit==="f170"&&q.section===section),"No varied-format F170 question mapped to section "+section);
}

for(const section of ["3.1","3.2.1","3.2.2"]){
 assert(db.questions.filter(q=>q.unit==="f171"&&q.section===section).length>=3,"F171 immunology topic needs several question checks: "+section);
}
// Full option texts take precedence when one is the prefix of another.
for(const [id,texts] of [["f172-r-t-repair",["Meiosis I","Meiosis II"]],["f173-r-a2-blood-group-o",["Group A","Group AB"]]]){
 const q=db.questions.find(q=>q.id===id);assert(q,id+" missing from question bank");
 for(const text of texts){const i=q.options.indexOf(text);assert(i>=0&&i!==q.correct,id+" missing wrong option "+text);assert(q.safeOptionFeedback.includes(i),id+" did not release exact option "+text);}
}
// The page address only opens ids made of these characters.
for(const q of db.questions)assert.match(q.id,/^[A-Za-z0-9.-]+$/,q.id+": id cannot be opened by direct link");
for(const q of db.questions){
 assert(!ids.has(q.id),"Duplicate question ID: "+q.id);ids.add(q.id);
 assert(validUnits.has(q.unit),"Missing/incorrect unit: "+q.id);
 assert(q.area>0&&q.area<=(q.unit==="f170"?4:5),"Incorrect topic area: "+q.id);
 if(q.unit==="f170")assert(map.includes(q.section),"Question not mapped to current F170 section: "+q.id);
 assert(q.model&&q.explain&&q.misconception,"Missing explanatory feedback: "+q.id);
 if(q.type==="number")assert(Number.isFinite(q.correct)&&q.answerUnit!==undefined,"Missing numeric answer and units: "+q.id);
 if(q.type==="best"){
  const choices=q.classification?3:4;
  assert(q.options.length===choices&&q.reasons.length===choices&&q.correct>=0&&q.correct<q.options.length&&q.reasonCorrect>=0&&q.reasonCorrect<q.reasons.length,"Two-stage reasoning needs a valid answer in both steps: "+q.id);
 }
 for(const start of (db.reviewedFeedback||{})[q.id]||[]){
  const exact=q.options.flatMap((o,i)=>o===start?[i]:[]);
  const hits=exact.length?exact:q.options.flatMap((o,i)=>o.startsWith(start)?[i]:[]);
  assert(hits.length===1&&hits[0]!==q.correct&&q.optionFeedback[hits[0]],q.id+' reviewed feedback entry "'+start+'" must match one wrong option that has feedback. If you reworded the option, reread its feedback and update the entry in option-feedback.js.');
 }
 if(q.warmup)assert(q.level==="warmup"&&q.type==="single","Warm-up should be a low-load single-answer question");
 if((q.type==="single"||q.type==="diagram")&&Array.isArray(q.options)){
  assert(Array.isArray(q.optionFeedback)&&q.options.every((_,i)=>i===q.correct||String(q.optionFeedback[i]||"").trim()),q.id+" needs its own feedback line for every wrong option");
  assert.equal(new Set(q.options.map(o=>String(o).trim().toLowerCase())).size,q.options.length,q.id+" repeats an option");
  if(db.optionFeedbackIds&&db.optionFeedbackIds.includes(q.id)){
   const right=String(q.options[q.correct]).trim().toLowerCase();
   if(right.length>=14)q.options.forEach((_,i)=>{if(i!==q.correct)assert(!String(q.optionFeedback[i]).toLowerCase().includes(right),q.id+" feedback for option "+i+" gives away the correct option");});
   assert(q.safeOptionFeedback.every(i=>i!==q.correct),q.id+" marks the correct option as safe feedback");
  }
 }
 if(q.optionFeedback){
  assert.equal(q.optionFeedback.length,q.options.length,q.id);
  const correct=[].concat(q.correct);
  for(const [index,feedback] of q.optionFeedback.entries())assert.equal(Boolean(feedback),!correct.includes(index),q.id+" feedback for option "+index);
 }
 if(q.numberFeedback){
  assert.equal(q.type,"number",q.id);
  for(const [value,message] of q.numberFeedback)assert(Number.isFinite(value)&&value!==q.correct&&message,q.id);
  // Feedback shown before Help must not contain the answer.
  for(const i of q.safeNumberFeedback||[])assert(q.numberFeedback[i]&&!q.numberFeedback[i][1].replace(/,/g,"").split(/[^\d.]+/).map(t=>t.replace(/\.$/,"")).includes(String(q.correct)),q.id+" shows the answer in early feedback "+i);
 }
 if(q.comparison){
  assert(q.caseTitle&&q.comparison.order.includes("model")&&q.comparison.order.includes("partial"),q.id);
  assert(q.comparison.notes.length&&q.comparison.comparison,q.id);
  for(const note of q.comparison.notes)assert(q.model.includes(note[2]),q.id+" annotation should quote the model");
 }
 if(q.type==="multi")assert(Array.isArray(q.correct)&&q.correct.length>=2,"Invalid multi-answer: "+q.id);
 if(q.type==="match")assert(q.pairs.length>=2,"Too few match pairs: "+q.id);
 if(q.type==="sort")assert(q.groups.length>=2&&q.rows.length>=4&&q.rows.every(r=>Number.isInteger(r[1])&&r[1]>=0&&r[1]<q.groups.length),"Invalid sort: "+q.id);
 if(q.type==="order")assert(q.items.length>=3,"Too short sequence: "+q.id);
 if(q.type==="written")assert(q.markPoints.length>=2,"Unscaffolded written response: "+q.id);
 // OCR's exam command words all come from the list in Appendix B of the specification (31 December 2026).
 if(q.type==="written"&&["f170","f171"].includes(q.unit)){
  assert(/\b(analyse|annotate|calculate|choose|compare|complete|describe|discuss|draw|explain|give examples|identify|label|outline|state)\b/i.test(q.stem),"Use a command word from OCR's list: "+q.id);
  assert(!/(^|[.?!:]\s+|\s(and|then)\s)(suggest|evaluate|predict|justify|define|name|give)\b(?! your answer)/i.test(q.stem.replace(/\s*\n+\s*/g,". ")),"This command word is not on OCR's list: "+q.id);
 }
 // F172 to F175 are assessed by assignment, so they use the assignment list in the same appendix.
 if(q.type==="written"&&["f172","f173","f174","f175"].includes(q.unit)){
  assert(/\b(adapt|analyse|assess|calculate|classify|compare|conclude|describe|discuss|evaluate|examine|explain|interpret|investigate|justify|research|summarise)\b/i.test(q.stem),"Use a command word from OCR's assignment list: "+q.id);
  assert(!/(^|[.?!:]\s+|\s(and|then)\s)(suggest|predict|define|name|state|outline|identify)\b/i.test(q.stem.replace(/\s*\n+\s*/g,". ")),"This command word is not on OCR's assignment list: "+q.id);
 }
 if(q.marks)assert(q.type==="written"&&(q.marks===6||q.marks===9),"Unexpected extended-answer mark count: "+q.id);
 if(q.type==="written"){
  assert(q.markPoints.every(p=>!/^(Explain|Link|Consider|Identify|Describe|Make|Discuss|Reach|Weigh|Recommend|Evaluate|Justify|Relate)\b/.test(p)),"Mark points must state content, not instructions: "+q.id);
  if(q.marks)assert(q.markPoints.length>=(q.marks===6?6:7)&&q.model!==q.markPoints.join(" "),"Six- and nine-mark questions need enough indicative content and a written model answer: "+q.id);
  if(q.markNotes){
   assert.equal(q.markNotes.length,q.markPoints.length,"Marking notes must match the mark points: "+q.id);
   assert(q.markNotes.every(n=>Array.isArray(n.accept)&&n.accept.length>=1&&Array.isArray(n.notEnough)),"Each mark point needs an accepted wording: "+q.id);
  }
 }
}
assert(Object.keys(db.markNotes).every(id=>db.questions.some(q=>q.id===id&&q.type==="written")),"Marking notes refer to a missing written question");
assert(db.questions.filter(q=>q.marks).every(q=>q.markNotes),"Every six- and nine-mark question needs marking notes");
/* Long questions: short facts sit in caseNotes, so the stem stays within the 45-word limit. Keep the notes short too. A 9-mark question with
   notes says what to write about. In a comparison, every quoted phrase must really be in the model answer. */
{
 const wordCount=t=>String(t).trim().split(/\s+/).length;
 const noted=db.questions.filter(q=>q.caseNotes);
 assert(noted.length>=8,"The F171 long questions should load");
 for(const q of noted){
  assert((q.marks||q.tariff)&&/\n\n/.test(q.stem),"Case notes belong to a question with marks whose task is its own paragraph: "+q.id);
  assert(q.caseNotes.length<=6&&q.caseNotes.every(n=>wordCount(n)<=20),"Use at most six case notes of at most 20 words: "+q.id);
  if(q.marks===9)assert(q.writeAbout&&q.writeAbout.length===3&&/recommend/.test(q.writeAbout[2]),"A 9-mark question with notes asks for both sides and a recommendation: "+q.id);
  if(q.marks)assert(q.comparison,"A long question with notes needs a middle-level answer to compare: "+q.id);
 }
 for(const q of db.questions.filter(q=>q.comparison)){
  assert.deepEqual([...q.comparison.order].sort(),["model","partial"],"A comparison sets one partial answer beside the model: "+q.id);
  for(const note of q.comparison.notes)assert(q.model.includes(note[2]),"Quoted words are not in the model answer: "+q.id+" / "+note[2]);
 }
}
/* Short answers (1 to 4 marks) for F170 and F171. The marks shown must match what the student is asked to give. */
{
 const short=db.questions.filter(q=>q.tariff);
 for(const [unit,least] of [["f170",25],["f171",30]])assert(short.filter(q=>q.unit===unit).length>=least,"The short answers should load: "+unit);
 for(const q of short){
  assert(["f170","f171"].includes(q.unit)&&!q.marks&&q.tariff>=1&&q.tariff<=4,"A short answer is worth 1 to 4 marks: "+q.id);
  assert(q.unlisted||q.listTitle&&["outline","describe","sentences","calculate",...(q.unit==="f171"?["case"]:[])].includes(q.listGroup),"A short answer needs a title and a group for the list page: "+q.id);
  if(q.type==="written")assert(q.tariffNote&&(q.needPoints||q.markPoints.length>=q.tariff),"Say how the marks are shared, with at least one point for each mark: "+q.id);
  if(q.type==="multi")assert.equal(q.correct.length,q.tariff,"One mark for each correct choice: "+q.id);
  if(q.type==="number")assert.equal(q.working.length,q.tariff,"Show one line of working for each mark: "+q.id);
  if(q.gaps){
   assert.equal(q.pairs.length,q.tariff,"One mark for each missing word: "+q.id);
   assert(q.pairs.every(p=>p[0].split("____").length===2),"Each sentence has one gap: "+q.id);
   const words=q.pairs.map(p=>p[1]).concat(q.extras);
   assert(q.extras.length>=2&&new Set(words).size===words.length,"Offer at least two extra words, all different: "+q.id);
  }
 }
}
assert.equal(db.questions.filter(q=>q.marks&&!q.comparison).map(q=>q.id).join(", "),"","Every 6- and 9-mark question sets a middle-level answer beside the model answer");
{const clean=t=>String(t).replace(/\s*\(.*\)\s*$/,"").trim().toLowerCase();
 const ids=Object.keys(db.doNotCredit||{});
 assert(ids.length>=30,"Do-not-credit wordings should cover a worthwhile set of questions");
 ids.forEach(id=>{const q=db.questions.find(x=>x.id===id);assert(q&&q.markNotes,"Do-not-credit entry for an unknown or note-less question: "+id);
  Object.keys(db.doNotCredit[id]).forEach(i=>{const list=db.doNotCredit[id][i],n=q.markNotes[i];
   assert(n&&n.doNotCredit===list,"Do-not-credit point "+i+" must attach to "+id);
   assert(Array.isArray(list)&&list.length&&list.every(t=>typeof t==="string"&&t.trim().length>8),"Do-not-credit wordings must be real sentences: "+id);
   list.forEach(t=>{const c=clean(t);assert(![].concat(n.accept,n.notEnough).some(o=>clean(o)===c||clean(o).includes(c)||c.includes(clean(o))),"A do-not-credit wording must not repeat an accepted or not-enough wording: "+id+" / "+t);});});});}
{/* Stem length guard (agreed 18 December 2026). Standard: 15 to 35 words for application questions and 8 to 20 for recall; longer only when
    interpreting the passage is itself the assessed skill. Limits here: 45 words, or 25 for warm-up and core. Stems already above them are listed
    so they stay as they are; do not add a question to the list, shorten its stem. Remove an entry once its stem is within the limit. */
 const words=t=>String(t||"").trim().split(/\s+/).filter(Boolean).length;
 const limit=q=>q.level==="warmup"||q.level==="core"?25:45;
 const longStems=new Set(LONG_STEMS);
 const over=db.questions.filter(q=>words(q.stem)>limit(q));
 const unlisted=over.filter(q=>!longStems.has(q.id));
 assert(!unlisted.length,"Question stems over the length limit (45 words, or 25 for warm-up and core). Shorten them: "+unlisted.map(q=>q.id+" ("+words(q.stem)+")").join(", "));
 const stale=[...longStems].filter(id=>{const q=db.questions.find(x=>x.id===id);return !q||words(q.stem)<=limit(q);});
 assert(!stale.length,"These stems are now within the limit; remove them from the long-stem list: "+stale.join(", "));
 /* Learn lessons and some Revise sets build their questions in code, so scan the source text for their stems (limit 45, no exceptions). */
 const sourceStems=[];
 for(const f of readdirSync("public/human-biology").filter(n=>/^teaching-.*\.js$/.test(n)||n==="membrane-components-revise.js")){
  const text=read("human-biology/"+f);
  for(const m of text.matchAll(/\b(?:written|single|choice|mc|number|order|match)\s*\(\s*"((?:[^"\\]|\\.)*)"/g))sourceStems.push([f,m[1]]);
  for(const m of text.matchAll(/\bprompt:\s*'((?:[^'\\]|\\.)*)'/g))sourceStems.push([f,m[1]]);
 }
 assert(sourceStems.length>800,"The Learn stem scan should find the lesson questions ("+sourceStems.length+" found)");
 const longLearn=sourceStems.filter(([f,t])=>words(t)>45);
 assert(!longLearn.length,"Learn or Revise question stems over 45 words. Shorten them: "+longLearn.map(([f,t])=>f+": "+t.slice(0,60)+" ("+words(t)+")").join("; "));
 console.log("Stem lengths: "+db.questions.length+" bank questions checked ("+longStems.size+" listed as still long), "+sourceStems.length+" lesson stems within 45 words.");
}
assert(Object.keys(db.markNotes).every(id=>db.questions.find(q=>q.id===id).markNotes),"Every entry in the marking notes file must attach to its question (knowledge-unit questions included)");
{const bare=db.questions.filter(q=>q.type==="written"&&Array.isArray(q.markPoints)&&q.markPoints.length&&!q.markNotes).map(q=>q.id);console.log(bare.length?"Written questions still without marking notes: "+bare.join(", "):"Every written question with mark points has marking notes ("+db.questions.filter(q=>q.type==="written"&&q.markPoints&&q.markPoints.length).length+").");}
assert.equal(db.questions.filter(q=>q.warmup).length,86,"Warm-up coverage");
assert.equal(db.questions.filter(q=>q.type==="best").length,19,"Two-step reasoning coverage");
assert.equal(db.questions.filter(q=>q.subtype==="error").length,4,"Misconception correction coverage");
assert.equal(db.questions.find(q=>q.id==="health-parkinsons-therapy").marks,6);
assert.equal(db.questions.find(q=>q.id==="health-care-records").marks,9);
const knowledgeQuestions=db.questions.filter(q=>/^f17[2-7]$/.test(q.unit));
assert(knowledgeQuestions.every(q=>q.knowledgeOnly),"Knowledge-only unit item missing safety scope");
assert(knowledgeQuestions.every(q=>!q.marks&&!q.levelsNote&&!q.caseTitle),
 "NEA knowledge practice must use general questions and unmarked self-review");
assert(!knowledgeQuestions.some(q=>/draft|complete the coursework|report for your assignment|submit your assignment|meet the assessment criteria/i.test(q.stem)),"Assessment-writing task leaked into knowledge bank");
assert(knowledgeQuestions.filter(q=>q.figure).length>=6,"Each NEA-unit knowledge bank needs visual understanding checks");
assert(db.questions.filter(q=>["single","diagram","best"].includes(q.type)&&!q.classification).every(q=>q.options.length===4),"Four-option rule not met");
load("assets/course-front.js");
load("human-biology/app.js");
assert(main.innerHTML.includes("What are we revising today?")&&main.innerHTML.includes("Cambridge OCR AAQ"));
for(const unit of db.units)assert(main.innerHTML.includes('href="#challenge/'+unit.id+'"'),"Missing overview link for "+unit.id);
assert(!main.innerHTML.includes("Continue learning"),"An empty browser should not show a resume panel");

function route(hash){location.hash="#"+hash;events.hashchange();
 const modal=elem("leave-dialog");
 if(!modal.hidden&&typeof elem("leave-confirm").onclick==="function"){elem("leave-confirm").onclick();events.hashchange();}
}
// Sort rows are mixed on the page: the bank lists them group by group, which would give the answers away.
{const sorts=db.questions.filter(q=>q.type==="sort"&&/^f17[01]$/.test(q.unit)).slice(-12);
 assert.equal(sorts.length,12);
 for(const q of sorts){
  app.discard();app.route("challenge/"+q.unit+"/"+q.id,html=>{main.innerHTML=html;});
  const shown=[...main.innerHTML.matchAll(/<fieldset class="k-sort-row".*?data-sort-row="(\d+)"/gs)].map(m=>Number(m[1]));
  assert.equal([...shown].sort((a,b)=>a-b).join(),q.rows.map((_,i)=>i).join(),q.id+": every sort row is shown once");
  const groups=shown.map(i=>q.rows[i][1]),runs=groups.filter((g,i)=>!i||g!==groups[i-1]).length;
  assert(runs>new Set(groups).size,q.id+": sort rows must not be shown group by group");
 }
 app.discard();}
// Unit Revise must combine retrieval and application without selecting stretch.
for (const unit of ["f170", "f171"]) {
 for (let i=0; i<10; i++) {
  app.discard(); app.route("challenge/"+unit+"/unit-revise", html=>{main.innerHTML=html;});
  const state=JSON.parse(data.get("narajos-human-challenge-v2-session-unit-revise-"+unit));
  const questions=state.queue.map(id=>db.questions.find(q=>q.id===id));
  assert(questions.some(q=>q.level==="core"),unit+" unit Revise lacks retrieval");
  assert(questions.some(q=>q.level==="apply"),unit+" unit Revise lacks application");
  assert(questions.every(q=>q.level!=="stretch"),unit+" unit Revise selected stretch");
  assert(new Set(questions.map(q=>q.area)).size>=3,unit+" unit Revise lacks topic breadth");
  assert(questions.every((q,index)=>!index || (questions[index-1].level!=="apply" || q.level==="apply")),unit+" application should follow retrieval");
 }
 app.discard();
}
app.route("challenge/f170/core", html=>{main.innerHTML=html;});
const legacyCore=JSON.parse(data.get("narajos-human-challenge-v2-session"));
legacyCore.answers[legacyCore.queue[legacyCore.queue.length-1]]={text:"saved draft"};
data.set("narajos-human-challenge-v2-session",JSON.stringify(legacyCore));
app.pause();
app.route("challenge/f170/unit-revise", html=>{main.innerHTML=html;});
const f170Revise=JSON.parse(data.get("narajos-human-challenge-v2-session-unit-revise-f170"));
assert.deepEqual(JSON.parse(data.get("narajos-human-challenge-v2-session")),legacyCore,"Starting mixed revision must not overwrite a legacy core draft");
app.pause();
app.route("challenge/f171/unit-revise", html=>{main.innerHTML=html;});
const f171Revise=JSON.parse(data.get("narajos-human-challenge-v2-session-unit-revise-f171"));
assert(f171Revise.queue.length,"F171 unit Revise needs its own saved queue");
const resumable=app.resumeActivities().map(item=>item.route);
for(const savedRoute of ["challenge/f170/core","challenge/f170/unit-revise","challenge/f171/unit-revise"]){
 assert(resumable.includes(savedRoute),"Missing saved activity: "+savedRoute);
}
app.pause();
app.route("challenge/f170/unit-revise", html=>{main.innerHTML=html;});
assert.deepEqual(JSON.parse(data.get("narajos-human-challenge-v2-session-unit-revise-f170")).queue,f170Revise.queue,"F170 mixed revision must resume after F171 starts");
app.discard();
assert(!data.has("narajos-human-challenge-v2-session-unit-revise-f170"),"Discard should remove the active F170 mixed queue");
assert.deepEqual(JSON.parse(data.get("narajos-human-challenge-v2-session-unit-revise-f171")).queue,f171Revise.queue,"Discarding F170 must retain F171 mixed revision");
assert.deepEqual(JSON.parse(data.get("narajos-human-challenge-v2-session")),legacyCore,"Discarding F170 must retain the legacy core draft");
app.route("challenge/f170/unit-revise", html=>{main.innerHTML=html;});
const replacementF170=JSON.parse(data.get("narajos-human-challenge-v2-session-unit-revise-f170"));
app.pause();
app.route("challenge/f171/unit-revise", html=>{main.innerHTML=html;});
app.discard();
assert(!data.has("narajos-human-challenge-v2-session-unit-revise-f171"),"Discard should remove the active F171 mixed queue");
assert.deepEqual(JSON.parse(data.get("narajos-human-challenge-v2-session-unit-revise-f170")).queue,replacementF170.queue,"Discarding F171 must retain F170 mixed revision");
assert.deepEqual(JSON.parse(data.get("narajos-human-challenge-v2-session")),legacyCore,"Discarding F171 must retain the legacy core draft");
app.route("challenge/f170/core", html=>{main.innerHTML=html;});
const restoredCore=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.deepEqual(restoredCore.queue,legacyCore.queue,"Existing core session should resume unchanged");
assert.equal(restoredCore.answers[legacyCore.queue[legacyCore.queue.length-1]].text,"saved draft","Existing core draft should resume unchanged");
app.discard();
data.delete("narajos-human-challenge-v2-session-unit-revise-f170");
data.delete("narajos-human-challenge-v2-session-unit-revise-f171");
route("challenge/f170");
assert(!main.innerHTML.includes("Exam-style focus")&&!main.innerHTML.includes("Fix mistakes")&&!main.innerHTML.includes("Quick mix"),"F170 overview should not list separate practice buttons");
route("challenge/f170/all");
const mixed=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.equal(mixed.queue.length,8,"Mixed set should have eight questions");
const stageOf=id=>db.questions.find(q=>q.id===id).level;
assert(db.questions.find(q=>q.id===mixed.queue[0]).onRamp===true,"Quick Mix must open with an attainable entry question");
assert.deepEqual(mixed.queue.slice(0,2).map(stageOf),["warmup","warmup"],"Quick Mix must begin with two warm-up questions");
assert.deepEqual(mixed.queue.slice(2,4).map(stageOf),["core","core"],"Quick Mix must build on warm-ups with core retrieval");
assert(mixed.queue.slice(4).every(id=>stageOf(id)==="apply"),"Quick Mix application questions must occur after the first four questions");
assert(mixed.quickMixVersion===2,"New Quick Mix progression version should be recorded for safe session migration");

const selectedTypes=new Set(mixed.queue.map(id=>db.questions.find(q=>q.id===id).type));
assert(selectedTypes.size>=6,"Mixed sessions must deliberately use varied question types");
assert(new Set(mixed.queue.map(id=>db.questions.find(q=>q.id===id).area)).size>=3,"Mixed session should span multiple topic areas");
route("home");
assert(main.innerHTML.includes("Continue learning")&&main.innerHTML.includes('href="#challenge/f170/all"'),"Leaving exam questions should offer a direct resume link");
const paused=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.deepEqual(paused.queue,mixed.queue,"Leaving an unfinished set must preserve its queue");
route("challenge/f170/all");
const resumed=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.deepEqual(resumed.queue,mixed.queue,"Resume must restore the same shuffled questions");
// A pre-change saved display order and selected authored index must survive the new sorter.
const numericLegacy = db.questions.find(q => q.unit === "f170" && q.type === "single" && q.options && c.NarajosOptionOrder.natural(q.options));
assert(numericLegacy, "Need a real numerical bank question for legacy-answer coverage");
const legacyState = JSON.parse(JSON.stringify(mixed));
legacyState.queue = [numericLegacy.id]; legacyState.index = 0; legacyState.phase = "ask";
const legacyOrder = Array.from(numericLegacy.options, (_, i) => i).reverse();
legacyState.answers = {[numericLegacy.id]:{optionOrder:legacyOrder, selected:[0]}};
app.pause();
data.set("narajos-human-challenge-v2-session", JSON.stringify(legacyState));
route("challenge/f170/all");
const legacyRestored = JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.deepEqual(legacyRestored.answers[numericLegacy.id].optionOrder, legacyOrder);
assert.deepEqual(legacyRestored.answers[numericLegacy.id].selected, [0]);
assert(main.innerHTML.includes('value="0" checked'), "Saved authored choice must remain checked after reload");
assert(main.innerHTML.includes(numericLegacy.options[0].replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")), "Saved option label must still be present");

// Each exam unit should begin safely over many random selections, not only one seed.
for(const unit of ["f170","f171"]){
 for(let i=0;i<25;i++){
  app.discard();app.route("challenge/"+unit+"/all",html=>{main.innerHTML=html;});
  const state=JSON.parse(data.get("narajos-human-challenge-v2-session"));
  const selected=state.queue.map(id=>db.questions.find(q=>q.id===id));
  assert(selected[0].onRamp===true,unit+" opened on an unexpectedly demanding question");
  assert(selected[0].level==="warmup"&&selected[1].level==="warmup",unit+" lost the easy start");
  assert(selected[2].level==="core"&&selected[3].level==="core",unit+" skipped the core level");
  assert(selected.slice(4).every(q=>q.level==="apply"),unit+" included an early stretch");
  assert(new Set(selected.map(q=>q.type)).size>=6,unit+" lacks question format variety: "+selected.map(q=>q.id+"/"+q.type+"/"+q.level).join(", "));
 }
}
// Difficulty must soften at the first application step after poor early recall.
app.discard();app.route("challenge/f170/all",html=>{main.innerHTML=html;});
const mids=JSON.parse(data.get("narajos-human-challenge-v2-session"));
for(const secure of [true,false]){
 const simulate=JSON.parse(JSON.stringify(mids));
 simulate.index=4;simulate.phase="ask";
 simulate.first=Object.fromEntries(simulate.quickMixBase.slice(0,4).map((id,i)=>[id,secure||i===0]));
 data.set("narajos-human-challenge-v2-session",JSON.stringify(simulate));
 app.pause();app.route("challenge/f170/all",html=>{main.innerHTML=html;});
 const adjusted=JSON.parse(data.get("narajos-human-challenge-v2-session"));
 const question=db.questions.find(q=>q.id===adjusted.queue[adjusted.index]);
 assert.equal(question.level,secure?"apply":"core","Difficulty must respond to early independent recall");
}
app.discard();
// The final question may be a stretch only after strong *independent* responses.
app.discard();app.route("challenge/f170/all",html=>{main.innerHTML=html;});
const baseState=JSON.parse(data.get("narajos-human-challenge-v2-session"));
for(const confident of [true,false]){
 const simulated=JSON.parse(JSON.stringify(baseState));
 simulated.index=7;simulated.phase="ask";simulated.quickMixAdjusted=false;
 simulated.first=Object.fromEntries(simulated.quickMixBase.slice(0,7).map((id,i)=>[id,confident||i<2]));
 data.set("narajos-human-challenge-v2-session",JSON.stringify(simulated));
 app.pause();app.route("challenge/f170/all",html=>{main.innerHTML=html;});
 const after=JSON.parse(data.get("narajos-human-challenge-v2-session"));
 const finalItem=db.questions.find(q=>q.id===after.queue[after.index]);
 assert.equal(finalItem.level,confident?"stretch":"core","Final Quick Mix difficulty should respond to unaided performance");
}
app.discard();
route("challenge/f171");
assert(main.innerHTML.includes("Health and disease")&&main.innerHTML.includes("Diagnosis and monitoring"),"F171 chooser missing");
route("challenge/f170/a1");
assert(app.isActive(),"New challenge session was not started");
assert(main.innerHTML.includes("Check")||main.innerHTML.includes("Compare with key points"),"Practice question not rendered");
let record=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.equal(record.unit,"f170");
assert(record.queue.every(id=>db.questions.some(q=>q.id===id&&q.area===1)),"Area filter selected other questions");
const stages={warmup:0,core:1,apply:2,stretch:3};
const stageSequence=record.queue.map(id=>stages[db.questions.find(q=>q.id===id).level]);
assert.equal(stageSequence[0],0,"Area practice must begin with an accessible warm-up");
assert(stageSequence.every((stage,i)=>i===0||stage>=stageSequence[i-1]),"Area practice must progress from recall to application");
assert(main.innerHTML.includes("<svg"),"Expected in-app SVG icons");
assert(typeof mainEvents.click==="function","Practice input handler missing");
assert(main.innerHTML.includes('data-k-action="hint"'),"Hint should be available immediately");
assert(!main.innerHTML.includes('data-k-action="skip"'),"An immediate answer reveal must not be offered");
mainEvents.click({target:{closest(selector){return selector==="[data-k-action]"?{dataset:{kAction:"hint"}}:null;}}});
assert(main.innerHTML.includes('data-hint-content'),"A learner-controlled hint should appear");
assert(JSON.parse(data.get("narajos-human-challenge-v2-session")).hintsUsed[record.queue[0]]===1,"Hint use should be recorded on the local session");
assert.equal(window.KeystoneHumanChallenge.questionCount,db.questions.length,"App question count differs from loaded bank");
// Verify the entire deterministic answer flow, not merely presence of new item types.
function forcedQuestion(id){
 const q=db.questions.find(x=>x.id===id);assert(q,"Unknown forced test item: "+id);
 const state={unit:q.unit,scope:"a"+q.area,route:"challenge/"+q.unit+"/a"+q.area,queue:[q.id],index:0,first:{},correctFirst:0,guidedFirst:0,phase:"ask",answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,complete:false,started:Date.now()};
 app.pause();data.set("narajos-human-challenge-v2-session",JSON.stringify(state));
 app.route(state.route,html=>{main.innerHTML=html;});return q;
}
const clickAction=name=>mainEvents.click({target:{closest(selector){return selector==="[data-k-action]"?{dataset:{kAction:name}}:null;}}});

// Any question id opens that one question in its own unit, so a reviewer can be given an exact link (owner decision, 19 December 2026).
for(const id of ["visual-f170-airway-goblet","xp-f171-compare-range","f170-cirrhosis-missing-links"]){
 const target=db.questions.find(x=>x.id===id);assert(target,"Unknown exact-link test item: "+id);
 app.pause();data.delete("narajos-human-challenge-v2-session");
 app.route("challenge/"+target.unit+"/"+id,html=>{main.innerHTML=html;});
 const opened=JSON.parse(data.get("narajos-human-challenge-v2-session"));
 assert.deepEqual(opened.queue,[id],"The route #challenge/"+target.unit+"/"+id+" should open only that question");
 const other=target.unit==="f170"?"f171":"f170";
 app.pause();data.delete("narajos-human-challenge-v2-session");
 app.route("challenge/"+other+"/"+id,html=>{main.innerHTML=html;});
 const wrong=data.get("narajos-human-challenge-v2-session");
 assert(!wrong||JSON.parse(wrong).queue.length!==1,"A question id must not open under another unit's route");
}
const best=forcedQuestion("best-f170-magnification");
assert(main.innerHTML.includes("Choose the scientifically accurate explanation")&&main.innerHTML.includes("Which scientific reason supports"),"Two-step reasoning must present both choices");
main.querySelector=selector=>selector==='input[name="kbest"]:checked'?{value:String(best.correct)}:selector==='input[name="kreason"]:checked'?{value:String(best.reasonCorrect)}:null;
clickAction("check");
assert.match(main.innerHTML,/data-learning-feedback="correct" data-feedback-animate/,"Two-step answer should require both correct components");
assert(main.innerHTML.includes("Expected answer"));
assert(JSON.parse(data.get("narajos-human-challenge-v2-progress"))[best.id].independent===1,"Correct independent reasoning should be counted");
const staged=forcedQuestion("f170-cirrhosis-missing-links");
assert(staged.stagedReasons&&/\n\n/.test(staged.stem),"The cirrhosis question should use paragraph breaks and staged reasons");
assert(main.innerHTML.includes("Choose the best correction")&&main.innerHTML.includes("Which scientific reason supports your correction?"),"A staged question should use its own step headings");
assert.equal((main.innerHTML.match(/class="reading-copy k-reading-context"/g)||[]).length,2,"Context paragraphs should each have their own block");
assert(/<fieldset data-k-classification-reasons hidden>/.test(main.innerHTML),"Step 2 should stay hidden until step 1 is answered");
const dncQuestion=forcedQuestion("var3-f171-dialysis-management");
main.querySelector=selector=>selector==="#k-number, #k-text, #k-written"?{value:"Dialysis helps."}:null;
clickAction("reveal");
assert(main.innerHTML.includes("Do not credit:")&&main.innerHTML.includes("dialysis repairs the kidneys"),"A mark point with a do-not-credit wording shows it in its note: "+dncQuestion.id);
{// F170 short answers: the marks are shown, and two correct points are enough for 2 marks when three are listed.
 const rate=(i,value)=>mainEvents.change({target:{matches:selector=>selector==="[data-review-criterion]",dataset:{reviewCriterion:String(i)},value}});
 const answerThenRate=(id,ratings)=>{
  const q=forcedQuestion(id);
  assert(main.innerHTML.includes(q.tariff+" marks</span>"),"A short answer shows its marks: "+id);
  main.querySelector=selector=>selector==="#k-number, #k-text, #k-written"?{value:"My answer."}:null;
  clickAction("reveal");
  assert(main.innerHTML.includes('<p class="k-tariff-note"><strong>'+q.tariff+" marks:</strong>"),"The review says how the marks are shared: "+id);
  assert(main.innerHTML.includes('<details class="k-model-answer"><summary>Show the model answer</summary>')&&!main.innerHTML.includes("<h3>Expected ideas</h3>"),"The model answer is folded away until the student asks for it");
  assert(main.innerHTML.indexOf("k-model-answer")>main.innerHTML.indexOf("k-review-criteria"),"The model answer comes after the points the student rates");
  ratings.forEach((value,i)=>value&&rate(i,value));
  clickAction("finish-review");
  return !main.innerHTML.includes("Even better if")&&!main.innerHTML.includes("further practice useful");
 };
 assert.equal(answerThenRate("sa-f170-dna-compare",["met","","met"]),true,"Any two of three differences are enough for 2 marks");
 assert.equal(answerThenRate("sa-f170-dna-compare",["met","work","work"]),false,"One difference is not enough for 2 marks");
 assert.equal(answerThenRate("sa-f170-muscle-compare",["work","met","met"]),false,"Two differences do not replace the similarity");
 assert.equal(answerThenRate("sa-f170-method-mistakes",["met","met","work","work"]),true,"Two mistakes with reasons are enough for 4 marks");
 const gap=forcedQuestion("sa-f170-gap-glucose");
 assert.equal((main.innerHTML.match(/<option value="\d"/g)||[]).length,gap.pairs.length*(gap.pairs.length+gap.extras.length),"Each gap offers every word, including the extra words");
 assert.equal(answerThenRate("sa-f171-urgent-asthma",["work","met","met","met"]),false,"Reasons do not replace the choice of patient");
 assert.equal(answerThenRate("sa-f171-pin-infection",["met","met","met","","met"]),true,"A test, its reason and any two precautions are enough for 4 marks");
 for(const unit of ["f170","f171"]){
  main.innerHTML="";app.route("challenge/"+unit+"/short-answers",html=>{main.innerHTML=html;});
  for(const q of db.questions.filter(q=>q.tariff&&!q.unlisted&&q.unit===unit))assert(main.innerHTML.includes('href="#challenge/'+unit+'/'+q.id+'"'),"The list of 1- to 4-mark questions includes "+q.id);
 }
}
const written=forcedQuestion("health-parkinsons-therapy");
main.querySelector=selector=>selector==="#k-number, #k-text, #k-written"?{value:"Treatment can reduce tremor."}:null;
clickAction("reveal");
assert.equal(JSON.parse(data.get("narajos-human-challenge-v2-progress"))[written.id],undefined,"Opening the model must not record an outcome");
assert(main.innerHTML.includes("Your answer")&&main.innerHTML.includes("Treatment can reduce tremor."));
mainEvents.change({target:{matches:selector=>selector==="[data-review-criterion]",dataset:{reviewCriterion:"0"},value:"work"}});
mainEvents.input({target:{matches:selector=>selector==="#k-revised",value:"Revision after comparing."}});
app.pause();app.route("challenge/f171/a2",html=>{main.innerHTML=html;});
assert(main.innerHTML.includes("Revision after comparing.")&&main.innerHTML.includes('value="work" selected'));
assert(main.innerHTML.includes("What counts for this point")&&main.innerHTML.includes("Not enough on its own"),"Each mark point with a marking note shows what counts and what is too vague");
assert(main.innerHTML.includes('<option value="partly"'),"Self-review offers a Partly included rating");
assert.equal((main.innerHTML.match(/data-review-level/g)||[]).length,3,"A long answer can be placed at one of three levels");
assert(main.innerHTML.includes("It is not OCR’s mark scheme"),"The level guide says that it is our own");
assert(main.innerHTML.includes("Compare two answers")&&main.innerHTML.includes("<details><summary>Read responses A and B</summary>"),"The model answer to a long question sits beside a middle-level answer, folded away until the student asks for it");
assert(main.innerHTML.indexOf("k-review-guide")>=0&&main.innerHTML.match(/class="k-review-guide">([^<]*)</)[1].split(/\s+/).length<=40,"The review instruction is one short paragraph");
clickAction("finish-review");
assert(main.innerHTML.includes("Self-review complete"));
assert(main.innerHTML.includes("Even better if")&&main.innerHTML.includes(written.markPoints[0].replace(/&/g,"&amp;")),"Finished review names the first point that was not fully included");
assert(main.innerHTML.indexOf("Even better if")<main.innerHTML.indexOf("k-review-criteria"),"Even better if appears before the list of points");
assert(!main.innerHTML.includes("k-review-guide"),"The rating instruction is removed once the review is finished");
assert.doesNotMatch(main.innerHTML,/data-learning-feedback/,"Written self-review must not show correctness feedback");
clickAction("finish-review");
clickAction("next");
const reviewProgress=JSON.parse(data.get("narajos-human-challenge-v2-progress"))[written.id];
assert.equal(reviewProgress.selfReviewed,1);
assert.equal(reviewProgress.independent,0);
assert.equal(reviewProgress.checked,0,"Written reviews must not enter objective accuracy");
assert.match(main.innerHTML,/No objective first submissions were recorded/);
assert.match(main.innerHTML,/<dt>self-reviewed<\/dt><dd>1<\/dd>/);
app.route("challenge/review",h=>main.innerHTML=h);
assert.match(main.innerHTML,/<dt>self-reviewed<\/dt><dd>1<\/dd>/);
assert(!data.get("narajos-human-challenge-v2-completed").includes("Revision after comparing."));

forcedQuestion("case-visual-cast-comparison");
main.querySelector=selector=>selector==="#k-number, #k-text, #k-written"?{value:"The initial differences could account for the difference seen at follow-up."}:null;
clickAction("reveal");
clickAction("finish-review");
clickAction("next");
assert.match(main.innerHTML,/Practice complete/,"The same case within topic practice has ordinary completion feedback");
assert.doesNotMatch(main.innerHTML,/Stretch activity complete/);

clickAction("self-good");
assert.equal(JSON.parse(data.get("narajos-human-challenge-v2-progress"))[written.id].seen,1,"Repeated review must not create another attempt");
// Legacy records with unreliable provenance remain available as history.
const legacy=forcedQuestion("health-care-records");
let legacySave=JSON.parse(data.get("narajos-human-challenge-v2-session"));
legacySave.first={[legacy.id]:true};legacySave.correctFirst=1;delete legacySave.evidenceVersion;delete legacySave.outcomes;delete legacySave.objectiveFirst;
data.set("narajos-human-challenge-v2-session",JSON.stringify(legacySave));
app.pause();app.route(legacySave.route,h=>main.innerHTML=h);
main.querySelector=selector=>selector==="#k-number, #k-text, #k-written"?{value:"Consider consent and confidentiality."}:null;
clickAction("reveal");
legacySave=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.equal(legacySave.correctFirst,0);
assert.deepEqual(legacySave.objectiveFirst,{});
assert.equal(legacySave.earlierPractice.first[legacy.id],true);
assert.equal(legacySave.first[legacy.id],false);
// Recover an earlier migrated flag independently from a submitted answer in the same saved queue.
const inherited=forcedQuestion("f175-early");
let inheritedSave=JSON.parse(data.get("narajos-human-challenge-v2-session"));
const proved=db.questions.find(q=>q.id!==inherited.id && q.type==="single").id;
inheritedSave.queue=[proved,inherited.id];inheritedSave.index=1;inheritedSave.first={[proved]:true,[inherited.id]:true};
inheritedSave.objectiveFirst={[proved]:"independent",[inherited.id]:"independent"};inheritedSave.outcomes={0:"independent"};
delete inheritedSave.evidenceVersion;inheritedSave.correctFirst=2;
data.set("narajos-human-challenge-v2-session",JSON.stringify(inheritedSave));
app.pause();app.route(inheritedSave.route,h=>main.innerHTML=h);
main.querySelectorAll=()=>[{value:"0"}];
clickAction("check");
inheritedSave=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.equal(inheritedSave.correctFirst,1);assert.equal(inheritedSave.objectiveFirst[proved],"independent");
assert.equal(inheritedSave.earlierPractice.first[inherited.id],true);
const sequence=forcedQuestion("f175-early");
let sequenceSave=JSON.parse(data.get("narajos-human-challenge-v2-session"));
sequenceSave.answers[sequence.id].order=[0,1,2,3]; // a pre-Batch-10 saved draft
data.set("narajos-human-challenge-v2-session",JSON.stringify(sequenceSave));
app.pause();app.route(sequenceSave.route,h=>main.innerHTML=h);
sequenceSave=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.equal(sequenceSave.answers[sequence.id].order.length,5);
sequenceSave.answers[sequence.id].order=[0,1,2,3,4];
data.set("narajos-human-challenge-v2-session",JSON.stringify(sequenceSave));
app.pause();app.route(sequenceSave.route,h=>main.innerHTML=h);
clickAction("check");
assert.match(main.innerHTML,/<li>Fertilisation<\/li><li>Cleavage.*<\/li><li>Blastocyst formation.*<\/li><li>Implantation.*<\/li><li>Continued embryonic development<\/li>/);
assert.equal(JSON.parse(data.get("narajos-human-challenge-v2-session")).lastResult,true);
const warm=forcedQuestion("warm-f170-cells");
main.querySelector=()=>null;main.querySelectorAll=()=>[{value:String(warm.correct)}];
clickAction("hint");assert(main.innerHTML.includes("data-hint-content"),"Warm-up should offer a hint");
clickAction("check");
const guided=JSON.parse(data.get("narajos-human-challenge-v2-progress"))[warm.id];
assert.equal(guided.guided,1,"Guided success must be recorded as guided");
assert.equal(guided.independent,0,"Guided success must not be scored as independent retrieval");
const state=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.equal(state.correctFirst,0,"Hints must not inflate independent first-attempt score");
assert.equal(Object.keys(state.quickCheckIds).length,1,"A guided answer should now have an independent same-family alternative");
assert.equal(db.questions.find(q=>q.id===Object.keys(state.quickCheckIds)[0]).family,warm.family);
// For a related core concept, a quick check can follow immediately.
const cellSer=forcedQuestion("cell-ser");main.querySelector=()=>null;main.querySelectorAll=()=>[{value:String((cellSer.correct+1)%cellSer.options.length)}];
clickAction("check");
const linked=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.equal(db.questions.find(q=>q.id===Object.keys(linked.quickCheckIds)[0]).family,"cell-ser","Prefer the same objective over a different organelle in the same subtopic");
forcedQuestion("cell-magnification");
main.querySelector=selector=>selector===".k-error"?{textContent:""}:selector==="#k-number, #k-text, #k-written"?{value:"3000xyz"}:null;
main.querySelectorAll=()=>[];
clickAction("check");
assert.equal(JSON.parse(data.get("narajos-human-challenge-v2-session")).phase,"ask","Malformed numeric input must not be credited");

// Simulate physical pointer taps, separately from keyboard selections.
const physical=forcedQuestion("warm-f170-cells");
main.querySelector=selector=>selector==='input[name="kchoice"]:checked'?{value:String(physical.correct)}:null;
main.querySelectorAll=selector=>selector==='input[name="kchoice"]:checked'?[{value:String(physical.correct)}]:[];
mainEvents.click({detail:1,target:{closest(selector){return selector===".k-option"?{}:null;}}});
assert.equal(JSON.parse(data.get("narajos-human-challenge-v2-session")).phase,"ask","A correct first selection waits for submission");
clickAction("check");clickAction("check");
let submitted=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.deepEqual(submitted.outcomes,{"0":"independent"});
assert.equal(submitted.correctFirst,1);
app.pause();app.route(submitted.route,h=>main.innerHTML=h);
assert(main.innerHTML.includes("Expected answer")&&main.innerHTML.includes("Next question"));
clickAction("check");
assert.deepEqual(JSON.parse(data.get("narajos-human-challenge-v2-session")).outcomes,submitted.outcomes);
const falseFirst=forcedQuestion("warm-f170-physiology");
main.querySelector=selector=>selector==='input[name="kchoice"]:checked'?{value:String((falseFirst.correct+1)%4)}:null;
main.querySelectorAll=()=>[{value:String((falseFirst.correct+1)%4)}];
mainEvents.click({detail:1,target:{closest(selector){return selector===".k-option"?{}:null;}}});
let wrongState=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.equal(wrongState.phase,"ask","First wrong tap should remain unanswered");
assert.equal(Object.keys(wrongState.first).length,0,"Changing a selection before Check is not a graded correction");
main.querySelector=selector=>selector==='input[name="kchoice"]:checked'?{value:String(falseFirst.correct)}:null;
main.querySelectorAll=()=>[{value:String(falseFirst.correct)}];
mainEvents.click({detail:1,target:{closest(selector){return selector===".k-option"?{}:null;}}});
assert.equal(JSON.parse(data.get("narajos-human-challenge-v2-session")).phase,"ask","Correcting an earlier wrong tap should require Check");
clickAction("check");
submitted=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.equal(submitted.phase,"feedback");
assert.deepEqual(submitted.outcomes,{"0":"independent"},"Check grades the submitted answer only");

const sort=forcedQuestion(db.questions.find(q=>q.type==="sort").id);
let wrongRow=true;
main.querySelector=selector=>{
 const index=selector.match(/ksort-(\d+)/)?.[1];
 if(index===undefined)return null;
 return {value:String(wrongRow&&index==="0"?(sort.rows[0][1]+1)%sort.groups.length:sort.rows[+index][1])};
};
clickAction("check");
assert(main.innerHTML.includes("1 row needs another look")&&!main.innerHTML.includes("Expected answer"));
assert.doesNotMatch(main.innerHTML,/data-learning-feedback/,"Partial answers must not trigger positive feedback");
clickAction("correct");
let sorting=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.deepEqual(sorting.answers[sort.id].correction,Array.from(sort.rows,(_,i)=>i!==0));
assert(main.innerHTML.includes("Review this row")&&main.innerHTML.includes("Correct so far"));
app.pause();app.route(sorting.route,h=>main.innerHTML=h);
assert(main.innerHTML.includes("Review this row"),"Correction should restore the submitted work");
wrongRow=false;
clickAction("check");
assert.match(main.innerHTML,/data-learning-feedback="correct" data-feedback-animate/);
const afterCorrection=main.innerHTML;
clickAction("check");
assert.equal(main.innerHTML,afterCorrection,"Repeated submission must not redraw correction feedback");
app.pause();app.route(sorting.route,h=>main.innerHTML=h);
assert.match(main.innerHTML,/data-learning-feedback="correct"/);
assert.doesNotMatch(main.innerHTML,/data-feedback-animate/,"Restoring feedback must not replay the celebration");
sorting=JSON.parse(data.get("narajos-human-challenge-v2-session"));
assert.equal(sorting.outcomes[0],"corrected");
assert.equal(sorting.objectiveFirst[sort.id],"incorrect");
clickAction("next");
assert.equal(JSON.parse(data.get("narajos-human-challenge-v2-completed")).outcomes[0],"corrected","Retry evidence must remain saved on completion");
// A checked error remains recorded when a later attempt is correct.
{
 const q=forcedQuestion("warm-f170-physiology");
 main.querySelectorAll=()=>[{value:String((q.correct+1)%q.options.length)}];
 clickAction("check");
 assert.equal(JSON.parse(data.get("narajos-human-challenge-v2-session")).outcomes[0],"incorrect");
 clickAction("retry");
 main.querySelectorAll=()=>[{value:String(q.correct)}];
 clickAction("check");
 assert.match(main.innerHTML,/data-learning-feedback="correct" data-feedback-animate/);
}
// Each new schematic must support feedback, without disclosing an answer in alt text.
for(const id of ["f172-diagram-alleles","f173-diagram-blood","f174-diagram-glucose","f175-diagram-oviduct","f176-diagram-brain","f177-diagram-randomise"]){
 const question=forcedQuestion(id);
 assert(main.innerHTML.includes("<svg")&&!main.innerHTML.includes("Look again:"),"Diagram should appear without worked caption on the question");
 main.querySelectorAll=()=>[{value:String(question.correct)}];
 main.querySelector=()=>null;
 clickAction("check");
 assert(main.innerHTML.includes("Look again:"),"Feedback should include an annotated diagram");
}
const html=read("human-biology/index.html");
assert(!html.includes("fonts.googleapis.com"),"Human Biology should not request remote fonts");
assert(!/\b(?:fetch\(|sendBeacon\(|XMLHttpRequest\(|WebSocket\()/.test(read("human-biology/challenge.js")),"No network upload API should be used in this revision app");
assert(!read("human-biology/challenge.js").includes("openai.com"),"No remote AI marking");
assert(read("human-biology/index.html").includes("content-knowledge.js"),"Knowledge bank script not linked");
assert(read("human-biology/index.html").includes("challenge-extension.js"),"Exam extension not loaded");
// A normal new set contains one variant per family. Repeated visits avoid the
// immediately previous version, while a resumed set keeps its exact queue.
assert.equal(db.families.length,92);
for(const family of db.families){
 assert.equal(family.members.length,3);
 const members=family.members.map(id=>db.questions.find(q=>q.id===id));
 assert.equal(new Set(members.map(q=>q.stem)).size,3,"Alternatives need distinct tasks: "+family.id);
 assert(members.every(q=>q.section===family.section&&q.objective===family.objective&&q.level===members[0].level),"Alternatives must preserve mapping and broad demand");
 assert(members.every(q=>(q.hintCue?.length>30||Array.isArray(q.hints)&&q.hints.length===2&&q.hints.every(h=>h.length>30))),"Missing authored conceptual hints: "+family.id);
}
// A large core bank must still leave room for a section application in a new heart lesson set.
{
 const route="revise/f170/2.1.2?from=catchup/f170/2.1.2";
 const key="narajos-human-challenge-v2-session-revise-f170/p-phys-heart-septum";
 app.discard();
 app.route(route,html=>main.innerHTML=html);
 const queue=JSON.parse(data.get(key)).queue;
 const sectionItems=queue.slice(3,-1).map(id=>db.questions.find(q=>q.id===id));
 assert(sectionItems.some(q=>q.section==="2.1.2"&&q.level==="apply"),"Heart lesson should include an ordinary section application before its final challenge");
 assert.equal(queue.length,15);
 app.pause();
 app.route(route,html=>main.innerHTML=html);
 assert.deepEqual(JSON.parse(data.get(key)).queue,queue,"Resuming must retain the original sequence");
 app.discard();
}
const recentVersions={};
for(const unit of ["f170","f171"]){
 for(let i=0;i<80;i++){
  app.discard();const scope=i%2?"all":"a"+(i%(unit==="f170"?4:5)+1);
  app.route("challenge/"+unit+"/"+scope,html=>main.innerHTML=html);
  const s=JSON.parse(data.get("narajos-human-challenge-v2-session"));
  const qs=s.queue.map(id=>db.questions.find(q=>q.id===id));
  assert.equal(new Set(qs.map(q=>q.family||q.id)).size,qs.length,"Normal sets must not repeat one objective's alternatives");
  for(const q of qs.filter(q=>q.family)){
   assert.notEqual(q.id,recentVersions[q.family],"Repeated task immediately reused a family version: "+q.id);
   recentVersions[q.family]=q.id;
  }
  app.pause();app.route(s.route,html=>main.innerHTML=html);
  assert.deepEqual(JSON.parse(data.get("narajos-human-challenge-v2-session")).queue,s.queue,"Resume rotated an unfinished set");
 }
}
// Hint is immediate; Help appears ten seconds after it, regardless of activity.
let fakeNow=Date.now(),nextTimer=1;const timers=new Map();
class ClockDate extends Date {static now(){return fakeNow;}}
c.Date=ClockDate;c.setTimeout=(fn,delay=0)=>{const id=nextTimer++;timers.set(id,{fn,at:fakeNow+delay});return id;};c.clearTimeout=id=>timers.delete(id);
function tick(ms){fakeNow+=ms;for(const [id,t] of [...timers])if(t.at<=fakeNow){timers.delete(id);t.fn();}}
const helpButton={hidden:false,disabled:false,textContent:"",setAttribute(){}};
main.querySelector=sel=>sel==='[data-k-action="help"],[data-k-action="help-reveal"]'?helpButton:null;
main.querySelectorAll=()=>[];
forcedQuestion("cell-ser");
assert(main.innerHTML.includes('data-k-action="hint"'));
assert(!main.innerHTML.includes('data-k-action="skip"'));
clickAction("hint");
assert(main.innerHTML.includes(db.questions.find(q=>q.id==="cell-ser").hintCue || db.questions.find(q=>q.id==="cell-ser").hints[0]),"Hint uses authored biological guidance");
assert(helpButton.hidden,"Show answer is initially hidden after Hint");
tick(10005);assert(helpButton.hidden,"Show answer needs a checked attempt as well as Hint");
// After a wrong attempt, Show answer follows Hint by ten seconds.
const helpQuestion=forcedQuestion("cell-ser");
main.querySelectorAll=()=>[{value:String((helpQuestion.correct+1)%helpQuestion.options.length)}];
clickAction("check");clickAction("retry");
main.querySelectorAll=()=>[];
clickAction("hint");
assert(helpButton.hidden,"Show answer is hidden straight after Hint");
clickAction("help");
assert(!main.innerHTML.includes('data-help-content'),"Help cannot open before ten seconds");
tick(9999);assert(helpButton.hidden);
mainEvents.input({target:{matches:()=>false}});
tick(6);assert(!helpButton.hidden,"Answer activity must not postpone Help");
clickAction("help");
assert(main.innerHTML.includes('data-help-content')&&main.innerHTML.includes("Answer and explanation"));
assert(!main.innerHTML.includes("hint-wait")&&!main.innerHTML.includes("--hint-progress"),"No visible countdown");
for(const id of ["p-cell-membrane-transport-challenge","p-health-screening-foundation","p-f171-monitoring-repeats-diagnostic",...["f172","f173","f174","f175","f176","f177"].map(unit=>db.questions.find(q=>q.unit===unit&&q.hintCue).id)]){
 const question=forcedQuestion(id);
 clickAction("hint");
 assert(main.innerHTML.includes('data-hint-content'),id);
 assert(question.hintCue&&!question.explain.includes(question.hintCue)&&!question.model.includes(question.hintCue),id);
}
console.log("Human Biology checks passed: question banks, direct routes, feedback, immediate hints and delayed Help.");


// Point practice must preserve one biological idea while support is withdrawn.
const ladders=window.KeystoneHumanProgressions;
assert.equal(ladders.points.length,50);
assert.equal(new Set(ladders.points.map(p=>p.unit+":"+p.section)).size,46);
for(const point of ladders.points){
 assert.equal(point.core.length,point.fixed?1:3,"Each idea needs its authored core tasks");
 for(const unit of [point.unit]){
  app.discard();app.route("challenge/"+unit+"/build",h=>main.innerHTML=h);
  assert(main.innerHTML.includes("#challenge/"+point.unit+"/"+point.id)&&main.innerHTML.includes("not yet complete"));
 }
 app.discard();const r="challenge/"+point.unit+"/"+point.id;
 app.route(r,h=>main.innerHTML=h);
 const first=JSON.parse(data.get("narajos-human-challenge-v2-session"));
 assert.equal(first.point,point.id);
 assert.deepEqual(first.queue.slice(0,2),[point.foundation,point.diagnostic]);
 assert(point.core.includes(first.queue[2]));assert.equal(first.queue.at(-1),point.challenge);assert(first.queue.length<=15,"Revise sets stay at 15 questions or fewer");
 if(point.relatedQuestions){
  const groups=new Set();
  for(const id of point.relatedQuestions){
   const question=db.questions.find(q=>q.id===id);
   assert(question && question.unit===point.unit && !question.retired, "Each selected question must be available in this unit: "+id);
   groups.add(question.family||id);
  }
  const extras=first.queue.slice(3,-1);
  assert(extras.every(id=>point.relatedQuestions.includes(id)));
  assert.equal(extras.length,groups.size,"One item per selected family");
 }else{
  assert(first.queue.every(id=>db.questions.find(q=>q.id===id).section===point.section));
 }
 app.pause();app.route(r,h=>main.innerHTML=h);
 assert.deepEqual(JSON.parse(data.get("narajos-human-challenge-v2-session")).queue,first.queue,"Resume must preserve this sequence's selected variant");
 app.discard();app.route(r,h=>main.innerHTML=h);
 const second=JSON.parse(data.get("narajos-human-challenge-v2-session"));
 if(point.fixed){
  assert.deepEqual(second.queue,first.queue,"Fixed sequences must keep all scenarios in order");
 }else{
  assert.notEqual(second.queue[2],first.queue[2],"Repeat must rotate the same-idea core question");
  const ordinaryFinals = ["p-cell-protein-route", "p-f171-monitoring-repeats"];
  assert.equal(db.questions.find(q=>q.id===second.queue.at(-1)).level, ordinaryFinals.includes(point.id) ? "apply" : "stretch");
 }
 assert.equal(db.questions.find(q=>q.id===second.queue[0]).stage,"foundation");
}
app.discard();
console.log("50 teaching-idea sequences passed: prior knowledge, misconception, rotating or fixed core, transfer challenge and exact resume.");

// Validate the register against the same resources the site uses.
load("human-biology/skills.js");
load("human-biology/teaching.js");
load("human-biology/teaching-f170.js");
load("human-biology/teaching-f171.js");
load("human-biology/teaching-knowledge.js");
load("human-biology/teaching-sequence.js");
load("human-biology/teaching-flow-kit.js");
load("human-biology/f170-impulse-trace.js");
load("human-biology/f171-confidentiality.js");
load("human-biology/f170-mitochondrial-origin.js");
load("human-biology/teaching-flow-f170-systems.js");
load("human-biology/f170-pregnancy-age.js");
load("human-biology/f170-stomach-disease.js");
load("human-biology/f170-f171-spec-gaps.js");
load("human-biology/gap-lesson-kit.js");
load("human-biology/f170-coverage-lessons.js");
load("human-biology/f171-coverage-lessons.js");
load("human-biology/f170-f171-examined-points.js");
load("human-biology/f171-examined-skills.js");
load("human-biology/maths-skills-lessons.js");
load("human-biology/nea-coverage-lessons.js");
load("human-biology/teaching-flow-f171-evidence.js");
load("human-biology/teaching-flow-f172-genetics.js");
load("human-biology/teaching-flow-f172-gaps.js");
load("human-biology/f172-fundamentals-split.js");
load("human-biology/f172-copying-and-expression.js");
load("human-biology/f172-genetics-gaps.js");
load("human-biology/f172-linkage-mapping.js");
load("human-biology/f172-complex-risk.js");
load("human-biology/f173-graticule-lesson.js");
load("human-biology/f173-sample-evidence.js");
load("human-biology/teaching-flow-f173-gaps.js");
load("human-biology/teaching-flow-f174-nutrition.js");
load("human-biology/teaching-flow-f174-gaps.js");
load("human-biology/f173-reference-variation.js");
load("human-biology/f173-laboratory-disciplines.js");
load("human-biology/f174-growth-reference.js");
load("human-biology/f174-food-label-comparisons.js");
load("human-biology/f174-nutrient-excess.js");
load("human-biology/teaching-flow-f175-reproduction.js");
load("human-biology/teaching-flow-f175-gaps.js");
load("human-biology/f175-fertility-split.js");
load("human-biology/f175-pre-eclampsia.js");
load("human-biology/f175-treatment-outcomes.js");
load("human-biology/teaching-flow-f175-reproduction.js");
load("human-biology/teaching-flow-f175-gaps.js");
load("human-biology/f175-conception-split.js");
load("human-biology/f175-development-care.js");
load("human-biology/f175-assisted-split.js");
for (const [id, route, expected] of [
 ["f170-nucleolus-export","1.1.3.evidence",/few leave the nucleus/],
 ["f170-ribosome-fractions","1.1.3.evidence",/70S ribosomes stop, and the 80S ones carry on/],
 ["f170-graft-recognition","1.1.4.surface",/recognise these proteins on donor cells/],
 ["f170-division-variation","1.1.5.meiosis",/Crossing over between the chromosomes/]
]) {
 const q=db.questions.find(item=>item.id===id);
 assert.match(q.options[q.correct],expected,id);
 // Resolve focused lessons even when modules are loaded after the companion in this harness.
 companion.route("catchup/f170/"+route, html=>{help=html;});
 assert.equal(companion.linkFor(q),"catchup/f170/"+route,id);
 assert.equal(companion.reteachFor(q).route,companion.linkFor(q),id);
}
const register = readFileSync("docs/human-biology-curriculum-quality-register.md", "utf8");
const files = ["f170","f171","f172","f173","f174","f175","f176","f177","shared-skills"];
const expectedSections = [28,18,21,29,25,16,17,18,39];
const validStatuses = new Set(["Verified","Taught","Practised","Represented","Gap","Review","Unresolved","Centre-only"]);
const checkedRoutes = new Set();
const totalStatuses = Object.fromEntries([...validStatuses].map(status => [status, 0]));
let mapped = 0;
for (const [i, unit] of files.entries()) {
 const path = "human-biology-curriculum/" + unit + ".md";
 assert(register.includes("(" + path + ")"), "Unlinked register unit: " + unit);
 const doc = readFileSync("docs/" + path, "utf8");
 const headings = [...doc.matchAll(/^## (\S+)$/gm)].map(match => match[1]);
 assert.equal(headings.length, expectedSections[i], "Coverage headings for " + unit);
 const refs = new Set();
 const unitStatuses = Object.fromEntries([...validStatuses].map(status=>[status,0]));
 for (const row of doc.split("\n").filter(line => /^\| (?:\d|HSW|M\d|E-r)/.test(line))) {
  const cells = row.split("|").slice(1, -1).map(cell => cell.trim());
  const [id, requirement, demand, teachingRef, model, practice, representation, note, status] = cells;
  assert.equal(cells.length, 11, row);
  assert(!refs.has(id), "Duplicate curriculum row " + unit + "/" + id);
  assert(headings.includes(id.replace(/-r\d+$/, "")), "Unmapped OCR reference: " + id);
  assert(requirement && demand && note && validStatuses.has(status), "Incomplete curriculum row: " + id);
  const route = teachingRef.match(/#catchup\/([a-z0-9./]+)\)/)?.[1];
  if (status === "Verified") assert(route && model !== "—", "Verified row needs reviewed teaching evidence: " + id);
  if (route && !checkedRoutes.has(route)) {
   companion.route("catchup/" + route, html => { help = html; });
   assert(help.includes("k-catchup-concept"), "Missing mapped lesson or recap: " + route);
   checkedRoutes.add(route);
  }
  if (route && model !== "—") assert(window.KeystoneHumanLessons[route], "Missing worked lesson: " + route);
  for (const [, item] of practice.matchAll(/`([^`]+)`/g)) {
   assert(item.startsWith("skills:") ? window.KeystoneHumanSkills.get(item.slice(7)) : ids.has(item),
    "Missing mapped practice evidence " + item + " in " + unit + "/" + id);
  }
  refs.add(id);
  totalStatuses[status]++;
  unitStatuses[status]++;
  mapped++;
 }
 const summary=register.split("\n").find(line=>line.startsWith("| [")&&line.includes("]("+path+")"));
 assert.deepEqual(summary.split("|").slice(2,-1).map(Number), [refs.size,...Object.values(unitStatuses)], "Stale coverage counts for "+unit);
 for (const heading of headings) assert([...refs].some(id => id.startsWith(heading + "-r")), "Empty curriculum section: " + heading);
}
const totalRow=register.split("\n").find(line=>line.startsWith("| **All rows**"));
assert.deepEqual(totalRow.split("|").slice(2,-1).map(value=>Number(value.replace(/\*/g,""))), [mapped,...Object.values(totalStatuses)]);
console.log("Curriculum register checked " + mapped + " requirement rows, specification headings and live evidence identifiers.");
