import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const require=createRequire(import.meta.url),axe=require.resolve('axe-core/axe.min.js');
const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
try{for(const width of [320,1280])for(const colorScheme of ['light','dark']){const page=await browser.newPage({viewport:{width,height:900},colorScheme});await page.goto(base+'/ocr-biology-a/module2/enzymes/practical/colorimeter/');await page.addScriptTag({path:axe});const violations=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return r.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}));});assert.deepEqual(violations,[],`${width} ${colorScheme}`);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);await page.close();}console.log('Colorimeter opening: axe and viewport checks passed at 320/1280 in light and dark.');}finally{await browser.close();await new Promise(r=>server.close(r));}
