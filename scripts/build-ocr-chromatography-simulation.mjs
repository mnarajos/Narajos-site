import {currentFooter} from './ocr-current-footer.mjs';
import {buttonWords} from './ocr-button-words.mjs';
import assert from 'node:assert/strict';import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';let html=readFileSync('data/ocr-biology-a/module2/source-code/chromatography-support/alevel/chromatography/index.html','utf8');const rep=(a,b)=>{assert(html.includes(a),`Missing chromatography simulation anchor: ${a}`);html=html.replace(a,b)};
rep('<head>','<head><meta name="robots" content="noindex, nofollow">');html=html.replaceAll('https://narajos.com/alevel/chromatography/','https://narajos.com/ocr-biology-a/module2/chromatography/practical/').replaceAll('href="/alevel/" aria-label="AQA A-level Biology, Narajos Keystone"','href="/ocr-biology-a/module2/chromatography/" aria-label="OCR Biology A chromatography lesson"').replaceAll('AQA A-level&nbsp;Biology','OCR Biology A').replaceAll('Narajos Keystone logo with AQA A-level Biology','Narajos Biology resources').replaceAll('/alevel/#practical-7?route=learn','/ocr-biology-a/module2/chromatography/practical/learn/#?route=learn').replaceAll('/alevel/#practical-7?route=revise','/ocr-biology-a/module2/chromatography/practical/learn/#?route=revise').replaceAll('/alevel/#practical-7?route=challenge','/ocr-biology-a/module2/chromatography/practical/learn/#?route=challenge').replaceAll('/alevel/#practical-7-practice','/ocr-biology-a/module2/chromatography/practical/practice/').replaceAll('/alevel/#practical-7','/ocr-biology-a/module2/chromatography/').replaceAll('3.5.1 · Required practical 7','OCR Biology A · 2.1.2(s)').replaceAll('required practical 7','chromatography lesson').replaceAll('Required practical 7','Chromatography investigation').replaceAll('kst-rp7','narajos.ocr-a.biology.chromatography.simulation').replace(/\bRP7\b/g,'chromatography');
rep('<main id="main" class="wrap" tabindex="-1">','<main id="main" class="wrap" tabindex="-1"><p><small style="font-size:1em">Source: AQA practical handbook. This example is not a prescribed OCR method.</small></p>');
rep('The amount affects how dark the spots are, not their Rf."}],','The amount affects how dark the spots are, not their Rf."}], setOk:true,');rep('That is the AQA method."}],','That is the AQA example method."}], setOk:true,');
// Rf is dimensionless; a measured distance retains its displayed unit.
rep('<span class="unit">${t.unit}</span>', '<span class="unit">${t.unit==="(no units)"?"":t.unit}</span>');
rep('  if(t.fmt)h+=`<p class="spec">', '  if(!res)h+=`<p class="spec">${t.unit==="(no units)"?"Rf has no units. Type the number.":"Type the number. The unit is given."}</p>`;\n  if(t.fmt)h+=`<p class="spec">');
rep('ST.wr[key]="Type a number. Standard form such as 7.8 × 10^-3 or 7.8e-3 is fine.";', 'ST.wr[key]=t.unit==="(no units)"?"Rf has no units. Type the number.":"Check the unit: the answer is in "+t.unit+". Type the number.";');
rep('J.feedback="Enter a number for Rf.";', 'J.feedback="Rf has no units. Type the number.";');
rep('<label class="numlab" for="rf-answer">Rf (to 2 decimal places)</label>', '<label class="numlab" for="rf-answer">Rf (to 2 decimal places)</label><p class="spec">Rf has no units. Type the number.</p>');
// Distinguish this simulated setup from what every real ink or tube must do.
rep("The ink runs and separates into coloured bands that mix with the pigment spots","In this model, the ink runs and separates into coloured bands that mix with the pigment spots");
rep("Ink is a mixture of dyes. Do dyes dissolve in this solvent?","Some inks contain dyes that dissolve in this solvent. What does the model show?");
rep("Ink dyes dissolve in the solvent and are separated too; pencil (graphite) does not dissolve","Soluble ink dyes can dissolve in the solvent and separate too; pencil graphite does not dissolve");
rep("Ink dyes dissolve and separate, contaminating the chromatogram.","Soluble ink dyes can dissolve and separate, contaminating the chromatogram.");
rep("Ink dissolves and contaminates the chromatogram.","Soluble ink dyes can dissolve and contaminate the chromatogram.");
rep("ink contains dyes that would dissolve and separate, contaminating the chromatogram.","some ink dyes can dissolve and separate, contaminating the chromatogram.");
rep("Keep the bung on so the air in the tube stays saturated with solvent vapour.","Keeping the bung on helps maintain solvent vapour in the tube and reduces evaporation.");
rep("Petroleum ether and propanone evaporate fast, and the pigments break down in light.","Petroleum ether and propanone evaporate fast, and pigments can fade or break down in light.");
rep("Ink would dissolve and separate, contaminating the chromatogram","Soluble ink dyes can dissolve and separate, contaminating the chromatogram");
rep("The amount affects how dark a spot is, not how far it travels.","In this simplified model, amount affects spot darkness rather than its Rf; overloaded samples can distort real spots.");
rep("The amount affects how dark the spots are, not their Rf.","In this simplified model, amount affects spot darkness rather than Rf; avoid overloading real samples.");
rep("Rf is a ratio, so time and amount do not need to match. Solvent, paper, technique and measuring point all do.","Exact run times and sample masses need not match for Rf. Use comparable conditions and avoid overloading the spot; solvent, paper, technique and measuring points matter.");
rep("Judging the centre of a spot and the position of the front is uncertain by about a millimetre, which changes Rf by about 0.01 to 0.02.","Judging the centre of a spot and the position of the front introduces measurement uncertainty. Its effect on Rf depends on the distances measured.");
rep("If the spot is under the solvent, the pigments dissolve into the solvent in the tube rather than being carried up the paper.","If the spot is under the solvent, pigments can dissolve into the solvent in the tube rather than being carried up the paper.");
rep("Propanone alone would make the spots run together near the front.","In this model, propanone alone makes the spots run together near the front.");
rep("Longer runs and smaller spots both improve separation.","A longer run and a smaller initial spot can improve separation, although real spots can also spread during a run.");
rep("Rf is a ratio, so short runs give the same Rf for separate spots.","In this ideal model, a short run gives a similar Rf for separate spots; real measurements can vary.");
// Keep the simulated open-tube timing and setup feedback consistent with the model.
rep('const TOP=100,FMAX=95,TF=18,END_T=TF*(TOP/FMAX)**2;            // front reaches the top edge at END_T min', 'const TOP=100,FMAX=95,TF=18;\nconst endTime=s=>TF*(TOP/(FMAX*(s.lid?1:.88)))**2; // model time at which the front reaches the top');
rep('cr.t>END_T+1.5', 'cr.t>endTime(cr.s)+1.5');
rep('Ink dyes dissolve and run with the pigments.', 'Ink dyes may dissolve and run with the pigments.');
rep('The pigments will dissolve into the solvent in the tube.', 'The pigments can dissolve into the solvent in the tube.');
rep('Solvent evaporates, so the front rises slowly and unevenly.', 'Solvent can evaporate, making the front uneven.');
rep('That is the AQA example method.', 'Crushing a leaf disc onto the line is one way to apply a sample.');
rep('Four errors: each would spoil the Rf values in a different way.', 'These four choices can make Rf values unreliable in different ways.');
// Keep predicted outcomes and visibility conditional on this model.
rep("Run the chromatogram with no bung on the tube. Predict the result.","In this model, run the chromatogram with no bung on the tube. Predict the result.");
rep("An open tube lets the solvent evaporate from the paper, so the front rises slowly and unevenly and Rf values become less accurate.","In this model, an open tube lets solvent evaporate, giving a slower, uneven front and less accurate Rf values.");
rep("Small, concentrated spots are easy to see and better separated.","A small spot can be concentrated and better separated.");
const dir='public/ocr-biology-a/module2/chromatography/practical/',path=dir+'index.html';if(process.argv.includes('--verify'))assert.equal(readFileSync(path,'utf8'),currentFooter(buttonWords(html)));else{mkdirSync(dir,{recursive:true});writeFileSync(path,currentFooter(buttonWords(html)));}console.log('OCR chromatography simulation '+(process.argv.includes('--verify')?'verified':'copied')+'.');
