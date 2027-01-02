import {currentFooter} from './ocr-current-footer.mjs';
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
html=rep(html,'<p class="breadcrumb"><a href="/alevel/#topic-a1">← Topic 1: Biological molecules</a></p>','<p class="breadcrumb"><a href="/ocr-biology-a/module2/polysaccharides/">← Polysaccharides</a></p><p><strong>OCR Biology A</strong></p>');
const before=html.indexOf('<p class="ip-keep">'),after=html.indexOf('</p>',before);assert(before>=0&&after>before);
html=html.slice(0,before)+'<p class="ip-keep"><a href="/ocr-biology-a/module2/polysaccharides/polymer/#polymer-polysac?route=challenge">Try Challenge</a></p>'+html.slice(after+4);
js=rep(js,"id: 'alevel/polymer-evidence'","id: 'ocr-biology-a/polymer-evidence'");
js=rep(js,'So any extra loss with X or Y is due to the enzymes','So extra loss with X or Y can be compared with the buffer-only baseline');
js=rep(js,'so any extra loss with X or Y is **due to the enzymes**','so extra loss with X or Y can be compared with the **buffer-only baseline**');
js=js.replaceAll('/alevel/#catchup-a1-sugars','/ocr-biology-a/module2/sugars/').replaceAll('/alevel/#catchup-a1-polysac','/ocr-biology-a/module2/polysaccharides/').replaceAll('/alevel/#polymer-polysac?route=challenge','/ocr-biology-a/module2/polysaccharides/polymer/#polymer-polysac?route=challenge').replaceAll('/alevel/#topic-a1','/ocr-biology-a/module2/polysaccharides/').replaceAll('Return to Topic 1: Biological molecules','Return to polysaccharides');
js=rep(js,"var enzymes = { href: '/alevel/#catchup-a1-enzymes', label: 'Learn: how enzymes work' };","var enzymes = null; // OCR enzyme lesson is still in development.");
js=js.replaceAll('learn: enzymes, ','');
// Present explanations as possibilities when the observations do not prove a mechanism.
html=rep(html,'Preparation X may <u>not</u> break down N. Explain why.','Preparation X may contain an enzyme that acts on M. Suggest why it may <u>not</u> break down N.');
html=rep(html,'X was boiled, cooled and then used on M. The result was close to the buffer result. Explain why.','X was boiled, cooled and then used on M. The result was close to the buffer result. Suggest why.');
for(const [from,to] of [
 ['There is less M left to break down','Less substrate may be available to break down'],
 ['So fewer enzyme–substrate complexes form each minute','So fewer enzyme–substrate complexes may form each minute'],
 ['N has β(1→3) bonds, so it has a different shape from M','N has β(1→3) bonds, which can change its shape compared with M'],
 ['It is not complementary to the active site of the enzyme','It may not be complementary to the enzyme’s active site'],
 ['So enzyme–substrate complexes do not form','So enzyme–substrate complexes may not form'],
 ['The enzyme was denatured','The enzyme may have been denatured'],
 ['Hydrogen bonds broke, so the tertiary structure changed','Hydrogen bonds may have broken, changing the tertiary structure'],
 ['The active site is no longer complementary, so no enzyme–substrate complexes form','The active site may no longer be complementary, so fewer complexes form'],
 ['Reject: the enzyme is “killed”.','Enzymes are not living; describe them as denatured.']
]) { html=rep(html,from,to); js=rep(js,from,to); }
html=rep(html,'There is <strong>less M left</strong> to break down, so <strong>fewer enzyme–substrate complexes</strong> form each minute.','<strong>Less substrate may be available</strong>, so <strong>fewer enzyme–substrate complexes may form</strong> each minute.');
js=rep(js,'There is **less M left** to break down, so **fewer enzyme–substrate complexes** form each minute.','**Less substrate may be available**, so **fewer enzyme–substrate complexes may form** each minute.');
html=rep(html,'N has <strong>β(1→3)</strong> bonds, so it has a <strong>different shape</strong> from M. It is <strong>not complementary</strong> to the active site, so <strong>enzyme–substrate complexes</strong> do not form.','N has <strong>β(1→3)</strong> bonds, which can change its shape compared with M. It <strong>may not be complementary</strong> to the active site, so <strong>enzyme–substrate complexes may not form</strong>.');
js=rep(js,'N has **β(1→3)** bonds, so it has a **different shape** from M. It is **not complementary** to the active site, so **enzyme–substrate complexes** do not form.','N has **β(1→3)** bonds, which can change its shape compared with M. It **may not be complementary** to the active site, so **enzyme–substrate complexes may not form**.');
html=rep(html,'The enzyme was <strong>denatured</strong>. <strong>Hydrogen bonds</strong> broke, so the <strong>tertiary structure</strong> changed. The active site is no longer complementary, so no enzyme–substrate complexes form.','The enzyme may have been <strong>denatured</strong>. <strong>Hydrogen bonds</strong> may have broken, changing its <strong>tertiary structure</strong>. The active site may no longer be complementary, so fewer complexes form.');
js=rep(js,'The enzyme was **denatured**. **Hydrogen bonds** broke, so the **tertiary structure** changed. The active site may no longer be complementary, so fewer complexes form.','The enzyme may have been **denatured**. **Hydrogen bonds** may have broken, changing its **tertiary structure**. The active site may no longer be complementary, so fewer complexes form.');
// The control lacks added preparation; the sample itself may contain enzymes.
js=rep(js,'The active site is no longer complementary, so no enzyme–substrate complexes form','The active site may no longer be complementary, so fewer complexes form');
for(const [from,to] of [
 ['Compare the bonds, then link to the active site, then to what cannot form.','Compare the bonds, then link to the active site and what may not form.'],
 ['To show how much M is lost without an enzyme','To show how much M is lost without added protein preparation']
]) {html=rep(html,from,to);js=rep(js,from,to);}
html=rep(html,'The buffer shows how much M is lost <strong>without an enzyme</strong>','The buffer shows how much M is lost <strong>without added protein preparation</strong>');
js=rep(js,'The buffer shows how much M is lost **without an enzyme**','The buffer shows how much M is lost **without added protein preparation**');
html=html.replace('</head>','<link rel="stylesheet" href="/ocr-biology-a/skin.css"></head>').replace(/(class="narajos-course" href=")[^"]*(">)A-level Biology/,'$1/ocr-biology-a/$2OCR Biology A');
const files={'index.html':html,'marking.js':js};
for(const name in files)files[name]=currentFooter(files[name]);
if(process.argv.includes('--verify')){for(const [name,data] of Object.entries(files))assert.equal(readFileSync(target+name,'utf8'),data);console.log('OCR polymer independent practice matches copied source and declared adaptations.');}
else{mkdirSync(target,{recursive:true});for(const [name,data] of Object.entries(files))writeFileSync(target+name,data);console.log('Generated OCR polymer independent-practice working copy.');}
