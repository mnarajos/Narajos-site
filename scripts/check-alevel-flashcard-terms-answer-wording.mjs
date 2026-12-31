// Every added A-level flashcard term can be found by typing the card's answer.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const entries=new Map(read('public/dictionary/data.json').entries.map(e=>[e.id,e]));
const records=read('data/science-dictionary/flashcard-dictionary-review.json').records.filter(r=>['flashcard-key-term-alevel-2026-12','flashcard-key-term-alevel-authored-2026-12'].includes(r.dictionaryAddition));
const norm=s=>String(s||'').normalize('NFKC').toLocaleLowerCase('en-GB').replace(/[‐‑–—]/g,'-').replace(/’/g,"'").replace(/\s+/g,' ').trim();
assert(records.length>0,'the added-term review must not disappear');
for(const r of records){const e=entries.get(r.entry);assert(e && e.courses.includes('alevel-biology'),r.id+' needs an A-level entry');assert([e.term,...e.aliases].some(s=>norm(s).includes(norm(r.a))),r.id+' cannot be found by searching the flashcard answer');}
console.log(`A-level dictionary additions: ${records.length} reviewed cards can find their terms by answer.`);
