import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const content=readFileSync('public/alevel/gene-expression-learn/activity.js','utf8');
const complement={A:'T',T:'A',C:'G',G:'C'};
const dna=s=>[...s.replaceAll(' ','')].map(b=>complement[b]).join('');
const rna=s=>dna(s).replaceAll('T','U');
const code={AUG:'Met',GCU:'Ala',GCC:'Ala',UUU:'Phe',UUA:'Leu',GAA:'Glu',GGU:'Gly',UAA:'Stop'};
function protein(s){const out=[];for(let i=0;i<s.length;i+=3){const v=code[s.slice(i,i+3)];assert(v);if(v==='Stop')break;out.push(v);}return out.join('–');}
assert.equal(dna('TAC CGA AAA CTT CCA ATT'),'ATGGCTTTTGAAGGTTAA');
assert.equal(rna('TAC CGA AAA CTT CCA ATT'),'AUGGCUUUUGAAGGUUAA');
assert.equal(protein(rna('TAC CGA AAA CTT CCA ATT')),'Met–Ala–Phe–Glu–Gly');
assert.equal(rna('CGA'),'GCU');assert.equal(rna('CGG'),'GCC');assert.equal(code.GCU,code.GCC);
assert.equal(rna('TAC CGA AAT CTT CCA ATT'),'AUGGCUUUAGAAGGUUAA');
assert.equal(protein(rna('TAC CGA AAT CTT CCA ATT')),'Met–Ala–Leu–Glu–Gly');
for(const phrase of ['3′–TAC','CTT</td><td>CCA</td><td>ATT–5′','5′–ATG','GAA</td><td>GGT</td><td>TAA–3′','5′–AUG','GAA</td><td>GGU</td><td>UAA–3′','5′–AUG GCU UUA GAA GGU UAA–3′','does not establish that function changes'])assert(content.includes(phrase),phrase);
const {server,base}=await servePublic();const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});const errors=[];
try{for(const width of [320,1280]){const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`${base}/alevel/gene-expression-learn/`);await page.getByRole('heading',{name:'From DNA to mRNA'}).waitFor();await page.screenshot({path:`/tmp/gene-learn-worked-${width}.png`,fullPage:true});
 assert.match(await page.locator('.osm-task .strand-table').first().innerText(),/Template DNA.*3′–TAC.*CGA.*AAA/is);assert.match(await page.locator('.osm-task .strand-table').nth(1).innerText(),/Template DNA.*CTT.*CCA.*ATT–5′/is);await page.locator('.osm-task .codon-key summary').first().press('Enter');assert(await page.locator('.osm-task .codon-key').first().getByText('phenylalanine (Phe)').isVisible());
 await page.getByRole('radio',{name:'The mRNA is a direct copy of the template in the same direction'}).check();await page.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await page.locator('.osm-feedback').innerText(),/complementary and run in opposite directions/i);
 await page.getByRole('radio',{name:'Both are complementary to the template; RNA uses U where coding DNA uses T'}).check();await page.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await page.locator('.osm-feedback').innerText(),/complementary to the template/i);
 await page.getByRole('link',{name:/Continue: A change without an amino-acid change/}).press('Enter');await page.getByRole('heading',{name:'A change without an amino-acid change'}).waitFor();assert(await page.getByRole('heading',{name:'A change without an amino-acid change'}).evaluate(el=>document.activeElement===el));
 await page.getByRole('radio',{name:'GCC; the amino acid stays alanine'}).check();await page.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await page.locator('.osm-feedback').innerText(),/Both codons specify alanine/i);
 await page.getByRole('link',{name:/Continue: Your turn/}).press('Enter');await page.getByRole('heading',{name:'Your turn: use the template'}).waitFor();await page.locator('textarea').fill('AUG GCU UUA GAA GGU UAA');await page.getByRole('button',{name:'Review answer'}).press('Enter');assert.match(await page.locator('.osm-feedback').innerText(),/Met–Ala–Leu–Glu–Gly/);
 await page.locator('.osm-teaching > summary').press('Enter');assert.match(await page.locator('.osm-teaching').innerText(),/opposite directions/i);await page.reload();await page.getByRole('heading',{name:'Your turn: use the template'}).waitFor();assert.equal(await page.locator('textarea').inputValue(),'AUG GCU UUA GAA GGU UAA');assert.match(await page.locator('.osm-feedback').innerText(),/Met–Ala–Leu–Glu–Gly/);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await page.screenshot({path:`/tmp/gene-learn-${width}.png`,fullPage:true});await page.close();}assert.deepEqual(errors,[]);console.log('Topic 4 Learn: complementary strands, codons, guided checks, return and 320/1280px passed.');}finally{await browser.close();await new Promise(r=>server.close(r));}
