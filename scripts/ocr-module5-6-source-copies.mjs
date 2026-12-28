import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname} from 'node:path';
import vm from 'node:vm';

// Pin full AQA lessons and dependencies before OCR adaptation. These are not
// learner-facing copies and are not evidence of a completed OCR review.
const rev='82212994d70af6dc5670a586a6bbc0592d5ba896',verify=process.argv.includes('--verify');
const common=['public/alevel/index.html','public/alevel/lesson-hub.js','public/alevel/teaching-data.js','public/alevel/exam-skills.js','public/alevel/lesson-challenges/engine.js','public/alevel/photo-questions.js','public/alevel/lesson-photos.js','public/alevel/take-home-data-1.js','public/alevel/exam-notes-data.js','public/alevel/exam-traps-data.js','public/alevel/vocabulary-topics-5-8.js','public/assets/vocabulary-school-data.js','public/assets/vocabulary-courses.js','public/alevel/catchup-figures.js','public/alevel/catchup-response-figures.js','public/alevel/catchup-farming-figures.js','public/alevel/catchup-homeostasis-purpose.js','public/alevel/catchup-enzyme-denaturation.js','public/alevel/catchup-practicals-figures.js','public/alevel/catchup-metabolism-practicals.js','public/alevel/catchup-regulation-figures.js','public/alevel/catchup-response-recap-figures.js'];
const lessons=[{module:'module5',topic:'a6',id:'homeo',target:'OCR H420 5.1.1(c)',image:'public/assets/own-photos/ear-thermometer-screen.webp'},{module:'module6',topic:'a5',id:'biomass',target:'OCR H420 6.3.1(b)',image:'public/assets/own-photos/yogurt-pot-nutrition-label.webp'}];
for(const lesson of lessons){
 const base=`data/ocr-biology-a/${lesson.module}/`,files=[...common,`public/alevel/questions/${lesson.topic}.js`,`public/alevel/lesson-challenges/topic${lesson.topic.slice(1)}.js`,lesson.image],manifest={};
 for(const file of files){const bytes=execFileSync('git',['show',`${rev}:${file}`],{maxBuffer:10*1024*1024}),path=base+'source-code/'+file.slice('public/'.length);manifest[file]={copy:path,sha256:createHash('sha256').update(bytes).digest('hex')};if(verify)assert.deepEqual(readFileSync(path),bytes,`${path} differs`);else{mkdirSync(dirname(path),{recursive:true});writeFileSync(path,bytes)}}
 const get=file=>execFileSync('git',['show',`${rev}:${file}`],{encoding:'utf8',maxBuffer:10*1024*1024});
 const c={window:{}};c.window.ALevelAddQuestions=(topic,banks)=>{if(topic===lesson.topic)c.banks=banks};
 for(const file of [`public/alevel/questions/${lesson.topic}.js`,'public/alevel/lesson-challenges/engine.js',`public/alevel/lesson-challenges/topic${lesson.topic.slice(1)}.js`,'public/alevel/photo-questions.js','public/alevel/take-home-data-1.js','public/alevel/exam-notes-data.js','public/alevel/exam-traps-data.js','public/alevel/vocabulary-topics-5-8.js'])vm.runInNewContext(get(file),c,{filename:file});
 const html=get('public/alevel/index.html'),start=html.indexOf(` {id:"${lesson.id}",title:`),end=html.indexOf('\n  qs:[]},',start);assert(start>=0&&end>start,lesson.id);
 const concept=vm.runInNewContext('('+html.slice(start,end+'\n  qs:[]}'.length)+')');
 const photoQuestions=c.window.ALEVEL_PHOTO_QUESTIONS.questions.filter(q=>q[0]===`${lesson.topic}-${lesson.id}`).map(q=>q[1]);
 const photos=Object.fromEntries(photoQuestions.filter(q=>q.fig?.startsWith('photo:')).map(q=>{const id=q.fig.slice(6),photo=c.window.ALEVEL_PHOTO_QUESTIONS.photos[id];assert(photo);assert.equal('public'+photo.src,lesson.image);return[id,photo]}));
 const challenge=c.window.ALevelLessonChallenges.set(lesson.topic,lesson.id),vocabulary=c.window.ALevelVocabularyData.filter(e=>e.catchup===`#catchup-${lesson.topic}-${lesson.id}`);
 const output=JSON.parse(JSON.stringify({status:'unchecked-source-copy-not-for-learner-display',course:'AQA A-level Biology',ocrTarget:lesson.target,sourceCommit:rev,concept,revise:c.banks[lesson.id],photoQuestions,photos,challenge,takeHome:c.window.ALevelTakeHomeData[`${lesson.topic}-${lesson.id}`]||[],examNotes:c.window.ALevelExamNotes[`${lesson.topic}-${lesson.id}`]||[],examTraps:c.window.ALevelExamTraps[`${lesson.topic}-${lesson.id}`]||[],vocabulary,sourceFiles:manifest}));
 assert(output.revise.length&&output.photoQuestions.length&&output.challenge.ids.length&&output.takeHome.length);
 const path=base+lesson.id+'-source.json',content=JSON.stringify(output,null,2)+'\n';if(verify)assert.equal(readFileSync(path,'utf8'),content,`${path} differs`);else{mkdirSync(base,{recursive:true});writeFileSync(path,content)}
 console.log(`${lesson.id}: ${output.revise.length} source questions, ${photoQuestions.length} photo question, ${challenge.ids.length} Challenge tasks ${verify?'verified':'copied'}.`);
}
