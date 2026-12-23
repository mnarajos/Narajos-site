import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const c={window:{}};c.window.window=c.window;vm.createContext(c);
for(const f of ['assets/flashcard-match.js','gcse/flashcard-rules.js','gcse/cards-biology.js'])vm.runInContext(readFileSync(new URL('../public/'+f,import.meta.url),'utf8'),c);
const r=c.window.KeystoneGcseFlashRules,d=c.window.KeystoneGcseDecks,all=Object.values(d).flat();
assert.equal(d.b5[8][0],'What is the gap between two neurones called?');assert.equal(d.b5[8][1],'Synapse');assert.equal(d.b6[7][0],'What is a mutation?');assert.equal(d.b6[7][1],'A change in the DNA sequence');
const m=c.window.KeystoneFlashMatch.create({alts:r.ALTS,strict:r.STRICT,twins:r.TWINS,flip:r.FLIP,otherTermRejects:false,terms:()=>all.flatMap(x=>[x[1],...(x[2]||[])])});
const answers=[d.b5[8][1],...d.b5[8][2]];for(const a of answers)assert.equal(m.match(a,answers),'exact',a);assert.equal(m.match('axon',answers),'');assert.equal(m.reject(),true);assert.equal(m.match('synaps',answers),'near');
console.log('Owner-approved B5/B6 corrections keep positions; synapse alternatives and rejects pass.');
