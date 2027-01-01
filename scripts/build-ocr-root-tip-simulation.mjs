import {buttonWords} from './ocr-button-words.mjs';
import assert from 'node:assert/strict';import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
let html=readFileSync('data/ocr-biology-a/module2/source-code/root-tip-mitosis.html','utf8');
const rep=(a,b)=>{assert(html.includes(a),`Missing source anchor: ${a}`);html=html.replace(a,b);};
html=html.replaceAll("https://narajos.com/assets/social/alevel-v1.png", "https://narajos.com/assets/social/keystone-v1.png").replaceAll("Narajos Keystone logo with AQA A-level Biology", "Narajos Keystone logo");
rep('<head>','<head><meta name="robots" content="noindex, nofollow">');
html=html.replaceAll('https://narajos.com/alevel/root-tip-mitosis/','https://narajos.com/ocr-biology-a/module2/mitosis/root-tip/').replaceAll('Mitosis in root tips (RP2)','Mitosis in root tips');
rep('href="/alevel/" aria-label="AQA A-level Biology, Narajos Keystone"','href="/ocr-biology-a/module2/mitosis/" aria-label="OCR Biology A mitosis"');
rep('AQA A-level&nbsp;Biology</span></a>','OCR Biology A</span></a>');
rep('<p><a href="/alevel/#practical-2">← Return to required practical 2</a></p>','<p><a href="/ocr-biology-a/module2/mitosis/">← Return to mitosis</a></p>');
rep('<p class="spec">3.2.2 · Required practical 2</p>','<p class="spec">OCR Biology A</p>');
rep('<h1>Mitosis in root tips</h1>','<h1>Mitosis in root tips</h1><p><small style="font-size:1em">Source: AQA handbook. The method and drawing guidance are examples, not OCR requirements.</small></p>');
rep('const SKEY="kst-rp2-v1";','const SKEY="narajos.ocr-a.biology.mitosis.root-tip.v1";');
rep('These cells stop dividing. They get longer, then become specialised.', 'Many cells leave the dividing region, elongate and differentiate; the positions of these regions vary with the root.');
rep('The final 1 mm holds the root cap and meristem.', 'In this simulated root, the final 1 mm includes the root cap and meristem.');
rep('The cells must not be damaged, or the stages cannot be identified.', 'Avoid damage that obscures the chromosomes or cell boundaries.');
// OCR H420/02 June 2024 Q17(b)(ii) asked candidates to draw one cell.
rep('Two cells is fine: draw no more than two or three.', 'Two cells is fine here. Follow the number requested.');
rep('A stage that lasts longer contains more of the cells.', 'In a representative sample of similarly cycling cells spread through the cycle, a longer stage will usually contain more cells.');
rep('Example: 5 of 200 cells are in metaphase, and the cell cycle takes 24 hours. ⟦5|200⟧ × 24 × 60 = 36 minutes.', 'For an estimate, assume a representative sample of similarly cycling cells spread through the cycle. If 5 of 200 cells are in metaphase and the cell cycle takes 24 hours, the estimated time is ⟦5|200⟧ × 24 × 60 = 36 minutes.');
// Clarify model assumptions without changing the pinned AQA source.
rep("AQA drawing rules: pencil outlines with no shading","Biological drawing conventions: pencil outlines with no shading");
rep("Root cap cells do not divide.","In this model, the mature root-cap cells shown are not dividing.");
rep("Division happens in the meristem, within about the first 1 to 2 mm. Behind it, cells elongate, then differentiate, and stop dividing.","In this simulated root, division is concentrated in the meristem near the tip. Further back, cells elongate and differentiate, and fewer are dividing.");
rep("Cells past the S phase (in G2 or mitosis) are unaffected and keep dividing. Only when they have finished does the index fall, so the effect is delayed.","In this simplified example, cells already past S phase can progress through mitosis. As fewer cells complete DNA replication and enter mitosis, the index may fall; the timing depends on the cells and conditions.");
rep("The final 1 mm holds the root cap and the meristem, where cells divide. Further back, cells elongate and then differentiate instead of dividing.","In this simulated root, the final 1 mm includes the root cap and dividing meristem. Further back, cells elongate and differentiate; the exact positions vary with the root.");
// Each answer field states whether its quantity has a unit. Invalid units are rejected.
rep('  if(t.read&&!res)h+=`<p class="spec">', '  if(!res)h+=`<p class="spec">${t.unit==="×"?"Magnification has no units. Type the number.":t.unit?"Type the number. The unit is given.":"Mitotic index and its summary statistics have no units. Type the number."}</p>`;\n  if(t.read&&!res)h+=`<p class="spec">');
rep('ST.wr[key]="Type a number. Standard form such as 7.8 × 10^-3 or 7.8e-3 is fine.";', 'ST.wr[key]=t.unit==="×"?"Magnification has no units. Type the number.":t.unit?"Check the unit: the answer is in "+t.unit+". Type the number.":"Mitotic index and its summary statistics have no units. Type the number.";');
rep('<span class="unit">${unit}</span></div>`;', '<span class="unit">${unit}</span></div><p class="spec">${unit==="×"?"Magnification has no units. Type the number.":unit===""?"This ratio has no units. Type the number.":unit==="divisions"?"Type the number.":"Type the number. The unit is given."}</p>`;');
rep('if([mm,mg,br].some(isNaN))return fail("Type all three numbers.");','if([mm,mg,br].some(isNaN))return fail("Check the entries. Magnification has no units; the two lengths are given in mm. Type the numbers.");');
assert.equal((html.match(/Type both numbers\./g)||[]).length,2);html=html.replaceAll("Type both numbers.","Check the units shown beside the boxes; type only the two numbers.");
for(const tail of [
  `{t:"Labels written outside the drawing",ok:false,fb:"Labels belong outside the drawing: that is correct."}],`,
  `{t:"Use a different stain at each temperature",ok:false,fb:"Stain should be kept the same."}],`
]){assert(html.includes(tail));html=html.replace(tail,tail+'setOk:true,');}
rep('Many of these are root cap cells: large, rounded and pale. They do not divide.', 'Many of these are root cap cells: large, rounded and pale. In this model they do not divide.');
// Describe the simulated root and the possible benefit of sampling without guarantees.
rep('The root cap at the very tip divides fastest of all","Root cap cells do not divide.', 'The root cap at the very tip divides fastest of all","In this model, the root-cap cells shown are not dividing.');
rep('More fields make the estimate for that root more precise.','More fields can make the estimate for that root more precise.');
rep('Several fields give a more representative count for one root','Several fairly chosen fields can give a more representative count for one root');
rep('Counting several fields of each root makes its mitotic index more representative, as long as fields are chosen without looking for dividing cells.','Counting several fairly chosen fields can make a root’s mitotic index more representative.');
const out='public/ocr-biology-a/module2/mitosis/root-tip/index.html';if(process.argv.includes('--verify')){assert.equal(readFileSync(out,'utf8'),buttonWords(html));console.log('OCR root-tip simulation matches copied source and declared adaptations.');}else{mkdirSync('public/ocr-biology-a/module2/mitosis/root-tip/',{recursive:true});writeFileSync(out,buttonWords(html));console.log('Generated hidden OCR root-tip simulation.');}
