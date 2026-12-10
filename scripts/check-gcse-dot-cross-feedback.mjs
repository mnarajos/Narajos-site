import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const cases = [
  ['dotx','dxQ(8,0)', ['Atom O, electrons 2,6','shown shell 2: 6 crosses and 0 dots']],
  ['dotx','dxQ(17,-1)', ['Ion Cl, electrons 2,8,8','shown shell 3: 7 crosses and 1 dot']],
  ['dotx','dxQ(20,2)', ['Ion Ca, electrons 2,8,8','charge 2+']],
  ['bond','dxQOuter([[11,1],[17,-1]],"sodium chloride, NaCl")', ['Ion Na, no electron shells shown','Ion Cl, electrons 8','shown shell 1: 7 crosses and 1 dot']],
  ['bond','dxQOuter([[12,2],[8,-2]],"magnesium oxide, MgO")', ['Ion Mg, no electron shells shown','Ion O, electrons 8','shown shell 1: 6 crosses and 2 dots']],
];
const {server,base}=await servePublic();
let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,1280]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>{window.name='kstest';});
    await page.goto(base+'/gcse/#practice-dotx',{waitUntil:'domcontentloaded'});
    for(const [skill,expr,expected] of cases){
      await page.evaluate(({skill,expr})=>window.__k.ev(`startSlop(skById('${skill}'),0);L.queue=[${expr}];L.i=0;L.phase='q';showQ();`),{skill,expr});
      await page.locator('#question-help summary').click();
      await page.locator('#dk').click();
      const label=await page.locator('.dx-ans svg').getAttribute('aria-label');
      for(const text of expected) assert.ok(label.includes(text),`${skill}: ${label} lacks ${text}`);
      assert.equal(await page.locator('.dx-ans svg').getAttribute('role'),'img');
      assert.equal(await page.getByRole('button',{name:'Next question'}).count(),1);
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('GCSE dot-and-cross feedback descriptions passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
