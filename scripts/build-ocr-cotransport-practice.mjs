import assert from 'node:assert/strict';import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';import {dirname} from 'node:path';
const manifest=JSON.parse(readFileSync('data/ocr-biology-a/module2/cotransport-practice-source.json','utf8')),from='public/alevel/independent-practice/co-transport/',to='public/ocr-biology-a/module2/active/practice/';const files={};
for(const [original,info] of Object.entries(manifest.files)){let text=readFileSync(info.copy,'utf8');const rel=original.slice(from.length);if(/\.(?:html|js)$/.test(rel)){text=text.replaceAll('/alevel/independent-practice/co-transport/','/ocr-biology-a/module2/active/practice/').replaceAll('https://narajos.com/alevel/independent-practice/co-transport/','https://narajos.com/ocr-biology-a/module2/active/practice/').replaceAll('Narajos Keystone logo with AQA A-level Biology','Narajos Biology resources');}
 if(rel==='index.html'){
  assert(text.includes('<head>')&&text.includes('<h1>Co-transport: same direction, different gradients</h1>'));
  text=text.replace('<head>','<head><meta name="robots" content="noindex, nofollow">').replace('<h1>Co-transport: same direction, different gradients</h1>','<h1>Co-transport: same direction, different gradients</h1><p><strong>OCR Biology A · In development</strong></p>').replaceAll('href="/alevel/"','href="/ocr-biology-a/module2/active/"').replace('← A-level Biology','← Active transport').replace('<p class="ip-noprint"><a href="/alevel/#catchup-a1-atp">ATP Learn</a></p>','<p class="ip-noprint">ATP lesson · In development</p>');
 }
 if(rel==='marking.js'){
  assert(text.includes("id: 'alevel/co-transport'"));text=text.replace("id: 'alevel/co-transport'","id: 'ocr-biology-a/co-transport'").replaceAll('/alevel/#catchup-a2-active','/ocr-biology-a/module2/active/').replaceAll('/alevel/#lesson-a2-active','/ocr-biology-a/cells/revise/?lesson=active#lesson-a2-active');
  const old='Reject: “facilitated diffusion” and “active transport” on its own.';assert(text.includes(old));text=text.replace(old,'Name co-transport. OCR H420/03 June 2025 Q1(c) also accepts “facilitated diffusion of carbohydrate together with protons” in that context; “active transport of sucrose” alone is not credited for that point.');
 }
 files[to+rel]=text;
}
if(process.argv.includes('--verify')){for(const [path,text] of Object.entries(files))assert.equal(readFileSync(path,'utf8'),text,`${path} differs from its adapted copy`);console.log(`OCR co-transport practice: ${Object.keys(files).length} copied files match the declared adaptations.`);}else{for(const [path,text] of Object.entries(files)){mkdirSync(dirname(path),{recursive:true});writeFileSync(path,text);}console.log(`Generated hidden OCR co-transport practice from ${Object.keys(files).length} copied source files.`);}
