import assert from 'node:assert/strict';import axe from 'axe-core';import {chromium} from 'playwright';import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const route of ['learn','revise','challenge']){
 await page.goto(base+'/ocr-biology-a/module2/active/');if(route!=='learn'){await page.getByRole('button',{name:new RegExp('^'+(route==='revise'?'Revise':'Challenge'))}).click();await page.waitForSelector('#qf',{timeout:45000});}
 await page.evaluate(async()=>Promise.all(document.getAnimations().filter(a=>a.playState==='running'&&a.effect?.getComputedTiming().endTime<=1500).map(a=>a.finished.catch(()=>{}))));await page.addScriptTag({content:axe.source});const violations=await page.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})).violations.map(({id,nodes})=>({id,targets:nodes.map(n=>n.target)})));
 assert.deepEqual(violations,[],`${route} accessibility`);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 if(route!=='learn'){const glossary=page.getByRole('button',{name:'Glossary',exact:true});await glossary.click();const panel=await page.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})).violations.map(({id,nodes})=>({id,targets:nodes.map(n=>n.target)})));assert.deepEqual(panel,[]);await page.keyboard.press('Escape');assert(await glossary.evaluate(button=>button===document.activeElement));}
 console.log(`Active transport ${route}: automated accessibility checks passed.`);
}assert.deepEqual(errors,[]);}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
