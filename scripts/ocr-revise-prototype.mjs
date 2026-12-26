// Local proof only: generate a standalone OCR-labelled copy of the existing
// AQA page so the unmodified question engine can be tested in isolation.
import fs from 'node:fs';
import vm from 'node:vm';

// Experimental test fixture only: this does not create files under public/.
export function buildOcrRevisePrototype(){
const files=[['micro','microscopy'],['euk','eukaryotic'],['prok','prokaryotic']];
let copies={},banks={},photos={};
for(const [id,slug] of files){let c={window:{}};vm.runInNewContext(fs.readFileSync(`public/ocr-biology-a/cells/${slug}/lesson.js`,'utf8'),c);copies[id]=c.window.OcrCellCopy.catchup;let review=JSON.parse(fs.readFileSync(`data/ocr-biology-a/cells/${slug}-revise-review.json`));banks[id]=review.items.map(x=>x.question);let source=JSON.parse(fs.readFileSync(`data/ocr-biology-a/cells/${slug}-source.json`));Object.assign(photos,source.photos||{});}
const questions='window.OcrPrototypeConcepts='+JSON.stringify(copies)+';\nwindow.ALevelAddQuestions("a2",'+JSON.stringify(banks)+' );\n';
const photoScript='window.ALEVEL_PHOTO_QUESTIONS='+JSON.stringify({photos,questions:[]})+';\n';
let s=fs.readFileSync('public/alevel/index.html','utf8');
function replace(a,b){if(!s.includes(a))throw Error('Missing source anchor: '+a);s=s.replace(a,b);}
replace('<head>','<head><meta name="robots" content="noindex,nofollow"><script>const ocrNames={microscopy:"micro",eukaryotic:"euk",prokaryotic:"prok"};window.ocrSlug=new URLSearchParams(location.search).get("lesson")||"microscopy";window.ocrId=ocrNames[window.ocrSlug]||"micro";if(!location.hash)history.replaceState(null,"","#lesson-a2-"+window.ocrId);</script><style>body>.top,body>footer,.skip{display:none!important}.ocr-prototype-head{padding:1rem;max-width:60rem;margin:auto}.ocr-prototype-head a{color:inherit}.ocr-prototype-head p{margin:.5rem 0;font-weight:700}</style>');
replace('<body class="course-alevel" data-skin-dark>','<body class="course-alevel" data-skin-dark><header class="ocr-prototype-head"><a id="ocr-back" href="../cells/microscopy/">← Back to the OCR lesson</a><p>OCR Biology A · Revise · In development</p></header><script>document.getElementById("ocr-back").href="../cells/"+window.ocrSlug+"/";</script>');
for(const [a,b] of [['keystone-aqa-alevel-biology-v1','narajos-ocr-prototype-v1'],['keystone-aqa-alevel-paused-lessons-v1','narajos-ocr-prototype-paused-v1'],['keystone-aqa-alevel-paused-activities-v1','narajos-ocr-prototype-activities-v1'],['src="/alevel/questions/a2.js"','src="/ocr-biology-a/engine-prototype/questions.js"'],['src="/alevel/photo-questions.js"','src="/ocr-biology-a/engine-prototype/photos.js"']])replace(a,b);
replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a2"&&window.OcrPrototypeConcepts){Object.keys(window.OcrPrototypeConcepts).forEach(function(id){var c=DATA.a2.byId[id],copy=window.OcrPrototypeConcepts[id];c.key=copy.key;c.gate=copy.gate;});}');
replace('function subtopicHasRoutes(t,c){','function subtopicHasRoutes(t,c){if(window.ocrId)return false;');
replace('teachLink.href="#catchup-"+L.t+"-"+L.c.id;', 'teachLink.href=window.ocrId?"../cells/"+window.ocrSlug+"/":"#catchup-"+L.t+"-"+L.c.id;');
replace('window.ALevelVocabulary?.setAssessment(f,{completed:true});','if(!window.ocrId)window.ALevelVocabulary?.setAssessment(f,{completed:true});');
replace('function reteachTarget(q){','function reteachTarget(q){if(window.ocrId)return {href:"../cells/"+window.ocrSlug+"/",label:"Reteach"};');
replace('function route(focus){','function route(focus){\n if(window.ocrId&&!new RegExp("^#lesson-a2-"+window.ocrId+"(?:\\\\?.*)?$").test(location.hash))history.replaceState(null,"","#lesson-a2-"+window.ocrId);');
replace('function finish(){','function finish(){\n if(window.ocrId){releaseNestedPractice(L);NarajosAssessment.finishWrittenDrafts();L.fin=true;clearPaused(L.t,L.c);var result=NarajosAssessment.lessonEvidence(L),pct=result.percent,b=S.best[bkey(L.t,L.c)]||(S.best[bkey(L.t,L.c)]={});if(result.checked)b[L.tier]=Math.max(b[L.tier]||0,pct);save();render("<h1>Lesson complete</h1><p>"+(result.checked?result.independent+" of "+result.checked+" correct without help.":"Written self-review complete.")+"</p><p><a href=\\\"../cells/"+window.ocrSlug+"/\\\">Return to the OCR lesson</a></p>");return;}');
replace('main.innerHTML=h;wirePilotChecks(main);','main.innerHTML=h;if(window.ocrId){var ex=main.querySelector("a.exit");if(ex)ex.href="../cells/"+window.ocrSlug+"/";}wirePilotChecks(main);');
replace('window.ALevelVocabulary.mount(main);','if(!window.ocrId)window.ALevelVocabulary.mount(main);');
replace('function questionWordHelp(form){','function questionWordHelp(form){if(window.ocrId)return;');
return {html:s,questions,photoScript};
}
