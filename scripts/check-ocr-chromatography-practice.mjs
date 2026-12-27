import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try {
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  for(const width of [320,1280]) {
    const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'}),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(base+'/ocr-biology-a/module2/chromatography/practical/practice/');
    const activity=page.locator('#rp-activity');await activity.locator('.rp-question').first().waitFor();
    assert.equal(await activity.locator('.rp-question').count(),3);
    assert(await activity.getByText('Photograph by Adiga', {exact:false}).isVisible());
    const forms=activity.locator('.rp-question');
    for(const [i,value] of [[0,'0.74'],[1,'0.57']]) {
      const form=forms.nth(i);await form.locator('input').fill(value);await form.getByRole('button',{name:'Check answer'}).click();
      assert(['supported','independent'].includes(await form.locator('.rp-feedback').getAttribute('data-outcome')));
    }
    const choice=forms.nth(2);await choice.getByRole('radio',{name:'The largest round copperleaf spot stayed near the baseline, while the three distinct basswood spots moved much further.'}).check();
    await choice.getByRole('button',{name:'Check answer'}).click();assert.equal(await choice.locator('.rp-feedback').getAttribute('data-outcome'),'independent');
    await page.addScriptTag({content:axe.source});assert.deepEqual(await page.evaluate(async()=>(await window.axe.run('#rp-activity',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));assert.deepEqual(errors,[]);await page.close();
    console.log(`OCR chromatography worked practice: activities, credits and accessibility passed at ${width}px.`);
  }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
