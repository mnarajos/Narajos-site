// OCR Cambridge Advanced National Human Biology typed-answer wording.
import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const c={window:{},localStorage:{getItem:()=>null,setItem(){}}};c.window.window=c.window;vm.createContext(c);
for(const f of ['assets/flashcard-match.js','assets/flashcard-runner.js','human-biology/flashcard-rules.js','human-biology/content-f170.js','human-biology/cards-f171.js'])vm.runInContext(readFileSync(new URL('../public/'+f,import.meta.url),'utf8'),c);
const r=c.window.KeystoneHumanBiologyFlashRules;
const f170=c.window.KeystoneHumanData.areas.flatMap(a=>a.sections.flatMap(s=>s.cards.map(x=>[x.q,x.a,x.aliases||[]])));
const f171=c.window.KeystoneF171Recall.flatMap(([,,rows])=>rows.map(x=>[x[0],x[1],x[2]||[]]));
const all=[...f170,...f171], m=c.window.KeystoneFlashMatch.create({alts:r.ALTS,strict:r.STRICT,twins:r.TWINS,hintAuto:r.FHINT_AUTO,flip:r.FLIP,board:'OCR',otherTermRejects:false,terms:()=>all.flatMap(x=>[x[1],...x[2]])});
const typed=all.filter(([q,a,aliases])=>String(a).trim().split(/\s+/).length<=5&&!m.flipOnly(a)&&c.window.KeystoneFlashRunner.keyboardable(a,aliases));
for(const [q,a,aliases] of typed){const answers=[a,...aliases],rule=r.ALTS.ok.find(x=>m.norm(x[0])===m.norm(a));for(const word of [...answers,...(rule?.[1]||[])]){assert.equal(m.match(word,answers),'exact',q+': '+word);assert.equal(m.reject(),false,q+': '+word);}
 const reject=r.ALTS.reject.find(x=>m.norm(x[0])===m.norm(a));assert(reject?.[1].length,q+': no named wrong answer');for(const wrong of reject[1]){assert.equal(m.match(wrong,answers),'',q+': '+wrong);assert.equal(m.reject(),true,q+': '+wrong+' reject');}}
for(const a of ['Bone marrow','In vitro','Pancreas','DEXA','Corrective surgery','Musculoskeletal system','Peak expiratory flow','ADH','Cerebellum','Luteinising hormone','Follicle-stimulating hormone','Progesterone','Hormone replacement therapy','Squamous epithelium','Facilitated diffusion','Physiologist'])assert(m.flipOnly(a),a+' must be self-reviewed');
function trial(a,text,result,rejected=false){const row=all.find(x=>x[1]===a);assert(row,a);assert.equal(m.match(text,[a,...row[2]]),result,text);assert.equal(m.reject(),rejected,text+' reject');}
trial('Cardiac muscle','myocardium','exact');trial('Glycoproteins','glycolipids','exact');trial('Glycoproteins','glycoprotein','exact');trial('Hypoglycaemia','hyperglycaemia','',true);trial('Exocytosis','endocytosis','',true);trial('Golgi apparatus','golgi complex','exact');trial('Golgi apparatus','golgi aparatus','near');trial('1000','1000 um','exact');
for(const [answer,correct,wrong] of [
 ['Donor tissue',['graft','transplanted tissue','donor organ'],['recipient tissue','host tissue']],
 ['DNA or RNA',['DNA','RNA','RNA or DNA','either DNA or RNA'],['protein','lipid']]
]){
 assert(!m.flipOnly(answer),answer+' can be typed');
 for(const word of correct)trial(answer,word,'exact');
 for(const word of wrong)trial(answer,word,'',true);
}
console.log(`Human Biology: ${typed.length} typed cards checked; 16 ambiguous answers use Flip it.`);
// The production marker also rejects other real course terms; both viral genome answers must still be accepted.
const production=c.window.KeystoneFlashMatch.create({alts:r.ALTS,strict:r.STRICT,twins:r.TWINS,hintAuto:r.FHINT_AUTO,flip:r.FLIP,board:'OCR',terms:()=>all.flatMap(x=>[x[1],...x[2]])});
for(const answer of ['DNA','RNA','DNA or RNA','RNA or DNA','either DNA or RNA','either RNA or DNA']) {
 assert.equal(production.match(answer,['DNA or RNA','RNA or DNA']),'exact',answer);
 assert.equal(production.reject(),false,answer);
}
assert.equal(production.match('protein',['DNA or RNA','RNA or DNA']),'');
assert(production.reject(),'protein is not a viral genome nucleic acid');
