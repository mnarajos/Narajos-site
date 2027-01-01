import {reteach} from './ocr-reteach-overlay.mjs';import assert from 'node:assert/strict';import {execFileSync} from 'node:child_process';import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
let js=readFileSync('data/ocr-biology-a/module2/source-code/mitosis-pilot.js','utf8');
const revision=JSON.parse(readFileSync('data/ocr-biology-a/module2/mitindex-source.json','utf8')).sourceCommit;
assert.equal(js,execFileSync('git',['show',`${revision}:public/alevel/mitosis-pilot.js`],{encoding:'utf8'}),'Copied AQA mitosis pilot changed');
assert.deepEqual(readFileSync('data/ocr-biology-a/module2/source-code/rp2-onion-field-a.webp'),execFileSync('git',['show',`${revision}:public/assets/required-practicals/rp2-onion-field-a.webp`]));
const rep=(a,b)=>{assert(js.includes(a),`Missing source anchor: ${a}`);js=js.replace(a,b);};
rep('window.MitosisPilot =','window.OcrMitosisPracticalPilot =');
rep('practicalId: "practical-2", pageHeadingId: "mitosis-page-heading", topicHref: "#topic-a2", storagePrefix: "narajos.mitosis-rp2.pilot.v1."','practicalId: "ocr-mitosis-practical", pageHeadingId: "mitosis-page-heading", topicHref: "/ocr-biology-a/module2/mitosis/", storagePrefix: "narajos.ocr-a.biology.mitosis.pilot.v1."');
const out='public/ocr-biology-a/module2/mitosis/root-tip/learn/pilot.js';js=reteach(out,js);if(process.argv.includes('--verify')){assert.equal(readFileSync(out,'utf8'),js);console.log('OCR mitosis practical pilot matches the copied source and declared adaptations.');}else{mkdirSync('public/ocr-biology-a/module2/mitosis/root-tip/learn/',{recursive:true});writeFileSync(out,js);console.log('Generated hidden OCR mitosis practical pilot.');}
