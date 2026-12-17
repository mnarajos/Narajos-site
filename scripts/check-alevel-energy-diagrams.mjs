import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [320,1280]) for (const colorScheme of ['light','dark']) {
    const page = await browser.newPage({viewport:{width,height:900},colorScheme,reducedMotion:'reduce'});
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      const html = (await response.text()).replace('if(window.name==="kstest")window.__k=',
        'if(window.name==="kstest")window.__auditShow=(c,f,i=0)=>{const cc=DATA.a5.byId[c];startLesson("a5",cc);L.queue=[cc.qs.filter(q=>q.fig===f)[i],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};if(window.name==="kstest")window.__k=');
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
      if (concept === 'calvin') {
        async function checkCalvinText() {
          const metrics = await page.locator('svg[role="img"]').last().evaluate(svg => {
            const frame = svg.getBoundingClientRect();
            const luminance = value => value.match(/[0-9.]+/g).slice(0,3).map(Number).map(x => x/255)
              .map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4)
              .reduce((sum,x,i) => sum+x*[.2126,.7152,.0722][i],0);
            return [...svg.querySelectorAll('text')].map(text => {
              const rect = text.getBoundingClientRect(), matrix = text.getScreenCTM();
              const ink = luminance(getComputedStyle(text).fill);
              const paper = text.classList.contains('f-ptxt') ? luminance(getComputedStyle(text.previousElementSibling).fill) : 1;
              const contrast = (Math.max(ink,paper)+.05)/(Math.min(ink,paper)+.05);
              return {text:text.textContent, contrast, size:parseFloat(getComputedStyle(text).fontSize) * Math.hypot(matrix.a, matrix.b),
                inside:rect.left >= frame.left && rect.right <= frame.right && rect.top >= frame.top && rect.bottom <= frame.bottom};
            });
          });
          for (const metric of metrics) {
            assert.ok(metric.size >= 14, 'Calvin text must remain readable: ' + JSON.stringify(metric));
            assert.ok(metric.inside, 'Calvin text must not clip: ' + JSON.stringify(metric));
            assert.ok(metric.contrast >= 4.5, 'Calvin text contrast: ' + JSON.stringify(metric));
          }
        }
        await checkCalvinText();
        for (const index of [1,2]) {
          await page.evaluate(i => window.__auditShow('calvin','calvinFig',i),index);
          await checkCalvinText();
        }
      }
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
