// Local proof only: generate a standalone OCR-labelled copy of the existing
// AQA page so the unmodified question engine can be tested in isolation.
import fs from 'node:fs';
import vm from 'node:vm';

// The default fixture includes unchecked questions and is test-only. The
// generated cells route opts in to reviewed material only.
export function buildOcrRevisePrototype({cellsReviewed=false,includeMembrane=false,includeDiffusion=false,includeActive=false,includeOsmosis=false,includeMonomers=false,includeSugars=false,includePolysaccharides=false,includeLipids=false,includeNucleic=false,includeAtp=false,includeTests=false,includeMitosis=false,includeMitindex=false,includeMeiosis=false,includeMeiosisVariation=false,includeProteins=false,includeEnzymes=false,includeEnzymeFactors=false,includeWater=false,includeReplication=false,includeGeneExpression=false,includeStemCells=false,includeSpecialised=false,includeChromatography=false,includeModelCell=false}={}){
const files=cellsReviewed?[['micro','microscopy'],['euk','eukaryotic'],['prok','prokaryotic']]:[['micro','microscopy'],['euk','eukaryotic'],['prok','prokaryotic']];
let copies={},banks={},photos={};
for(const [id,slug] of files){let c={window:{}};vm.runInNewContext(fs.readFileSync(`public/ocr-biology-a/cells/${slug}/lesson.js`,'utf8'),c);copies[id]=c.window.OcrCellCopy.catchup;let review=JSON.parse(fs.readFileSync(`data/ocr-biology-a/cells/${slug}-revise-review.json`));if(cellsReviewed&&review.items.some(x=>x.status!=='science-and-scope-reviewed'))throw Error(slug+' review contains an unconfirmed question');banks[id]=review.items.map(x=>x.question);let source=JSON.parse(fs.readFileSync(`data/ocr-biology-a/cells/${slug}-source.json`));Object.assign(photos,source.photos||{});}
if(includeMembrane){
 if(!cellsReviewed)throw Error('Membrane bank requires the reviewed cells shell');
 const review=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/membrane-review.json'));
 if(review.status!=='science-and-scope-reviewed-not-for-learner-display')throw Error('Membrane review is not complete');
 const source=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/membrane-source.json'));
 copies.membrane={key:review.concept.key,gate:review.concept.gate,misconception:review.family.misconception,title:review.concept.title,spec:review.concept.spec};
 banks.membrane=review.questions;Object.assign(photos,source.photos||{});
}
if(includeDiffusion){
 if(!includeMembrane)throw Error('Diffusion requires the shared Module 2 shell');
 const review=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/diffusion-review.json'));
 if(review.status!=='working-copy-not-for-learner-display')throw Error('Diffusion working review status changed; reassess publication gate');
 if(review.questionEvidence.length!==review.questions.length || review.questionEvidence.some(x=>x.status!=='scope-checked-scientific-review-in-progress'))throw Error('Diffusion working bank requires a recorded scope check for each question');
 copies.diffusion={key:review.concept.key,gate:review.concept.gate,misconception:review.family.misconception,title:review.concept.title,spec:review.concept.spec};
 banks.diffusion=review.questions;
}
if(includeActive){
 if(!includeDiffusion)throw Error('Active transport requires the Module 2 shell');
 const review=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/active-review.json'));
 if(review.status!=='working-copy-not-for-learner-display')throw Error('Active working review status changed; reassess publication gate');
 if(review.questionEvidence.length!==review.questions.length||review.passageEvidence.length!==review.challenge.questions.length)throw Error('Active transport working banks need scope records for every copied question');
 copies.active={key:review.concept.key,gate:review.concept.gate,misconception:review.family.misconception,title:review.concept.title,spec:review.concept.spec};
 copies.pass2={key:review.challenge.concept.key,gate:review.challenge.concept.gate,passage:review.challenge.concept.passage,title:review.challenge.concept.title,spec:"OCR H420 application"};
 banks.active=[...review.questions,...review.additionalQuestions];banks.pass2=review.challenge.questions;
 Object.assign(photos,review.photos||{});
}
if(includeOsmosis){
 if(!includeActive)throw Error('Osmosis requires the Module 2 shell');
 const review=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/osmosis-review.json'));
 if(review.status!=='working-copy-not-for-learner-display')throw Error('Osmosis working review status changed; reassess publication gate');
 if(review.questionEvidence.length!==review.questions.length)throw Error('Osmosis working bank needs scope records for every copied question');
 copies.osmosis={key:review.concept.key,gate:review.concept.gate,title:review.concept.title,spec:review.concept.spec};banks.osmosis=review.questions;
}
let monomers=null;
if(includeMonomers){
 if(!includeOsmosis)throw Error('Monomers require the Module 2 shell');
 monomers=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/monomers-review.json'));
 if(monomers.status!=='working-copy-not-for-learner-display'||monomers.questionEvidence.length!==monomers.questions.length)throw Error('Monomers working bank requires scope records');
}
let sugars=null;
if(includeSugars){
 if(!includeMonomers)throw Error('Sugars require the biological-molecules shell');
 sugars=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/sugars-review.json'));
 if(sugars.status!=='working-copy-not-for-learner-display'||sugars.questionEvidence.length!==sugars.questions.length)throw Error('Sugars working bank requires scope records');
}
let polysaccharides=null;
if(includePolysaccharides){
 if(!includeSugars)throw Error('Polysaccharides require the sugars shell');
 polysaccharides=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/polysac-review.json'));
 if(polysaccharides.status!=='working-copy-not-for-learner-display'||polysaccharides.questionEvidence.length!==polysaccharides.questions.length)throw Error('Polysaccharide working bank requires scope records');
 Object.assign(photos,polysaccharides.photos||{});
}
let lipids=null;
if(includeLipids){
 if(!includePolysaccharides)throw Error('Lipids require the biological-molecules shell');
 lipids=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/lipids-review.json'));
 if(lipids.status!=='working-copy-not-for-learner-display'||lipids.questionEvidence.length!==lipids.questions.length)throw Error('Lipids working bank requires scope records');
 Object.assign(photos,lipids.photos||{});
}
let nucleic=null;
if(includeNucleic){
 if(!includeLipids)throw Error('Nucleic acids require the biological-molecules shell');
 nucleic=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/nucleic-review.json'));
 if(nucleic.status!=='working-copy-not-for-learner-display'||nucleic.questionEvidence.length!==nucleic.questions.length)throw Error('Nucleic-acid working bank requires scope records');
 Object.assign(photos,nucleic.photos||{});
}
let atp=null;
if(includeAtp){
 if(!includeNucleic)throw Error('ATP requires the biological-molecules shell');
 atp=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/atp-review.json'));
 if(atp.status!=='working-copy-not-for-learner-display'||atp.questionEvidence.length!==atp.questions.length)throw Error('ATP working bank requires scope records');
 Object.assign(photos,atp.photos||{});
}
let tests=null;
if(includeTests){
 if(!includeAtp)throw Error('Biochemical tests require the biological-molecules shell');
 tests=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/tests-review.json'));
 if(tests.status!=='working-copy-not-for-learner-display'||tests.questionEvidence.length!==tests.questions.length)throw Error('Biochemical-tests working bank requires scope records');
 Object.assign(photos,tests.photos||{});
}
if(includeMitosis){
 if(!includeTests)throw Error('Mitosis requires the Module 2 shell');
 const review=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/mitosis-review.json'));
 if(review.status!=='working-copy-not-for-learner-display'||review.questionEvidence.length!==review.questions.length)throw Error('Mitosis working bank requires scope records');
 copies.mitosis={key:review.concept.key,gate:review.concept.gate,title:review.concept.title,spec:review.concept.spec};
 banks.mitosis=review.questions;Object.assign(photos,review.photos||{});
}
if(includeMitindex){
 if(!includeMitosis)throw Error('Mitotic index requires the mitosis shell');
 const review=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/mitindex-review.json'));
 if(review.status!=='working-copy-not-for-learner-display'||review.questionEvidence.length!==review.questions.length)throw Error('Mitotic-index working bank requires scope records');
 copies.mitindex={key:review.concept.key,gate:review.concept.gate,title:review.concept.title,spec:review.concept.spec};banks.mitindex=review.questions;
}
let meiosis=null;
if(includeMeiosis){
 if(!includeMitindex)throw Error('Meiosis requires the cell-division shell');
 meiosis=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/meiosis-review.json'));
 if(meiosis.status!=='working-copy-not-for-learner-display'||meiosis.questionEvidence.length!==meiosis.questions.length)throw Error('Meiosis working bank requires scope records');
}
let meiosisVariation=null;
if(includeMeiosisVariation){
 if(!includeMeiosis)throw Error('Meiosis variation requires the meiosis shell');
 meiosisVariation=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/meiosisvar-review.json'));
 if(meiosisVariation.status!=='working-copy-not-for-learner-display'||meiosisVariation.questionEvidence.length!==meiosisVariation.questions.length)throw Error('Meiosis-variation working bank requires scope records');
}
let proteins=null,spiderSilk=null;
if(includeProteins){
 if(!includeMeiosisVariation)throw Error('Proteins require the Module 2 shell');
 proteins=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/proteins-review.json'));
 spiderSilk=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/pass1b-review.json'));
 for(const r of [proteins,spiderSilk])if(r.status!=='working-copy-not-for-learner-display'||r.questionEvidence.length!==r.questions.length)throw Error('Protein working banks require scope records');
 Object.assign(photos,proteins.photos||{},spiderSilk.photos||{});
}
let enzymes=null,lactose=null;
if(includeEnzymes){
 if(!includeProteins)throw Error('Enzymes require the protein shell');
 enzymes=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/enzymes-review.json'));
 lactose=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/pass1-review.json'));
 for(const r of [enzymes,lactose])if(r.status!=='working-copy-not-for-learner-display'||r.questionEvidence.length!==r.questions.length)throw Error('Enzyme working banks require scope records');
 Object.assign(photos,enzymes.photos||{},lactose.photos||{});
}
let enzymeFactors=null,enzymeInhibitors=null;
if(includeEnzymeFactors){
 if(!includeEnzymes)throw Error('Enzyme factors require the enzyme shell');
 enzymeFactors=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/enzfactors-review.json'));
 enzymeInhibitors=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/enzfactors2-review.json'));
 for(const r of [enzymeFactors,enzymeInhibitors])if(r.status!=='working-copy-not-for-learner-display'||r.questionEvidence.length!==r.questions.length)throw Error('Enzyme factors working banks require scope records');
 Object.assign(photos,enzymeFactors.photos||{},enzymeInhibitors.photos||{});
}
let water=null;
if(includeWater){
 if(!includeEnzymeFactors)throw Error('Water requires the Module 2 shell');
 water=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/water-review.json'));
 if(water.status!=='working-copy-not-for-learner-display'||water.questionEvidence.length!==water.questions.length)throw Error('Water working bank requires scope records');
 Object.assign(photos,water.photos||{});
}
let replication=null;
if(includeReplication){
 if(!includeWater)throw Error('Replication requires the Module 2 shell');
 replication=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/replication-review.json'));
 if(replication.status!=='working-copy-not-for-learner-display'||replication.questionEvidence.length!==replication.questions.length)throw Error('Replication working bank requires scope records');
 Object.assign(photos,replication.photos||{});
}
let geneCode=null,geneTranscription=null,geneTranslation=null;
if(includeGeneExpression){
 if(!includeReplication)throw Error('Gene expression requires the Module 2 shell');
 [geneCode,geneTranscription,geneTranslation]=['code','transcription','translation'].map(id=>JSON.parse(fs.readFileSync(`data/ocr-biology-a/module2/${id}-review.json`)));
 for(const r of [geneCode,geneTranscription,geneTranslation])if(r.status!=='working-copy-not-for-learner-display'||r.questionEvidence.length!==r.questions.length)throw Error('Gene-expression working banks require scope records');
}
let stemCells=null;
if(includeStemCells){
 if(!includeGeneExpression)throw Error('Stem cells require the Module 2 shell');
 stemCells=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/stemcells-review.json'));
 if(stemCells.status!=='working-copy-not-for-learner-display'||stemCells.questionEvidence.length!==stemCells.questions.length)throw Error('Stem-cell working bank requires scope records');
 Object.assign(photos,stemCells.photos||{});
}
let specialised=null,differentiation=null;
if(includeSpecialised){
 if(!includeStemCells)throw Error('Specialised cells require the stem-cell shell');
 [specialised,differentiation]=['specialised','differentiation'].map(id=>JSON.parse(fs.readFileSync(`data/ocr-biology-a/module2/${id}-review.json`)));
 for(const r of [specialised,differentiation])if(r.status!=='working-copy-not-for-learner-display'||r.questionEvidence.length!==r.questions.length)throw Error('Specialised-cell working banks require scope records');
 Object.assign(photos,specialised.photos||{},differentiation.photos||{});
}
let chromatography=null;
if(includeChromatography){
 if(!includeSpecialised)throw Error('Chromatography requires the Module 2 shell');
 chromatography=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/chromat-review.json'));
 if(chromatography.status!=='working-copy-not-for-learner-display'||chromatography.questionEvidence.length!==chromatography.questions.length)throw Error('Chromatography working bank requires scope records');
 Object.assign(photos,chromatography.photos||{});
}
let modelCell=null;
if(includeModelCell){
 if(!includeChromatography)throw Error('Model-cell review requires the Module 2 shell');
 modelCell=JSON.parse(fs.readFileSync('data/ocr-biology-a/module2/model-cell-review.json'));
 if(modelCell.status!=='working-copy-not-for-learner-display'||modelCell.questionEvidence.length!==modelCell.questions.length)throw Error('Model-cell working bank requires scope records');
 Object.assign(photos,modelCell.photos||{});
}
let questions='window.OcrPrototypeConcepts='+JSON.stringify(copies)+';\nwindow.ALevelAddQuestions("a2",'+JSON.stringify(banks)+' );\n'+(monomers?'window.OcrMonomerConcept='+JSON.stringify(monomers.concept)+';\nwindow.ALevelAddQuestions("a1",'+JSON.stringify({monopoly:monomers.questions,...(sugars?{sugars:sugars.questions}:{}),...(polysaccharides?{polysac:polysaccharides.questions}:{}),...(lipids?{lipids:lipids.questions}:{}),...(nucleic?{nucleic:nucleic.questions}:{}),...(atp?{atp:atp.questions}:{}),...(tests?{tests:tests.questions}:{}),...(proteins?{proteins:proteins.questions,pass1b:spiderSilk.questions}:{}),...(enzymes?{enzymes:enzymes.questions,pass1:lactose.questions}:{}),...(enzymeFactors?{enzfactors:enzymeFactors.questions,enzfactors2:enzymeInhibitors.questions}:{}),...(water?{water:water.questions}:{}),...(replication?{replication:replication.questions}:{})})+');\n':'');
if(sugars)questions = 'window.OcrSugarConcept='+JSON.stringify(sugars.concept)+';\n'+questions;
if(polysaccharides)questions = 'window.OcrPolysacConcept='+JSON.stringify(polysaccharides.concept)+';\n'+questions;
if(lipids)questions = 'window.OcrLipidsConcept='+JSON.stringify(lipids.concept)+';\n'+questions;
if(nucleic)questions = 'window.OcrNucleicConcept='+JSON.stringify(nucleic.concept)+';\n'+questions;
if(atp)questions = 'window.OcrAtpConcept='+JSON.stringify(atp.concept)+';\n'+questions;
if(tests)questions = 'window.OcrTestsConcept='+JSON.stringify(tests.concept)+';\n'+questions;
if(meiosis)questions = 'window.OcrMeiosisConcept='+JSON.stringify(meiosis.concept)+';\n'+questions+'window.ALevelAddQuestions("a4",'+JSON.stringify({meiosis:meiosis.questions,...(meiosisVariation?{meiosisvar:meiosisVariation.questions}:{}),...(geneCode?{code:geneCode.questions,transcription:geneTranscription.questions,translation:geneTranslation.questions}:{})})+');\n';
if(meiosisVariation)questions = 'window.OcrMeiosisVariationConcept='+JSON.stringify(meiosisVariation.concept)+';\n'+questions;
if(proteins)questions = 'window.OcrProteinConcept='+JSON.stringify(proteins.concept)+';\nwindow.OcrSpiderSilkConcept='+JSON.stringify(spiderSilk.concept)+';\n'+questions;
if(enzymes)questions = 'window.OcrEnzymeConcept='+JSON.stringify(enzymes.concept)+';\nwindow.OcrLactoseConcept='+JSON.stringify(lactose.concept)+';\n'+questions;
if(enzymeFactors)questions = 'window.OcrEnzymeFactorsConcept='+JSON.stringify(enzymeFactors.concept)+';\nwindow.OcrEnzymeInhibitorsConcept='+JSON.stringify(enzymeInhibitors.concept)+';\n'+questions;
if(water)questions = 'window.OcrWaterConcept='+JSON.stringify(water.concept)+';\n'+questions;
if(replication)questions = 'window.OcrReplicationConcept='+JSON.stringify(replication.concept)+';\n'+questions;
if(geneCode)questions = 'window.OcrGeneConcepts='+JSON.stringify({code:geneCode.concept,transcription:geneTranscription.concept,translation:geneTranslation.concept})+';\n'+questions;
if(stemCells)questions = 'window.OcrStemCellConcept='+JSON.stringify(stemCells.concept)+';\n'+questions+'window.ALevelAddQuestions("a8",'+JSON.stringify({stemcells:stemCells.questions,...(specialised?{specialised:specialised.questions,differentiation:differentiation.questions}:{})})+');\n';
if(specialised)questions = 'window.OcrSpecialisedConcepts='+JSON.stringify({specialised:specialised.concept,differentiation:differentiation.concept})+';\n'+questions;
if(chromatography)questions = 'window.OcrChromatographyConcept='+JSON.stringify(chromatography.concept)+';\n'+questions+'window.ALevelAddQuestions("a5",'+JSON.stringify({chromat:chromatography.questions})+');\n';
if(modelCell)questions = 'window.OcrModelCellConcept='+JSON.stringify(modelCell.concept)+';\n'+questions+'window.ALevelAddQuestions("a3",'+JSON.stringify({sav:modelCell.questions})+');\n';
const photoScript='window.ALEVEL_PHOTO_QUESTIONS='+JSON.stringify({photos,questions:[]})+';\n';
let s=fs.readFileSync('public/alevel/index.html','utf8');
function replace(a,b){if(!s.includes(a))throw Error('Missing source anchor: '+a);s=s.replace(a,b);}
replace('<head>','<head><meta name="robots" content="noindex,nofollow"><script>const ocrNames={microscopy:"micro",eukaryotic:"euk",prokaryotic:"prok"};window.ocrSlug=new URLSearchParams(location.search).get("lesson")||"microscopy";window.ocrId=ocrNames[window.ocrSlug]||"micro";if(!location.hash)history.replaceState(null,"","#lesson-a2-"+window.ocrId);</script><style>body>.top,body>.skip{display:none!important}.ocr-prototype-head{padding:1rem;max-width:60rem;margin:auto}.ocr-prototype-head a{color:inherit}.ocr-prototype-head p{margin:.5rem 0;font-weight:700}</style>');
replace('<body class="course-alevel" data-skin-dark>','<body class="course-alevel" data-skin-dark><header class="ocr-prototype-head"><a id="ocr-back" href="../cells/microscopy/">← Back to the OCR lesson</a><p>OCR Biology A · Revise · In development</p></header><script>document.getElementById("ocr-back").href="../cells/"+window.ocrSlug+"/";</script>');
for(const [a,b] of [['keystone-aqa-alevel-biology-v1','narajos-ocr-prototype-v1'],['keystone-aqa-alevel-paused-lessons-v1','narajos-ocr-prototype-paused-v1'],['keystone-aqa-alevel-paused-activities-v1','narajos-ocr-prototype-activities-v1'],['src="/alevel/questions/a2.js"','src="/ocr-biology-a/engine-prototype/questions.js"'],['src="/alevel/photo-questions.js"','src="/ocr-biology-a/engine-prototype/photos.js"']])replace(a,b);
replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a2"&&window.OcrPrototypeConcepts){Object.keys(window.OcrPrototypeConcepts).forEach(function(id){var c=DATA.a2.byId[id],copy=window.OcrPrototypeConcepts[id];c.key=copy.key;c.gate=copy.gate;if(copy.passage)c.passage=copy.passage;if(copy.title)c.title=copy.title;if(copy.spec)c.spec=copy.spec;});}');
replace('function subtopicHasRoutes(t,c){','function subtopicHasRoutes(t,c){if(window.ocrId)return false;');
replace('teachLink.href="#catchup-"+L.t+"-"+L.c.id;', 'teachLink.href=window.ocrId?"../cells/"+window.ocrSlug+"/":"#catchup-"+L.t+"-"+L.c.id;');
replace('window.ALevelVocabulary?.setAssessment(f,{completed:true});','if(!window.ocrId)window.ALevelVocabulary?.setAssessment(f,{completed:true});');
replace('function reteachTarget(q){','function reteachTarget(q){if(window.ocrId)return {href:"../cells/"+window.ocrSlug+"/",label:"Reteach"};');
replace('function route(focus){','function route(focus){\n if(window.ocrId&&!new RegExp("^#lesson-a2-"+window.ocrId+"(?:\\\\?.*)?$").test(location.hash))history.replaceState(null,"","#lesson-a2-"+window.ocrId);');
replace('function finish(){','function finish(){\n if(window.ocrId){releaseNestedPractice(L);NarajosAssessment.finishWrittenDrafts();L.fin=true;clearPaused(L.t,L.c);var result=NarajosAssessment.lessonEvidence(L),pct=result.percent,b=S.best[bkey(L.t,L.c)]||(S.best[bkey(L.t,L.c)]={});if(result.checked)b[L.tier]=Math.max(b[L.tier]||0,pct);save();render("<h1>Lesson complete</h1><p>"+(result.checked?result.independent+" of "+result.checked+" correct without help.":"Written self-review complete.")+"</p><p><a href=\\\"../cells/"+window.ocrSlug+"/\\\">Return to the OCR lesson</a></p>");return;}');
replace('main.innerHTML=h;wirePilotChecks(main);','main.innerHTML=h;if(window.ocrId){var ex=main.querySelector("a.exit");if(ex)ex.href="../cells/"+window.ocrSlug+"/";}wirePilotChecks(main);');
replace('window.ALevelVocabulary.mount(main);','if(!window.ocrId)window.ALevelVocabulary.mount(main);');
replace('function questionWordHelp(form){','function questionWordHelp(form){if(window.ocrId)return;');
if(cellsReviewed){
 replace('src="/alevel/vocabulary.js"','src="/ocr-biology-a/cells/vocabulary.js"');
 replace('if(!window.ocrId)window.ALevelVocabulary.mount(main);','window.ALevelVocabulary.mount(main);');
 replace('function questionWordHelp(form){if(window.ocrId)return;','function questionWordHelp(form){');
 replace('if(!window.ocrId)window.ALevelVocabulary?.setAssessment(f,{completed:true});','window.ALevelVocabulary?.setAssessment(f,{completed:true});');
 s=s.replace('<p>OCR Biology A · Revise · In development</p>','<p id="ocr-course-label">OCR Biology A · Revise · In development</p>');
 replace('document.getElementById("ocr-back").href="../cells/"+window.ocrSlug+"/";', 'document.getElementById("ocr-back").href="../cells/"+window.ocrSlug+"/";document.getElementById("ocr-course-label").textContent="OCR Biology A · "+({microscopy:"Microscopy",eukaryotic:"Eukaryotic cells",prokaryotic:"Prokaryotic cells"})[window.ocrSlug]+" · Revise · In development";');
 s=s.replace('+\" · Revise · In development\";', '+\" · Revise\";');
 s=s.replace('<p id="ocr-course-label">OCR Biology A · Revise · In development</p>','<p id="ocr-course-label">OCR Biology A · Revise</p>');
 s=s.replaceAll('/ocr-biology-a/engine-prototype/','/ocr-biology-a/cells/revise/').replaceAll('../cells/','../').replaceAll('narajos-ocr-prototype-','narajos-ocr-microscopy-revise-');
 replace('const ocrNames={microscopy:"micro",eukaryotic:"euk",prokaryotic:"prok"};window.ocrSlug=new URLSearchParams(location.search).get("lesson")||"microscopy";', 'const ocrNames={microscopy:"micro",eukaryotic:"euk",prokaryotic:"prok"};const requested=new URLSearchParams(location.search).get("lesson");window.ocrSlug=Object.prototype.hasOwnProperty.call(ocrNames,requested)?requested:"microscopy";');
 replace('<title>AQA A-level Biology | Narajos Keystone</title>','<title>OCR Biology A · Revision | Narajos</title>');
 replace('content="Free AQA A-level Biology revision lessons, flashcards, and practice questions."','content="Practise OCR Biology A topics."');
 s=s.replaceAll('https://narajos.com/alevel/','https://narajos.com/ocr-biology-a/cells/revise/').replaceAll('AQA A-level Biology – Narajos Keystone','OCR Biology A · Revision').replaceAll('Free AQA A-level Biology revision lessons, flashcards, and practice questions.','Practise OCR Biology A topics.').replaceAll('Narajos Keystone logo with AQA A-level Biology','Narajos Biology resources');
 replace('function goBack(){if(!L)return;', 'function goBack(){if(!L)return;if(window.ocrId&&L.i===0&&L.phase!=="rt"){if(siteWorkSaved())location.href="../"+window.ocrSlug+"/";else askLeave({leave:function(){location.href="../"+window.ocrSlug+"/";}});return;}');
 replace('function pick(topic,twoOnly,tag){return files.filter', 'files=files.filter(function(f){return !/^\\/alevel\\/questions\\//.test(f.src);});\n function pick(topic,twoOnly,tag){return files.filter');
}
if(includeMembrane){
 replace('src="/ocr-biology-a/cells/vocabulary.js"></script>','src="/ocr-biology-a/cells/vocabulary.js"></script><script src="/ocr-biology-a/module2/vocabulary.js"></script>');
 replace('const ocrNames={microscopy:"micro",eukaryotic:"euk",prokaryotic:"prok"};const requested', 'const ocrNames={microscopy:"micro",eukaryotic:"euk",prokaryotic:"prok",membranes:"membrane"};const requested');
 replace('window.ocrId=ocrNames[window.ocrSlug]||"micro";', 'window.ocrId=ocrNames[window.ocrSlug]||"micro";window.ocrReturn=window.ocrSlug==="membranes"?"/ocr-biology-a/module2/membranes/":"/ocr-biology-a/cells/"+window.ocrSlug+"/";');
 replace('prokaryotic:"Prokaryotic cells"})', 'prokaryotic:"Prokaryotic cells",membranes:"Cell membranes"})');
 s=s.replaceAll('../"+window.ocrSlug+"/','"+window.ocrReturn+"');
}
if(includeDiffusion){
 replace('src="/ocr-biology-a/module2/vocabulary.js"></script>','src="/ocr-biology-a/module2/vocabulary.js"></script><script src="/ocr-biology-a/module2/diffusion-vocabulary.js"></script>');
 replace('prokaryotic:"prok",membranes:"membrane"','prokaryotic:"prok",membranes:"membrane",diffusion:"diffusion"');
 replace('window.ocrReturn=window.ocrSlug==="membranes"?"/ocr-biology-a/module2/membranes/":','window.ocrReturn=window.ocrSlug==="diffusion"?"/ocr-biology-a/module2/diffusion/":window.ocrSlug==="membranes"?"/ocr-biology-a/module2/membranes/":');
 replace('membranes:"Cell membranes"})','membranes:"Cell membranes",diffusion:"Diffusion (In development)"})');
}
if(includeActive){
 replace("numbered lines. Scroll to read them all.</p><ol>'+p.lines.map", "numbered lines. Scroll to read them all.</p><ol tabindex=\"0\" aria-label=\"Passage text\">'+p.lines.map");
 replace('src="/ocr-biology-a/module2/diffusion-vocabulary.js"></script>','src="/ocr-biology-a/module2/diffusion-vocabulary.js"></script><script src="/ocr-biology-a/module2/active-vocabulary.js"></script>');
 replace('membranes:"membrane",diffusion:"diffusion"','membranes:"membrane",diffusion:"diffusion",active:"active","active-challenge":"pass2"');
 replace('window.ocrReturn=window.ocrSlug==="diffusion"?', 'window.ocrReturn=(window.ocrSlug==="active"||window.ocrSlug==="active-challenge")?"/ocr-biology-a/module2/active/":window.ocrSlug==="diffusion"?');
 replace('diffusion:"Diffusion (In development)"})','diffusion:"Diffusion (In development)",active:"Active transport (In development)","active-challenge":"Active transport challenge (In development)"})');
}
if(includeOsmosis){
 replace('src="/ocr-biology-a/module2/active-vocabulary.js"></script>','src="/ocr-biology-a/module2/active-vocabulary.js"></script><script src="/ocr-biology-a/module2/osmosis-vocabulary.js"></script>');
 replace('active:"active","active-challenge":"pass2"','active:"active","active-challenge":"pass2",osmosis:"osmosis"');
 replace('window.ocrReturn=(window.ocrSlug===','window.ocrReturn=window.ocrSlug==="osmosis"?"/ocr-biology-a/module2/osmosis/":(window.ocrSlug===');
 replace('"active-challenge":"Active transport challenge (In development)"})','"active-challenge":"Active transport challenge (In development)",osmosis:"Osmosis (In development)"})');
}
if(includeMonomers){
 replace('data-for="a2" src="/ocr-biology-a/cells/revise/questions.js"','data-for="a1 a2" src="/ocr-biology-a/cells/revise/questions.js"');
 replace('src="/ocr-biology-a/module2/osmosis-vocabulary.js"></script>','src="/ocr-biology-a/module2/osmosis-vocabulary.js"></script><script src="/ocr-biology-a/module2/monomers-vocabulary.js"></script>');
 replace('"active-challenge":"pass2",osmosis:"osmosis"','"active-challenge":"pass2",osmosis:"osmosis",monomers:"monopoly"');
 replace('window.ocrReturn=window.ocrSlug==="osmosis"?', 'window.ocrReturn=window.ocrSlug==="monomers"?"/ocr-biology-a/module2/monomers/":window.ocrSlug==="osmosis"?');
 replace('osmosis:"Osmosis (In development)"})','osmosis:"Osmosis (In development)",monomers:"Monomers and polymers (In development)"})');
 replace('if(!location.hash)history.replaceState', 'window.ocrTopic=window.ocrSlug==="monomers"?"a1":"a2";if(!location.hash)history.replaceState');
 s=s.replaceAll('#lesson-a2-"+window.ocrId','#lesson-"+window.ocrTopic+"-"+window.ocrId');
 replace('window.ALevelAddQuestions=function(t,sets){', 'window.ALevelAddQuestions=function(t,sets){\n if(t==="a1"&&window.OcrMonomerConcept){var m=DATA.a1.byId.monopoly;m.key=window.OcrMonomerConcept.key;m.gate=window.OcrMonomerConcept.gate;m.title=window.OcrMonomerConcept.title;m.spec=window.OcrMonomerConcept.spec;}');
}
if(includeSugars){
 replace('src="/ocr-biology-a/module2/monomers-vocabulary.js"></script>','src="/ocr-biology-a/module2/monomers-vocabulary.js"></script><script src="/ocr-biology-a/module2/sugars-vocabulary.js"></script>');
 replace('osmosis:"osmosis",monomers:"monopoly"','osmosis:"osmosis",monomers:"monopoly",sugars:"sugars"');
 replace('window.ocrReturn=window.ocrSlug==="monomers"?', 'window.ocrReturn=window.ocrSlug==="sugars"?"/ocr-biology-a/module2/sugars/":window.ocrSlug==="monomers"?');
 replace('monomers:"Monomers and polymers (In development)"})','monomers:"Monomers and polymers (In development)",sugars:"Sugars (In development)"})');
 replace('window.ocrSlug==="monomers"?"a1":"a2"','(window.ocrSlug==="monomers"||window.ocrSlug==="sugars")?"a1":"a2"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a1"&&window.OcrSugarConcept){var z=DATA.a1.byId.sugars;z.key=window.OcrSugarConcept.key;z.gate=window.OcrSugarConcept.gate;z.title=window.OcrSugarConcept.title;z.spec=window.OcrSugarConcept.spec;}');
}
if(includePolysaccharides){
 replace('src="/ocr-biology-a/module2/sugars-vocabulary.js"></script>','src="/ocr-biology-a/module2/sugars-vocabulary.js"></script><script src="/ocr-biology-a/module2/polysaccharides-vocabulary.js"></script>');
 replace('monomers:"monopoly",sugars:"sugars"','monomers:"monopoly",sugars:"sugars",polysaccharides:"polysac"');
 replace('window.ocrReturn=window.ocrSlug==="sugars"?', 'window.ocrReturn=window.ocrSlug==="polysaccharides"?"/ocr-biology-a/module2/polysaccharides/":window.ocrSlug==="sugars"?');
 replace('sugars:"Sugars (In development)"})','sugars:"Sugars (In development)",polysaccharides:"Polysaccharides (In development)"})');
 replace('window.ocrSlug==="monomers"||window.ocrSlug==="sugars"','window.ocrSlug==="monomers"||window.ocrSlug==="sugars"||window.ocrSlug==="polysaccharides"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a1"&&window.OcrPolysacConcept){var p=DATA.a1.byId.polysac;p.key=window.OcrPolysacConcept.key;p.gate=window.OcrPolysacConcept.gate;p.title=window.OcrPolysacConcept.title;p.spec=window.OcrPolysacConcept.spec;}');
}
if(includeLipids){
 replace('src="/ocr-biology-a/module2/polysaccharides-vocabulary.js"></script>','src="/ocr-biology-a/module2/polysaccharides-vocabulary.js"></script><script src="/ocr-biology-a/module2/lipids-vocabulary.js"></script>');
 replace('sugars:"sugars",polysaccharides:"polysac"','sugars:"sugars",polysaccharides:"polysac",lipids:"lipids"');
 replace('window.ocrReturn=window.ocrSlug==="polysaccharides"?', 'window.ocrReturn=window.ocrSlug==="lipids"?"/ocr-biology-a/module2/lipids/":window.ocrSlug==="polysaccharides"?');
 replace('polysaccharides:"Polysaccharides (In development)"})','polysaccharides:"Polysaccharides (In development)",lipids:"Lipids (In development)"})');
 replace('window.ocrSlug==="sugars"||window.ocrSlug==="polysaccharides"','window.ocrSlug==="sugars"||window.ocrSlug==="polysaccharides"||window.ocrSlug==="lipids"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a1"&&window.OcrLipidsConcept){var l=DATA.a1.byId.lipids;l.key=window.OcrLipidsConcept.key;l.gate=window.OcrLipidsConcept.gate;l.title=window.OcrLipidsConcept.title;l.spec=window.OcrLipidsConcept.spec;}');
}
if(includeNucleic){
 replace('src="/ocr-biology-a/module2/lipids-vocabulary.js"></script>','src="/ocr-biology-a/module2/lipids-vocabulary.js"></script><script src="/ocr-biology-a/module2/nucleic-vocabulary.js"></script>');
 replace('polysaccharides:"polysac",lipids:"lipids"','polysaccharides:"polysac",lipids:"lipids",nucleic:"nucleic"');
 replace('window.ocrReturn=window.ocrSlug==="lipids"?', 'window.ocrReturn=window.ocrSlug==="nucleic"?"/ocr-biology-a/module2/nucleic/":window.ocrSlug==="lipids"?');
 replace('lipids:"Lipids (In development)"})','lipids:"Lipids (In development)",nucleic:"Nucleic acids (In development)"})');
 replace('window.ocrSlug==="polysaccharides"||window.ocrSlug==="lipids"','window.ocrSlug==="polysaccharides"||window.ocrSlug==="lipids"||window.ocrSlug==="nucleic"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a1"&&window.OcrNucleicConcept){var n=DATA.a1.byId.nucleic;n.key=window.OcrNucleicConcept.key;n.gate=window.OcrNucleicConcept.gate;n.title=window.OcrNucleicConcept.title;n.spec=window.OcrNucleicConcept.spec;}');
}
if(includeAtp){
 replace('src="/ocr-biology-a/module2/nucleic-vocabulary.js"></script>','src="/ocr-biology-a/module2/nucleic-vocabulary.js"></script><script src="/ocr-biology-a/module2/atp-vocabulary.js"></script>');
 replace('lipids:"lipids",nucleic:"nucleic"','lipids:"lipids",nucleic:"nucleic",atp:"atp"');
 replace('window.ocrReturn=window.ocrSlug==="nucleic"?', 'window.ocrReturn=window.ocrSlug==="atp"?"/ocr-biology-a/module2/atp/":window.ocrSlug==="nucleic"?');
 replace('nucleic:"Nucleic acids (In development)"})','nucleic:"Nucleic acids (In development)",atp:"ATP (In development)"})');
 replace('window.ocrSlug==="lipids"||window.ocrSlug==="nucleic"','window.ocrSlug==="lipids"||window.ocrSlug==="nucleic"||window.ocrSlug==="atp"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a1"&&window.OcrAtpConcept){var a=DATA.a1.byId.atp;a.key=window.OcrAtpConcept.key;a.gate=window.OcrAtpConcept.gate;a.title=window.OcrAtpConcept.title;a.spec=window.OcrAtpConcept.spec;}');
}
if(includeTests){
 replace('src="/ocr-biology-a/module2/atp-vocabulary.js"></script>','src="/ocr-biology-a/module2/atp-vocabulary.js"></script><script src="/ocr-biology-a/module2/tests-vocabulary.js"></script>');
 replace('nucleic:"nucleic",atp:"atp"','nucleic:"nucleic",atp:"atp",tests:"tests"');
 replace('window.ocrReturn=window.ocrSlug==="atp"?', 'window.ocrReturn=window.ocrSlug==="tests"?"/ocr-biology-a/module2/tests/":window.ocrSlug==="atp"?');
 replace('atp:"ATP (In development)"})','atp:"ATP (In development)",tests:"Biochemical tests (In development)"})');
 replace('window.ocrSlug==="nucleic"||window.ocrSlug==="atp"','window.ocrSlug==="nucleic"||window.ocrSlug==="atp"||window.ocrSlug==="tests"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a1"&&window.OcrTestsConcept){var b=DATA.a1.byId.tests;b.key=window.OcrTestsConcept.key;b.gate=window.OcrTestsConcept.gate;b.title=window.OcrTestsConcept.title;b.spec=window.OcrTestsConcept.spec;}');
}
if(includeMitosis){
 replace('src="/ocr-biology-a/module2/tests-vocabulary.js"></script>','src="/ocr-biology-a/module2/tests-vocabulary.js"></script><script src="/ocr-biology-a/module2/mitosis-vocabulary.js"></script>');
 replace('atp:"atp",tests:"tests"','atp:"atp",tests:"tests",mitosis:"mitosis"');
 replace('window.ocrReturn=window.ocrSlug==="tests"?', 'window.ocrReturn=window.ocrSlug==="mitosis"?"/ocr-biology-a/module2/mitosis/":window.ocrSlug==="tests"?');
 replace('tests:"Biochemical tests (In development)"})','tests:"Biochemical tests (In development)",mitosis:"Mitosis (In development)"})');
}
if(includeMitindex){
 replace('src="/ocr-biology-a/module2/mitosis-vocabulary.js"></script>','src="/ocr-biology-a/module2/mitosis-vocabulary.js"></script><script src="/ocr-biology-a/module2/mitindex-vocabulary.js"></script>');
 replace('tests:"tests",mitosis:"mitosis"','tests:"tests",mitosis:"mitosis",mitindex:"mitindex"');
 replace('window.ocrReturn=window.ocrSlug==="mitosis"?', 'window.ocrReturn=window.ocrSlug==="mitindex"?"/ocr-biology-a/module2/mitindex/":window.ocrSlug==="mitosis"?');
 replace('mitosis:"Mitosis (In development)"})','mitosis:"Mitosis (In development)",mitindex:"Mitotic index (In development)"})');
}
if(includeMeiosis){
 replace('data-for="a1 a2" src="/ocr-biology-a/cells/revise/questions.js"','data-for="a1 a2 a4" src="/ocr-biology-a/cells/revise/questions.js"');
 replace('src="/ocr-biology-a/module2/mitindex-vocabulary.js"></script>','src="/ocr-biology-a/module2/mitindex-vocabulary.js"></script><script src="/ocr-biology-a/module2/meiosis-vocabulary.js"></script>');
 replace('mitosis:"mitosis",mitindex:"mitindex"','mitosis:"mitosis",mitindex:"mitindex",meiosis:"meiosis"');
 replace('window.ocrReturn=window.ocrSlug==="mitindex"?', 'window.ocrReturn=window.ocrSlug==="meiosis"?"/ocr-biology-a/module2/meiosis/":window.ocrSlug==="mitindex"?');
 replace('mitindex:"Mitotic index (In development)"})','mitindex:"Mitotic index (In development)",meiosis:"Meiosis (In development)"})');
 replace('window.ocrTopic=(window.ocrSlug===', 'window.ocrTopic=window.ocrSlug==="meiosis"?"a4":(window.ocrSlug===');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a4"&&window.OcrMeiosisConcept){var m4=DATA.a4.byId.meiosis;m4.key=window.OcrMeiosisConcept.key;m4.gate=window.OcrMeiosisConcept.gate;m4.title=window.OcrMeiosisConcept.title;m4.spec=window.OcrMeiosisConcept.spec;}');
}
if(includeMeiosisVariation){
 replace("A cell has \"+(2*n)+\" chromosomes (\"+n+\" homologous pairs). How many different combinations of chromosomes are possible in its gametes, as a result of independent segregation?","Across many meioses, cells have \"+(2*n)+\" chromosomes (\"+n+\" homologous pairs). How many maternal/paternal chromosome-origin combinations are possible in gametes by independent segregation, ignoring crossing over?");
 replace("An organism has \"+n+\" homologous pairs of chromosomes. Ignoring crossing over, how many different chromosome combinations are possible in a zygote formed by random fertilisation of two of its gametes?","Two parents each have \"+n+\" homologous chromosome pairs. Across many fertilisations, how many parental-origin chromosome combinations are possible in zygotes, ignoring crossing over and treating parental origins as distinct?");
 replace("Each gamete: 2^\"+n+\" = \"+c+\" combinations. Zygote:","Each parent can produce 2^\"+n+\" = \"+c+\" chromosome-origin combinations. Two parents:");
 replace('src="/ocr-biology-a/module2/meiosis-vocabulary.js"></script>','src="/ocr-biology-a/module2/meiosis-vocabulary.js"></script><script src="/ocr-biology-a/module2/meiosis-variation-vocabulary.js"></script>');
 replace('mitindex:"mitindex",meiosis:"meiosis"','mitindex:"mitindex",meiosis:"meiosis","meiosis-variation":"meiosisvar"');
 replace('window.ocrReturn=window.ocrSlug==="meiosis"?', 'window.ocrReturn=window.ocrSlug==="meiosis-variation"?"/ocr-biology-a/module2/meiosis-variation/":window.ocrSlug==="meiosis"?');
 replace('meiosis:"Meiosis (In development)"})','meiosis:"Meiosis (In development)","meiosis-variation":"Meiosis variation (In development)"})');
 replace('window.ocrTopic=window.ocrSlug==="meiosis"?"a4"', 'window.ocrTopic=(window.ocrSlug==="meiosis"||window.ocrSlug==="meiosis-variation")?"a4"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a4"&&window.OcrMeiosisVariationConcept){var mv=DATA.a4.byId.meiosisvar;mv.key=window.OcrMeiosisVariationConcept.key;mv.gate=window.OcrMeiosisVariationConcept.gate;mv.title=window.OcrMeiosisVariationConcept.title;mv.spec=window.OcrMeiosisVariationConcept.spec;}');
}
if(includeProteins){
 replace('src="/ocr-biology-a/module2/meiosis-variation-vocabulary.js"></script>','src="/ocr-biology-a/module2/meiosis-variation-vocabulary.js"></script><script src="/ocr-biology-a/module2/proteins-vocabulary.js"></script>');
 replace('meiosis:"meiosis","meiosis-variation":"meiosisvar"','meiosis:"meiosis","meiosis-variation":"meiosisvar",proteins:"proteins","protein-challenge":"pass1b"');
 replace('window.ocrReturn=window.ocrSlug==="meiosis-variation"?', 'window.ocrReturn=(window.ocrSlug==="proteins"||window.ocrSlug==="protein-challenge")?"/ocr-biology-a/module2/proteins/":window.ocrSlug==="meiosis-variation"?');
 replace('"meiosis-variation":"Meiosis variation (In development)"})','"meiosis-variation":"Meiosis variation (In development)",proteins:"Proteins (In development)","protein-challenge":"Protein application (In development)"})');
 replace('window.ocrSlug==="atp"||window.ocrSlug==="tests"','window.ocrSlug==="atp"||window.ocrSlug==="tests"||window.ocrSlug==="proteins"||window.ocrSlug==="protein-challenge"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a1"&&window.OcrProteinConcept){var pr=DATA.a1.byId.proteins;pr.key=window.OcrProteinConcept.key;pr.gate=window.OcrProteinConcept.gate;pr.title=window.OcrProteinConcept.title;pr.spec=window.OcrProteinConcept.spec;var sp=DATA.a1.byId.pass1b;sp.key=window.OcrSpiderSilkConcept.key;sp.gate=window.OcrSpiderSilkConcept.gate;sp.passage=window.OcrSpiderSilkConcept.passage;sp.title=window.OcrSpiderSilkConcept.title;sp.spec=window.OcrSpiderSilkConcept.spec;}');
}
if(includeEnzymes){
 replace('src="/ocr-biology-a/module2/proteins-vocabulary.js"></script>','src="/ocr-biology-a/module2/proteins-vocabulary.js"></script><script src="/ocr-biology-a/module2/enzymes-vocabulary.js"></script>');
 replace('proteins:"proteins","protein-challenge":"pass1b"','proteins:"proteins","protein-challenge":"pass1b",enzymes:"enzymes","enzyme-passage":"pass1"');
 replace('window.ocrReturn=(window.ocrSlug==="proteins"', 'window.ocrReturn=(window.ocrSlug==="enzymes"||window.ocrSlug==="enzyme-passage")?"/ocr-biology-a/module2/enzymes/":(window.ocrSlug==="proteins"');
 replace('"protein-challenge":"Protein application (In development)"})','"protein-challenge":"Protein application (In development)",enzymes:"Enzymes (In development)","enzyme-passage":"Enzyme application (In development)"})');
 replace('window.ocrSlug==="protein-challenge")?"a1":"a2"','window.ocrSlug==="protein-challenge"||window.ocrSlug==="enzymes"||window.ocrSlug==="enzyme-passage")?"a1":"a2"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a1"&&window.OcrEnzymeConcept){var en=DATA.a1.byId.enzymes;en.key=window.OcrEnzymeConcept.key;en.gate=window.OcrEnzymeConcept.gate;en.title=window.OcrEnzymeConcept.title;en.spec=window.OcrEnzymeConcept.spec;var la=DATA.a1.byId.pass1;la.key=window.OcrLactoseConcept.key;la.gate=window.OcrLactoseConcept.gate;la.passage=window.OcrLactoseConcept.passage;la.title=window.OcrLactoseConcept.title;la.spec=window.OcrLactoseConcept.spec;}');
}
if(includeEnzymeFactors){
 replace('src="/ocr-biology-a/module2/enzymes-vocabulary.js"></script>','src="/ocr-biology-a/module2/enzymes-vocabulary.js"></script><script src="/ocr-biology-a/module2/enzyme-factors-vocabulary.js"></script>');
 replace('enzymes:"enzymes","enzyme-passage":"pass1"','enzymes:"enzymes","enzyme-passage":"pass1","enzyme-factors":"enzfactors","enzyme-inhibitors":"enzfactors2"');
 replace('window.ocrReturn=(window.ocrSlug==="enzymes"', 'window.ocrReturn=window.ocrSlug==="enzyme-factors"?"/ocr-biology-a/module2/enzyme-factors/":window.ocrSlug==="enzyme-inhibitors"?"/ocr-biology-a/module2/enzyme-inhibitors/":(window.ocrSlug==="enzymes"');
 replace('"enzyme-passage":"Enzyme application (In development)"})','"enzyme-passage":"Enzyme application (In development)","enzyme-factors":"Enzyme factors (In development)","enzyme-inhibitors":"Enzyme inhibitors (In development)"})');
 replace('window.ocrSlug==="enzyme-passage")?"a1":"a2"','window.ocrSlug==="enzyme-passage"||window.ocrSlug==="enzyme-factors"||window.ocrSlug==="enzyme-inhibitors")?"a1":"a2"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a1"&&window.OcrEnzymeFactorsConcept){for(var pair of [["enzfactors",window.OcrEnzymeFactorsConcept],["enzfactors2",window.OcrEnzymeInhibitorsConcept]]){var ef=DATA.a1.byId[pair[0]],ec=pair[1];ef.key=ec.key;ef.gate=ec.gate;ef.title=ec.title;ef.spec=ec.spec;}}');
}
if(includeWater){
 replace('src="/ocr-biology-a/module2/enzyme-factors-vocabulary.js"></script>','src="/ocr-biology-a/module2/enzyme-factors-vocabulary.js"></script><script src="/ocr-biology-a/module2/water-vocabulary.js"></script>');
 replace('"enzyme-inhibitors":"enzfactors2"','"enzyme-inhibitors":"enzfactors2",water:"water"');
 replace('window.ocrReturn=window.ocrSlug==="enzyme-factors"?', 'window.ocrReturn=window.ocrSlug==="water"?"/ocr-biology-a/module2/water/":window.ocrSlug==="enzyme-factors"?');
 replace('"enzyme-inhibitors":"Enzyme inhibitors (In development)"})','"enzyme-inhibitors":"Enzyme inhibitors (In development)",water:"Water and ions (In development)"})');
 replace('window.ocrSlug==="enzyme-inhibitors")?"a1":"a2"','window.ocrSlug==="enzyme-inhibitors"||window.ocrSlug==="water")?"a1":"a2"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a1"&&window.OcrWaterConcept){var wa=DATA.a1.byId.water;wa.key=window.OcrWaterConcept.key;wa.gate=window.OcrWaterConcept.gate;wa.title=window.OcrWaterConcept.title;wa.spec=window.OcrWaterConcept.spec;}');
}
if(includeReplication){
 replace('src="/ocr-biology-a/module2/water-vocabulary.js"></script>','src="/ocr-biology-a/module2/water-vocabulary.js"></script><script src="/ocr-biology-a/module2/replication-vocabulary.js"></script>');
 replace('"enzyme-inhibitors":"enzfactors2",water:"water"','"enzyme-inhibitors":"enzfactors2",water:"water",replication:"replication"');
 replace('window.ocrReturn=window.ocrSlug==="water"?', 'window.ocrReturn=window.ocrSlug==="replication"?"/ocr-biology-a/module2/replication/":window.ocrSlug==="water"?');
 replace('water:"Water and ions (In development)"})','water:"Water and ions (In development)",replication:"DNA replication (In development)"})');
 replace('window.ocrSlug==="water")?"a1":"a2"','window.ocrSlug==="water"||window.ocrSlug==="replication")?"a1":"a2"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a1"&&window.OcrReplicationConcept){var rp=DATA.a1.byId.replication;rp.key=window.OcrReplicationConcept.key;rp.gate=window.OcrReplicationConcept.gate;rp.title=window.OcrReplicationConcept.title;rp.spec=window.OcrReplicationConcept.spec;}');
}
if(includeGeneExpression){
 replace('src="/ocr-biology-a/module2/replication-vocabulary.js"></script>','src="/ocr-biology-a/module2/replication-vocabulary.js"></script><script src="/ocr-biology-a/module2/gene-code-vocabulary.js"></script><script src="/ocr-biology-a/module2/gene-transcription-vocabulary.js"></script><script src="/ocr-biology-a/module2/gene-translation-vocabulary.js"></script>');
 replace('water:"water",replication:"replication"','water:"water",replication:"replication","gene-code":"code","gene-transcription":"transcription","gene-translation":"translation"');
 replace('window.ocrReturn=window.ocrSlug==="replication"?', 'window.ocrReturn=window.ocrSlug.startsWith("gene-")?"/ocr-biology-a/module2/"+window.ocrSlug+"/":window.ocrSlug==="replication"?');
 replace('replication:"DNA replication (In development)"})','replication:"DNA replication (In development)","gene-code":"Genetic code (In development)","gene-transcription":"Transcription (In development)","gene-translation":"Translation (In development)"})');
 replace('window.ocrSlug==="meiosis-variation")?"a4"','window.ocrSlug==="meiosis-variation"||window.ocrSlug.startsWith("gene-"))?"a4"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a4"&&window.OcrGeneConcepts){for(var id of ["code","transcription","translation"]){var gc=window.OcrGeneConcepts[id],gd=DATA.a4.byId[id];gd.key=gc.key;gd.gate=gc.gate;gd.title=gc.title;gd.spec=gc.spec;}}');
}
if(includeStemCells){
 replace('data-for="a1 a2 a4" src="/ocr-biology-a/cells/revise/questions.js"','data-for="a1 a2 a4 a8" src="/ocr-biology-a/cells/revise/questions.js"');
 replace('src="/ocr-biology-a/module2/gene-translation-vocabulary.js"></script>','src="/ocr-biology-a/module2/gene-translation-vocabulary.js"></script><script src="/ocr-biology-a/module2/stem-cells-vocabulary.js"></script>');
 replace('"gene-translation":"translation"','"gene-translation":"translation","stem-cells":"stemcells"');
 replace('window.ocrReturn=window.ocrSlug.startsWith("gene-")?', 'window.ocrReturn=window.ocrSlug==="stem-cells"?"/ocr-biology-a/module2/stem-cells/":window.ocrSlug.startsWith("gene-")?');
 replace('"gene-translation":"Translation (In development)"})','"gene-translation":"Translation (In development)","stem-cells":"Stem cells (In development)"})');
 replace('window.ocrTopic=(window.ocrSlug==="meiosis"', 'window.ocrTopic=window.ocrSlug==="stem-cells"?"a8":(window.ocrSlug==="meiosis"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a8"&&window.OcrStemCellConcept){var sc=DATA.a8.byId.stemcells;sc.key=window.OcrStemCellConcept.key;sc.gate=window.OcrStemCellConcept.gate;sc.title=window.OcrStemCellConcept.title;sc.spec=window.OcrStemCellConcept.spec;}');
}
if(includeSpecialised){
 replace('"stem-cells":"stemcells"','"stem-cells":"stemcells","specialised-cells":"specialised","cell-differentiation":"differentiation"');
 replace('window.ocrReturn=window.ocrSlug==="stem-cells"?', 'window.ocrReturn=(window.ocrSlug==="specialised-cells"||window.ocrSlug==="cell-differentiation")?"/ocr-biology-a/module2/"+window.ocrSlug+"/":window.ocrSlug==="stem-cells"?');
 replace('"stem-cells":"Stem cells (In development)"})','"stem-cells":"Stem cells (In development)","specialised-cells":"Specialised cells (In development)","cell-differentiation":"Cell differentiation (In development)"})');
 replace('window.ocrTopic=window.ocrSlug==="stem-cells"?"a8"','window.ocrTopic=(window.ocrSlug==="stem-cells"||window.ocrSlug==="specialised-cells"||window.ocrSlug==="cell-differentiation")?"a8"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a8"&&window.OcrSpecialisedConcepts){for(var id of ["specialised","differentiation"]){if(!DATA.a8.byId[id]){var cc=window.OcrSpecialisedConcepts[id];cc.qs=[];cc.needs=[];cc.unlocks=[];cc.learnRoutes=true;DATA.a8.concepts.push(cc);DATA.a8.byId[id]=cc;RAW.a8[id]=cc;}}}');
}
if(includeChromatography){
 replace('data-for="a1 a2 a4 a8" src="/ocr-biology-a/cells/revise/questions.js"','data-for="a1 a2 a4 a5 a8" src="/ocr-biology-a/cells/revise/questions.js"');
 replace('src="/ocr-biology-a/module2/stem-cells-vocabulary.js"></script>','src="/ocr-biology-a/module2/stem-cells-vocabulary.js"></script><script src="/ocr-biology-a/module2/chromatography-vocabulary.js"></script>');
 replace('"cell-differentiation":"differentiation"','"cell-differentiation":"differentiation",chromatography:"chromat"');
 replace('window.ocrReturn=(window.ocrSlug==="specialised-cells"', 'window.ocrReturn=window.ocrSlug==="chromatography"?"/ocr-biology-a/module2/chromatography/":(window.ocrSlug==="specialised-cells"');
 replace('"cell-differentiation":"Cell differentiation (In development)"})','"cell-differentiation":"Cell differentiation (In development)",chromatography:"Chromatography (In development)"})');
 replace('window.ocrTopic=(window.ocrSlug==="stem-cells"', 'window.ocrTopic=window.ocrSlug==="chromatography"?"a5":(window.ocrSlug==="stem-cells"');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a5"&&window.OcrChromatographyConcept){var ch=DATA.a5.byId.chromat;ch.key=window.OcrChromatographyConcept.key;ch.gate=window.OcrChromatographyConcept.gate;ch.title=window.OcrChromatographyConcept.title;ch.spec=window.OcrChromatographyConcept.spec;ch.needs=[];ch.learnRoutes=true;}');
}
if(includeModelCell){
 replace('data-for="a1 a2 a4 a5 a8" src="/ocr-biology-a/cells/revise/questions.js"','data-for="a1 a2 a3 a4 a5 a8" src="/ocr-biology-a/cells/revise/questions.js"');
 replace('src="/ocr-biology-a/module2/chromatography-vocabulary.js"></script>','src="/ocr-biology-a/module2/chromatography-vocabulary.js"></script><script src="/ocr-biology-a/module2/model-cell-vocabulary.js"></script>');
 replace('chromatography:"chromat"','chromatography:"chromat","model-cell":"sav"');
 replace('window.ocrReturn=window.ocrSlug==="chromatography"?', 'window.ocrReturn=window.ocrSlug==="model-cell"?"/ocr-biology-a/module2/model-cell/":window.ocrSlug==="chromatography"?');
 replace('chromatography:"Chromatography (In development)"})','chromatography:"Chromatography (In development)","model-cell":"Surface area to volume (In development)"})');
 replace('window.ocrTopic=window.ocrSlug==="chromatography"?', 'window.ocrTopic=window.ocrSlug==="model-cell"?"a3":window.ocrSlug==="chromatography"?');
 replace('window.ALevelAddQuestions=function(t,sets){','window.ALevelAddQuestions=function(t,sets){\n if(t==="a3"&&window.OcrModelCellConcept){var mc=DATA.a3.byId.sav,oc=window.OcrModelCellConcept;mc.key=oc.key;mc.gate=oc.gate;mc.title=oc.title;mc.spec=oc.spec;mc.needs=[];mc.learnRoutes=true;}');
}
return {html:s,questions,photoScript};
}
