import assert from 'node:assert/strict';import {createHash} from 'node:crypto';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8'),box={window:{}};vm.createContext(box);
for(const p of ['public/gcse/cards-biology.js','public/gcse/flashcard-rules.js','public/assets/flashcard-match.js'])vm.runInContext(read(p),box,{filename:p});
const rows=box.window.KeystoneGcseDecks.b3;assert.equal(createHash('sha256').update(JSON.stringify(rows.slice(0,10))).digest('hex'),'e35894f6fc0d89a2406b8e3bb210b783ec4ab138e10946092153731e8c48d9ad','existing B3 card positions stay intact');
const added=rows.slice(10);assert.equal(added.length,17);const higher=new Set([0,1,2,3,4,5,6,7,15,16]);const rules=box.window.KeystoneGcseFlashRules,match=box.window.KeystoneFlashMatch.create({alts:rules.ALTS,strict:rules.STRICT,twins:rules.TWINS,flip:rules.FLIP,terms:()=>rows.flatMap(r=>[r[1],...(r[2]||[])])});
for(const [i,row] of added.entries()){
 assert.equal(row[4],'triple');assert.equal(row[3],higher.has(i)?'H':'F',row[0]+' tier');
 if(row[1].trim().split(/\s+/).length>5||match.flipOnly(row[1]))continue;
 for(const a of [row[1],...row[2]])assert.equal(match.match(a,[row[1],...row[2]]),'exact',row[0]+' accepts '+a);
 const rule=rules.ALTS.reject.find(r=>r[0]===row[1]);assert(rule,'reject recorded for '+row[1]);
 for(const wrong of rule[1]){assert.equal(match.match(wrong,[row[1],...row[2]]),'',row[0]+' rejects '+wrong);assert(match.reject(),'definite reject');}
}
const entries=new Map(JSON.parse(read('public/dictionary/data.json')).entries.map(e=>[e.id,e]));
for(const id of ['SCI-1022','SCI-1608','SCI-1609','SCI-1610','SCI-1611','SCI-1615'])assert(entries.get(id)?.courses.includes('gcse')&&entries.get(id).triple,id+' is Triple only');
for(const id of ['SCI-0964','SCI-1607','SCI-1612','SCI-1613','SCI-1614'])assert(entries.get(id)?.courses.includes('gcse')&&!entries.get(id).triple,id+' is also relevant to Combined');
console.log('Triple infection: original B3 positions, tier markers, typed answers and dictionary flags checked.');
