// Validate explicitly reviewed keyword-to-dictionary links; wording alignment is a later programme step.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=(path)=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const c={window:{}};vm.createContext(c);
for(const path of ['public/assets/vocabulary-school-data.js','public/alevel/vocabulary-topics-1-4.js','public/alevel/vocabulary-topics-5-8.js','public/alevel/vocabulary-skills.js'])vm.runInContext(read(path),c);
const school=c.window.SiteVocabularyData,alevel=c.window.ALevelVocabularyData,dict=JSON.parse(read('public/dictionary/data.json')).entries,links=JSON.parse(read('data/science-dictionary/glossary-links.json'));
const words=[...school,...alevel];
assert.equal(new Set(words.map(word=>word.id)).size,words.length,'every lesson keyword ID is unique');
for(const word of words)assert(Object.hasOwn(links,word.id),word.id+': reviewed inventory record required');
for(const [id,record] of Object.entries(links)){
 const found=school.filter(x=>x.id===id),advanced=alevel.filter(x=>x.id===id);assert.equal(found.length+advanced.length,1,id+': unique keyword');
 assert(record&&typeof record==='object'&&(record.entry===null||typeof record.entry==='string'),id+': valid record');
 if('reason' in record)assert(record.entry===null&&typeof record.reason==='string'&&record.reason.trim(),id+': a missing-entry reason must be non-empty');
 if('differs' in record)assert(typeof record.entry==='string'&&typeof record.differs==='string'&&record.differs.trim(),id+': a linked-definition difference needs a non-empty reason');
 if(record.entry===null)continue;const entries=dict.filter(x=>x.id===record.entry);assert.equal(entries.length,1,id+': unique dictionary entry');
 const courses=found.length?found[0].courses:['alevel-biology'];assert(courses.some(course=>entries[0].courses.includes(course)),id+': course-specific dictionary entry');
}
assert.equal(links['gcse-oxidation-foundation']?.entry,'SCI-0627','foundation oxidation uses the oxygen-transfer sense');
assert.equal(links['gcse-oxidation']?.entry,null,'the combined oxidation lesson covers two meanings');
assert.match(links['gcse-oxidation']?.reason||'',/SCI-0626.*SCI-0627/,'both oxidation senses are named');
for(const m of read('scripts/check-gcse-glossary-alignment.mjs').matchAll(/\["(gcse-[^"]+)", "(SCI-\d+)"\]/g))assert.equal(links[m[1]]?.entry,m[2],m[1]+': preserve reviewed pair');
const linked = Object.values(links).filter(record => record.entry !== null).length;
console.log(`Glossary-link inventory: ${linked} course-scoped links and ${Object.keys(links).length-linked} recorded missing entries; reviewed GCSE pairs retained.`);
