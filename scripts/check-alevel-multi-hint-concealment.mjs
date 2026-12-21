import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import { pressHint, waitForGood, waitForHint } from './alevel-test-waits.mjs';

const site = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [320, 1280]) for (const kind of ['sole-distractor', 'multiple-distractors', 'mcq']) {
    const page = await browser.newPage({viewport:{width, height:900}});
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.clock.install();
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      let html = await response.text();
      const anchor = 'if(window.name==="kstest")window.__k=';
      assert(html.includes(anchor));
      html = html.replace(anchor, `if(window.name==="kstest")window.__hintAudit=()=>{
        const kind=${JSON.stringify(kind)};
        let c=DATA.a2.byId.phago;
        let q=c.qs.find(q=>kind==='mcq'?q.t==='mcq':q.t==='multi');
        if(kind==='multiple-distractors'){
          c=DATA.a2.byId.diffusion;
          if(!c)throw Error('Missing multiple-distractor control family');
          q=c.qs.find(q=>q.t==='multi'&&q.opts.length>=4&&q.opts.length-q.a.length>=2);
        }
        startLesson('a2',c);L.queue=[q,DATA.a1.byId.sugars.qs[0]];
        L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();
        return {q:q,id:c.id};
      };` + anchor);
      await route.fulfill({response, body:html});
    });
    await page.goto(site.base + '/alevel/#lesson-a2-' + (kind === 'multiple-distractors' ? 'diffusion' : 'phago'));
    const {q, id} = await page.evaluate(() => window.__hintAudit());
    if (kind === 'sole-distractor') assert.equal(q.opts.length - q.a.length, 1);
    const first = Array.isArray(q.a) ? q.a[0] : q.a;
    await page.locator(`input[name=a][value="${first}"]`).focus();
    await page.keyboard.press('Space');
    for (let i=0; i<8 && await page.locator('#hint').isVisible(); i++) {
      await page.clock.fastForward(10001);
      await pressHint(page);
      await waitForHint(page);
      assert(await page.locator(`input[name=a][value="${first}"]`).isChecked());
    }
    const ruledOut = await page.locator('input[name=a]:disabled').count();
    assert.equal(ruledOut, kind === 'sole-distractor' ? 0 : 1, `${kind}: Hint must leave more than one possible answer set`);
    await page.locator('.q-reteach').press('Enter');
    await page.getByRole('link', {name:'Return to your question', exact:true}).press('Enter');
    await page.locator('#qf').waitFor();
    await page.waitForFunction(first => document.querySelector(`input[name=a][value="${first}"]`)?.checked, first);
    if (Array.isArray(q.a)) for (const value of q.a.slice(1)) {
      await page.locator(`input[name=a][value="${value}"]`).focus();
      await page.keyboard.press('Space');
    }
    await page.locator('#act').press('Enter');
    await waitForGood(page);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    console.log(`${width}px ${kind} (${id}): concealment, keyboard, teaching return and correction passed.`);
    await page.close();
  }
} finally {
  await browser.close();
  site.server.close();
}
