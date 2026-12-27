import assert from 'node:assert/strict';import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
const source=JSON.parse(readFileSync('data/ocr-biology-a/module2/water-practical-source.json','utf8'));let text=source.pilot.pilotSource;
function replace(from,to){assert(text.includes(from),`Missing water-practical source anchor: ${from}`);text=text.replace(from,to);}
replace('practicalId: "practical-3", pageHeadingId: "osmosis-page-heading", topicHref: "#topic-a2"','practicalId: "ocr-water-practical", pageHeadingId: "lesson-heading", topicHref: "/ocr-biology-a/module2/osmosis/"');
replace('storagePrefix: "narajos.osmosis-rp3.pilot.v1."','storagePrefix: "narajos.ocr-a.biology.osmosis.practical-pilot.v1."');
replace('Blotting prevents liquid on the surface from being included in the final mass.','Consistent gentle blotting reduces the contribution of surface liquid to the final mass.');
replace('A cylinder loses mass.</p><p><strong>Worked example:', 'A cylinder loses mass. Assume its mass change mainly reflects water movement rather than solute leakage.</p><p><strong>Worked example:');
replace('window.OsmosisPilot = pilot;','window.OcrWaterPracticalPilot = pilot;');assert(!/\bAQA\b|required practical/i.test(text),'AQA-only label remains in adapted pilot');
const dir='public/ocr-biology-a/module2/osmosis/practical/learn/',path=dir+'pilot.js';if(process.argv.includes('--verify')){assert.equal(readFileSync(path,'utf8'),text,'OCR water practical pilot is stale');console.log('OCR water practical pilot matches the copied source and declared adaptations.');}else{mkdirSync(dir,{recursive:true});writeFileSync(path,text);console.log('Generated OCR water practical pilot from the complete copied source.');}
