import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try {
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const width of [320,390,768,1280]) {
  const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  await p.goto(base+'/');
  for(const [name,href] of [['AQA A-level Biology','/alevel/'],['OCR Biology A, in development','/ocr-biology-a/']]) {
   const link=p.getByRole('link',{name,exact:true});assert.equal(await link.count(),1);assert.equal(await link.getAttribute('href'),href);assert(await link.isVisible());
  }
  const card=p.getByRole('group',{name:'A-level Biology'});assert.match(await card.innerText(),/OCR A · In development/);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  await p.addScriptTag({content:axe.source});assert.deepEqual(await p.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);
  await card.screenshot({path:`/tmp/ocr-home-${width}.png`});await p.close();console.log(`AQA and OCR homepage choices passed at ${width}px.`);
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
