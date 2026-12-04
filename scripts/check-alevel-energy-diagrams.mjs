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
        'if(window.name==="kstest")window.__auditShow=(c,f)=>{const cc=DATA.a5.byId[c];startLesson("a5",cc);L.queue=[cc.qs.find(q=>q.fig===f),DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};if(window.name==="kstest")window.__k=');
      await route.fulfill({response,body:html});
    });
    await page.addInitScript(() => { window.name='kstest'; });
    await page.goto(base + '/alevel/');
    for (const [concept,fig,labels] of [
      ['lightdep','chloroFig',['chloroplast envelope','granum','stroma','starch grain']],
      ['oxphos','mitoFig',['outer membrane','crista','matrix','intermembrane space']],
      ['calvin','calvinFig',['RuBP','GP','triose phosphate','carbon dioxide']],
      ['krebs','krebsFig',['pyruvate','acetylcoenzyme A','six-carbon compound','four-carbon compound']]
    ]) {
      await page.evaluate(([c,f]) => window.__auditShow(c,f),[concept,fig]);
      const alt = await page.locator('svg[role="img"]').last().getAttribute('aria-label');
      assert.match(alt, /Positions 1(?: to 4| and 2|, 2 and 3)/);
      for (const [i,name] of labels.entries()) {
        await page.getByRole('button',{name,exact:true}).click();
        await page.getByRole('button',{name:`Position ${i+1}: empty`}).click();
      }
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    await page.evaluate(() => window.__auditShow('dcpip','dcpipGraph'));
    const graphAlt = await page.locator('svg[role="img"]').last().getAttribute('aria-label');
    assert.match(graphAlt, /In the dark, absorbance remains close to 0.80/);
    await page.getByText('Show data table',{exact:true}).click();
    assert.ok(await page.locator('table').count());
    await page.close();
  }
  console.log('A-level energy figure alternatives and answer checks passed.');
} finally {
  await browser.close();
  server.close();
}
