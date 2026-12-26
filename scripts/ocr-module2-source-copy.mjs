import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';

// Record complete source material before OCR editing. Nothing here is served to
// pupils. Re-run with --verify to compare the stored copy to its pinned commit.
const base='data/ocr-biology-a/module2/';
const paths=['public/alevel/teaching-data.js','public/alevel/questions/a2.js','public/alevel/take-home-data-1.js','public/alevel/exam-notes-data.js','public/alevel/exam-traps-data.js','public/alevel/lesson-challenges/engine.js','public/alevel/lesson-challenges/topic2.js','public/alevel/photo-questions.js','public/alevel/lesson-photos.js'];
const rows=[
 {id:'membrane',family:'a2membrane',ocr:'2.1.5',figures:['fluidMosaic','beetGraph'],assets:['public/alevel/catchup-figures.js','public/alevel/catchup-membrane-fluidity.js','public/alevel/catchup-exchange-disease-figures.js','public/assets/own-photos/colorimeter-red-and-green-readings.webp']},
 {id:'diffusion',family:'a2diffusion',ocr:'2.1.5',figures:['diffGraph'],assets:['public/alevel/catchup-compact-cells.js','public/alevel/catchup-cell-reuse-figures.js']}
];
const verify=process.argv.includes('--verify');
const defaultRev=execFileSync('git',['rev-parse','origin/main'],{encoding:'utf8'}).trim();
for(const row of rows){
 const dest=base+row.id+'-source.json';
 const previous=verify?JSON.parse(readFileSync(dest,'utf8')):null;
 const rev=previous?.sourceCommit||defaultRev;
 const get=(path,encoding='utf8')=>execFileSync('git',['show',`${rev}:${path}`],{encoding,stdio:['ignore','pipe','ignore']});
 const c={window:{}};c.window.ALevelAddQuestions=(t,banks)=>{if(t==='a2')c.banks=banks};
 for(const file of paths)vm.runInNewContext(get(file),c,{filename:file});
 const html=get('public/alevel/index.html');
 const start=html.indexOf(` {id:"${row.id}",title:`),last=html.indexOf('\n  qs:[]},',start);
 assert(start>=0&&last>start,`Missing concept ${row.id}`);
 const concept=vm.runInNewContext('('+html.slice(start,last+'\n  qs:[]}'.length)+')');
 const challenge=c.window.ALevelLessonChallenges.set('a2',row.id);
 assert(challenge&&Object.keys(challenge.tasks).length,`Missing Challenge ${row.id}`);
 const photoBank=c.window.ALEVEL_PHOTO_QUESTIONS;
 const photoQuestions=photoBank.questions.filter(q=>q[0]==='a2-'+row.id).map(q=>q[1]);
 const photos=Object.fromEntries(photoQuestions.filter(q=>q.fig?.startsWith('photo:')).map(q=>{const n=q.fig.slice(6);assert(photoBank.photos[n]);return[n,photoBank.photos[n]];}));
 const family=c.window.ALevelTeachingFamilies[row.family];
 const photoNames=Object.values(family.stepPhotos||{}).flat();
 const stepPhotos=Object.fromEntries(photoNames.map(name=>{const markup=c.window.ALevelLessonPhotos.figure(name);assert(markup,`Missing lesson photo ${name}`);return[name,markup];}));
 const figures=Object.fromEntries(row.figures.map(name=>{const marker=`FIGS.${name}=function(`,s=html.indexOf(marker),e=html.indexOf('\nFIGS.',s+marker.length);assert(s>=0&&e>s,`Missing figure ${name}`);return[name,html.slice(s,e)];}));
 const attachments=Object.fromEntries(row.assets.map(path=>[path,createHash('sha256').update(get(path,null)).digest('hex')]));
 const output=JSON.parse(JSON.stringify({status:'unchecked-source-copy-not-for-learner-display',course:'AQA A-level Biology',ocrTarget:'OCR Biology A H420 '+row.ocr,sourceCommit:rev,concept,teachingFamily:family,stepPhotos,revise:c.banks[row.id],photoQuestions,photos,challenge,examNotes:c.window.ALevelExamNotes['a2-'+row.id]||[],examTraps:c.window.ALevelExamTraps['a2-'+row.id]||[],takeHome:c.window.ALevelTakeHomeData['a2-'+row.id]||[],figures,attachments}));
 if(verify)assert.deepEqual(previous,output,`${row.id} source copy differs from pinned commit`);else writeFileSync(dest,JSON.stringify(output,null,2)+'\n');
 console.log(`${row.id}: ${output.revise.length} source Revise questions, ${photoQuestions.length} photo questions, ${Object.keys(challenge.tasks).length} Challenge tasks and ${row.assets.length} visual sources ${verify?'verified':'copied'}.`);
}
