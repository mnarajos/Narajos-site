import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try {
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 const paths=['/ocr-biology-a/module2/chromatography/practical/','/ocr-biology-a/module2/enzymes/practical/','/ocr-biology-a/module2/enzymes/practical/colorimeter/','/ocr-biology-a/module2/mitosis/root-tip/','/ocr-biology-a/module2/tests/calibration/'];
 for(const width of [390,1280]) {const p=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'});for(const path of paths){await p.goto(base+path);const line=p.locator('main small').filter({hasText:/AQA handbook|AQA practical handbook/}).first();assert(await line.isVisible(),`${path}: source must remain visible`);assert(await line.evaluate(e=>parseFloat(getComputedStyle(e).fontSize)>=16),`${path}: source line must remain readable`);assert.match(await line.innerText(),/not (a prescribed|OCR) (OCR )?(method|requirements)/i,`${path}: OCR scope must be explicit`);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${path}: overflow at ${width}px`);}await p.close();console.log(`OCR practical attribution lines passed at ${width}px.`);}
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
