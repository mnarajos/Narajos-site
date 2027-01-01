import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {buildOcrRevisePrototype} from './ocr-revise-prototype.mjs';

// The standalone page is generated from the existing AQA question engine and
// the reviewed OCR cells and membrane copies. The diffusion, active transport, osmosis and monomers working banks are
// explicitly labelled In development until its scientific review is complete.
const dir='public/ocr-biology-a/cells/revise/';
const result=buildOcrRevisePrototype({cellsReviewed:true,includeMembrane:true,includeDiffusion:true,includeActive:true,includeOsmosis:true,includeMonomers:true,includeSugars:true,includePolysaccharides:true,includeLipids:true,includeNucleic:true,includeAtp:true,includeTests:true,includeMitosis:true,includeMitindex:true,includeMeiosis:true,includeMeiosisVariation:true,includeProteins:true,includeEnzymes:true,includeEnzymeFactors:true,includeWater:true,includeReplication:true,includeGeneExpression:true,includeStemCells:true,includeSpecialised:true,includeChromatography:true,includeModelCell:true});
// Keep saved links to the retired passage Challenges working without opening a passage.
const legacyChallengeRedirect = `<script data-ocr-challenge-redirect>(()=>{const lesson=new URLSearchParams(location.search).get("lesson"),paths={"active-challenge":"/ocr-biology-a/module2/active/#ocr-active-challenge?route=challenge&task=ac-new-gradient","protein-challenge":"/ocr-biology-a/module2/proteins/#ocr-proteins-challenge?route=challenge&task=pr-new-bond"};if(paths[lesson])location.replace(paths[lesson]);})();</script>`;
result.html=result.html.replace('<head>', '<head>'+legacyChallengeRedirect);
// OCR A's own colours, after every shared stylesheet.
result.html=result.html.replace('</head>', '<link rel="stylesheet" href="/ocr-biology-a/skin.css"><script defer src="/ocr-biology-a/lesson-screen.js"></script><script defer src="/ocr-biology-a/skin.js"></script></head>');
const files={'index.html':result.html,'questions.js':result.questions,'photos.js':result.photoScript};
if(process.argv.includes('--verify')){
 for(const [name,contents] of Object.entries(files))if(readFileSync(dir+name,'utf8')!==contents)throw Error(`${dir+name} is stale; rebuild and review its changes`);
 console.log('Generated OCR Revise matches the source engine and declared course banks.');
}else{
 mkdirSync(dir,{recursive:true});
 for(const [name,contents] of Object.entries(files))writeFileSync(dir+name,contents);
 console.log('Generated OCR Revise from the source engine and declared course banks.');
}
