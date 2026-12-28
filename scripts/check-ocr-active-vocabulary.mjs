import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{window.name='kstest';window.__ksNoSupportWait=true;});
 await page.goto(base+'/ocr-biology-a/module2/active/');
 const glossary=()=>page.getByRole('button',{name:'Glossary',exact:true}),panel=()=>page.locator('dialog.vocabulary-panel[open]');
 const search=()=>panel().getByRole('searchbox',{name:'Find a biology term'});
 async function show(){await glossary().click();await search().fill('active transport');await panel().getByRole('button',{name:'Active transport',exact:true}).click();}
 await show();assert.match(await panel().innerText(),/against their concentration gradient/i);assert.match(await panel().innerText(),/carrier proteins/i);assert.match(await panel().innerText(),/hydrolysis of ATP/i);
 assert.equal(await panel().getByRole('link',{name:'Open lesson'}).getAttribute('href'),'/ocr-biology-a/module2/active/');
 assert.equal(await panel().getByRole('button',{name:'Add to flashcards'}).count(),0);
 await panel().getByRole('button',{name:'Close word help'}).click();await page.getByRole('button',{name:/^Revise/}).click();await page.waitForSelector('#qf',{timeout:45000});
 await glossary().click();await search().fill('active transport');assert.equal(await panel().locator('.vocabulary-result').count(),0,'No unanswered-question definition leak');
 await panel().getByRole('button',{name:'Close word help'}).click();const q=await page.evaluate(()=>window.__k.cur().q);assert.equal(q.t,'mcq');
 await page.locator(`input[name="a"][value="${q.a}"]`).evaluate(input=>input.checked=true);await page.locator('#act').click();
 await show();assert.match(await panel().innerText(),/hydrolysis of ATP/i);
 assert.deepEqual(errors,[]);console.log('OCR active transport word help: definition, lesson link and answer gate passed.');
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
