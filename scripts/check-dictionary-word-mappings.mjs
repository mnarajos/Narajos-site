import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const engine=readFileSync(new URL('../public/assets/vocabulary-engine.js',import.meta.url),'utf8');
const block=engine.match(/const mappings = \{([\s\S]*?)\n    \};/);
assert(block, 'reviewed mappings must be present');
const mappings=runInNewContext('({'+block[1]+'})');
const context={window:{}};
for(const file of ['../public/assets/vocabulary-school-data.js','../public/alevel/vocabulary-topics-1-4.js','../public/alevel/vocabulary-topics-5-8.js','../public/alevel/vocabulary-skills.js']) runInNewContext(readFileSync(new URL(file,import.meta.url),'utf8'),context);
const entries=[...context.window.SiteVocabularyData,...context.window.ALevelVocabularyData];
const dictionary=JSON.parse(readFileSync(new URL('../public/dictionary/data.json',import.meta.url),'utf8')).entries;
for(const [id,[dictionaryId,course]] of Object.entries(mappings)) {
 const source=entries.find(entry=>entry.id===id), target=dictionary.find(entry=>entry.id===dictionaryId);
 assert(source && target, `${id} must resolve to existing reviewed entries`);
 assert(target.courses.includes(course), `${id}: the meaning must be offered for its course`);
 assert.equal(source.term.toLocaleLowerCase('en-GB'),target.term.toLocaleLowerCase('en-GB'),`${id}: the term and sense require an explicit match`);
}
assert(Object.keys(mappings).length >= 48);
const {server,base}=await servePublic(); const browser=await chromium.launch();
try {
 for(const width of [320,1280]) {
  const page=await browser.newPage({viewport:{width,height:850}});
  await page.addInitScript(()=>localStorage.setItem('keystone.alevel.vocabulary.preference.v1','more'));
  for(const [url,id,course] of [
   ['/ks3/cells/','ks3-cell-membrane','ks3'],
   ['/science-catch-up/lesson/?topic=enzymes','gcse-control-variable','gcse'],
   ['/human-biology/#catchup/f173/a2','aaq-cell','aaq'],
   ['/alevel/#catchup-a1-enzfactors','enzyme','alevel-biology']
  ]) {
   await page.goto(base+url);
   const [dictId]=mappings[id]; const entry=entries.find(x=>x.id===id);
   if(!await page.locator(`button[data-vocabulary-term="${id}"]`).count()) {
    await page.evaluate(text=>{const fixture=document.createElement('section');fixture.setAttribute('data-word-help-scope','');const p=document.createElement('p');p.textContent=text;fixture.append(p);document.querySelector('main').append(fixture);},entry.term+'.');
    await page.evaluate(()=>{window.SiteVocabulary?.update();window.ALevelVocabulary?.update();});
   }
   const trigger=page.locator(`button[data-vocabulary-term="${id}"]`).first(); await trigger.waitFor(); await trigger.press('Enter');
   const dialog=page.locator('dialog.vocabulary-panel[open]');
   await dialog.getByRole('button',{name:'Add to flashcards',exact:true}).click();
   await dialog.getByText('Flashcard saved on this device.').waitFor();
   const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-dictionary-cards-v1')).cards);
   assert(saved.some(card=>card.id===dictId && card.course===course),`${id}: correct course and meaning must be saved`);
   await dialog.getByRole('button',{name:'Close word help'}).click();
  }
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)); await page.close();
 }
 const assessment=await browser.newPage();
 await assessment.goto(base+'/gcse/#lesson-b1-diffusion');
 await assessment.locator('button[data-vocabulary-term="gcse-diffusion"]').press('Enter');
 const protectedPanel=assessment.locator('dialog.vocabulary-panel[open]');
 assert.equal(await protectedPanel.getByRole('button',{name:'Add to flashcards',exact:true}).count(),0);
 await protectedPanel.getByRole('button',{name:'Show definition with help'}).click();
 assert.equal(await protectedPanel.getByRole('button',{name:'Add to flashcards',exact:true}).count(),0,'an unfinished assessment must not expose dictionary cards');
 await assessment.close();
 console.log('Reviewed Word help mappings: IDs, course and meaning, keyboard saves and layouts passed.');
} finally {await browser.close();server.close();}
