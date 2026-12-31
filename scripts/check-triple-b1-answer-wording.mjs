import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const box={window:{}};vm.createContext(box);
for(const p of ['public/gcse/cards-biology.js','public/gcse/flashcard-rules.js','public/assets/flashcard-match.js'])vm.runInContext(read(p),box,{filename:p});
const rows=box.window.KeystoneGcseDecks.b1;
assert.equal(createHash('sha256').update(JSON.stringify(rows.slice(0,11))).digest('hex'),'7afddfa9e2bab96fe3e57e98272dca69ad1cc4e3fdf24f68424dfffcd8c656f2','existing B1 cards and their positions stay intact');
const added=rows.slice(11);assert.equal(added.length,15);
for(const row of added){assert.equal(row[3],'F');assert.equal(row[4],'triple');}
const rules=box.window.KeystoneGcseFlashRules;
const match=box.window.KeystoneFlashMatch.create({alts:rules.ALTS,strict:rules.STRICT,twins:rules.TWINS,flip:rules.FLIP,terms:()=>rows.flatMap(r=>[r[1],...(r[2]||[])])});
for(const row of added.slice(0,11)){
 for(const answer of [row[1],...row[2]])assert.equal(match.match(answer,[row[1],...row[2]]),'exact',row[0]+' accepts '+answer);
 const rule=rules.ALTS.reject.find(r=>r[0]===row[1]);assert(rule,'wrong answer recorded for '+row[1]);
 for(const wrong of rule[1])assert.notEqual(match.match(wrong,[row[1],...row[2]]),'exact',row[0]+' rejects '+wrong);
}
const entries=new Map(JSON.parse(read('public/dictionary/data.json')).entries.map(e=>[e.id,e]));
for(const id of ['SCI-0028','SCI-0065','SCI-0988','SCI-1534','SCI-1574','SCI-1575','SCI-1576']){
 const e=entries.get(id);assert(e?.courses.includes('gcse')&&e.triple,id+' is available and marked Triple only');
}
assert(entries.get('SCI-0872').courses.includes('gcse')&&!entries.get('SCI-0872').triple,'water sterilisation also belongs to Combined');
assert(entries.get('SCI-1514').courses.includes('gcse')&&!entries.get('SCI-1514').triple,'oviduct is also in Combined');
assert(entries.get('SCI-1575').aliases.includes('colonies'),'colony card answer finds its dictionary entry');
console.log('Triple B1: existing card identities, course/tier markers, typed answers and dictionary tags checked.');
