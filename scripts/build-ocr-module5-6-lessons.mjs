import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import vm from 'node:vm';
const verify=process.argv.includes('--verify');
const configs=[{module:'module5',slug:'homeostasis',id:'homeo',topic:'a6',title:'Principles of homeostasis',description:'Explore homeostasis in OCR Biology A.',group:'Communication and homeostasis'}, {module:'module6',slug:'biomass',id:'biomass',topic:'a5',title:'Biomass and its energy',description:'Explore biomass in OCR Biology A.',group:'Ecosystems'}];
function replace(s,a,b){assert.equal(s.split(a).length-1,1,`Missing or ambiguous anchor: ${a}`);return s.replace(a,b)}
for(const cfg of configs){
 const source=JSON.parse(readFileSync(`data/ocr-biology-a/${cfg.module}/${cfg.id}-source.json`)),j=JSON.parse(readFileSync(`data/ocr-biology-a/${cfg.module}/${cfg.id}-review.json`));assert.equal(j.status,'working-copy-not-for-learner-display');
 const path=`/ocr-biology-a/${cfg.module}/${cfg.slug}/`,root='public'+path,out={};
 out['lesson.js']='/* Hidden OCR working copy; further review remains open. */\nwindow.OcrLessonCopy = '+JSON.stringify({concept:j.concept,takeHome:j.takeHome,challenge:j.challenge},null,2)+';\n';
 let html=readFileSync('public/ocr-biology-a/module2/monomers/index.html','utf8').replaceAll('Explore biological monomers and polymers in OCR Biology A.',cfg.description).replaceAll('Monomers, polymers and reactions',cfg.title).replaceAll('/ocr-biology-a/module2/monomers/',path).replaceAll('OCR A-level Biology A · Biological molecules',`OCR A-level Biology A · ${cfg.group}`);
 // The monomers page's own Learn files are not part of the shared shell.
 html=['<link rel="stylesheet" href="/ocr-biology-a/lesson-checks.css">','<script src="/ocr-biology-a/lesson-checks.js"></script>','<script src="learn.js"></script>'].reduce((s,tag)=>replace(s,tag,''),html);
 html=replace(html,'/ocr-biology-a/module2/monomers-vocabulary.js',path+'vocabulary.js');
 const addFigures=['catchup-response-figures.js','catchup-farming-figures.js','catchup-enzyme-denaturation.js','catchup-homeostasis-purpose.js','catchup-practicals-figures.js','catchup-metabolism-practicals.js','catchup-regulation-figures.js','catchup-response-recap-figures.js'].map(name=>`<script src="/alevel/${name}"></script>`).join('');
 html=replace(html,'<script src="/alevel/catchup-figures.js"></script>','<script src="/alevel/catchup-figures.js"></script>'+addFigures);
 if(!source.examTraps.length){html=replace(html,'<button type="button" class="btn" data-exam-traps>Exam traps · In development</button>','');html=replace(html,'<script src="exam-tips.js"></script><script src="/assets/exam-traps.js"></script>','');}
 for(const [file,end,tag] of [['lesson-screen.css','</head>','<link rel="stylesheet" href="/ocr-biology-a/lesson-screen.css">'],['lesson-screen.js','</body>','<script src="/ocr-biology-a/lesson-screen.js"></script>']])if(!html.includes(file))html=replace(html,end,tag+end);
 out['index.html']=html;
 let trial=readFileSync('public/ocr-biology-a/module2/monomers/trial.js','utf8').replaceAll('OcrMonomersCopy','OcrLessonCopy').replaceAll('monomers',cfg.slug).replaceAll('monopoly',cfg.id).replaceAll("'a1'",`'${cfg.topic}'`).replaceAll('#lesson-a1-'+cfg.id,`#lesson-${cfg.topic}-${cfg.id}`).replaceAll('module2.'+cfg.slug,`${cfg.module}.${cfg.slug}`);
 trial=replace(trial,"else{window.OcrLessonChecks.page(host,notes);}","else{const clone=notes.cloneNode(true);clone.removeAttribute('id');clone.setAttribute('aria-label','Key ideas');host.append(clone);const why=document.createElement('p');why.textContent='Why it matters: '+concept.gate;host.append(why);}");
 trial=replace(trial,'/ocr-biology-a/cells/revise/?lesson='+cfg.slug+'#lesson-'+cfg.topic+'-'+cfg.id,path+'revise/?lesson='+cfg.slug+'#lesson-'+cfg.topic+'-'+cfg.id);
 const old=`(window.ALevelCatchupFigures?.render('${cfg.topic}','${cfg.id}',i/2)||'')+(window.ALevelBiomoleculeExtraFigures?.render('${cfg.topic}','${cfg.id}',i/2)||'')`;
 const names=['ALevelCatchupFigures','ALevelBiomoleculeExtraFigures','ALevelResponseFigures','ALevelFarmingFigures','ALevelHomeostasisPurpose','ALevelPracticalsFigures','ALevelMetabolismPracticals','ALevelRegulationFigures'];
 trial=replace(trial,old,`[${names.map(n=>`'${n}'`).join(',')}].map(name=>window[name]?.render('${cfg.topic}','${cfg.id}',i/2)||'').join('')`);
 if(!source.examTraps.length)trial=replace(trial,"document.querySelector('[data-exam-traps]').addEventListener('click',()=>window.ALevelExamTrapPanel.open());",'');
 out['trial.js']=trial;
 const entries=structuredClone(j.vocabulary);for(const e of entries){e.catchup=path;e.sources=['https://www.ocr.org.uk/Images/687834-download-a-level-specification.pdf',...(e.sources||[]).filter(url=>url.startsWith('https://openstax.org/'))]}
 out['vocabulary.js']='// OCR working word help based on the pinned AQA source.\n(function(){"use strict";if(window.ocrSlug&&window.ocrSlug!=='+JSON.stringify(cfg.slug)+')return;const entries='+JSON.stringify(entries)+';const vocabulary=window.NarajosVocabularyEngine.create({entries,preferenceKey:"narajos.ocr-a.biology.cells.vocabulary.v1",dictionaryCards:false,catchupHref:href=>href});window.NarajosVocabulary={append:vocabulary.append};window.ALevelVocabulary=vocabulary;})();\n';
 const traps=cfg.id==='biomass'?[{
  exam:'How can a student estimate a change in plant biomass over time?',marks:1,
  ask:'Choose the most suitable measurement.',
  opts:['Measure the wet mass once','Measure dry mass at different times','Count only the leaves once','Measure the volume of water in the soil'],a:1,
  fb:['One wet-mass measurement does not show how biomass changes over time.',null,'One leaf count does not measure biomass over time.','Soil water volume is not plant biomass.'],
  hint:'Which measurement removes variation in water content, and when must it be taken?',
  why:'Measuring dry mass at different times allows the change in biomass to be estimated.',
  write:'Measure the dry mass of plant samples at different times.',
  from:'Original practice informed by OCR H420/02 October 2021 Q17(a)(ii), which credits measuring changes in dry mass over time. https://www.ocr.org.uk/Images/667267-mark-scheme-biological-diversity.pdf'
 }]:[];
 out['exam-tips.js']='/* Original OCR-evidenced practice, where available. */\nwindow.OcrExamTrapKey='+JSON.stringify(cfg.module+'-'+cfg.slug)+';window.OcrExamTraps={['+JSON.stringify(cfg.module+'-'+cfg.slug)+']:'+JSON.stringify(traps)+'};\n';
 let revise=readFileSync('public/ocr-biology-a/cells/revise/index.html','utf8');
 revise=revise.replaceAll('https://narajos.com/ocr-biology-a/cells/revise/','https://narajos.com'+path+'revise/');
 revise=replace(revise,'"model-cell":"sav"','"model-cell":"sav",'+JSON.stringify(cfg.slug)+':'+JSON.stringify(cfg.id));
 revise=replace(revise,'window.ocrReturn=window.ocrSlug==="model-cell"?',`window.ocrReturn=window.ocrSlug===${JSON.stringify(cfg.slug)}?${JSON.stringify(path)}:window.ocrSlug==="model-cell"?`);
 revise=replace(revise,'window.ocrTopic=window.ocrSlug==="model-cell"?',`window.ocrTopic=window.ocrSlug===${JSON.stringify(cfg.slug)}?${JSON.stringify(cfg.topic)}:window.ocrSlug==="model-cell"?`);
 revise=replace(revise,'"model-cell":"Surface area to volume (In development)"','"model-cell":"Surface area to volume (In development)",'+JSON.stringify(cfg.slug)+':'+JSON.stringify(cfg.title+' (In development)'));
 revise=replace(revise,'src="/ocr-biology-a/cells/revise/photos.js"',`src="${path}revise/photos.js"`);
 revise=replace(revise,'src="/ocr-biology-a/cells/revise/questions.js"',`src="${path}revise/questions.js"`);
 revise=replace(revise,'src="/ocr-biology-a/module2/model-cell-vocabulary.js"></script>',`src="/ocr-biology-a/module2/model-cell-vocabulary.js"></script><script src="${path}vocabulary.js"></script>`);
 if(cfg.topic==='a6')revise=replace(revise,'data-for="a1 a2 a3 a4 a5 a8" src="'+path+'revise/questions.js"','data-for="a1 a2 a3 a4 a5 a6 a8" src="'+path+'revise/questions.js"');
 revise=replace(revise,'window.ALevelAddQuestions=function(t,sets){',`window.ALevelAddQuestions=function(t,sets){\n if(t===${JSON.stringify(cfg.topic)}&&window.OcrExtraConcept){var x=DATA[t].byId[${JSON.stringify(cfg.id)}],v=window.OcrExtraConcept;x.key=v.key;x.gate=v.gate;x.title=v.title;x.spec=v.spec;x.needs=[];x.learnRoutes=true;}`);
 out['revise/index.html']=revise;
 out['revise/questions.js']='window.OcrPrototypeConcepts={};\nwindow.OcrExtraConcept='+JSON.stringify(j.concept)+';\nwindow.ALevelAddQuestions('+JSON.stringify(cfg.topic)+','+JSON.stringify({[cfg.id]:j.questions})+');\n';
 out['revise/photos.js']='window.ALEVEL_PHOTO_QUESTIONS='+JSON.stringify({photos:source.photos,questions:[]})+';\n';
 for(const [name,content] of Object.entries(out)){const file=root+name;if(verify)assert.equal(readFileSync(file,'utf8'),content,`${file} is stale`);else{mkdirSync(file.slice(0,file.lastIndexOf('/')),{recursive:true});writeFileSync(file,content)}}
 console.log(`${cfg.slug}: hidden copied OCR working route ${verify?'verified':'built'}; further review remains open.`);
}
