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
        'if(window.name==="kstest")window.__auditShow=(c,f,i=0)=>{const cc=DATA.a3.byId[c];startLesson("a3",cc);L.queue=[cc.qs.filter(q=>q.fig===f)[i],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};if(window.name==="kstest")window.__k=');
      await route.fulfill({response,body:html});
    });
    await page.addInitScript(() => { window.name='kstest'; });
    await page.goto(base + '/alevel/');
    const ordinaryLeaf = await page.evaluate(() => window.__k.fig('leafFig'));
    assert.match(ordinaryLeaf, /A points to/);
    for (const [concept,fig,labels] of [
      ['leafgas','leafFig',['upper epidermis','palisade mesophyll','spongy mesophyll','guard cell']],
      ['lungs','lungsFig',['trachea','bronchus','bronchiole','alveoli','diaphragm']],
      ['circulation','heartA',['vena cava','pulmonary artery','aorta','pulmonary vein','atrioventricular valve','left ventricle']]
    ]) {
      await page.evaluate(([c,f]) => window.__auditShow(c,f),[concept,fig]);
      const alt = await page.locator('svg[role="img"]').last().getAttribute('aria-label');
      assert.match(alt, fig === 'leafFig' ? /Position 1 points to.*Position 4 points to/ : fig === 'heartA' ? /Positions 1 to 6 point, respectively/ : /Positions 1 to 5 point, respectively/);
      for (const [i,name] of labels.entries()) {
        await page.getByRole('button',{name,exact:true}).click();
        await page.getByRole('button',{name:`Position ${i+1}: empty`}).click();
      }
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    for (const [index,answer] of [[0,'0.05 s'],[1,'0.15 s']]) {
      await page.evaluate(i => window.__auditShow('heart','cardiacGraph',i),index);
      const alt = await page.locator('svg[role="img"]').last().getAttribute('aria-label');
      assert.doesNotMatch(alt, /0\.05 s|0\.15 s|0\.35 s|0\.45 s/);
      await page.getByText('Show data table',{exact:true}).click();
      assert.ok(await page.locator('table').count());
      await page.getByText(answer,{exact:true}).click();
      await page.getByRole('button',{name:'Check',exact:true}).click();
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    for (const [fig,description,position] of [
      ['polyChain','first, third and fourth bonds',1],
      ['polyChain2','first, fourth and sixth bonds',2]
    ]) {
      await page.evaluate(f => window.__auditShow('digestion',f),fig);
      const alt = await page.locator('svg[role="img"]').last().getAttribute('aria-label');
      assert.ok(alt.includes(description));
      await page.getByRole('button',{name:`Position ${position}: empty`,exact:true}).click();
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    await page.close();
  }
  console.log('A-level gas-exchange alternatives and answer checks passed.');
} finally {
  await browser.close();
  server.close();
}
