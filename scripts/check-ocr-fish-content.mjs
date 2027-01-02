import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';import{withEngineHints}from'./ocr-engine-hints.mjs';
const read=p=>JSON.parse(readFileSync(p));
const source=read('data/ocr-biology-a/module3/exchange-batch-source.json').lessons.find(l=>l.id==='fish');
const review=read('data/ocr-biology-a/module3/exchange-batch-review.json').lessons.find(l=>l.id==='fish');
const addedOptions={"What type of cell makes up the alveolar epithelium?":"Cells with thick cellulose walls","Look at diagram Y. What happens to net oxygen diffusion into the blood at the right-hand end?":"It slows down but does not stop","In a model of countercurrent flow, water has a higher oxygen partial pressure than adjacent blood at every point. What does this allow?":"No oxygen molecules cross in either direction"};
const retained=review.revise.slice(0,source.revise.length).map(q=>{const copy=structuredClone(q);delete copy.setOk;if(addedOptions[copy.q])assert.equal(copy.opts.pop(),addedOptions[copy.q]);return copy});
assert.deepEqual(retained,source.revise);
assert.deepEqual(review.photoQuestions,source.photoQuestions);
assert.deepEqual(review.challenge.ids,source.challenge.ids);
for(const id of source.challenge.ids)if(!['fi-read','fi-why','fi-parallel','fi-evaluate'].includes(id))assert.deepEqual(withEngineHints({[id]:review.challenge.tasks[id]}),withEngineHints({[id]:source.challenge.tasks[id]}),id);
assert.match(review.challenge.tasks['fi-evaluate'].model,/Air contains oxygen/);assert.match(review.challenge.tasks['fi-read'].intro,/Oxygen partial pressure \/ kPa/);assert.equal(review.challenge.tasks['fi-read'].answer,1.5);assert.match(review.challenge.tasks['fi-parallel'].correct,/no net diffusion/);
const c={window:{}};for(const name of ['lesson','learn'])vm.runInNewContext(readFileSync(`public/ocr-biology-a/module3/fish/${name}.js`,'utf8'),c);
const plain=x=>JSON.parse(JSON.stringify(x));const learn=plain(c.window.OcrLearn),copy=plain(c.window.OcrFishCopy);
const retainedChallenge=structuredClone(copy.challenge);for(const [id,task] of Object.entries(retainedChallenge.tasks)){assert(typeof task.teaching==='string' && task.teaching.trim(),`${id}: question-specific reteach`);delete task.teaching;}assert.deepEqual(withEngineHints({c:retainedChallenge}),withEngineHints({c:review.challenge}));assert.equal(new Set(Object.values(copy.challenge.tasks).map(task=>task.teaching)).size,7);assert.equal(learn.sections.length,7);assert.equal(learn.takeHome.length,3);
for(const s of learn.sections){assert.equal(s.question.options.length,4,s.title);assert.equal(s.question.options.filter(o=>o.right).length,1,s.title);assert(s.question.hint&&s.question.why);for(const o of s.question.options)assert(o.right||o.why,s.title);}
const bank={window:{}};bank.window.ALevelAddQuestions=(t,q)=>{assert.equal(t,'a3');bank.q=q};vm.runInNewContext(readFileSync('public/ocr-biology-a/module3/fish/revise/questions.js','utf8'),bank);assert.equal(bank.q.fish.length,source.revise.length+2+source.photoQuestions.length);assert.doesNotMatch(JSON.stringify(bank.q),/\bAQA\b|past paper|required practical 5/i);console.log('Fish exchange: copied bank, photo and seven challenges; seven Learn cards and two OCR questions verified.');
