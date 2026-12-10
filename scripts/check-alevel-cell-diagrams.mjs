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
        'if(window.name==="kstest")window.__auditShow=(c,f,i=0)=>{const cc=DATA.a2.byId[c];startLesson("a2",cc);L.queue=[cc.qs.filter(q=>q.fig===f)[i],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};if(window.name==="kstest")window.__k=');
      await route.fulfill({response,body:html});
    });
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.goto(base + '/alevel/');
    for (const [concept, fig, labels] of [
      ['euk','eukCell',['nucleolus','rough endoplasmic reticulum','Golgi apparatus','mitochondrion','lysosome']],
      ['prok','prokA',['capsule','cell wall','flagellum','plasmid','circular DNA']],
      ['membrane','fluidMosaic',['glycoprotein','channel protein','cholesterol','glycolipid']],
      ['humoral','antibodyFig',['antigen-binding site','variable region','constant region','disulfide bridge','light chain','heavy chain']],
      ['hiv','hivFig',['attachment protein','lipid envelope','capsid','RNA','reverse transcriptase']]
    ]) {
      await page.evaluate(([c,f]) => window.__auditShow(c,f),[concept,fig]);
      const svg = page.locator('svg[role="img"]').last();
      assert.match(await svg.getAttribute('aria-label'), /Positions 1 to [456] point, respectively/);
      if (fig === 'prokA') assert.equal(await svg.locator('line[x1="272"][y1="100"][x2="286"][y2="100"]').count(),1);
      for (const [i,name] of labels.entries()) {
        await page.getByRole('button',{name,exact:true}).click();
        await page.getByRole('button',{name:`Position ${i+1}: empty`}).click();
      }
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    await page.evaluate(() => window.__auditShow('osmosis','wpConcentrationGraph'));
    const graph = page.locator('svg[role="img"]').last();
    const graphAlt = await graph.getAttribute('aria-label');
    assert.match(graphAlt, /0.2, −6% at 0.4/);
    assert.doesNotMatch(graphAlt, /0.3/);
    await page.getByLabel('Your answer',{exact:true}).fill('0.3');
    await page.getByRole('button',{name:'Check',exact:true}).click();
    await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    for (const index of [0,1]) {
      await page.evaluate(i => window.__auditShow('mitosis','mitosisFig',i),index);
      const svg = page.locator('svg[role="img"]').last();
      // Four separate chromatids travel towards each pole in the anaphase cell.
      for (const y of [50,63,76,89]) {
        assert.equal(await svg.locator(`path[d="M280 ${y-4}L272 ${y}L280 ${y+4}"]`).count(),1);
        assert.equal(await svg.locator(`path[d="M300 ${y-4}L308 ${y}L300 ${y+4}"]`).count(),1);
      }
      if (index === 0) {
        for (const [position,cell] of ['Cell C','Cell A','Cell D','Cell B'].entries()) {
          while (await page.locator('#ord .otext').allTextContents().then(items => items.indexOf(cell)) > position)
            await page.getByRole('button',{name:`Move up: ${cell}`}).click();
        }
      } else {
        await page.getByText('Cell D',{exact:true}).click();
      }
      await page.getByRole('button',{name:'Check',exact:true}).click();
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    await page.close();
  }
  console.log('A-level cell figure alternatives and answer checks passed.');
} finally {
  await browser.close();
  server.close();
}
