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
        'if(window.name==="kstest")window.__auditShow=(fig)=>{const cc=DATA.p3e.byId.graphread;startLesson("p3e",cc);L.queue=[cc.qs.find(q=>q.fig===fig),DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};if(window.name==="kstest")window.__k=');
      await route.fulfill({response,body:html});
    });
    await page.addInitScript(() => { window.name='kstest'; });
    await page.goto(base + '/alevel/');
    await page.evaluate(() => window.__auditShow('ebScatter'));
    const svg=page.locator('svg[role="img"]').last();
    const points=await svg.locator('circle.f-dot').evaluateAll(cs=>cs.map(c=>[+c.getAttribute('cx'),-c.getAttribute('cy')]));
    assert.equal(points.length,11);
    const mx=points.reduce((s,p)=>s+p[0],0)/points.length, my=points.reduce((s,p)=>s+p[1],0)/points.length;
    const xy=points.reduce((s,p)=>s+(p[0]-mx)*(p[1]-my),0);
    const xx=points.reduce((s,p)=>s+(p[0]-mx)**2,0), yy=points.reduce((s,p)=>s+(p[1]-my)**2,0);
    assert.equal((xy/Math.sqrt(xx*yy)).toFixed(2),'0.97');
    assert.match(await svg.getAttribute('aria-label'),/r = 0\.97/);
    assert.match(await svg.textContent(),/r = 0\.97/);
    await page.getByText('There is a significant positive correlation between coffee and resting heart rate',{exact:true}).click();
    await page.getByRole('button',{name:'Check',exact:true}).click();
    await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    assert.match(await page.locator('#fb').innerText(),/r = 0\.97/);
    await page.evaluate(() => window.__auditShow('ebBand'));
    const band=page.locator('svg[role="img"]').last();
    const coordinates=await band.locator('polyline').evaluateAll(lines=>lines.flatMap(line=>line.getAttribute('points').trim().split(/\s+/).map(pair=>pair.split(',').map(Number))));
    assert.ok(coordinates.length>0 && coordinates.every(([,y])=>y>=14 && y<=204));
    assert.match(await band.textContent(),/1\.4/);
    assert.match(await band.getAttribute('aria-label'),/1.09–1.21, 0.75–0.94, 0.40–0.77 and 0.35–0.79/);
    await page.getByText('Estimated risk is lower at 10 than at 0 minutes and those ranges are separated. At 40 and 50 minutes the ranges overlap. The graph does not demonstrate cause.',{exact:true}).click();
    await page.getByRole('button',{name:'Check',exact:true}).click();
    await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    await page.close();
  }
  console.log('A-level scatterplot correlation and answer checks passed.');
} finally {
  await browser.close();
  server.close();
}
