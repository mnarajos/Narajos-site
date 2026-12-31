import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>JSON.parse(readFileSync(p));
const source=read('data/ocr-biology-a/module3/exchange-batch-source.json').lessons.find(l=>l.id==='fish');
const review=read('data/ocr-biology-a/module3/exchange-batch-review.json').lessons.find(l=>l.id==='fish');
assert.deepEqual(review.revise.slice(0,source.revise.length),source.revise);
assert.deepEqual(review.photoQuestions,source.photoQuestions);
assert.deepEqual(review.challenge,source.challenge);
const c={window:{}};for(const name of ['lesson','learn'])vm.runInNewContext(readFileSync(`public/ocr-biology-a/module3/fish/${name}.js`,'utf8'),c);
const plain=x=>JSON.parse(JSON.stringify(x));const learn=plain(c.window.OcrLearn),copy=plain(c.window.OcrFishCopy);
assert.deepEqual(copy.challenge,source.challenge);assert.equal(learn.sections.length,7);assert.equal(learn.takeHome.length,3);
for(const s of learn.sections){assert.equal(s.question.options.length,4,s.title);assert.equal(s.question.options.filter(o=>o.right).length,1,s.title);assert(s.question.hint&&s.question.why);for(const o of s.question.options)assert(o.right||o.why,s.title);}
const bank={window:{}};bank.window.ALevelAddQuestions=(t,q)=>{assert.equal(t,'a3');bank.q=q};vm.runInNewContext(readFileSync('public/ocr-biology-a/module3/fish/revise/questions.js','utf8'),bank);assert.equal(bank.q.fish.length,source.revise.length+2+source.photoQuestions.length);assert.doesNotMatch(JSON.stringify(bank.q),/\bAQA\b|past paper|required practical 5/i);console.log('Fish exchange: copied bank, photo and seven challenges; seven Learn cards and two OCR questions verified.');
