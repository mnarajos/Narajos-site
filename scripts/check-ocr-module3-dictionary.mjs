import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const ids=['SCI-1026','SCI-1374','SCI-1375','SCI-1376','SCI-1028','SCI-1031','SCI-1030','SCI-1550','SCI-1344','SCI-1313','SCI-0984','SCI-0928','SCI-1034','SCI-0926','SCI-1033','SCI-1032','SCI-1027'];
const entries=JSON.parse(readFileSync('public/dictionary/data.json','utf8')).entries;
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/dictionary/?course=ocr-biology-a-h420');
  for(const id of ids){
   const entry=entries.find(e=>e.id===id);assert(entry?.courses.includes('ocr-biology-a-h420'),`${id} is tagged`);
   await page.locator('#search').fill(entry.term);
   const card=page.locator('article').filter({has:page.getByRole('heading',{name:entry.term,exact:true})});
   await card.waitFor();assert((await card.innerText()).includes(entry.definition),`${id} has the approved meaning`);
  }
  await page.locator('#search').fill('Bohr effect');
  const bohr=page.locator('article').filter({has:page.getByRole('heading',{name:'Bohr effect',exact:true})});
  await bohr.getByRole('button',{name:'Add flashcard',exact:true}).click();
  await page.reload();await page.getByRole('button',{name:'My flashcards'}).click();await page.getByRole('heading',{name:'Bohr effect',exact:true}).waitFor();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert.deepEqual(errors,[]);
  console.log(`17 OCR meanings searchable and a saved card retained at ${width}px.`);await page.close();
 }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
