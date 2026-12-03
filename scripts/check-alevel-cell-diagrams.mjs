import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [320, 1280]) {
    const page = await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      const html = (await response.text()).replace('if(window.name==="kstest")window.__k=',
        'if(window.name==="kstest")window.__auditShow=(c,f)=>{const cc=DATA.a2.byId[c];startLesson("a2",cc);L.queue=[cc.qs.find(q=>q.fig===f),DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};if(window.name==="kstest")window.__k=');
      await route.fulfill({response,body:html});
    });
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.goto(base + '/alevel/');
    for (const [concept, fig, labels] of [
      ['euk','eukCell',['nucleolus','rough endoplasmic reticulum','Golgi apparatus','mitochondrion','lysosome']],
      ['prok','prokA',['capsule','cell wall','flagellum','plasmid','circular DNA']],
      ['membrane','fluidMosaic',['glycoprotein','channel protein','cholesterol','glycolipid']]
    ]) {
      await page.evaluate(([c,f]) => window.__auditShow(c,f),[concept,fig]);
      const svg = page.locator('svg[role="img"]').last();
      assert.match(await svg.getAttribute('aria-label'), /Positions 1 to [45] point, respectively/);
      if (fig === 'prokA') assert.equal(await svg.locator('line[x1="272"][y1="100"][x2="286"][y2="100"]').count(),1);
      for (const [i,name] of labels.entries()) {
        await page.getByRole('button',{name,exact:true}).click();
        await page.getByRole('button',{name:`Position ${i+1}: empty`}).click();
      }
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    await page.close();
  }
  console.log('A-level cell figure alternatives and answer checks passed.');
} finally {
  await browser.close();
  server.close();
}
