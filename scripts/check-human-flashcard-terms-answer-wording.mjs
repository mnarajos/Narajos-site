import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const e=JSON.parse(readFileSync('public/dictionary/data.json','utf8')).entries;
const records=JSON.parse(readFileSync('data/science-dictionary/flashcard-dictionary-review.json','utf8')).records.filter(r=>r.dictionaryAddition==='flashcard-key-term-human-2026-12');
assert(records.length>0,'the reviewed additions must remain covered');
const entries=new Map(e.map(x=>[x.id,x]));
const norm=s=>String(s||'').normalize('NFKC').toLocaleLowerCase('en-GB').replace(/[‐‑–—]/g,'-').replace(/’/g,"'").replace(/\s+/g,' ').trim();
for(const r of records){const x=entries.get(r.entry);assert(x?.courses.includes('aaq'),r.id+' must be available in Human Biology');if(x.courses.length>1)assert(!/^(?:AQA|OCR Cambridge)/i.test(x.sense),r.id+' needs a neutral shared-course sense label');assert([x.term,...x.aliases].some(s=>norm(s).includes(norm(r.a))),r.id+' must be searchable by the answer '+r.a);}
console.log(records.length+' Human Biology cards can find their dictionary entries by answer.');
