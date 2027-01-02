// Each in-scope card has a reviewed course-specific dictionary comparison.
// Both sides are snapshots: changed prompts, answers or entry definitions require a new review.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');
const review=JSON.parse(read('data/science-dictionary/flashcard-dictionary-review.json'));
const dictionary=JSON.parse(read('public/dictionary/data.json')).entries;
const expectedCourses=['gcse','f170','f171','alevel-biology'];
assert.deepEqual(review.courses,expectedCourses,'declared review scope');
const box={window:{}};vm.createContext(box);
for(const p of ['public/gcse/cards-biology.js','public/gcse/cards-chemistry.js','public/gcse/cards-physics.js','public/human-biology/content-f170.js','public/human-biology/cards-f171.js','public/alevel/flashcard-data.js']) vm.runInContext(read(p),box,{filename:p});
const cards=[];
for(const [deck,rows] of Object.entries(box.window.KeystoneGcseDecks)) rows.forEach((x,i)=>x&&cards.push({course:'gcse',id:`${deck}-${String(i+1).padStart(3,'0')}`,q:x[0],a:x[1]}));
for(const area of box.window.KeystoneHumanData.areas) for(const section of area.sections) for(const c of section.cards)cards.push({course:'f170',id:c.id,q:c.q,a:c.a});
for(const [section,,rows] of box.window.KeystoneF171Recall) rows.forEach((x,i)=>x&&cards.push({course:'f171',id:`f171-${section}-${i+1}`,q:x[0],a:x[1]}));
for(const [deck,rows] of Object.entries(box.CARDS))rows.forEach((x,i)=>x&&cards.push({course:'alevel-biology',id:`${deck}-${i+1}`,q:x[0],a:x[1],publishedWording:x[4]?.was || null}));
const entries=new Map(dictionary.map(e=>[e.id,e]));
function validate(current,records){
 const selected=current.filter(c=>expectedCourses.includes(c.course));
 const key=x=>x.course+':'+x.id, byKey=new Map(records.map(r=>[key(r),r]));
 assert.equal(byKey.size,records.length,'duplicate review record');
 assert.equal(records.length,selected.length,'one record per in-scope card');
 for(const c of selected){
  const r=byKey.get(key(c));assert(r,key(c)+' missing review');assert.equal(r.q,c.q,key(c)+' changed clue requires review');assert.equal(r.a,c.a,key(c)+' changed answer requires review');
  if(c.course==='alevel-biology') assert.equal(JSON.stringify(r.publishedWording||null),JSON.stringify(c.publishedWording||null),key(c)+' published identity changed; review again');
  assert(['agrees','fixed','for-owner','no-entry'].includes(r.result),key(c)+' invalid review outcome');
  if(r.result!=='agrees') assert(typeof r.reason==='string'&&r.reason.trim().length>10,key(c)+' needs a reason');
  if(r.result==='no-entry') assert.equal(r.entry,null,key(c)+' no-entry mismatch');
  if(r.entry){const e=entries.get(r.entry);assert(e,key(c)+' dictionary entry missing');const course=c.course==='f170'||c.course==='f171'?'aaq':c.course;assert(e.courses.includes(course),key(c)+' wrong dictionary course');assert.equal(r.definition,e.definition,key(c)+' dictionary wording changed; review again');}
  else assert.equal(r.definition,null,key(c)+' unexpected definition');
  for(const id of r.otherEntries||[]){const e=entries.get(id);assert(e,key(c)+' related entry missing');const course=c.course==='f170'||c.course==='f171'?'aaq':c.course;assert(e.courses.includes(course),key(c)+' related entry wrong course');}
 }
}
validate(cards,review.records);
const first=cards.find(c=>expectedCourses.includes(c.course));
assert.throws(()=>validate(cards.map(c=>c===first?{...c,a:c.a+' changed'}:c),review.records),/changed answer requires review/,'changed answer invalidates review');
assert.throws(()=>validate(cards,review.records.slice(1)),/one record per in-scope card/,'missing card invalidates review');
const reworded=cards.find(c=>c.publishedWording); if(reworded) assert.throws(()=>validate(cards.map(c=>c===reworded?{...c,publishedWording:['incorrect','identity']}:c),review.records),/published identity changed/, 'changing a card identity invalidates its review');
const linked=review.records.find(r=>r.entry); const oldEntry=entries.get(linked.entry); entries.set(linked.entry,{...oldEntry,definition:oldEntry.definition+' changed'});
assert.throws(()=>validate(cards,review.records),/dictionary wording changed; review again/,'changed dictionary wording invalidates review'); entries.set(linked.entry,oldEntry);
console.log(`Flashcard/dictionary review: ${review.records.length} cards covered in ${expectedCourses.join(', ')}; changed answers and missing cards invalidate the record.`);
