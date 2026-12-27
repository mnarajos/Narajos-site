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
replace('In the exam, name the active site, link its shape to tertiary structure, and say whether enzyme–substrate complexes form. “The enzyme is not complementary” is too vague, and “E-S” on its own is not accepted.', 'For a clear explanation, name the active site, link its shape to the enzyme’s tertiary structure, and say whether enzyme–substrate complexes form. Writing enzyme–substrate complex in full makes the meaning clear.');
replace('Maltase hydrolyses maltose but not sucrose. Which explanation would score the marks?', 'Maltase hydrolyses maltose but not sucrose. Which explanation is most complete?');
replace('The active site of maltase has a specific shape due to its tertiary structure; sucrose is not complementary to it, so no enzyme–substrate complexes form', 'The tertiary structure of maltase gives its active site a specific shape; sucrose is not complementary to it, so no enzyme–substrate complexes form');
replace('Look for the answer that names the active site, its tertiary structure and enzyme–substrate complexes.', 'Look for the answer that links the enzyme’s tertiary structure to its active site and mentions enzyme–substrate complexes.');
replace('Which answer scores more?', 'Compare the explanations');
replace('The active site of A has a specific tertiary structure. Cellulose is not complementary to the active site, so no enzyme–substrate complexes form.', 'The tertiary structure of enzyme A gives its active site a specific shape. Cellulose is not complementary to the active site, so no enzyme–substrate complexes form.');
replace('Answer 2 scores more, because it names the active site, links it to tertiary structure and says no enzyme–substrate complexes form', 'Answer 2 is more complete, because it names the active site, links its shape to the enzyme’s tertiary structure and says no enzyme–substrate complexes form');
replace('They score the same, because both say “not complementary”', 'Both explanations are equally complete, because both say “not complementary”');
replace('Answer 1 scores more, because it is more concise', 'Answer 1 is more complete, because it is more concise');
replace('Answer 2 scores more, because it is longer', 'Answer 2 is more complete simply because it is longer');
replace('Answer 2 scores more: it names the active site, links its shape to tertiary structure and says no enzyme–substrate complexes form.', 'Answer 2 is more complete: it names the active site, links its shape to the enzyme’s tertiary structure and says no enzyme–substrate complexes form.');
replace('The active site changes shape slightly as cellulose binds, putting strain on the glycosidic bonds', 'The active site changes shape slightly as cellulose binds, which can put strain on glycosidic bonds');
replace('this puts strain on bonds in the substrate and lowers the activation energy.', 'this can put strain on bonds in the substrate, helping to lower the activation energy.');
replace('The active site changes shape slightly as cellulose binds, putting strain on the glycosidic bonds, so less activation energy is needed.', 'The active site changes shape slightly as cellulose binds, which can put strain on glycosidic bonds and help lower the activation energy.');
replace("Answer 1 does not name the active site, which AQA examiners reported as a common reason for losing marks.", "Answer 1 does not name the active site, so it misses the key part of the explanation.");
replace("Both have a fructose unit at the end, joined by a glycosidic bond, so both can bind; the rest of inulin makes it a poorer fit, so fewer enzyme–substrate complexes form.", "Both have a fructose unit at the end, joined by a glycosidic bond. This may allow both to bind; the rest of inulin could affect binding or the reaction rate. The result alone does not establish why the rates differ.");
// The explanation appears in both the choice and the model answer.
replace("The end of inulin is similar to part of sucrose, so it can bind to the active site, but it is less complementary, so fewer enzyme–substrate complexes form", "The end of inulin is similar to part of sucrose, so it may bind to the active site, but differences may reduce binding or the reaction rate");
replace("The end of inulin is similar to part of sucrose, so it can bind to the active site, but it is less complementary, so fewer enzyme–substrate complexes form", "The end of inulin is similar to part of sucrose, so it may bind to the active site, but differences may reduce binding or the reaction rate");
replace('window.ALevelPolymerEvidence = {','window.OcrPolymerEvidence = {');
replace("Inulin is unbranched; starch is (coiled and) branched.", "The inulin shown is unbranched; starch contains unbranched amylose and branched amylopectin.");
replace("Inulin is unbranched, but starch is branched.", "The inulin shown is unbranched, whereas starch contains both unbranched amylose and branched amylopectin.");
replace("Equal masses of inulin and agavin are used.", "Equal masses of inulin and agavin are used. Assume equal numbers of comparable-length molecules, with their ends equally accessible to the enzyme.");
replace("The bacteria use the fructose in respiration, releasing energy for growth and cell division.", "The bacteria use fructose in respiration or fermentation, releasing energy for growth and cell division.");
replace("The bacteria use the fructose in respiration, releasing energy for growth and cell division, so their number increases.", "The bacteria use fructose in respiration or fermentation, releasing energy for growth and cell division, so their number may increase.");
replace("Inulin has one glucose unit at one end.", "The model shows one glucose unit at one end.");
replace("<p>“E-S” on its own does not get the mark. Ignore “lock and key”.</p>", "<p>Write enzyme–substrate complex in full and explain the active site.</p>");
replace("<p>Ignore “same shape”. “E-S” on its own does not get the mark.</p>", "<p>Name the active site and write enzyme–substrate complex in full.</p>");
replace('revise.href = `#lesson-a1-${concept}`;', "revise.href = '/ocr-biology-a/cells/revise/?lesson=polysaccharides#lesson-a1-polysac';");
const enzymeTarget='public/ocr-biology-a/module2/enzymes/polymer/';
const polyHref="topicHref: '/ocr-biology-a/module2/polysaccharides/'";
const polyRevise="revise.href = '/ocr-biology-a/cells/revise/?lesson=polysaccharides#lesson-a1-polysac';";
assert(js.includes(polyHref)&&js.includes(polyRevise),'Missing polymer route anchors');
const enzymeJs=js.replace(polyHref,"topicHref: '/ocr-biology-a/module2/enzymes/'")
 .replace(polyRevise,"revise.href = '/ocr-biology-a/cells/revise/?lesson=enzymes#lesson-a1-enzymes';");
const css=readFileSync(source+'learning.css','utf8');
const files={[target+'pilot.js']:js,[target+'learning.css']:css,[enzymeTarget+'pilot.js']:enzymeJs,[enzymeTarget+'learning.css']:css};
if(process.argv.includes('--verify')){for(const [path,v] of Object.entries(files))assert.equal(readFileSync(path,'utf8'),v,`${path} is stale`);console.log('Both OCR polymer pilots match the copied source and declared adaptations.');}
else{for(const dir of [target,enzymeTarget])mkdirSync(dir,{recursive:true});for(const [path,v] of Object.entries(files))writeFileSync(path,v);console.log('Generated both hidden OCR polymer pilots from the full source.');}
