import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{window.name='kstest';window.__ksNoSupportWait=true;});
 await page.goto(base+'/ocr-biology-a/cells/microscopy/');
 await page.evaluate(()=>localStorage.setItem('keystone.alevel.vocabulary.preference.v1','selective'));
 const glossary=()=>page.getByRole('button',{name:'Glossary',exact:true});
 const panel=()=>page.locator('dialog.vocabulary-panel[open]');
 const search=()=>panel().getByRole('searchbox',{name:'Find a biology term'});
 await glossary().click();await search().fill('resolution');
 await panel().getByRole('button',{name:'Resolution (microscopy)',exact:true}).click();
 assert.match(await panel().innerText(),/separate points/i);
 assert.equal(await panel().getByRole('button',{name:'Add to flashcards'}).count(),0);
 assert.equal(await panel().getByRole('link',{name:'Open lesson'}).getAttribute('href'),'/ocr-biology-a/cells/microscopy/');
 await panel().getByRole('button',{name:'Close word help'}).click();
 await glossary().click();await panel().getByRole('checkbox',{name:'More word help'}).check();
 assert.equal(await page.evaluate(()=>localStorage.getItem('narajos.ocr-a.biology.cells.vocabulary.v1')),'more');
 assert.equal(await page.evaluate(()=>localStorage.getItem('keystone.alevel.vocabulary.preference.v1')),'selective');
 await panel().getByRole('button',{name:'Close word help'}).click();
 await page.locator('[data-route="revise"]').click();await page.waitForSelector('#qf',{timeout:45000});
 await glossary().click();await search().fill('resolution');
 assert.equal(await panel().locator('.vocabulary-result').count(),0,'Unanswered question must not reveal a definition');
 await panel().getByRole('button',{name:'Close word help'}).click();
 const q=await page.evaluate(()=>window.__k.cur().q);assert.equal(q.t,'mcq');
 await page.locator(`input[name="a"][value="${q.a}"]`).evaluate(input=>input.checked=true);
 await page.locator('#act').click();
 await glossary().click();await search().fill('resolution');
 await panel().getByRole('button',{name:'Resolution (microscopy)',exact:true}).click();
 assert.match(await panel().innerText(),/separate points/i);
 assert.equal(await panel().getByRole('button',{name:'Add to flashcards'}).count(),0);
 for(const [slug,term,definition] of [['eukaryotic','Mitochondrion',/aerobic respiration/i],['prokaryotic','Capsid',/protein shell/i]]){
  await page.goto(base+'/ocr-biology-a/cells/'+slug+'/');await glossary().click();await search().fill(term);
  await panel().getByRole('button',{name:term,exact:true}).click();assert.match(await panel().innerText(),definition);
  assert.equal(await panel().getByRole('link',{name:'Open lesson'}).getAttribute('href'),'/ocr-biology-a/cells/'+slug+'/');
  assert.equal(await panel().getByRole('button',{name:'Add to flashcards'}).count(),0);
  if(term==='Capsid'){assert.match(await panel().innerText(),/Extension/);assert.match(await panel().innerText(),/others do not/i);await panel().locator('img[src$="capsid.webp"]').waitFor();}
 }
 await page.goto(base+'/alevel/#catchup-a2-diffusion');
 await glossary().click();await search().fill('diffusion');
 await panel().getByRole('button',{name:'Diffusion',exact:true}).click();
 assert.equal(await panel().getByRole('button',{name:'Add to flashcards'}).count(),1,'AQA reviewed dictionary mapping remains available');
 assert.deepEqual(errors,[]);console.log('OCR and AQA word help: course links, assessment gate, independent preference and AQA mapping passed.');
 await page.close();
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
