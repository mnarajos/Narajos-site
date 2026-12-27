import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname} from 'node:path';
import vm from 'node:vm';

// Preserve the whole overlapping AQA lesson and its linked activities before
// adapting them for OCR Biology A H420 4.1.1(e). This is not learner content.
const revision='82212994d70af6dc5670a586a6bbc0592d5ba896';
const verify=process.argv.includes('--verify');
const base='data/ocr-biology-a/module4/';
const files=[
 'public/alevel/index.html','public/alevel/lesson-hub.js','public/alevel/teaching-data.js','public/alevel/questions/a2.js',
 'public/alevel/lesson-challenges/engine.js','public/alevel/lesson-challenges/topic2.js',
 'public/alevel/photo-questions.js','public/alevel/lesson-photos.js',
 'public/alevel/vocabulary-topics-1-4.js','public/assets/vocabulary-school-data.js',
 'public/assets/vocabulary-courses.js',
 'public/alevel/take-home-data-1.js','public/alevel/exam-notes-data.js','public/alevel/exam-traps-data.js',
 'public/alevel/catchup-immunity-figures.js','public/alevel/catchup-cell-reuse-figures.js',
 'public/alevel/catchup-context-reuse.js','public/alevel/exam-skills.js',
 'public/alevel/immunity/learning.js','public/alevel/immunity/learning.css',
 'public/alevel/independent-practice/immunity-evidence/index.html',
 'public/alevel/independent-practice/immunity-evidence/marking.js',
 'public/assets/catchup-photos/phagocytosis-tem.webp'
];
const data={};
for(const file of files){
 const bytes=execFileSync('git',['show',`${revision}:${file}`],{maxBuffer:10*1024*1024});
 const path=base+'source-code/'+file.slice('public/'.length);
 data[file]={copy:path,sha256:createHash('sha256').update(bytes).digest('hex')};
 if(verify)assert.deepEqual(readFileSync(path),bytes,`${path} differs from the pinned AQA source`);
 else {mkdirSync(dirname(path),{recursive:true});writeFileSync(path,bytes);}
}
const get=file=>execFileSync('git',['show',`${revision}:${file}`],{encoding:'utf8',maxBuffer:10*1024*1024});
const context={window:{}};context.window.ALevelAddQuestions=(topic,banks)=>{if(topic==='a2')context.banks=banks};
for(const file of ['public/alevel/teaching-data.js','public/alevel/questions/a2.js','public/alevel/lesson-challenges/engine.js','public/alevel/lesson-challenges/topic2.js','public/alevel/photo-questions.js','public/alevel/take-home-data-1.js','public/alevel/exam-notes-data.js','public/alevel/exam-traps-data.js'])vm.runInNewContext(get(file),context,{filename:file});
const html=get('public/alevel/index.html'),start=html.indexOf(' {id:"phago",title:'),end=html.indexOf('\n  qs:[]},',start);assert(start>=0&&end>start);
const concept=vm.runInNewContext('('+html.slice(start,end+'\n  qs:[]}'.length)+')');
const family=context.window.ALevelTeachingFamilies.a2phago;
const challenge=context.window.ALevelLessonChallenges.set('a2','phago');
const photoQuestions=context.window.ALEVEL_PHOTO_QUESTIONS.questions.filter(q=>q[0]==='a2-phago').map(q=>q[1]);
const photos=Object.fromEntries(photoQuestions.filter(q=>q.fig?.startsWith('photo:')).map(q=>{const key=q.fig.slice(6);return[key,context.window.ALEVEL_PHOTO_QUESTIONS.photos[key]]}));
const output=JSON.parse(JSON.stringify({status:'unchecked-source-copy-not-for-learner-display',course:'AQA A-level Biology',ocrTarget:'OCR H420 4.1.1(e)',sourceCommit:revision,concept,family,revise:context.banks.phago,photoQuestions,photos,challenge,takeHome:context.window.ALevelTakeHomeData['a2-phago']||[],examNotes:context.window.ALevelExamNotes['a2-phago']||[],examTraps:context.window.ALevelExamTraps['a2-phago']||[],sourceFiles:data}));
assert(output.family.model.length&&output.revise.length&&output.challenge.ids.length&&output.photoQuestions.length);
const result=JSON.stringify(output,null,2)+'\n',path=base+'phagocytosis-source.json';
if(verify)assert.equal(readFileSync(path,'utf8'),result,'AQA lesson snapshot differs');else{mkdirSync(base,{recursive:true});writeFileSync(path,result)}
console.log(`AQA phagocytosis source: ${output.family.model.length} Learn model entries, ${output.revise.length} questions, ${output.photoQuestions.length} photo question and ${output.challenge.ids.length} Challenge tasks ${verify?'verified':'copied'}.`);
