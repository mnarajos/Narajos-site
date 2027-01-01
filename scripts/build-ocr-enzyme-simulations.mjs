import {buttonWords} from './ocr-button-words.mjs';
import assert from 'node:assert/strict';import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
const base='data/ocr-biology-a/module2/source-code/enzyme-support/alevel/enzyme-rate/';
for(const suffix of ['', 'colorimeter/']){
 let html=readFileSync(base+suffix+'index.html','utf8');
 function replace(a,b){assert(html.includes(a),`Missing enzyme simulation anchor: ${a}`);html=html.replace(a,b);}
 replace('<head>','<head><meta name="robots" content="noindex, nofollow">');
 html=html.replaceAll('https://narajos.com/alevel/enzyme-rate/','https://narajos.com/ocr-biology-a/module2/enzymes/practical/').replaceAll('/alevel/enzyme-rate/colorimeter/','/ocr-biology-a/module2/enzymes/practical/colorimeter/').replaceAll('/alevel/enzyme-rate/','/ocr-biology-a/module2/enzymes/practical/').replaceAll('/alevel/#practical-1','/ocr-biology-a/module2/enzymes/').replaceAll('href="/alevel/" aria-label="AQA A-level Biology, Narajos.com"','href="/ocr-biology-a/module2/enzymes/" aria-label="OCR Biology A enzymes lesson"').replaceAll('Narajos Keystone logo with AQA A-level Biology','Narajos Biology resources').replaceAll('AQA A-level&nbsp;Biology','OCR Biology A').replaceAll('Required practical 1','Enzyme-rate investigation').replaceAll('required practical 1','enzyme-rate investigation').replaceAll('3.1.4.2 ·','OCR Biology A · 2.1.4(d) ·').replaceAll('The AQA method','Example method (adapted from AQA)').replaceAll('nj-rp1-colorimeter-v1','narajos.ocr-a.biology.enzymes.colorimeter.v1').replaceAll('nj-rp1-v1','narajos.ocr-a.biology.enzymes.simulation.v1').replace(/\bRP1\b/g,'enzyme-rate');
 html=html.replace(' aria-label="OCR Biology A enzymes lesson"','');
 replace('<main id="main" class="wrap" tabindex="-1">',`<main id="main" class="wrap" tabindex="-1"><p><small style="font-size:1em">${suffix ? 'Illustrative model informed by an AQA handbook example; it is not a prescribed OCR method.' : 'Simulated investigation informed by an AQA handbook example; it is not a prescribed OCR method.'}</small></p>`);
 if(!suffix){replace('<p class="lead">How does temperature affect how fast trypsin clears milk?</p>','<p class="lead">How does temperature affect how fast trypsin clears milk?</p><p><a href="/ocr-biology-a/module2/enzymes/practical/learn/">Enzyme-rate evidence Challenge</a> · <a href="/ocr-biology-a/module2/enzymes/practical/practice/">Independent practice</a></p>');replace('That is what you measure: the dependent variable."}],\n  why:', 'That is what you measure: the dependent variable."}], setOk:true,\n  why:');replace('That locates the optimum more precisely; it does not change the judgement."}],\n  why:', 'That locates the optimum more precisely; it does not change the judgement."}], setOk:true,\n  why:');}
 if(!suffix){
  replace("Bung the tube, invert it gently 5 times, return it to the bath and start timing","Start timing as the solutions meet; bung the tube, invert it gently 5 times and return it to the bath");
  replace("More casein would take longer to clear.","More casein can affect the time to reach the clearing end point.");
  replace("More enzyme gives more active sites, so a faster rate.","More enzyme provides more active sites and can increase the rate.");
  replace("pH changes the shape of the active site.","A change in pH can alter the active site and substrate binding.");
  replace("Heat alone does not hydrolyse casein; the boiled-trypsin control stayed cloudy.","In this model, the boiled-trypsin control stayed cloudy; active trypsin breaks down casein.");
  replace("Which would make the end point less subjective? Select all that apply.","Which would reduce variation in judging the end point or make it less subjective? Select all that apply.");
  replace("Subjectivity comes from judging when the X appears. Fixing who judges and what counts, or measuring instead of judging, reduces it.","A consistent observer and reference can reduce variation in judgement; a colorimeter gives an instrumental reading.");

  replace("Boiled trypsin cannot hydrolyse casein.","In this simulation, boiling inactivates the trypsin.");
  replace("Your highest rate was at a tested temperature; the true optimum could be anywhere near it.","Your highest observed rate was at a tested temperature; more temperatures are needed to investigate the optimum.");
  replace("Suggests smaller steps around 40 °C or a colorimeter","Suggests smaller steps around the observed peak or a colorimeter");
  replace("Vibrations break the bonds that hold the tertiary structure, so the active site is no longer complementary to the substrate.","High temperature can disrupt hydrogen and ionic bonds that maintain tertiary structure, changing the active site and its complementarity to the substrate.");
 }
 if(suffix){
  replace("At 40 °C, the rate falls because less casein is left.","In this model at 40 °C, the rate falls as less casein remains; a real reaction may have other influences.");
  replace("The reaction slows as casein is hydrolysed, so the average over the whole interval is lower than the rate at the start","In this model, the reaction slows as casein is hydrolysed, so the average rate of fall is lower than at the start");
  replace("The initial rate is the rate at the very start, when the casein concentration is known and highest, before it falls.","The initial rate describes the start, before the casein concentration falls.");
  replace("The tangent correctly shows the rate at the start, before denaturation.","In this model, the tangent shows the rate at the start, before simulated loss of activity.");
 }
 const dir='public/ocr-biology-a/module2/enzymes/practical/'+suffix,path=dir+'index.html';if(process.argv.includes('--verify'))assert.equal(readFileSync(path,'utf8'),buttonWords(html),`${path} is stale`);else{mkdirSync(dir,{recursive:true});writeFileSync(path,buttonWords(html));}
}
console.log(`Original enzyme-rate and colorimeter simulations ${process.argv.includes('--verify')?'verified':'copied'} with OCR working routes, example attribution and separate storage.`);
