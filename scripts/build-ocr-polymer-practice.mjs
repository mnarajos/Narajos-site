import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const root='data/ocr-biology-a/module2/source-code/enzyme-support/alevel/independent-practice/polymer-evidence/';
const target='public/ocr-biology-a/module2/polysaccharides/practice/';
let html=readFileSync(root+'index.html','utf8'),js=readFileSync(root+'marking.js','utf8');
const rep=(s,a,b)=>{assert(s.includes(a),`Missing source anchor: ${a}`);return s.replace(a,b);};
html=rep(html,'<head>','<head><meta name="robots" content="noindex, nofollow">');
html=html.replaceAll('https://narajos.com/alevel/independent-practice/polymer-evidence/','https://narajos.com/ocr-biology-a/module2/polysaccharides/practice/').replaceAll('/alevel/independent-practice/polymer-evidence/','/ocr-biology-a/module2/polysaccharides/practice/');
html=html.replaceAll('href="/alevel/"','href="/ocr-biology-a/module2/polysaccharides/"').replaceAll('AQA A-level Biology','OCR Biology A');
html=rep(html,'Calculate the decrease in M with X after 15 minutes that was due to X.','Calculate the additional decrease in M with X after 15 minutes compared with the buffer-only control.');
html=rep(html,'So any extra loss with X or Y is due to the enzymes','So extra loss with X or Y can be compared with the buffer-only baseline');
html=rep(html,'so any extra loss with X or Y is <strong>due to the enzymes</strong>','so extra loss with X or Y can be compared with the <strong>buffer-only baseline</strong>');
html=rep(html,'<p class="breadcrumb"><a href="/alevel/#topic-a1">← Topic 1: Biological molecules</a></p>','<p class="breadcrumb"><a href="/ocr-biology-a/module2/polysaccharides/">← Polysaccharides</a></p><p><strong>OCR Biology A · In development</strong></p>');
const before=html.indexOf('<p class="ip-keep">'),after=html.indexOf('</p>',before);assert(before>=0&&after>before);
html=html.slice(0,before)+'<p class="ip-keep"><a href="/ocr-biology-a/module2/polysaccharides/polymer/#polymer-polysac?route=challenge">Try Challenge</a></p>'+html.slice(after+4);
js=rep(js,"id: 'alevel/polymer-evidence'","id: 'ocr-biology-a/polymer-evidence'");
js=rep(js,'So any extra loss with X or Y is due to the enzymes','So extra loss with X or Y can be compared with the buffer-only baseline');
js=rep(js,'so any extra loss with X or Y is **due to the enzymes**','so extra loss with X or Y can be compared with the **buffer-only baseline**');
js=js.replaceAll('/alevel/#catchup-a1-sugars','/ocr-biology-a/module2/sugars/').replaceAll('/alevel/#catchup-a1-polysac','/ocr-biology-a/module2/polysaccharides/').replaceAll('/alevel/#polymer-polysac?route=challenge','/ocr-biology-a/module2/polysaccharides/polymer/#polymer-polysac?route=challenge').replaceAll('/alevel/#topic-a1','/ocr-biology-a/module2/polysaccharides/').replaceAll('Return to Topic 1: Biological molecules','Return to polysaccharides');
js=rep(js,"var enzymes = { href: '/alevel/#catchup-a1-enzymes', label: 'Learn: how enzymes work' };","var enzymes = null; // OCR enzyme lesson is still in development.");
js=js.replaceAll('learn: enzymes, ','');
const files={'index.html':html,'marking.js':js};
if(process.argv.includes('--verify')){for(const [name,data] of Object.entries(files))assert.equal(readFileSync(target+name,'utf8'),data);console.log('OCR polymer independent practice matches copied source and declared adaptations.');}
else{mkdirSync(target,{recursive:true});for(const [name,data] of Object.entries(files))writeFileSync(target+name,data);console.log('Generated OCR polymer independent-practice working copy.');}
