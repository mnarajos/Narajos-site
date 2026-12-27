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
 {id:'mitosis',ocr:'2.1.6',pinned:true,figures:['mitosisFig'],assets:['public/alevel/catchup-cell-figures.js','public/assets/micrographs/hb-sister-chromatid.webp','public/assets/catchup-photos/onion-root-mitosis.webp']},
 {id:'mitindex',family:'a2mitindex',pilot:'public/alevel/mitosis-pilot.js',ocr:'2.1.6',pinned:true,figures:[],assets:['public/alevel/root-tip-mitosis/index.html','public/alevel/catchup-figures.js','public/alevel/catchup-cell-figures.js','public/assets/micrographs/hb-root-field.webp','public/assets/catchup-photos/onion-root-mitosis.webp','public/assets/sim-help.js','public/assets/sim-help.css']},
 {id:'phago',family:'a2phago',ocr:'2.1.5 (bulk transport supporting example)',figures:[],assets:['public/alevel/catchup-cell-reuse-figures.js','public/alevel/catchup-context-reuse.js','public/alevel/catchup-immunity-figures.js','public/assets/catchup-photos/phagocytosis-tem.webp']},
 {id:'membrane',family:'a2membrane',ocr:'2.1.5',figures:['fluidMosaic','beetGraph'],assets:['public/alevel/catchup-figures.js','public/alevel/catchup-membrane-fluidity.js','public/alevel/catchup-exchange-disease-figures.js','public/assets/own-photos/colorimeter-red-and-green-readings.webp']},
 {id:'diffusion',family:'a2diffusion',ocr:'2.1.5',figures:['diffGraph'],assets:['public/alevel/catchup-compact-cells.js','public/alevel/catchup-cell-reuse-figures.js']},
 {id:'active',family:'a2active',passage:'pass2',ocr:'2.1.5',figures:[],assets:['public/alevel/catchup-guided-figures.js','public/assets/micrographs/ileum-villi-and-microvilli.webp']},
 {id:'osmosis',pilot:'public/alevel/osmosis-theory-pilot.js',ocr:'2.1.5',figures:['wpConcentrationGraph','wpGraph'],assets:['public/alevel/catchup-guided-figures.js','public/alevel/lesson-animations.js','public/assets/lesson-animation.js']}
];
const verify=process.argv.includes('--verify');
const defaultRev=execFileSync('git',['rev-parse','origin/main'],{encoding:'utf8'}).trim();
const onlyIndex=process.argv.indexOf('--only');
const only=onlyIndex>=0?process.argv[onlyIndex+1]:null;
if(only&&!rows.some(row=>row.id===only))throw Error('Unknown source row '+only);
for(const row of rows.filter(row=>!only||row.id===only)){
 const dest=base+row.id+'-source.json';
 const previous=verify?JSON.parse(readFileSync(dest,'utf8')):null;
 const rev=previous?.sourceCommit||((row.id==='phago'||row.pinned)?JSON.parse(readFileSync(base+'active-source.json','utf8')).sourceCommit:defaultRev);
 const get=(path,encoding='utf8')=>execFileSync('git',['show',`${rev}:${path}`],{encoding,stdio:['ignore','pipe','ignore']});
 const c={window:{}};c.window.ALevelAddQuestions=(t,banks)=>{if(t==='a2')c.banks=banks};
 for(const file of paths)vm.runInNewContext(get(file),c,{filename:file});
 const html=get('public/alevel/index.html');
 const start=html.indexOf(` {id:"${row.id}",title:`),last=html.indexOf('\n  qs:[]},',start);
 assert(start>=0&&last>start,`Missing concept ${row.id}`);
 const concept=vm.runInNewContext('('+html.slice(start,last+'\n  qs:[]}'.length)+')');
 const sourceConcept=id=>{const p=html.indexOf(` {id:"${id}",title:`),end=html.indexOf('\n  qs:[]},',p);assert(p>=0&&end>p,`Missing related concept ${id}`);return vm.runInNewContext('('+html.slice(p,end+'\n  qs:[]}'.length)+')');};
 let challenge=c.window.ALevelLessonChallenges.set('a2',row.id),pilotSource=null;
 if(row.passage){const concept=sourceConcept(row.passage),questions=c.banks[row.passage];assert(questions?.length,'Missing linked Challenge passage questions');challenge={type:'linked-passage',concept,questions,takeHome:c.window.ALevelTakeHomeData['a2-'+row.passage]||[]};}
 if(row.pilot){
  if(row.id==='mitindex')vm.runInNewContext(get('public/alevel/catchup-figures.js'),c);
  vm.runInNewContext(get('public/alevel/catchup-guided-figures.js'),c);
  let config; c.window.NarajosLearningPilot={create(value){config=value;return {};}};
  pilotSource=get(row.pilot);vm.runInNewContext(pilotSource,c);
  assert(config?.tasks&&config.routeInfo?.learn&&config.routeInfo?.revise&&config.routeInfo?.challenge,'Missing original Learn/Revise/Challenge pilot');
  challenge={...config,targetedTeaching:config.targetedTeaching(),pilotSource};
 }
 assert(challenge&&(challenge.questions?.length||Object.keys(challenge.tasks||{}).length),`Missing activities for ${row.id}`);
 const photoBank=c.window.ALEVEL_PHOTO_QUESTIONS;
 const photoQuestions=photoBank.questions.filter(q=>q[0]==='a2-'+row.id).map(q=>q[1]);
 const photos=Object.fromEntries(photoQuestions.filter(q=>q.fig?.startsWith('photo:')).map(q=>{const n=q.fig.slice(6);assert(photoBank.photos[n]);return[n,photoBank.photos[n]];}));
 const family=row.family?c.window.ALevelTeachingFamilies[row.family]:null;
 const photoNames=Object.values(family?.stepPhotos||{}).flat();
 const stepPhotos=Object.fromEntries(photoNames.map(name=>{const markup=c.window.ALevelLessonPhotos.figure(name);assert(markup,`Missing lesson photo ${name}`);return[name,markup];}));
 const figures=Object.fromEntries(row.figures.map(name=>{const marker=`FIGS.${name}=function(`,s=html.indexOf(marker),nextFigure=html.indexOf('\nFIGS.',s+marker.length),nextHelper=html.indexOf('\nfunction keepRanges(',s+marker.length),e=nextFigure<0?nextHelper:nextHelper<0?nextFigure:Math.min(nextFigure,nextHelper);assert(s>=0&&e>s,`Missing figure ${name}`);return[name,html.slice(s,e)];}));
 const attachments=Object.fromEntries(row.assets.map(path=>[path,createHash('sha256').update(get(path,null)).digest('hex')]));
 const output=JSON.parse(JSON.stringify({status:'unchecked-source-copy-not-for-learner-display',course:'AQA A-level Biology',ocrTarget:'OCR Biology A H420 '+row.ocr,sourceCommit:rev,concept,teachingFamily:family,stepPhotos,revise:c.banks[row.id],photoQuestions,photos,challenge,examNotes:c.window.ALevelExamNotes['a2-'+row.id]||[],examTraps:c.window.ALevelExamTraps['a2-'+row.id]||[],takeHome:c.window.ALevelTakeHomeData['a2-'+row.id]||[],figures,attachments}));
 if(verify)assert.deepEqual(previous,output,`${row.id} source copy differs from pinned commit`);else writeFileSync(dest,JSON.stringify(output,null,2)+'\n');
 console.log(`${row.id}: ${output.revise.length} source Revise questions, ${photoQuestions.length} photo questions, ${challenge.questions?.length||Object.keys(challenge.tasks).length} ${row.passage?'linked passage questions':row.pilot?'pilot tasks':'Challenge tasks'} and ${row.assets.length} visual sources ${verify?'verified':'copied'}.`);
}
