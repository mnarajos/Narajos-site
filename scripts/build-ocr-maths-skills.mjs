// OCR A maths skills: the shared practice engine, limited to the skills Module 2 uses.
// Built from the generated OCR Revise page, so run build-ocr-cells-revise.mjs first.
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
let s=readFileSync('public/ocr-biology-a/cells/revise/index.html','utf8');
// The retired-passage redirect belongs only to the Revise route, not the maths copy.
s=s.replace(/<script data-ocr-challenge-redirect>[\s\S]*?<\/script>/, '');
const replace=(from,to)=>{const n=s.split(from).length-1;if(n!==1)throw Error(`Expected one match, found ${n}: ${String(from).slice(0,90)}`);s=s.replace(from,()=>to);};
// Section heading, then [skill id, the lessons that link to it].
const SECTIONS={
 'Cell structure':['magu'],
 'Biological molecules':['dil','rf'],
 'Nucleotides and nucleic acids':['basefreq'],
 'Enzymes':['arate','perr'],
 'Biological membranes':['pct','savc'],
 'Cell division':['mitidx','chromo']
};
// Short descriptions where the shared one is a formula or names AQA content.
const NOTES={magu:'Convert between mm, µm and nm, then calculate magnification.',arate:'Calculate a rate from a time, from a volume of gas and from a tangent.',rf:'Compare the distance moved by a substance with the distance moved by the solvent.'};
const ids=Object.values(SECTIONS).flat();
const head=s.match(/<script>const ocrNames=[\s\S]*?<\/script>/)[0];
replace(head,`<script>(()=>{const ok=/^#practice(?:-(?:${ids.join('|')}))?$/,home="/ocr-biology-a/",from=new URLSearchParams(location.search).get("from");window.ocrMathsReturn=/^(?:cells|module2)\\/[a-z0-9-]+$/.test(from||"")?home+from+"/":home;if(!ok.test(location.hash))history.replaceState(null,"",location.pathname+location.search+"#practice");addEventListener("hashchange",event=>{if(ok.test(location.hash))return;event.stopImmediatePropagation();location.replace(home);},true);})();</script>`);
const label=s.match(/<script>document\.getElementById\("ocr-back"\)[\s\S]*?<\/script>/)[0];
replace(label,'<script>(()=>{const back=document.getElementById("ocr-back");back.href=window.ocrMathsReturn;if(window.ocrMathsReturn==="/ocr-biology-a/")back.textContent="← OCR A course";document.getElementById("ocr-course-label").textContent="OCR Biology A · Maths skills";})();</script>');
const skills=s.match(/var SKILLS=\[[\s\S]*?\n\];/)[0];
replace(skills,skills+`\nvar NOTES=${JSON.stringify(NOTES)};\nSKILLS=[].concat.apply([],Object.entries(${JSON.stringify(SECTIONS)}).map(function(section){return section[1].map(function(id){var x=SKILLS.filter(function(y){return y.id===id;})[0];x.sci=section[0];x.d=x.d.replace(/\\s*\\((MS|AT|PS)[^)]*\\)\\.?$/,"").replace(/\\.?$/,".");if(NOTES[x.id])x.d=NOTES[x.id];return x;});}));`);
replace('<p class="crumb"><a href="#exam">← Exam Skills</a></p><h1>Maths skills</h1>','<h1>Maths skills</h1>');
// OCR's term is independent assortment.
s=s.replaceAll('as a result of independent segregation?','as a result of independent assortment?').replaceAll('by independent segregation, ignoring','by independent assortment, ignoring').replaceAll('Chromatography of photosynthetic pigments','Chromatography');
s=s.replaceAll('/ocr-biology-a/cells/revise/">','/ocr-biology-a/maths/">').replaceAll('OCR Biology A · Revision','OCR Biology A · Maths skills').replaceAll('Practise OCR Biology A topics.','Practise the maths in OCR Biology A Module 2.');
// Rf is measured to the centre of the spot.
replace('.0 cm from the origin. A pigment spot moved "','.0 cm from the origin. The centre of a pigment spot moved "');
const file='public/ocr-biology-a/maths/index.html';
if(process.argv.includes('--verify')){if(readFileSync(file,'utf8')!==s)throw Error(`${file} is stale; run node scripts/build-ocr-maths-skills.mjs`);console.log('OCR maths skills match the shared practice engine.');}
else{mkdirSync('public/ocr-biology-a/maths',{recursive:true});writeFileSync(file,s);console.log('Built the OCR maths skills page.');}
