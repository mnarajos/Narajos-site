import {currentFooter} from './ocr-current-footer.mjs';
import {buttonWords} from './ocr-button-words.mjs';
import assert from 'node:assert/strict';import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
let html=readFileSync('data/ocr-biology-a/module2/source-code/beetroot.html','utf8');const css=readFileSync('data/ocr-biology-a/module2/source-code/beetroot.css','utf8');
function replace(from,to){assert(html.includes(from),`Missing beetroot-simulation source anchor: ${from}`);html=html.replace(from,to);}
replace('<head>','<head><meta name="robots" content="noindex, nofollow">');
html=html.replaceAll('https://narajos.com/alevel/beetroot/','https://narajos.com/ocr-biology-a/module2/membranes/practical/').replaceAll('AQA A-level&nbsp;Biology','OCR Biology A').replaceAll('AQA A-level Biology','OCR Biology A').replaceAll('Narajos Keystone logo with OCR Biology A','Narajos Biology resources').replaceAll('Membrane permeability in beetroot (RP4)','Membrane permeability in beetroot').replaceAll('kst-rp4-v1','narajos.ocr-a.biology.membrane.simulation.v1');
replace('href="/alevel/" aria-label="OCR Biology A, Narajos Keystone"','href="/ocr-biology-a/module2/membranes/" aria-label="OCR Biology A membrane lesson"');
replace('<a href="/alevel/#practical-4">← Back to required practical 4</a>','<a href="/ocr-biology-a/module2/membranes/">← Back to the membrane lesson</a>');
replace('<p class="spec">3.2.3 · Required practical 4</p>','<p class="spec">OCR Biology A · 2.1.5(c)</p>');
replace('Compare the AQA example','Compare published reference data');
replace('<a href="/alevel/#catchup-a2-membrane">Review membrane structure and permeability</a> · <a href="/alevel/#practical-4-practice">Independent Practice</a>','<a href="/ocr-biology-a/module2/membranes/">Review membrane structure and permeability</a>');
replace('<b>Published and simulated data.</b> Only values labelled','<b>Published and simulated data.</b> The AQA handbook is a credited data source, not an OCR requirement. Only values labelled');
replace('Damage by ice crystals is not in the AQA specification, but questions may give you the information.','Freezing can be supplied as an unfamiliar application context.');
replace('return "/alevel/#practical-4?route=challenge"+(["revise-barriers","revise-method","revise-evidence","revise-transfer"].includes(origin)?"&return="+origin:"");','return "/ocr-biology-a/module2/membranes/";');
replace('if(["data","change"].includes(id))return "/alevel/#practical-4-practice";','if(["data","change"].includes(id))return "/ocr-biology-a/module2/membranes/";');
replace('return "/alevel/beetroot/";','return "/ocr-biology-a/module2/membranes/practical/";');
replace('return "Back to RP4 Challenge";','return "Back to the membrane lesson";');replace('return "Back to Independent Practice";','return "Back to the membrane lesson";');
replace(`{t:"Shaking gently once a minute",ok:false,fb:"That is the handbook's method."}],\n  why:`, `{t:"Shaking gently once a minute",ok:false,fb:"That is the handbook's method."}], setOk:true,\n  why:`);
replace('{t:"Leave each tube for a different time",ok:false,fb:"The time must be the same."}],\n  why:', '{t:"Leave each tube for a different time",ok:false,fb:"The time must be the same."}], setOk:true,\n  why:');
replace('Cold does not denature them in this way.','The absorbance does not establish whether membrane proteins denatured.');
// Qualify the model's assumptions and avoid treating an unusual repeat as automatically discardable.
replace('Pigment keeps leaking for as long as the discs are in','Pigment can continue to leak during the longer exposure');
replace('Damaged membranes do not repair in minutes.','The model predicts more leakage; a longer exposure does not establish membrane repair.');
replace('In 5 extra minutes, evaporation is tiny.','Consider pigment release; evaporation would need to be assessed under the actual conditions.');
replace('Leakage goes on while damaged cells are in the water, so the time must be the same for every tube and the discs must be removed at the end.','In this model, more pigment leaks during the longer exposure. Keep exposure time the same for each tube and remove the discs at the end.');
replace('Repeats let you identify anomalous results. A mean of the other results reduces the effect of random error.','Repeats help identify unusual results. Investigate any anomaly before deciding whether to exclude it; a mean of valid repeats reduces the effect of random error.');
replace('Leakage cannot show which part of the membrane changed (bilayer fluidity also increases)','Leakage cannot show which part of the membrane changed; changes in bilayer organisation may also contribute');
// Distinguish the model's predictions from outcomes that are guaranteed in real tissue.
replace('Skip the rinsing. Predict the readings compared with rinsed discs.','In this model, skip the rinsing. Predict the readings compared with rinsed discs.');
replace('The extra pigment comes from cells burst by cutting, not from leaky membranes, so it raises every reading.','In this model, pigment from cells cut open adds to every reading. Rinsing removes pigment from cut surfaces.');
replace('Without rinsing, pigment from cut cells adds to every reading.','Without rinsing, pigment from cut cells can add to the readings.');
replace('Three steps let the discs, or the time they spent in the water, differ between tubes.','Unequal disc size and timing add variation; unrinsed pigment can increase readings.');
replace('Fine steps, but where nothing changes.','This narrow range misses the steep rise shown in the first run.');
replace('Temperatures outside that range add little','The first run provides comparison points outside the refined range');
replace('Readings outside it add little. I would repeat each temperature and use a mean,','The first run provides comparison points outside this range. I would repeat each temperature and use a mean,');
assert(html.includes('narajos.ocr-a.biology.membrane.simulation.v1'));const dir='public/ocr-biology-a/module2/membranes/practical/',files={[dir+'index.html']:html,[dir+'investigation.css']:css};
for(const k in files)files[k]=buttonWords(files[k]);
for(const name in files)files[name]=currentFooter(files[name]);
if(process.argv.includes('--verify')){for(const [path,contents] of Object.entries(files))assert.equal(readFileSync(path,'utf8'),contents,`${path} differs from the adapted copy`);console.log('OCR beetroot simulation matches the copied source and declared adaptations.');}else{mkdirSync(dir,{recursive:true});for(const [path,contents] of Object.entries(files))writeFileSync(path,contents);console.log('Generated hidden OCR beetroot simulation from the complete copied source.');}
