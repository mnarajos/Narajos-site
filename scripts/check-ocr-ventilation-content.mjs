import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=JSON.parse(readFileSync('data/ocr-biology-a/module3/ventilation-source.json'));
const review=JSON.parse(readFileSync('data/ocr-biology-a/module3/ventilation-review.json'));
const c={window:{}};for(const file of ['lesson.js','learn.js','vocabulary.js']){if(file==='vocabulary.js')c.window.NarajosVocabularyEngine={create(config){c.entries=config.entries;return {append(){}}}};vm.runInNewContext(readFileSync('public/ocr-biology-a/module3/ventilation/'+file,'utf8'),c);}
const plain=x=>JSON.parse(JSON.stringify(x)),copy=plain(c.window.OcrVentilationCopy),learn=plain(c.window.OcrLearn);
assert.equal(source.lessons.length,2);for(let i=0;i<2;i++){const s=source.lessons[i],r=review.lessons[i];assert.equal(r.revise.length,s.revise.length+(i===1?3:0));assert.deepEqual(r.revise.slice(0,s.revise.length).map(q=>q.t),s.revise.map(q=>q.t));assert.deepEqual(r.photoQuestions,s.photoQuestions);assert.deepEqual(r.challenge.ids,s.challenge.ids);assert.equal(r.challenge.ids.length,7);}assert.deepEqual(copy.challenge.ids,source.lessons[0].challenge.ids);assert.deepEqual(copy.spirometryPractice.ids,source.lessons[1].challenge.ids);assert.equal(c.entries.length,7);assert.equal(learn.sections.length,10);assert.equal(learn.takeHome.length,5);
for(const sec of learn.sections){assert.equal(sec.question.options.length,4,sec.title);assert.equal(sec.question.options.filter(o=>o.right).length,1,sec.title);assert(sec.question.hint&&sec.question.why);for(const o of sec.question.options)assert(o.right||o.why);}
const bank={window:{}};bank.window.ALevelAddQuestions=(topic,banks)=>{assert.equal(topic,'a3');bank.banks=banks};vm.runInNewContext(readFileSync('public/ocr-biology-a/module3/ventilation/revise/questions.js','utf8'),bank);assert.equal(bank.banks.ventilation.length,15);assert.equal(bank.banks.lungdata.length,22);assert.doesNotMatch(JSON.stringify(bank.banks),/AQA|past paper/i);
console.log('Ventilation: full copied source banks, photo, both Challenges, ten Learn cards and seven OCR terms verified.');
