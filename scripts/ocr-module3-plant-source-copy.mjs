import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname} from 'node:path';
import vm from 'node:vm';
// Preserve the complete AQA source and attachments before any OCR adaptation.
const rev='af876f5329a4b7f8dee4dd905a55a3de537b82e4',verify=process.argv.includes('--verify');
const files=[
 'public/alevel/index.html','public/alevel/teaching-data.js','public/alevel/questions/a3.js',
 'public/alevel/lesson-challenges/engine.js','public/alevel/lesson-challenges/topic3.js',
 'public/alevel/photo-questions.js','public/alevel/lesson-photos.js','public/alevel/vocabulary-topics-1-4.js',
 'public/alevel/take-home-data-1.js','public/alevel/exam-notes-data.js','public/alevel/exam-traps-data.js','public/alevel/lesson-hub.js',
 'public/alevel/catchup-figures.js','public/alevel/catchup-exchange-figures.js','public/alevel/catchup-exchange-extra-figures.js',
 'public/alevel/catchup-transport-figures.js','public/alevel/catchup-xylem-water-potential.js','public/alevel/catchup-phloem-loading.js',
 'public/alevel/catchup-phloem-tracer.js','public/alevel/catchup-transpiration-air.js','public/alevel/learning-pilot.js',
 'public/alevel/plant-transport/plant-transport.js','public/alevel/plant-transport/plant-transport.css','public/alevel/plant-transport/questions.json',
 'public/alevel/plant-transport/root-pathways.svg','public/alevel/plant-transport/transport-tissues.svg',
 'public/alevel/independent-practice/plant-transport-evidence/index.html','public/alevel/independent-practice/plant-transport-evidence/marking.js',
 'public/assets/practice-diagrams/phloem.svg','public/assets/own-photos/xylem-cells-thick-red-walls.webp',
 'public/assets/own-photos/potometer-set-up-with-ruler.webp','public/assets/own-photos/potometer-with-leafy-shoot.webp',
 'public/assets/independent-practice.js','public/assets/independent-practice.css'
];
const get=file=>execFileSync('git',['show',`${rev}:${file}`],{encoding:'utf8',maxBuffer:20*1024*1024});
const c={window:{}};c.window.ALevelAddQuestions=(t,b)=>{if(t==='a3')c.banks=b};
for(const file of ['public/alevel/questions/a3.js','public/alevel/lesson-challenges/engine.js','public/alevel/lesson-challenges/topic3.js','public/alevel/photo-questions.js','public/alevel/take-home-data-1.js','public/alevel/exam-notes-data.js','public/alevel/exam-traps-data.js','public/alevel/vocabulary-topics-1-4.js'])vm.runInNewContext(get(file),c,{filename:file});
const pc={window:{ALevelLessonChallenges:c.window.ALevelLessonChallenges}};vm.runInNewContext(get('public/alevel/plant-transport/plant-transport.js'),pc,{filename:'plant-transport.js'});
const plantSets=pc.window.PlantTransportPilot.lessonSets,html=get('public/alevel/index.html'),out=[];
for(const id of ['xylem','phloem','leafgas']){
 const start=html.indexOf(` {id:"${id}",`),end=html.indexOf('\n  qs:[]},',start);assert(start>=0&&end>start,id);
 const concept=vm.runInNewContext('('+html.slice(start,end+'\n  qs:[]}'.length)+')');
 const photoQuestions=c.window.ALEVEL_PHOTO_QUESTIONS.questions.filter(q=>q[0]===`a3-${id}`).map(q=>q[1]);
 const photos=Object.fromEntries(photoQuestions.filter(q=>q.fig?.startsWith('photo:')).map(q=>{const key=q.fig.slice(6);return[key,c.window.ALEVEL_PHOTO_QUESTIONS.photos[key]]}));
 for(const photo of Object.values(photos)){if(photo.src?.startsWith('/'))files.push('public'+photo.src);}
 const tasks=plantSets[id];const challenge=tasks?{tasks,ids:Object.keys(tasks)}:c.window.ALevelLessonChallenges.set('a3',id);
 assert(c.banks[id]?.length,`Missing Revise: ${id}`);assert(challenge?.ids.length,`Missing Challenge: ${id}`);
 const vocabulary=c.window.ALevelVocabularyData.filter(e=>e.catchup===`#catchup-a3-${id}`);
 out.push(JSON.parse(JSON.stringify({id,concept,revise:c.banks[id],photoQuestions,photos,challenge,takeHome:c.window.ALevelTakeHomeData[`a3-${id}`]||[],examNotes:c.window.ALevelExamNotes[`a3-${id}`]||[],examTraps:c.window.ALevelExamTraps[`a3-${id}`]||[],vocabulary})));
}
const base='data/ocr-biology-a/module3/',manifest={};
for(const file of [...new Set(files)]){
 const bytes=execFileSync('git',['show',`${rev}:${file}`],{maxBuffer:20*1024*1024}),path=base+'source-code/'+file.slice('public/'.length);
 manifest[file]={copy:path,sha256:createHash('sha256').update(bytes).digest('hex')};
 if(verify)assert.deepEqual(readFileSync(path),bytes,path);else{mkdirSync(dirname(path),{recursive:true});writeFileSync(path,bytes)}
}
const output={status:'unchecked-source-copy-not-for-learner-display',course:'AQA A-level Biology',ocrTarget:'OCR Biology A H420 3.1.3(a–f)',sourceCommit:rev,lessons:out,plantQuestionBank:JSON.parse(get('public/alevel/plant-transport/questions.json')),sourceFiles:manifest};
const path=base+'plant-transport-source.json',text=JSON.stringify(output,null,2)+'\n';if(verify)assert.equal(readFileSync(path,'utf8'),text);else{mkdirSync(base,{recursive:true});writeFileSync(path,text)}
console.log(out.map(x=>`${x.id}: ${x.revise.length} Revise, ${x.photoQuestions.length} photo, ${x.challenge.ids.length} Challenge, ${x.vocabulary.length} terms`).join('; '));
