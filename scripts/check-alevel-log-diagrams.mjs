import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [320,1280]) {
    const page = await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      const html = (await response.text()).replace('if(window.name==="kstest")window.__k=',
        'if(window.name==="kstest")window.__auditShow=(f)=>{const cc=DATA.p3s.byId.logscale;startLesson("p3s",cc);L.queue=[cc.qs.find(q=>q.fig===f),DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};if(window.name==="kstest")window.__k=');
      await route.fulfill({response,body:html});
    });
    await page.addInitScript(() => { window.name='kstest'; });
    await page.goto(base + '/alevel/');
    for (const [fig,description,position] of [
      ['logTap300','position 2 is at the second small tick',2],
      ['logTap1000','position 3 is at the fourth',3]
    ]) {
      await page.evaluate(f => window.__auditShow(f),fig);
      const alt = await page.locator('svg[role="img"]').last().getAttribute('aria-label');
      assert.ok(alt.includes(description));
      await page.getByRole('button',{name:`Position ${position}: empty`,exact:true}).click();
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    await page.close();
  }
  console.log('A-level log-scale alternatives and answer checks passed.');
} finally {
  await browser.close();
  server.close();
}
