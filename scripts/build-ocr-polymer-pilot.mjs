import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const source='data/ocr-biology-a/module2/source-code/enzyme-support/alevel/polymer-specificity/';
const target='public/ocr-biology-a/module2/polysaccharides/polymer/';
let js=readFileSync(source+'learning.js','utf8');
const replace=(a,b)=>{assert(js.includes(a),`Missing source anchor: ${a}`);js=js.replace(a,b);};
replace("pageHeadingId: 'polymer-heading', topicHref: '#topic-a1'", "pageHeadingId: 'polymer-heading', topicHref: '/ocr-biology-a/module2/polysaccharides/'");
replace('narajos.alevel.polymer-evidence.v2.${concept}.','narajos.ocr-a.biology.polymer-evidence.v1.${concept}.');
replace('Chicory cells make inulin from fructose and glucose.', 'Inulin contains glucose and fructose units.');
replace("Induced fit: the active site changes shape slightly as the substrate binds, putting strain on bonds in the substrate and lowering the activation energy.", "Induced fit: the active site changes shape slightly as the substrate binds. This can strain bonds in the substrate, helping to lower the activation energy.");
replace("Answer 1 does not name the active site, which AQA examiners reported as a common reason for losing marks.", "Answer 1 does not name the active site, so it misses the key part of the explanation.");
replace("Both have a fructose unit at the end, joined by a glycosidic bond, so both can bind; the rest of inulin makes it a poorer fit, so fewer enzyme–substrate complexes form.", "Both have a fructose unit at the end, joined by a glycosidic bond. This may allow both to bind; the rest of inulin could affect binding or the reaction rate. The result alone does not establish why the rates differ.");
// The explanation appears in both the choice and the model answer.
replace("The end of inulin is similar to part of sucrose, so it can bind to the active site, but it is less complementary, so fewer enzyme–substrate complexes form", "The end of inulin is similar to part of sucrose, so it may bind to the active site, but differences may reduce binding or the reaction rate");
replace("The end of inulin is similar to part of sucrose, so it can bind to the active site, but it is less complementary, so fewer enzyme–substrate complexes form", "The end of inulin is similar to part of sucrose, so it may bind to the active site, but differences may reduce binding or the reaction rate");
replace('window.ALevelPolymerEvidence = {','window.OcrPolymerEvidence = {');
replace("<p>“E-S” on its own does not get the mark. Ignore “lock and key”.</p>", "<p>Write enzyme–substrate complex in full and explain the active site.</p>");
replace("<p>Ignore “same shape”. “E-S” on its own does not get the mark.</p>", "<p>Name the active site and write enzyme–substrate complex in full.</p>");
replace('revise.href = `#lesson-a1-${concept}`;', "revise.href = '/ocr-biology-a/cells/revise/?lesson=polysaccharides#lesson-a1-polysac';");
const files={'pilot.js':js,'learning.css':readFileSync(source+'learning.css','utf8')};
if(process.argv.includes('--verify')){for(const [n,v] of Object.entries(files))assert.equal(readFileSync(target+n,'utf8'),v);console.log('OCR polymer pilot matches copied source and declared adaptations.');}
else{mkdirSync(target,{recursive:true});for(const [n,v] of Object.entries(files))writeFileSync(target+n,v);console.log('Generated hidden OCR polymer pilot from full source.');}
