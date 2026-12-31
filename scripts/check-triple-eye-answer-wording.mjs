import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const box={window:{}};vm.createContext(box);
for(const p of ['public/gcse/cards-biology.js','public/gcse/flashcard-rules.js','public/assets/flashcard-match.js'])vm.runInContext(read(p),box,{filename:p});
const rows=box.window.KeystoneGcseDecks.b5;
assert.equal(createHash('sha256').update(JSON.stringify(rows.slice(0,10))).digest('hex'),'4e900c0fe328aeea1ed0b8326a7bf2991052c342135f4107f14bbd7a9368b31b','existing B5 cards and their positions stay intact');
const added=rows.slice(10,35);assert.equal(added.length,25);
const rules=box.window.KeystoneGcseFlashRules;
const match=box.window.KeystoneFlashMatch.create({alts:rules.ALTS,strict:rules.STRICT,twins:rules.TWINS,flip:rules.FLIP,terms:()=>rows.flatMap(r=>[r[1],...(r[2]||[])])});
for(const row of added){
 assert.equal(row[3],'F');assert.equal(row[4],'triple');
 for(const answer of [row[1],...row[2]])assert.equal(match.match(answer,[row[1],...row[2]]),'exact',row[0]+' accepts '+answer);
 const rule=rules.ALTS.reject.find(r=>r[0]===row[1]);assert(rule,'wrong answer recorded for '+row[1]);
 for(const wrong of rule[1]){assert.equal(match.match(wrong,[row[1],...row[2]]),'',row[0]+' rejects '+wrong);assert(match.reject(),row[0]+' marks '+wrong+' as a definite reject');}
}
const entries=new Map(JSON.parse(read('public/dictionary/data.json')).entries.map(e=>[e.id,e]));
for(let n=1577;n<=1590;n++){const id='SCI-'+n,e=entries.get(id);assert(e?.courses.includes('gcse')&&e.triple,id+' is available and marked Triple only');}
assert.equal(entries.get('SCI-1577').definition,'The layer at the back of the eye that contains light receptors.');
assert(entries.get('SCI-1478').courses.includes('alevel-biology')&&!entries.get('SCI-1478').courses.includes('gcse'),'preserve the separate A-level retina definition');
console.log('Triple eye: existing B5 identities, tier/course markers, answers, definite rejects and dictionary senses checked.');
