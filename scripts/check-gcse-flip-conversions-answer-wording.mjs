import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const c={window:{}}; c.window.window=c.window; vm.createContext(c);
for(const file of ['assets/flashcard-match.js','assets/flashcard-runner.js','gcse/flashcard-rules.js','gcse/cards-biology.js','gcse/cards-chemistry.js','gcse/cards-physics.js']) {
  vm.runInContext(readFileSync(new URL('../public/'+file,import.meta.url),'utf8'),c);
}
const rules=c.window.KeystoneGcseFlashRules, decks=c.window.KeystoneGcseDecks, cards=Object.values(decks).flat();
const matcher=c.window.KeystoneFlashMatch.create({alts:rules.ALTS,strict:rules.STRICT,twins:rules.TWINS,hintAuto:rules.FHINT_AUTO,flip:rules.FLIP,board:'AQA',terms:()=>cards.flatMap(card=>[card[1],...(card[2]||[])])});
for(const answer of ['They repel','Carbon monoxide','They attract','Pressure increases','It decreases','It stays the same','Loss of electrons','Gain of electrons','Ohm','kg/m³','Gamma radiation','Gamma rays']) {
  const card=cards.find(card=>card[1]===answer), ok=rules.ALTS.ok.find(row=>row[0]===answer), wrong=rules.ALTS.reject.find(row=>row[0]===answer);
  assert(card&&wrong&&(ok||card[2]?.length),answer+' has a card and reviewed answers');
  assert(!matcher.flipOnly(answer),answer+' can be typed');
  assert(c.window.KeystoneFlashRunner.keyboardable(answer,card[2]||[]),answer+' is keyboardable');
  for(const text of [answer,...(card[2]||[]),...(ok?.[1]||[])]) {assert.equal(matcher.match(text,[answer,...(card[2]||[])]),'exact',answer+': '+text);assert.equal(matcher.reject(),false,text);}
  for(const text of wrong[1]) {assert.equal(matcher.match(text,[answer,...(card[2]||[])]),'',answer+': '+text);assert(matcher.reject(),text+' must be wrong');}
}
for(const [answer,right,wrong] of [['78%','4/5','45%'],['21%','1/5','15%']]) {
  const card=cards.find(card=>card[1]===answer);
  assert.equal(matcher.match(right,[answer,...(card[2]||[])]),'exact',right);
  assert.equal(matcher.match(wrong,[answer,...(card[2]||[])]),'',wrong+' is not the fraction');
}
const carbon=cards.find(card=>card[1]==='Carbon monoxide');
assert.equal(matcher.match('CO',[carbon[1],...carbon[2]]),'exact');
assert.equal(matcher.match('Co',[carbon[1],...carbon[2]]),'');assert(matcher.reject(),'Co is cobalt');
console.log('Twelve GCSE Flip-to-Type cards, numerical fractions and the carbon-monoxide safeguard passed the shared marker.');
