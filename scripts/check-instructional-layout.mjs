import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for(const width of [320,390,1280]) {
    const page=await browser.newPage({viewport:{width,height:850}});
    await page.goto(base+'/human-biology/#challenge/f171/4.2.1');
    await page.locator('.k-question-view').waitFor();
    await page.evaluate(() => {
      const key='narajos-human-challenge-v2-session', old=JSON.parse(localStorage.getItem(key));
      const id='p-health-screening-diagnostic';
      localStorage.setItem(key,JSON.stringify({...old,queue:[id],index:0,answers:{[id]:{assessmentRevision:1,optionOrder:[3,1,0,2]}},first:{},outcomes:{},retries:{},hintsUsed:{}}));
    });
    await page.reload();
    const choices=page.getByRole('radio');
    await choices.first().waitFor();
    await choices.first().focus();
    await page.keyboard.press('Space');
    assert(await choices.first().isChecked());
    await page.locator('[data-k-action="check"]').press('Enter');
    assert(await page.locator('[data-feedback-heading]').isVisible());
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`Human Biology overflow at ${width}px`);
    if(width===390) {
      await page.evaluate(()=>document.body.style.zoom='2');
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Human Biology overflow with enlarged content');
    }
    await page.close();
  }
  const lesson=await browser.newPage({viewport:{width:320,height:850}});
  for (const width of [320,390,1280]) {
    await lesson.setViewportSize({width,height:850});
    await lesson.goto(base+'/science-catch-up/lesson/?topic=amylase-endpoint&year=10');
    const preparation=lesson.locator('svg[aria-label*="Equal volumes of amylase and starch"]');
    assert.equal(await lesson.locator('#catchup-evidence').locator(preparation).count(),0,'Do not duplicate the worked diagram in the opening');
    assert.equal(await lesson.locator('.school-current-stage').locator(preparation).count(),1,'Keep the diagram with its worked explanation');
    assert(await lesson.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    for (const [topic,fragment] of [
      ['ruler-drop','In the illustrative trials, person A catches'],
      ['reacting-masses','Six magnesium atoms react with three'],
      ['temperature-evidence','Both methods start at twenty degrees'],
      ['spring-evidence','A spring measures eight centimetres'],
      ['trolley-evidence','In trial A, two equal slotted masses'],
      ['infrared-evidence','A detector faces one surface of a hot-water cube']
    ]) {
      const year=['spring-evidence','trolley-evidence','infrared-evidence'].includes(topic) ? 11 : 10;
      await lesson.goto(base+`/science-catch-up/lesson/?topic=${topic}&year=${year}`);
      const diagram=lesson.locator(`svg[aria-label*="${fragment}"]`);
      assert.equal(await lesson.locator('#catchup-evidence table').count(),1,`${topic}: retain the opening evidence`);
      assert.equal(await lesson.locator('#catchup-evidence').locator(diagram).count(),0,`${topic}: avoid repeating the worked figure`);
      assert.equal(await lesson.locator('.school-current-stage').locator(diagram).count(),1,`${topic}: retain the worked figure`);
      assert(await lesson.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${topic}: page overflow at ${width}px`);
    }
  }
  await lesson.close();
  console.log('Instructional layout checks passed.');
} finally {await browser.close();server.close();}
