import {currentFooter} from './ocr-current-footer.mjs';
import {buttonWords} from './ocr-button-words.mjs';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const source='data/ocr-biology-a/module2/source-code/glucose-calibration/alevel/glucose-calibration/';
const target='public/ocr-biology-a/module2/tests/calibration/';
let html=readFileSync(source+'index.html','utf8');
const replace=(a,b)=>{assert(html.includes(a),`Missing source anchor: ${a}`);html=html.replace(a,b);};
html=html.replaceAll("https://narajos.com/assets/social/alevel-v1.png", "https://narajos.com/assets/social/keystone-v1.png").replaceAll("Narajos Keystone logo with AQA A-level Biology", "Narajos Keystone logo");
replace('<head>','<head><meta name="robots" content="noindex, nofollow">');
html=html.replaceAll('https://narajos.com/alevel/glucose-calibration/','https://narajos.com/ocr-biology-a/module2/tests/calibration/');
replace('<title>Glucose calibration curve (RP11) – Narajos Keystone</title>','<title>Glucose calibration · OCR Biology A</title>');
replace('in an interactive RP11 simulation','in an interactive glucose-calibration simulation');
replace('href="/alevel/" aria-label="AQA A-level Biology, Narajos Keystone"','href="/ocr-biology-a/module2/tests/" aria-label="OCR Biology A biochemical tests"');
replace('AQA A-level&nbsp;Biology</span></a>','OCR Biology A</span></a>');
replace('<p class="crumb"><a href="/alevel/#practical-11">← Back to required practical 11</a></p>','<p class="crumb"><a href="/ocr-biology-a/module2/tests/">← Back to biochemical tests</a></p>');
replace('<p class="spec">3.6.4.2 · Required practical 11</p>','<p class="spec">OCR Biology A</p>');
replace('<h1>Glucose calibration curve</h1>','<h1>Glucose calibration curve</h1><p><small style="font-size:1em">Source: AQA handbook. The method and readings are examples, not OCR requirements.</small></p>');
html=html.replaceAll('/alevel/#catchup-a6-glucal','/ocr-biology-a/module2/tests/').replaceAll('/alevel/#practical-11-practice','/ocr-biology-a/module2/tests/');
html=html.replaceAll('href="/ocr-biology-a/module2/tests/">Worked practice</a>','href="/ocr-biology-a/module2/tests/">Biochemical tests lesson</a>');
replace('const SKEY="kst-rp11-v3";','const SKEY="narajos.ocr-a.biology.tests.calibration.v1";');
replace("Qualitative (ordinary) Benedict's gives a brick-red precipitate: this is the result to expect in most questions.","Qualitative (ordinary) Benedict's can give a coloured precipitate ranging from green to brick-red, depending on concentration and conditions.");
replace('When hot glucose touches a Cu²⁺ ion, the ion is reduced to copper(I); copper(I) ions join into precipitate that sinks.', 'In this simplified model, heated glucose reduces Cu²⁺ to copper(I), which joins into precipitate that sinks. No reaction is shown at room temperature.');
replace('What it does show: a Cu²⁺ ion is reduced only when glucose touches it, and only when hot; copper(I) joins into precipitate; when the Cu²⁺ is used up, extra glucose changes nothing.', 'In this model, heated glucose reduces Cu²⁺ to copper(I), which joins into precipitate. No reaction is shown at room temperature during the animation; in reality, the reaction can proceed slowly without heating. When the Cu²⁺ is used up in the model, extra glucose changes nothing.');
replace("qualitative (ordinary) Benedict\\'s gives a brick-red precipitate, not a white one.", "qualitative (ordinary) Benedict\\'s can give a coloured precipitate from green to brick-red, rather than the white precipitate of quantitative Benedict\\'s.");
replace('The glucose has already reacted.', 'The added reading is explained by light scattered by the precipitate.');
replace('The reaction has finished by the time of reading.', 'The tubes are cooled before reading; fingerprints on the cuvette affect the light reaching the detector.');
replace('Diluting X changes how much glucose it contains', 'Diluting X destroys the glucose in the sample');
replace('The dilution factor corrects for that.', 'Adding water lowers the concentration without destroying glucose; the dilution factor converts the reading back.');
replace('Glucose is normally all reabsorbed in the PCT.', 'Glucose is normally almost completely reabsorbed in the PCT.');
replace('Normally they reabsorb all of the glucose, so none is left in the urine.', 'Normally they reabsorb almost all of the glucose, so little is left in the urine.');
replace("Qualitative Benedict's: sample P has a lower % transmission than sample Q. Which contains more glucose?", "Qualitative Benedict's: samples P and Q contain glucose as their only reducing sugar and are tested under matching conditions. P has a lower % transmission. Which contains more glucose?");
replace("Fresh question: quantitative Benedict's. Sample P has a lower % transmission than sample Q. Which contains more glucose?", "Fresh question: quantitative Benedict's. Samples P and Q contain glucose as their only reducing sugar and are tested under matching conditions. P has a lower % transmission. Which contains more glucose?");
replace('Diluting brings Z into the range of the standards; the dilution factor converts the reading back.', 'Dilute Z by a known factor and check that its reading falls within the standards; then use the factor to calculate the original concentration.');
replace('It works only if Z is below 20, and it lands on the flattest part of the curve.', 'It brings Z within the standards only up to 20 and may leave the reading in the flatter part of the curve.');
replace('Z would read close to zero, and errors are multiplied by 100.', 'It may put the diluted reading close to zero, and errors are multiplied by 100.');
replace('Z: above the top standard, so it cannot be read or extrapolated', 'Z: above the top standard, so extrapolation would not give a reliable estimate');
replace('Z read above the top standard, so it could not be read or extrapolated;', 'Z read above the top standard, so extrapolation would not give a reliable estimate;');
replace('The 0 tube is the bluest tube, so every other tube absorbs less than the blank and reads below zero. The calibration still works, because standards and samples share the blank; some procedures use water instead to keep readings positive.', 'In this model the 0 tube is the bluest, so the other tubes absorb less than the blank and have negative readings. A colorimeter must be able to display those readings for this calibration to work. Some procedures use water as the blank instead.');
// Make the chosen dilution criterion explicit; another dilution can be reasonable with different information.
replace("You do not know how far above 10 mmol dm⁻³ Z is. Which dilution is the best first choice?", "Your first dilution should cover concentrations up to about 40 mmol dm⁻³ without making the sample unnecessarily dilute. Which choice fits that aim?");
// Preserve the complete multi-select sets; the source's five-option single-choice
// task is reduced to four, with the fifth option's teaching retained in feedback.
for(const tail of [
  `{t:"Colour after heating",ok:false,fb:"The colour is what you are measuring."}],`,
  `{t:"Using a 600 nm filter",ok:false,fb:"The handbook's filter for qualitative Benedict's."}],`,
  `{t:"Read the undiluted sample by extending the curve",ok:false,fb:"That is extrapolating beyond the standards."}],`
]){assert(html.includes(tail));html=html.replace(tail,tail+'setOk:true,');}
replace('The colour is what you are measuring.', 'The measured outcome in this method is absorbance.');
replace('The highest standard must be above the sample, or the sample cannot be read.', 'For interpolation, the sample reading must fall within the standard range; otherwise dilute and repeat, or treat extrapolation cautiously.');
replace('Multiply the top standard by the dilution factor. This is the highest concentration you could read.', 'Multiply the top standard by the dilution factor to find the highest original concentration covered by that standard range.');
replace('Any solid left in it stops light.', 'Suspended particles left in it scatter light and can affect the measured absorbance.');
const fifth=',O("0, 0.25, 0.5, 0.75, 1.0, 1.25","Too narrow: the estimate of 1.3 is beyond the top standard of 1.25.")';
assert(html.includes(fifth));html=html.replace(fifth,'');
html=html.replace('Several standards around Y can better define the local curve', 'A range ending at 1.25 mmol dm⁻³ would be too narrow for an estimate of 1.3. Several standards around Y can better define the local curve');
// Describe this model's outcomes and the effect of scattered light precisely.
replace('The urine tubes go into the bath 2 minutes after the standards. Predict the urine concentrations read from the curve.','In this model, the urine tubes go into the bath 2 minutes after the standards. Predict the concentrations read from the curve.');
replace("Less Cu²⁺ is reduced in 2 minutes, so the samples' absorbance is lower than standards of the same concentration. Heat everything together for the same time.","In this model, less Cu²⁺ is reduced in 2 minutes, so samples have lower absorbance than matched standards. Heat everything for the same time.");
replace('More light absorbed means less light transmitted','Less light reaches the detector, so transmission falls and the absorbance reading rises');
replace('Transmission is the light that gets through the sample; absorbance rises as transmission falls.','Transmission is the light reaching the detector. The absorbance reading rises as transmission falls; suspended particles can also scatter light.');
replace('X has more glucose than that: its reading is higher.','In this example, X’s reading is higher than the 10 mmol dm⁻³ standard.');
replace("readings show the change caused by glucose.","readings show the change caused by reducing sugars such as glucose.");
replace('Run the method with patient X, whose urine is very high in glucose. Predict what you can read for X.','In this model, patient X’s urine is very high in glucose. Run the method and predict what you can read.');
const files={'index.html':html,'investigation.js':readFileSync(source+'investigation.js','utf8'),'investigation.css':readFileSync(source+'investigation.css','utf8')};
for(const k in files)files[k]=buttonWords(files[k]);
for(const name in files)files[name]=currentFooter(files[name]);
if(process.argv.includes('--verify')){for(const [name,data] of Object.entries(files))assert.equal(readFileSync(target+name,'utf8'),data,`${name} differs`);console.log('OCR glucose calibration matches the copied source and declared adaptations.');}
else{mkdirSync(target,{recursive:true});for(const [name,data] of Object.entries(files))writeFileSync(target+name,data);console.log('Generated hidden OCR glucose-calibration working copy.');}
