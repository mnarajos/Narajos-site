import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import {readPracticeContent} from './independent-practice-content.mjs';

const challenge = readFileSync('public/alevel/gene-expression-challenge/activity.js','utf8');
const assignment = readFileSync('public/alevel/independent-practice/gene-expression-evidence/index.html','utf8');
const complement = {A:'T',T:'A',C:'G',G:'C'};
const code = {AUG:'Met',GCU:'Ala',GCC:'Ala',UUU:'Phe',UUA:'Leu',UUG:'Leu',GAA:'Glu',GAG:'Glu',GGU:'Gly',AAG:'Lys',GUU:'Val',GGC:'Gly',CUU:'Leu',AGG:'Arg',UAA:'Stop'};
function transcribe(template){return [...template.replaceAll(' ','')].map(b=>complement[b]).join('').replaceAll('T','U');}
function translate(rna){const output=[];for(let i=0;i+3<=rna.length;i+=3){const aa=code[rna.slice(i,i+3)];assert(aa,`unknown codon ${rna.slice(i,i+3)}`);if(aa==='Stop')break;output.push(aa);}return output.join('–');}
const original=transcribe('TAC CGA AAA CTT CCA ATT');assert.equal(original,'AUGGCUUUUGAAGGUUAA');assert.equal(translate(original),'Met–Ala–Phe–Glu–Gly');
const deleted='AUGGCUUUGAAGGUUAA';assert.equal(translate(deleted),'Met–Ala–Leu–Lys–Val');assert.equal(deleted.slice(15),'AA');
const ip=transcribe('TAC CTT CCG GAA TCC ATT');assert.equal(ip,'AUGGAAGGCCUUAGGUAA');assert.equal(translate(ip),'Met–Glu–Gly–Leu–Arg');
const substitutions=[['CTT','CTC','GAA','GAG'],['GAA','ATT','CUU','UAA'],['TCC','TAC','AGG','AUG']];for(const [a,b,x,y] of substitutions){assert.equal(transcribe(a),x);assert.equal(transcribe(b),y);}
assert.equal(translate(transcribe('TAC CTT CCG ATT TCC ATT')),'Met–Glu–Gly');
assert.equal(translate(transcribe('TAC CTT CCG GAA TAC ATT')),'Met–Glu–Gly–Leu–Met');
assert.equal((30/45).toFixed(2),'0.67');assert.equal((9/20).toFixed(2),'0.45');
for(const value of ['AUG GCU UUG AAG GUU AA','not every later amino acid must change','does not establish that it does']) assert(challenge.includes(value),value);
for(const value of ['AUG GAA GGC CUU AGG UAA','Met–Glu–Gly–Leu–Arg','0.67','0.45','does not establish a person\'s phenotype']) assert(assignment.includes(value),value);
const {server,base}=await servePublic();const browser=readPracticeContent(await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{}));const errors=[];
try {for(const width of [320,1280]){
 const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`${base}/alevel/gene-expression-challenge/`);await page.getByRole('heading',{name:'Read the strands'}).waitFor();
 await page.getByText('Supplied mRNA codon key').press('Enter');assert(await page.getByText('phenylalanine (Phe)').isVisible());
 await page.getByRole('radio',{name:/use the template base order unchanged/}).check();await page.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await page.locator('.osm-feedback').innerText(),/complementary to the template/i);
 await page.getByRole('radio',{name:/Met–Ala–Phe–Glu–Gly/}).check();await page.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await page.locator('.osm-feedback').innerText(),/complementary and antiparallel/i);
 await page.getByRole('link',{name:/Continue: Compare substitutions/}).press('Enter');await page.getByRole('heading',{name:'Compare substitutions'}).waitFor();assert(await page.getByRole('heading',{name:'Compare substitutions'}).evaluate(el=>document.activeElement===el),'moving to the next task focuses its heading');
 await page.locator('textarea').fill('GCU and GCC both encode alanine; UUU changes to UUA.');await page.getByRole('button',{name:'Hint',exact:true}).press('Enter');assert.match(await page.locator('.osm-hints').innerText(),/changed mRNA codons/i);
 await page.getByRole('button',{name:'Review answer'}).press('Enter');assert.match(await page.locator('.osm-feedback').innerText(),/GCT → GCC/);
 await page.locator('.osm-teaching summary').press('Enter');assert.match(await page.locator('.osm-teaching').innerText(),/complementary to the template/i);
 await page.getByRole('link',{name:/Continue: A deleted base/}).press('Enter');await page.getByRole('heading',{name:'A deleted base'}).waitFor();await page.getByRole('link',{name:/Back: Compare substitutions/}).press('Enter');await page.getByRole('heading',{name:'Compare substitutions'}).waitFor();assert.equal(await page.locator('textarea').inputValue(),'GCU and GCC both encode alanine; UUU changes to UUA.');assert.match(await page.locator('.osm-feedback').innerText(),/GCT → GCC/);
 await page.reload();await page.getByRole('heading',{name:'Compare substitutions'}).waitFor();assert.equal(await page.locator('textarea').inputValue(),'GCU and GCC both encode alanine; UUU changes to UUA.');assert.match(await page.locator('.osm-feedback').innerText(),/GCT → GCC/);
 if(width===320){await page.getByRole('button',{name: "Show answer", exact: true }).waitFor({timeout:12000});await page.getByRole('button',{name: "Show answer", exact: true }).press('Enter');assert.match(await page.locator('.osm-hints').innerText(),/GCT → GCC/);}
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await page.screenshot({path:`/tmp/gene-challenge-${width}.png`,fullPage:true});
 await page.goto(`${base}/alevel/gene-expression-challenge/#gene-expression-challenge?route=challenge&task=challenge-delete`);await page.getByRole('heading',{name:'A deleted base'}).waitFor();await page.locator('textarea').fill('The reading frame shifts.');await page.getByRole('button',{name:'Review answer'}).press('Enter');assert.match(await page.locator('.osm-feedback').innerText(),/AUG GCU UUG AAG GUU AA/);await page.getByRole('link',{name:/Continue: What does the evidence show/}).press('Enter');await page.getByRole('heading',{name:'What does the evidence show?'}).waitFor();await page.locator('textarea').fill('One sample cannot prove equal function.');await page.getByRole('button',{name:'Review answer'}).press('Enter');assert.match(await page.locator('.osm-feedback').innerText(),/do not prove.*identical function/i);
 await page.goto(`${base}/alevel/independent-practice/gene-expression-evidence/`);await page.getByRole('heading',{name:'From DNA to protein evidence'}).waitFor();
 await page.getByText('Supplied mRNA codon key').press('Enter');assert(await page.getByText('GAA, GAG').isVisible());await page.locator('summary[aria-label="Review answer 1"]').press('Enter');assert.match(await page.locator('#strands').innerText(),/ATG GAA GGC CTT AGG TAA/);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await page.screenshot({path:`/tmp/gene-assignment-${width}.png`,fullPage:true});await page.close();
}assert.deepEqual(errors,[]);console.log('Topic 4 strand coding, mutation and evidence: sequences, arithmetic, challenge feedback/return and 320/1280px passed.');}finally{await browser.close();await new Promise(r=>server.close(r));}
