import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname} from 'node:path';
import vm from 'node:vm';
// Pin complete AQA source before adapting the two ventilation-related lessons.
const rev='af876f5329a4b7f8dee4dd905a55a3de537b82e4',verify=process.argv.includes('--verify');
const files=['public/alevel/catchup-compact-lungs.js','public/alevel/independent-practice/haemoglobin-evidence/index.html','public/alevel/independent-practice/haemoglobin-evidence/marking.js','public/alevel/lesson-hub.js','public/alevel/independent-practice/lung-function/index.html','public/alevel/independent-practice/lung-function/marking.js','public/assets/independent-practice.js','public/assets/independent-practice.css','public/alevel/index.html','public/alevel/teaching-data.js','public/alevel/questions/a3.js','public/alevel/lesson-challenges/engine.js','public/alevel/lesson-challenges/topic3.js','public/alevel/photo-questions.js','public/alevel/lesson-photos.js','public/alevel/take-home-data-1.js','public/alevel/exam-notes-data.js','public/alevel/exam-traps-data.js','public/alevel/vocabulary-topics-1-4.js','public/alevel/catchup-figures.js','public/alevel/catchup-exchange-figures.js','public/alevel/catchup-exchange-disease-figures.js','public/alevel/catchup-exchange-extra-figures.js','public/alevel/lesson-challenges/engine.js','public/alevel/learning-pilot.js'];
const base='data/ocr-biology-a/module3/',manifest={};
for(const file of [...new Set(files)]){const bytes=execFileSync('git',['show',`${rev}:${file}`],{maxBuffer:12*1024*1024}),path=base+'source-code/'+file.slice('public/'.length);manifest[file]={copy:path,sha256:createHash('sha256').update(bytes).digest('hex')};if(verify)assert.deepEqual(readFileSync(path),bytes,path);else{mkdirSync(dirname(path),{recursive:true});writeFileSync(path,bytes)}}
const get=file=>execFileSync('git',['show',`${rev}:${file}`],{encoding:'utf8',maxBuffer:12*1024*1024});
const c={window:{}};c.window.ALevelAddQuestions=(t,b)=>{if(t==='a3')c.banks=b};
for(const file of ['public/alevel/questions/a3.js','public/alevel/lesson-challenges/engine.js','public/alevel/lesson-challenges/topic3.js','public/alevel/photo-questions.js','public/alevel/take-home-data-1.js','public/alevel/exam-notes-data.js','public/alevel/exam-traps-data.js','public/alevel/vocabulary-topics-1-4.js'])vm.runInNewContext(get(file),c,{filename:file});
const html=get('public/alevel/index.html'),out=[];
for(const id of ['lungs','fish','insects','dissect']){
 const start=html.indexOf(` {id:"${id}",title:`),end=html.indexOf('\n  qs:[]},',start);assert(start>=0&&end>start,id);
 const concept=vm.runInNewContext('('+html.slice(start,end+'\n  qs:[]}'.length)+')');
 const photoQuestions=c.window.ALEVEL_PHOTO_QUESTIONS.questions.filter(q=>q[0]===`a3-${id}`).map(q=>q[1]);
 const photos=Object.fromEntries(photoQuestions.filter(q=>q.fig?.startsWith('photo:')).map(q=>{const key=q.fig.slice(6);return[key,c.window.ALEVEL_PHOTO_QUESTIONS.photos[key]]}));
 const challenge=c.window.ALevelLessonChallenges.set('a3',id) || null,vocabulary=c.window.ALevelVocabularyData.filter(e=>e.catchup===`#catchup-a3-${id}`);
 out.push(JSON.parse(JSON.stringify({id,concept,revise:c.banks[id] || [],photoQuestions,photos,challenge,takeHome:c.window.ALevelTakeHomeData[`a3-${id}`]||[],examNotes:c.window.ALevelExamNotes[`a3-${id}`]||[],examTraps:c.window.ALevelExamTraps[`a3-${id}`]||[],vocabulary})));
 assert(c.banks[id]?.length, `Missing Revise bank: ${id}`);
}
const output={status:'unchecked-source-copy-not-for-learner-display',course:'AQA A-level Biology',ocrTarget:'OCR Biology A H420 3.1.1(c,f–h)',sourceCommit:rev,lessons:out,sourceFiles:manifest};
const path=base+'exchange-batch-source.json',text=JSON.stringify(output,null,2)+'\n';if(verify)assert.equal(readFileSync(path,'utf8'),text);else{mkdirSync(base,{recursive:true});writeFileSync(path,text)}
console.log(out.map(x=>`${x.id}: ${x.revise.length} Revise, ${x.photoQuestions.length} photo, ${x.challenge?.ids.length || 0} Challenge, ${x.vocabulary.length} terms`).join('; '));
