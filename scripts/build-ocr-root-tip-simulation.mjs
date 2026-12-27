import assert from 'node:assert/strict';import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
let html=readFileSync('data/ocr-biology-a/module2/source-code/root-tip-mitosis.html','utf8');
const rep=(a,b)=>{assert(html.includes(a),`Missing source anchor: ${a}`);html=html.replace(a,b);};
rep('<head>','<head><meta name="robots" content="noindex, nofollow">');
html=html.replaceAll('https://narajos.com/alevel/root-tip-mitosis/','https://narajos.com/ocr-biology-a/module2/mitosis/root-tip/').replaceAll('Mitosis in root tips (RP2)','Mitosis in root tips');
rep('href="/alevel/" aria-label="AQA A-level Biology, Narajos Keystone"','href="/ocr-biology-a/module2/mitosis/" aria-label="OCR Biology A mitosis"');
rep('AQA A-level&nbsp;Biology</span></a>','OCR Biology A</span></a>');
rep('<p><a href="/alevel/#practical-2">← Return to required practical 2</a></p>','<p><a href="/ocr-biology-a/module2/mitosis/">← Return to mitosis</a></p>');
rep('<p class="spec">3.2.2 · Required practical 2</p>','<p class="spec">OCR Biology A · In development</p>');
rep('<h1>Mitosis in root tips</h1>','<h1>Mitosis in root tips</h1><p><strong>In development.</strong> The credited AQA handbook method and drawing guidance are examples, not OCR requirements.</p>');
rep('const SKEY="kst-rp2-v1";','const SKEY="narajos.ocr-a.biology.mitosis.root-tip.v1";');
rep('A stage that lasts longer contains more of the cells.', 'In a representative sample of similarly cycling cells spread through the cycle, a longer stage will usually contain more cells.');
rep('Example: 5 of 200 cells are in metaphase, and the cell cycle takes 24 hours. ⟦5|200⟧ × 24 × 60 = 36 minutes.', 'For an estimate, assume a representative sample of similarly cycling cells spread through the cycle. If 5 of 200 cells are in metaphase and the cell cycle takes 24 hours, the estimated time is ⟦5|200⟧ × 24 × 60 = 36 minutes.');
for(const tail of [
  `{t:"Labels written outside the drawing",ok:false,fb:"Labels belong outside the drawing: that is correct."}],`,
  `{t:"Use a different stain at each temperature",ok:false,fb:"Stain should be kept the same."}],`
]){assert(html.includes(tail));html=html.replace(tail,tail+'setOk:true,');}
const out='public/ocr-biology-a/module2/mitosis/root-tip/index.html';if(process.argv.includes('--verify')){assert.equal(readFileSync(out,'utf8'),html);console.log('OCR root-tip simulation matches copied source and declared adaptations.');}else{mkdirSync('public/ocr-biology-a/module2/mitosis/root-tip/',{recursive:true});writeFileSync(out,html);console.log('Generated hidden OCR root-tip simulation.');}
