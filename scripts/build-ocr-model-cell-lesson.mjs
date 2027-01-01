import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
const review=JSON.parse(readFileSync('data/ocr-biology-a/module2/model-cell-review.json','utf8'));
assert.equal(review.status,'working-copy-not-for-learner-display');
const dir='public/ocr-biology-a/module2/model-cell/';
let html=readFileSync('public/ocr-biology-a/module2/monomers/index.html','utf8');
for(const [a,b] of [
 ['Explore biological monomers and polymers','Explore surface area to volume and model cells'],
 ['Monomers, polymers and reactions','Surface area to volume and model cells'],
 ['/ocr-biology-a/module2/monomers/','/ocr-biology-a/module2/model-cell/'],
 ['OCR A-level Biology A · Biological molecules','OCR A-level Biology A · Transport in cells'],
 ['/ocr-biology-a/module2/monomers-vocabulary.js','/ocr-biology-a/module2/model-cell-vocabulary.js']
]){assert(html.includes(a),`Missing page anchor ${a}`);html=html.replaceAll(a,b);}
const anchor='<script src="/alevel/catchup-figures.js"></script>';
assert(html.includes(anchor));html=html.replace(anchor,anchor+'<script src="/alevel/catchup-exchange-figures.js"></script><script src="/alevel/catchup-risk-surface-figures.js"></script><script src="/alevel/catchup-single-cell-exchange.js"></script>');
let trial=readFileSync('public/ocr-biology-a/module2/monomers/trial.js','utf8');
for(const [a,b] of [['OcrMonomersCopy','OcrModelCellCopy'],['monomers','model-cell'],['monopoly','sav'],["'a1'","'a3'"],['#lesson-a1-sav','#lesson-a3-sav'],['ALevelBiomoleculeExtraFigures','ALevelRiskSurfaceFigures']]){assert(trial.includes(a),`Missing trial anchor ${a}`);trial=trial.replaceAll(a,b);}
const lesson='/* OCR Biology A: unmerged working copy; review remains in progress. */\nwindow.OcrModelCellCopy = '+JSON.stringify({concept:review.concept,takeHome:review.takeHome,challenge:review.challenge},null,2)+';\n';
const exam='/* OCR Biology A: original practice informed by the cited OCR mark scheme. */\nwindow.OcrExamTrapKey="module2-model-cell";\nwindow.OcrExamTraps='+JSON.stringify({'module2-model-cell':[review.examTrap]},null,2)+';\n';
const files={'index.html':html,'trial.js':trial,'lesson.js':lesson,'exam-tips.js':exam};
for(const [name,data] of Object.entries(files)){if(process.argv.includes('--verify'))assert.equal(readFileSync(dir+name,'utf8'),data,`${name} is stale`);else{mkdirSync(dir,{recursive:true});writeFileSync(dir+name,data);}}
console.log(`Hidden OCR model-cell lesson ${process.argv.includes('--verify')?'verified':'built'} with copied Learn, Revise and Challenge material.`);
