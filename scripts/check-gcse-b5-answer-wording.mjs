// GCSE Trilogy B5 wording assertions; shared matcher behaviour is tested separately.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const ctx={window:{}};vm.createContext(ctx);
for(const file of ['assets/flashcard-match.js','gcse/flashcard-rules.js','gcse/cards-biology.js'])
  vm.runInContext(readFileSync(new URL('../public/'+file,import.meta.url),'utf8'),ctx);
const rules=ctx.window.KeystoneGcseFlashRules;
const all=Object.values(ctx.window.KeystoneGcseDecks).flat();
const marker=ctx.window.KeystoneFlashMatch.create({alts:rules.ALTS,strict:rules.STRICT,twins:rules.TWINS,hintAuto:rules.FHINT_AUTO,flip:rules.FLIP,otherTermRejects:false,terms:()=>all.flatMap(c=>[c[1],...(c[2]||[])])});
function check(answer,typed,result,rejected=false){const card=all.find(c=>c[1]===answer);assert(card,answer);assert.equal(marker.match(typed,[card[1],...(card[2]||[])]),result,typed);assert.equal(marker.reject(),rejected,typed+' reject');}
for(const [answer,typed] of [['Sensory neurone','sensory neuron'],['Motor neurone','motor neuron'],['Pancreas','the pancreas'],['Insulin','insulin']])check(answer,typed,'exact');
check('Pancreas','pancrease','near');check('Insulin','insuline','near');
for(const [answer,wrong] of [['Sensory neurone','motor neuron'],['Sensory neurone','relay neurone'],['Motor neurone','sensory neuron'],['Motor neurone','relay neuron'],['Pancreas','thyroid'],['Pancreas','pituitary'],['Insulin','glucagon'],['Insulin','adrenaline']])check(answer,wrong,'',true);
console.log('GCSE B5 accepted answers, spelling slips and definite rejects passed.');
