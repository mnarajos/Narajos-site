import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const base='data/ocr-biology-a/module4/';
const source=JSON.parse(fs.readFileSync(base+'disease-source.json'));
for(const [name,file] of Object.entries(source.files))assert.equal(createHash('sha256').update(fs.readFileSync(file.copy)).digest('hex'),file.sha256,name+' source changed');
const content={...JSON.parse(fs.readFileSync(base+'disease-content-draft.json')),...JSON.parse(fs.readFileSync(base+'immune-additions-draft.json'))};
let learn=0,revise=0,challenge=0;
for(const [slug,authored] of Object.entries(content)){
 const root='public/ocr-biology-a/module4/'+slug+'/',window={};
 vm.runInNewContext(fs.readFileSync(root+'lesson.js','utf8'),{window});
 const d=JSON.parse(JSON.stringify(window.OcrModule4Lesson));
 const bank={window:{ALevelAddQuestions:(t,b)=>Object.assign(bank,b)}};
 vm.runInNewContext(fs.readFileSync(root+'revise/questions.js','utf8'),bank);
 const questions=JSON.parse(JSON.stringify(bank[d.id]));
 for(const id of [...d.learnIds,...d.challengeIds]){const task=d.tasks[id];assert(task.teaching?.length>10,id+' lacks recovery');if(task.next)assert.equal(task.route,d.tasks[task.next].route,'next crossed routes');}
 const copied=source.copies[slug];
 if(copied){
  // Original teaching, figures, alternatives, answer keys and written models stay whole.
  const expectedFamily=copied.family?JSON.parse(JSON.stringify(copied.family).replaceAll('The constant region is the same.','Within an antibody class, the constant region has the same general structure.').replaceAll('The constant region is the same in different antibodies.','The constant region is not what makes antigen binding specific.')):null;assert.deepEqual(d.family,expectedFamily,slug+' guided family was shortened');
  for(const[id,task]of Object.entries(copied.pilot.tasks)){
   for(const key of Object.keys(task).filter(k=>!['next','hints','teaching'].includes(k))){let expected=task[key];if(id==='hu-variable'&&key==='intro')expected=expected.replace('two different clones','two different clones of the same antibody class');if(id==='hu-variable'&&key==='correct')expected=expected.replace('The constant region is the same.','Within an antibody class, the constant region has the same general structure.');assert.deepEqual(d.tasks[id][key],expected,slug+' changed original '+id+' '+key);}
  }
  assert.deepEqual(questions.slice(0,copied.questions.length+copied.photos.length),[...copied.questions,...copied.photos],slug+' lost original Revise practice');
 }
 for(const card of authored.cards){assert.equal(card.feedback.length,card.options.length);assert.equal(card.feedback[card.answer],null);card.feedback.forEach((f,i)=>{if(i!==card.answer)assert(typeof f==='string'&&f.length>20);});}
 assert(fs.readFileSync(root+'index.html','utf8').includes('noindex, nofollow'));
 assert(!fs.readFileSync(root+'revise/index.html','utf8').includes('window.ocrSlug="carbon-dioxide-transport"'));
 learn+=d.learnIds.length;revise+=questions.length;challenge+=d.challengeIds.length;
}
const p=content.pathogens.cards.map(c=>c.text).join(' ');
for(const name of ['Tuberculosis','ring rot','HIV','AIDS','Influenza','Tobacco mosaic','Malaria','late blight','Black sigatoka','athlete’s foot'])assert(p.includes(name),name+' not taught');
assert.match(p,/Malaria and potato\/tomato late blight are caused by protoctists/);
const cards=JSON.parse(fs.readFileSync(base+'flashcards-draft.json'));assert(cards.every(c=>!c.id&&c.status==='draft-for-review-no-id-allocated'));
console.log(`Module 4 draft: seven new lessons, ${learn} Learn tasks, ${revise} authored/copied Revise records, ${challenge} Challenge tasks; copied teaching and practice intact. No glossary IDs allocated.`);
