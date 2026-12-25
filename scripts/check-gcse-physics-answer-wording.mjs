import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const c={window:{}};c.window.window=c.window;vm.createContext(c);
for(const f of ['assets/flashcard-match.js','assets/flashcard-runner.js','gcse/flashcard-rules.js','gcse/cards-biology.js','gcse/cards-chemistry.js','gcse/cards-physics.js'])vm.runInContext(readFileSync(new URL('../public/'+f,import.meta.url),'utf8'),c);
const r=c.window.KeystoneGcseFlashRules,d=c.window.KeystoneGcseDecks,all=Object.values(d).flat(),m=c.window.KeystoneFlashMatch.create({alts:r.ALTS,strict:r.STRICT,twins:r.TWINS,hintAuto:r.FHINT_AUTO,flip:r.FLIP,board:'AQA',otherTermRejects:false,terms:()=>all.flatMap(x=>[x[1],...(x[2]||[])])});
const typed=Object.entries(d).filter(([id])=>/^p\d+$/.test(id)).flatMap(([,cards])=>cards.filter(x=>x[4]!=="triple"&&String(x[1]).trim().split(/\s+/).length<=5&&!m.flipOnly(x[1])&&c.window.KeystoneFlashRunner.keyboardable(x[1],x[2]||[])));
assert.equal(typed.length,20);
for(const [q,a,aliases=[]] of typed){const answers=[a,...aliases], rule=r.ALTS.ok.find(x=>m.norm(x[0])===m.norm(a));for(const x of [...answers,...(rule?.[1]||[])]){assert.equal(m.match(x,answers),'exact',q+': '+x);assert.equal(m.reject(),false,q+': '+x)}const rej=r.ALTS.reject.find(x=>m.norm(x[0])===m.norm(a));assert(rej?.[1].length,q+': no named wrong answer');for(const x of rej[1]){assert.equal(m.match(x,answers),'',q+': '+x);assert(m.reject(),q+': '+x)}}
for(const x of ['Ohm','kg/m³','Gamma radiation','Gamma rays'])assert(!m.flipOnly(x),x+' can be typed using the reviewed matcher');
for(const x of ['Kinetic energy store','Elastic potential energy store'])assert(!m.flipOnly(x),x+' can use typing');
console.log('GCSE Physics: 20 typed cards including the four symbol-sensitive cards checked.');
