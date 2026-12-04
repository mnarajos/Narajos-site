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
        'if(window.name==="kstest")window.__auditShow=(c,f)=>{const cc=DATA.a4.byId[c];startLesson("a4",cc);L.queue=[cc.qs.find(q=>q.fig===f),DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};if(window.name==="kstest")window.__k=');
      await route.fulfill({response,body:html});
    });
    await page.addInitScript(() => { window.name='kstest'; });
    await page.goto(base + '/alevel/');
    await page.evaluate(() => window.__auditShow('meiosisvar','crossOver'));
    let svg = page.locator('svg[role="img"]').last();
    assert.match(await svg.getAttribute('aria-label'), /Positions 1 to 4 point, respectively/);
    for (const [i,name] of ['centromere','chiasma','chromatid','recombinant chromatid'].entries()) {
      await page.getByRole('button',{name,exact:true}).click();
      await page.getByRole('button',{name:`Position ${i+1}: empty`}).click();
    }
    await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    await page.evaluate(() => window.__auditShow('aseptic','plateFig'));
    svg = page.locator('svg[role="img"]').last();
    const alt = await svg.getAttribute('aria-label');
    assert.doesNotMatch(alt, /largest/i);
    const radii = await svg.locator('circle[style*="stroke-dasharray"]').evaluateAll(cs => cs.map(c => +c.getAttribute('r')));
    assert.deepEqual(radii,[40,16,28,34]);
    for (const [i,letter] of ['A','B','C','D'].entries()) assert.ok(alt.includes(`${letter} ${2*radii[i]}`));
    await page.getByText('Disc A',{exact:true}).click();
    await page.getByRole('button',{name:'Check',exact:true}).click();
    await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    await page.close();
  }
  console.log('A-level variation alternatives and answer checks passed.');
} finally {
  await browser.close();
  server.close();
}
