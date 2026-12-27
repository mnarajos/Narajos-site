import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';
// Copy the whole overlapping AQA SA:V lesson before adapting its agar-cube
// investigation for OCR module 2. The copy is not served to learners.
const path='data/ocr-biology-a/module2/model-cell-aqa-source.json';
const verify=process.argv.includes('--verify');
const previous=verify?JSON.parse(readFileSync(path,'utf8')):null;
const rev=previous?.sourceCommit||JSON.parse(readFileSync('data/ocr-biology-a/module2/diffusion-source.json','utf8')).sourceCommit;
const get=file=>execFileSync('git',['show',`${rev}:${file}`],{encoding:'utf8'});
const files=['public/alevel/questions/a3.js','public/alevel/lesson-challenges/engine.js','public/alevel/lesson-challenges/topic3.js','public/alevel/photo-questions.js','public/alevel/take-home-data-1.js','public/alevel/exam-notes-data.js','public/alevel/exam-traps-data.js'];
const c={window:{}}; c.window.ALevelAddQuestions=(t,b)=>{if(t==='a3')c.banks=b};
for(const file of files)vm.runInNewContext(get(file),c,{filename:file});
const html=get('public/alevel/index.html'),start=html.indexOf(' {id:"sav",title:'),end=html.indexOf('\n  qs:[]},',start);
assert(start>=0&&end>start);const concept=vm.runInNewContext('('+html.slice(start,end+'\n  qs:[]}'.length)+')');
const challenge=c.window.ALevelLessonChallenges.set('a3','sav');assert(challenge?.ids?.length);
const photoQuestions=c.window.ALEVEL_PHOTO_QUESTIONS.questions.filter(q=>q[0]==='a3-sav').map(q=>q[1]);
const photos=Object.fromEntries(photoQuestions.filter(q=>q.fig?.startsWith('photo:')).map(q=>{const n=q.fig.slice(6);assert(c.window.ALEVEL_PHOTO_QUESTIONS.photos[n]);return[n,c.window.ALEVEL_PHOTO_QUESTIONS.photos[n]]}));
const assets=['public/alevel/index.html',...files,'public/alevel/teaching-data.js','public/alevel/catchup-exchange-figures.js','public/alevel/catchup-risk-surface-figures.js','public/alevel/catchup-single-cell-exchange.js',...Object.values(photos).map(p=>p.src?'public/'+p.src.replace(/^\//,''):null).filter(Boolean)];
const hashes=Object.fromEntries([...new Set(assets)].map(file=>[file,createHash('sha256').update(execFileSync('git',['show',`${rev}:${file}`])).digest('hex')]));
const output=JSON.parse(JSON.stringify({status:'unchecked-source-copy-not-for-learner-display',course:'AQA A-level Biology',ocrTarget:'OCR H420 2.1.5(d) model-cell investigation',sourceCommit:rev,concept,revise:c.banks.sav,photoQuestions,photos,challenge,examNotes:c.window.ALevelExamNotes['a3-sav']||[],examTraps:c.window.ALevelExamTraps['a3-sav']||[],takeHome:c.window.ALevelTakeHomeData['a3-sav']||[],sourceFileHashes:hashes}));
assert(output.revise.length&&output.challenge.ids.length);
if(verify)assert.deepEqual(previous,output,'Original AQA model-cell source has changed');else writeFileSync(path,JSON.stringify(output,null,2)+'\n');
console.log(`Source SA:V lesson: ${output.revise.length} Revise questions, ${photoQuestions.length} photo questions, ${challenge.ids.length} Challenge tasks ${verify?'verified':'copied'}.`);
