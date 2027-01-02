import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const base='public/ocr-biology-a/module3/cardiac-coordination/';
const review=JSON.parse(readFileSync('data/ocr-biology-a/module3/heartrate-review.json','utf8'));
const context={window:{}};
for (const file of ['lesson.js','learn.js','exam-tips.js']) vm.runInNewContext(readFileSync(base+file,'utf8'),context);
const plain=value=>JSON.parse(JSON.stringify(value));
const cardiac=plain(context.window.OcrCardiacCopy.challenge),retainedChallenge=structuredClone(cardiac);for(const [id,task] of Object.entries(retainedChallenge.tasks)){assert(typeof task.teaching==='string' && task.teaching.trim(),`${id}: question-specific reteach`);delete task.teaching;}assert.deepEqual(retainedChallenge,review.lesson.challenge,'Seven copied Challenge tasks must be retained');assert.equal(new Set(Object.values(cardiac.tasks).map(task=>task.teaching)).size,7);
const learn=plain(context.window.OcrLearn);
assert.equal(learn.sections.length,10);
for (const section of learn.sections) {delete section.figure;delete section.drawing;assert.equal(section.question.options.length,4);assert.equal(section.question.options.filter(option=>option.right).length,1);}
assert.deepEqual(learn,review.learnDraft,'Learn draft must match the reviewed teaching');
let topic,questions;const bank={window:{ALevelAddQuestions:(t,q)=>{topic=t;questions=q;}}};vm.runInNewContext(readFileSync(base+'revise/questions.js','utf8'),bank);
assert.equal(topic,'a6');assert.deepEqual(plain(questions.heartrate),[...review.lesson.revise,...review.ocrAdditions]);
const abnormal=JSON.parse(readFileSync('data/ocr-biology-a/module3/abnormal-ecg-draft.json','utf8'));
assert.equal(abnormal.sections.length,4);assert.deepEqual(review.ocrAdditions.slice(-4),abnormal.questions);for(const q of abnormal.questions.slice(0,2)){assert.match(q.q,/3 seconds.*60–100 beats per minute/);}
let entries;const vocabulary={NarajosVocabularyEngine:{create(config){entries=config.entries;return {append(){}}}}};vm.runInNewContext(readFileSync(base+'vocabulary.js','utf8'),{window:vocabulary});
assert.deepEqual(plain(entries.slice(-4)),abnormal.vocabulary);
const photos={window:{}};vm.runInNewContext(readFileSync(base+'revise/photos.js','utf8'),photos);
for(const q of abnormal.questions){const image=photos.window.ALEVEL_PHOTO_QUESTIONS.photos[q.fig.replace('photo:','')];assert(image && image.alt.includes('same duration'));const svg=readFileSync('public'+image.src,'utf8');assert(svg.includes('<title')&&svg.includes('<desc')&&svg.includes('Same duration'));}

assert.deepEqual(plain(context.window.OcrExamTraps['module3-cardiac-coordination']),review.lesson.examTraps);
const index=readFileSync(base+'index.html','utf8'),revise=readFileSync(base+'revise/index.html','utf8');
assert.match(index,/noindex/);assert.match(index,/catchup-cardiac-figures\.js/);assert.match(revise,/window\.ocrId="heartrate"/);
assert(!revise.includes('practicalAction+=\'<p><a href="/teaching/simulations/cardiac-cycle/"'));
console.log('Cardiac coordination: copied source, seven Challenge tasks, 19 Revise questions and ten Learn cards checked.');
