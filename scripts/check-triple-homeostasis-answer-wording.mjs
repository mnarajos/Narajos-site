import assert from 'node:assert/strict';import {createHash} from 'node:crypto';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8'),box={window:{}};vm.createContext(box);for(const p of ['public/gcse/cards-biology.js','public/gcse/flashcard-rules.js','public/assets/flashcard-match.js'])vm.runInContext(read(p),box,{filename:p});
const rows=box.window.KeystoneGcseDecks.b5;assert.equal(createHash('sha256').update(JSON.stringify(rows.slice(0,35))).digest('hex'),'8e07362a64e09f35af0863c7b3f282dd13ecc2848d09ca79e4dcad99c04f5321','existing B5 positions stay intact');
const added=rows.slice(35,67);assert.equal(added.length,32);const higher=new Set([3,4,13,14,19,20,21,22,23,28,29,30,31]);const rules=box.window.KeystoneGcseFlashRules,match=box.window.KeystoneFlashMatch.create({alts:rules.ALTS,strict:rules.STRICT,twins:rules.TWINS,flip:rules.FLIP,terms:()=>rows.flatMap(r=>[r[1],...(r[2]||[])])});
for(const [i,row] of added.entries()){
 assert.equal(row[4],'triple');assert.equal(row[3],higher.has(i)?'H':'F',row[0]+' tier');if(row[1].trim().split(/\s+/).length>5||match.flipOnly(row[1]))continue;
 for(const a of [row[1],...row[2]])assert.equal(match.match(a,[row[1],...row[2]]),'exact',row[0]+' accepts '+a);
 const reject=rules.ALTS.reject.find(r=>r[0]===row[1]);assert(reject,'reject recorded for '+row[1]);for(const wrong of reject[1]){assert.equal(match.match(wrong,[row[1],...row[2]]),'',row[0]+' rejects '+wrong);assert(match.reject(),'definite reject');}
}
const e=new Map(JSON.parse(read('public/dictionary/data.json')).entries.map(x=>[x.id,x]));
for(const id of ['SCI-0023','SCI-0250','SCI-1511','SCI-1616','SCI-1617','SCI-1618','SCI-1619','SCI-1620','SCI-1621','SCI-1622','SCI-1624','SCI-1625','SCI-1626','SCI-1627','SCI-1628','SCI-1629'])assert(e.get(id)?.courses.includes('gcse')&&e.get(id).triple,id+' is Triple only');
for(const id of ['SCI-1623','SCI-1776','SCI-1630','SCI-1631','SCI-1632','SCI-1633','SCI-1634'])assert(e.get(id)?.courses.includes('gcse')&&!e.get(id).triple,id+' is also relevant to Combined');console.log('Triple homeostasis: existing positions, tier markers, typed answers and dictionary scope checked.');
