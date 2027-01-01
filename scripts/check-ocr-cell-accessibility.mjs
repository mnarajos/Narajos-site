import assert from 'node:assert/strict';
import axe from 'axe-core';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 for(const slug of ['microscopy','eukaryotic','prokaryotic']){
  await page.goto(`${base}/ocr-biology-a/cells/${slug}/`);
  for(const route of ['learn','challenge','revise']){
   if(route==='challenge')await page.locator('[data-route="challenge"]').click();
   if(route==='revise'){await page.locator('[data-route="revise"]').click();await page.waitForSelector('#qf',{timeout:45000});
    // Wait for the entry fade before measuring the settled contrast.
    await page.locator('main.pgin').evaluate(el=>Promise.all(el.getAnimations().map(animation=>animation.finished)));}
   await page.evaluate(async()=>Promise.all(document.getAnimations().filter(a=>a.playState==='running'&&a.effect?.getComputedTiming().endTime<=1500).map(a=>a.finished.catch(()=>{}))));await page.addScriptTag({content:axe.source});
   const violations=await page.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})).violations.map(({id,nodes})=>({id,targets:nodes.map(n=>n.target)})));
   assert.deepEqual(violations,[],`${slug} ${route} accessibility`);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${slug} ${route} overflow`);
   if(route==='revise'){
    const glossary=page.getByRole('button',{name:'Glossary',exact:true});await glossary.click();
    const panelViolations=await page.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})).violations.map(({id,nodes})=>({id,targets:nodes.map(n=>n.target)})));
    assert.deepEqual(panelViolations,[],`${slug} word-help panel accessibility`);
    await page.keyboard.press('Escape');assert(await glossary.evaluate(button=>button===document.activeElement));
   }
   console.log(`${slug} ${route}: automated accessibility checks passed.`);
  }
 }
 assert.deepEqual(errors,[]);
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
