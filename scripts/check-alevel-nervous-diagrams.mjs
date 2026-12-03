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
        'if(window.name==="kstest")window.__auditShow=(c,f,i=0)=>{const cc=DATA.a6.byId[c];startLesson("a6",cc);L.queue=[cc.qs.filter(q=>q.fig===f)[i],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};if(window.name==="kstest")window.__k=');
      await route.fulfill({response,body:html});
    });
    await page.addInitScript(() => { window.name='kstest'; });
    await page.goto(base + '/alevel/');
    const ordinarySarcomere = await page.evaluate(() => window.__k.fig('sarcomereFig'));
    assert.doesNotMatch(ordinarySarcomere, /Positions 1 to 4/);
    for (const [concept,fig,labels] of [
      ['heartrate','heartConduct',['sinoatrial node (SAN)','atrioventricular node (AVN)','bundle of His','Purkyne tissue']],
      ['resting','neuroneFig',['cell body','myelin sheath','node of Ranvier','axon']],
      ['resting','neuroneS',['cell body','myelin sheath','node of Ranvier','axon','nucleus of a Schwann cell']],
      ['synapse','synapseFig',['synaptic vesicle','synaptic cleft','receptor protein','mitochondrion']],
      ['muscle','sarcomereFig',['Z line','actin','myosin','H zone']],
      ['kidney','nephronFig',['glomerulus','Bowman’s capsule','proximal convoluted tubule','loop of Henle','distal convoluted tubule','collecting duct']]
    ]) {
      await page.evaluate(([c,f]) => window.__auditShow(c,f),[concept,fig]);
      const alt = await page.locator('svg[role="img"]').last().getAttribute('aria-label');
      assert.match(alt, /Positions 1 to [456] point, respectively/);
      if (fig === 'neuroneS') assert.doesNotMatch(alt,/myelin|axon|cell body/i);
      for (const [i,name] of labels.entries()) {
        await page.getByRole('button',{name,exact:true}).click();
        await page.getByRole('button',{name:`Position ${i+1}: empty`}).click();
      }
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    for (const [index,position] of [[0,2],[1,3],[2,4]]) {
      await page.evaluate(i => window.__auditShow('actionpot','apGraph',i),index);
      const names = await page.locator('.tgt.spot').evaluateAll(bs => bs.map(b => b.getAttribute('aria-label')));
      assert.deepEqual(names,['Position 1: empty','Position 2: empty','Position 3: empty','Position 4: empty']);
      assert.match(await page.locator('svg[role="img"]').last().getAttribute('aria-label'), /Positions 1 to 4 mark, respectively/);
      await page.getByRole('button',{name:`Position ${position}: empty`,exact:true}).click();
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    await page.close();
  }
  console.log('A-level nervous-system alternatives and answer checks passed.');
} finally {
  await browser.close();
  server.close();
}
