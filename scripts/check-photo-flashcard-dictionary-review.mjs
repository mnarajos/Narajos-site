// Photo cards are identified by their stable course/key pair. A changed clue, answer or dictionary meaning needs review.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const box={window:{}};vm.runInNewContext(read('public/assets/flashcard-photos.js'),box,{filename:'flashcard-photos.js'});
const cards=box.window.KeystoneFlashPhotos.CARDS;
const entries=new Map(JSON.parse(read('public/dictionary/data.json')).entries.map(e=>[e.id,e]));
const records=JSON.parse(read('data/science-dictionary/photo-flashcard-dictionary-review.json')).records;
const key=(c,id)=>`${c}|${id}`;
const byKey=new Map(records.map(r=>[key(r.course,r.id),r]));
assert.equal(byKey.size,records.length,'photo review contains duplicate course/key pairs');
assert.equal(records.length,Object.values(cards).reduce((n,a)=>n+a.length,0),'every photo card needs a reviewed dictionary entry');
const courses={gcse:'gcse',alevel:'alevel-biology',human:'aaq'};
const norm=s=>String(s||'').normalize('NFKC').toLocaleLowerCase('en-GB').replace(/[‐‑–—]/g,'-').replace(/’/g,"'").replace(/\s+/g,' ').trim();
for(const [course,rows] of Object.entries(cards))for(const c of rows){
 const r=byKey.get(key(course,c.key));assert(r,`${course}/${c.key} needs a review`);
 assert.equal(r.q,c.clue,`${course}/${c.key} changed clue needs review`);assert.equal(r.a,c.answer,`${course}/${c.key} changed answer needs review`);
 assert.equal(r.courseSection,c.deck,`${course}/${c.key} changed topic needs review`);
 const e=entries.get(r.entry);assert(e?.courses.includes(courses[course]),`${course}/${c.key} needs an entry for its course`);
 assert.equal(r.definition,e.definition,`${course}/${c.key} changed meaning needs review`);
 assert([e.term,...e.aliases].some(t=>norm(t).includes(norm(c.answer))),`${course}/${c.key} must be searchable by its displayed answer`);
 assert(r.reason && r.courseSource,`${course}/${c.key} needs its reason and course evidence`);
}
console.log(`Photo flashcard/dictionary review: ${records.length} stable cards, course-specific entries and answer searches checked.`);
