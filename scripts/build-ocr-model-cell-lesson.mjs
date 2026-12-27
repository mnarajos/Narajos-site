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
const restored=structuredClone(JSON.parse(readFileSync('data/ocr-biology-a/module2/model-cell-aqa-source.json','utf8')).examTraps[0]);
restored.exam='In the same cool environment, a mouse and a horse maintain their body temperatures. Assume similar insulation and skin-to-air temperature differences. The mouse has a higher metabolic rate per gram. Explain why.';
restored.ask='Which word should be changed to describe energy transfer precisely?';
restored.why='Energy is transferred rather than created. Respiration transfers energy, some of which is released as heat.';
const exam='/* Adapted original practice; source is retained in the review data. */\nwindow.OcrExamTrapKey="module2-model-cell";\nwindow.OcrExamTraps={"module2-model-cell":['+JSON.stringify(review.examTrap)+',\n    '+JSON.stringify(restored,null,2).replace(/\n/g,'\n    ')+'\n  ]};\n';
const files={'index.html':html,'trial.js':trial,'lesson.js':lesson,'exam-tips.js':exam};
for(const [name,data] of Object.entries(files)){if(process.argv.includes('--verify'))assert.equal(readFileSync(dir+name,'utf8'),data,`${name} is stale`);else{mkdirSync(dir,{recursive:true});writeFileSync(dir+name,data);}}
console.log(`Hidden OCR model-cell lesson ${process.argv.includes('--verify')?'verified':'built'} with copied Learn, Revise and Challenge material.`);
