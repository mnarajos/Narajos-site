// AQA GCSE Trilogy Chemistry typed-answer wording, without changing clues or engine code.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const context={window:{}};context.window.window=context.window;vm.createContext(context);
for(const file of ['assets/flashcard-match.js','assets/flashcard-runner.js','gcse/flashcard-rules.js','gcse/cards-biology.js','gcse/cards-chemistry.js','gcse/cards-physics.js'])
  vm.runInContext(readFileSync(new URL('../public/'+file,import.meta.url),'utf8'),context);
const rules=context.window.KeystoneGcseFlashRules, decks=context.window.KeystoneGcseDecks;
const all=Object.values(decks).flat();
const marker=context.window.KeystoneFlashMatch.create({alts:rules.ALTS,strict:rules.STRICT,twins:rules.TWINS,hintAuto:rules.FHINT_AUTO,flip:rules.FLIP,board:'AQA',otherTermRejects:false,terms:()=>all.flatMap(c=>[c[1],...(c[2]||[])])});
const typed=Object.entries(decks).filter(([id])=>/^c\d+$/.test(id)).flatMap(([,cards])=>cards.filter(c=>c[4]!=="triple"&&String(c[1]).trim().split(/\s+/).length<=5&&!marker.flipOnly(c[1])&&context.window.KeystoneFlashRunner.keyboardable(c[1],c[2]||[])));
assert.equal(typed.length,27,'reviewed Chemistry typed-card count');
for(const [clue,answer,aliases=[]] of typed){
 const accepted=[answer,...aliases];
 for(const word of accepted){assert.equal(marker.match(word,accepted),'exact',clue+': '+word);assert.equal(marker.reject(),false,clue+': '+word);}
 const reject=rules.ALTS.reject.find(r=>marker.norm(r[0])===marker.norm(answer));assert(reject?.[1].length,clue+': no explicit wrong answer');
 for(const wrong of reject[1]){assert.equal(marker.match(wrong,accepted),'',clue+': '+wrong);assert.equal(marker.reject(),true,clue+': '+wrong+' must be a definite reject');}
}
function trial(answer,text,result,rejected=false){const card=typed.find(c=>c[1]===answer);assert(card,answer);assert.equal(marker.match(text,[card[1],...(card[2]||[])]),result,text);assert.equal(marker.reject(),rejected,text+' reject');}
trial('Fractional distillation','fractional distilation','near');
trial('Carbon monoxide','CO','exact');trial('Carbon monoxide','Co','',true);
trial('78%','4/5','exact');trial('21%','1/5','exact');
trial('78%','80%','exact');trial('21%','20%','exact');trial('78%','45%','');trial('21%','15%','');
trial('−1','-1','exact');trial('−1','+1','',true);trial('+1','1+','exact');trial('+1','-1','',true);trial('+1','1-','',true);trial('−1','1-','exact');
console.log('All 27 GCSE Chemistry typed cards accept their alternatives and reject their named wrong answers.');
