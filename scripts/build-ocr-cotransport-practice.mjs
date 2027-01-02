import {currentFooter} from './ocr-current-footer.mjs';
import {buttonWords} from './ocr-button-words.mjs';
import assert from 'node:assert/strict';import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';import {dirname} from 'node:path';
const manifest=JSON.parse(readFileSync('data/ocr-biology-a/module2/cotransport-practice-source.json','utf8')),from='public/alevel/independent-practice/co-transport/',to='public/ocr-biology-a/module2/active/practice/';const files={};
for(const [original,info] of Object.entries(manifest.files)){let text=readFileSync(info.copy,'utf8');const rel=original.slice(from.length);if(/\.(?:html|js)$/.test(rel)){text=text.replaceAll('/alevel/independent-practice/co-transport/','/ocr-biology-a/module2/active/practice/').replaceAll('https://narajos.com/alevel/independent-practice/co-transport/','https://narajos.com/ocr-biology-a/module2/active/practice/').replaceAll('Narajos Keystone logo with AQA A-level Biology','Narajos Biology resources');}
 if(rel==='index.html'){
  assert(text.includes('<head>')&&text.includes('<h1>Co-transport: same direction, different gradients</h1>'));
  text=text.replace('<head>','<head><meta name="robots" content="noindex, nofollow">').replace('<h1>Co-transport: same direction, different gradients</h1>','<h1>Co-transport: same direction, different gradients</h1><p><strong>OCR Biology A</strong></p>').replaceAll('href="/alevel/"','href="/ocr-biology-a/module2/active/"').replace('← A-level Biology','← Active transport').replace('<p class="ip-noprint"><a href="/alevel/#catchup-a1-atp">ATP Learn</a></p>','<p class="ip-noprint">ATP lesson</p>');
 }
 if(rel==='index.html'){const q='The H⁺ concentration outside the cell falls from 60 to 15. Other conditions stay the same.';assert(text.includes(q));text=text.replace(q,q+' Assume the remaining proton driving force is sufficient for sucrose uptake.');}
 if(rel==='index.html'){
  const p='Predict the effect on sucrose uptake and explain your answer.';assert(text.includes(p));text=text.replace(p,'Suggest a possible effect on sucrose uptake and explain your answer.');
  text=text.replace('“Predict” needs a direction: more or less uptake.','“Suggest” needs a possible direction: more or less uptake.').replace('<li>Sucrose uptake decreases</li>','<li>Sucrose uptake may decrease</li>').replace('Sucrose uptake <strong>decreases</strong>.','Sucrose uptake <strong>may decrease</strong>.');
 }
 if(rel==='marking.js'){
  assert(text.includes("id: 'alevel/co-transport'"));text=text.replace("id: 'alevel/co-transport'","id: 'ocr-biology-a/co-transport'").replaceAll('/alevel/#catchup-a2-active','/ocr-biology-a/module2/active/').replaceAll('/alevel/#lesson-a2-active','/ocr-biology-a/cells/revise/?lesson=active#lesson-a2-active');
  const back="back: { href: '/alevel/', label: 'Return to A-level Biology' }";assert(text.includes(back));text=text.replace(back,"back: { href: '/ocr-biology-a/module2/active/', label: 'Return to active transport' }");
  const stop='Reject: “stops”, because there is still a gradient.';assert(text.includes(stop));text=text.replace(stop,'In this model the remaining proton driving force is sufficient for uptake.');
  text=text.replace('“Predict” needs a direction: more or less uptake.','“Suggest” needs a possible direction: more or less uptake.').replaceAll('Sucrose uptake decreases','Sucrose uptake may decrease').replace('Sucrose uptake **decreases**.','Sucrose uptake **may decrease**.');
  const direct='Reject: “the carrier uses ATP”.';assert(text.includes(direct));text=text.replace(direct,'The co-transporter does not hydrolyse ATP directly; the sodium gradient depends on ATP used by the pump.');
  const old='Reject: “facilitated diffusion” and “active transport” on its own.';assert(text.includes(old));text=text.replace(old,'Name co-transport. Describe carbohydrate moving together with protons; “active transport of sucrose” alone does not explain the mechanism.');
 }
 if(rel==='index.html')text=text.replace('</head>','<link rel="stylesheet" href="/ocr-biology-a/skin.css"></head>').replace(/(class="narajos-course" href=")[^"]*(">)A-level Biology/,'$1/ocr-biology-a/$2OCR Biology A');
 files[to+rel]=text;
}
for(const k in files)files[k]=buttonWords(files[k]);
for(const name in files)files[name]=currentFooter(files[name]);
if(process.argv.includes('--verify')){for(const [path,text] of Object.entries(files))assert.equal(readFileSync(path,'utf8'),text,`${path} differs from its adapted copy`);console.log(`OCR co-transport practice: ${Object.keys(files).length} copied files match the declared adaptations.`);}else{for(const [path,text] of Object.entries(files)){mkdirSync(dirname(path),{recursive:true});writeFileSync(path,text);}console.log(`Generated hidden OCR co-transport practice from ${Object.keys(files).length} copied source files.`);}
