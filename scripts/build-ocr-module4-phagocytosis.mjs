import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import vm from 'node:vm';

// Build a separate hidden OCR copy. The pinned AQA source and its routes stay unchanged.
const draft=JSON.parse(readFileSync('data/ocr-biology-a/module4/phagocytosis-review.json','utf8'));
const source=JSON.parse(readFileSync('data/ocr-biology-a/module4/phagocytosis-source.json','utf8'));
assert.equal(draft.status,'working-copy-not-for-learner-display');
const root='public/ocr-biology-a/module4/phagocytosis/';
const verify=process.argv.includes('--verify');
const out={};
function replace(s,a,b){assert.equal(s.split(a).length-1,1,`Missing or ambiguous anchor: ${a}`);return s.replace(a,b)}
const family=structuredClone(draft.family);
const catchup={...draft.concept,misconception:family.misconception};
out['lesson.js']='/* Hidden OCR working copy; individual review remains open. */\nwindow.OcrCellCopy = '+JSON.stringify({family,catchup,takeHome:draft.takeHome},null,2)+';\n';
out['challenge.js']='/* Hidden OCR working copy of the original Challenge. */\nwindow.OcrCellChallenge = '+JSON.stringify({teaching:draft.challenge.teaching,tasks:draft.challenge.tasks,first:draft.challenge.ids[0]},null,2)+';\n';
let html=readFileSync('public/ocr-biology-a/cells/eukaryotic/index.html','utf8');
html=html.replaceAll('Eukaryotic cell structure','Antigens and phagocytosis').replaceAll('Explore cell structure in OCR Biology A.','Explore phagocytosis in OCR Biology A.').replaceAll('/ocr-biology-a/cells/eukaryotic/','/ocr-biology-a/module4/phagocytosis/').replaceAll('OCR Biology A trial','OCR Biology A').replaceAll('OCR A-level Biology A · Cell structure','OCR A-level Biology A · In development');
html=replace(html,'href="../trial.css"','href="/ocr-biology-a/cells/trial.css"');
html=replace(html,'</nav><div id="lesson">','</nav><p><a href="https://www.youtube.com/watch?v=GTbqp5La8ls">Watch the phagocytosis video</a></p><div id="lesson">');
html=replace(html,'src="../vocabulary.js"','src="vocabulary.js"');
html=replace(html,'src="../trial-config.js"','src="trial-config.js"');
html=replace(html,'src="../trial.js"','src="trial.js"');
// The phagocytosis copy has no OCR-evidenced exam-tips file.
html=replace(html,'<script src="exam-tips.js"></script>','');
html=replace(html,'<script src="/alevel/catchup-cell-reuse-figures.js"></script>','<script src="/alevel/catchup-cell-reuse-figures.js"></script><script src="/alevel/catchup-immunity-figures.js"></script><script src="/alevel/catchup-context-reuse.js"></script>');
html=replace(html,'<script src="lesson.js"></script>','<script src="blood-figure.js"></script><script src="lesson.js"></script>');
out['blood-figure.js']="window.OcrPhagoBloodFigure={render:function(t,id){if(id!==\"blood\")return \"\";return '<figure class=\"osm-figure\"><img src=\"/assets/catchup-photos/blood-film-neutrophil.webp\" width=\"300\" height=\"300\" alt=\"Stained blood film with a lobed purple nucleus in the central neutrophil and paler red blood cells around it.\"><figcaption>Neutrophil in a stained blood film. <a href=\"https://commons.wikimedia.org/wiki/File:Blood-neutrophil1.jpg\">Echinaceapallida</a>, <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a>; cropped, resized and converted to WebP.</figcaption></figure>';}};\n";
for(const [file,end,tag] of [['lesson-screen.css','</head>','<link rel="stylesheet" href="/ocr-biology-a/lesson-screen.css">'],['lesson-screen.js','</body>','<script src="/ocr-biology-a/lesson-screen.js"></script>']])if(!html.includes(file))html=html.replace(end,tag+end);
// Phagocytosis keeps its step-by-step screens, so it drops the question card files the cell lessons now use.
for(const tag of ['<link rel="stylesheet" href="/ocr-biology-a/lesson-checks.css">','<script src="/ocr-biology-a/lesson-checks.js"></script>','<script src="/ocr-biology-a/module4/phagocytosis/learn.js"></script>','<button type="button" class="btn" data-exam-traps>Exam traps</button>'])html=replace(html,tag,'');
out['index.html']=html;
out['trial-config.js']="window.ALevelExamSkillsConfig = {storageKey:'narajos.ocr-a.biology.module4.phagocytosis.learn.v1'};\nwindow.ALevelTeachingFamilies = {[window.OcrCellCopy.family.id]: window.OcrCellCopy.family};\n";
let trial=readFileSync('public/ocr-biology-a/cells/trial.js','utf8');
trial=replace(trial,"const concept = {a2micro:'micro', a2euk:'euk', a2prok:'prok'}[family.id];","const concept = 'phago';");
trial=replace(trial,"const slug = {a2micro:'microscopy', a2euk:'eukaryotic', a2prok:'prokaryotic'}[family.id];","const slug = 'phagocytosis';");
trial=replace(trial,"'ALevelCellReuseFigures'].map", "'ALevelCellReuseFigures','ALevelImmunityFigures','ALevelContextReuse'].map");
trial=replace(trial,"const id = {microscopy:'micro', eukaryotic:'euk', prokaryotic:'prok'}[slug];\n      location.assign('../revise/?lesson=' + slug + '#lesson-a2-' + id);","location.assign('/ocr-biology-a/module4/phagocytosis/revise/?lesson=phagocytosis#lesson-a2-phago');");
trial=trial.replaceAll('narajos.ocr-a.biology.cells.${slug}.challenge.v1.','narajos.ocr-a.biology.module4.${slug}.challenge.v1.').replaceAll('narajos.ocr-a.biology.cells.${route}.v1','narajos.ocr-a.biology.module4.phagocytosis.${route}.v1');
trial=replace(trial,'window.OcrLessonChecks.page(lesson, notes);',"window.ALevelExamSkills.mountCourseLesson(lesson, family, {revise:route==='revise'});");
trial=replace(trial,"  document.querySelector('[data-exam-traps]')?.addEventListener('click',()=>window.ALevelExamTrapPanel.open());\n",'');
out['trial.js']=trial;
const v={window:{}};vm.runInNewContext(readFileSync('data/ocr-biology-a/module4/source-code/alevel/vocabulary-topics-1-4.js','utf8'),v);
const entries=JSON.parse(JSON.stringify(v.window.ALevelVocabularyData.filter(e=>e.catchup==='#catchup-a2-phago')));assert.equal(entries.length,5);
for(const e of entries){e.catchup='/ocr-biology-a/module4/phagocytosis/';e.sources=['https://www.ocr.org.uk/Images/687834-download-a-level-specification.pdf',...e.sources.filter(url=>url.startsWith('https://openstax.org/'))]}
for(const e of [{id:'opsonin',term:'Opsonin',meaning:'A molecule that coats a pathogen and helps a phagocyte recognise and engulf it.',variants:['opsonins']},{id:'cytokine',term:'Cytokine',meaning:'A signalling molecule released by a cell; some cytokines attract or activate phagocytes.',variants:['cytokines']}])entries.push({...e,topics:[2],prerequisites:[],status:'core',support:'selective',sources:['https://www.ocr.org.uk/Images/687834-download-a-level-specification.pdf'],catchup:'/ocr-biology-a/module4/phagocytosis/'});
out['vocabulary.js']='// OCR working word help based on the pinned source.\n(function(){"use strict";if(window.ocrSlug&&window.ocrSlug!=="phagocytosis")return;const entries='+JSON.stringify(entries)+';const vocabulary=window.NarajosVocabularyEngine.create({entries,preferenceKey:"narajos.ocr-a.biology.cells.vocabulary.v1",dictionaryCards:false,catchupHref:href=>href});window.NarajosVocabulary={append:vocabulary.append};window.ALevelVocabulary=vocabulary;})();\n';
let revise=readFileSync('public/ocr-biology-a/cells/revise/index.html','utf8');
revise=revise.replaceAll('https://narajos.com/ocr-biology-a/cells/revise/','https://narajos.com/ocr-biology-a/module4/phagocytosis/revise/');
revise=replace(revise,'"model-cell":"sav"','"model-cell":"sav",phagocytosis:"phago"');
revise=replace(revise,'window.ocrReturn=window.ocrSlug==="model-cell"?','window.ocrReturn=window.ocrSlug==="phagocytosis"?"/ocr-biology-a/module4/phagocytosis/":window.ocrSlug==="model-cell"?');
revise=replace(revise,'"model-cell":"Surface area to volume (In development)"','"model-cell":"Surface area to volume (In development)",phagocytosis:"Antigens and phagocytosis (In development)"');
revise=replace(revise,'src="/ocr-biology-a/cells/revise/photos.js"','src="/ocr-biology-a/module4/phagocytosis/revise/photos.js"');
revise=replace(revise,'src="/ocr-biology-a/cells/revise/questions.js"','src="/ocr-biology-a/module4/phagocytosis/revise/questions.js"');
revise=replace(revise,'src="/ocr-biology-a/module2/model-cell-vocabulary.js"></script>','src="/ocr-biology-a/module2/model-cell-vocabulary.js"></script><script src="/ocr-biology-a/module4/phagocytosis/vocabulary.js"></script>');
revise=replace(revise,'window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a2"&&window.OcrPrototypeConcepts?.phago){DATA.a2.byId.phago.needs=[];DATA.a2.byId.phago.learnRoutes=true;}');
out['revise/index.html']=revise;
out['revise/questions.js']='window.OcrPrototypeConcepts='+JSON.stringify({phago:draft.concept})+';\nwindow.ALevelAddQuestions("a2",'+JSON.stringify({phago:draft.questions})+');\n';
out['revise/photos.js']='window.ALEVEL_PHOTO_QUESTIONS='+JSON.stringify({photos:source.photos,questions:[]})+';\n';
for(const [name,content] of Object.entries(out)){const path=root+name;if(verify)assert.equal(readFileSync(path,'utf8'),content,`${path} is stale`);else{mkdirSync(path.slice(0,path.lastIndexOf('/')),{recursive:true});writeFileSync(path,content)}}
console.log(`OCR phagocytosis working route ${verify?'verified':'built'}; further review remains open.`);
