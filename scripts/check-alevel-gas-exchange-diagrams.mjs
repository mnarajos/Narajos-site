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
      if (fig === 'leafFig') {
        // A target must not hide the unique guard-cell pair, including when
        // a pupil tries a longer (incorrect) label at that position.
        for (const name of ['upper epidermis','palisade mesophyll','spongy mesophyll','guard cell','xylem']) {
          await page.getByRole('button',{name,exact:true}).press('Enter');
          await page.getByRole('button',{name:'Position 4: empty',exact:true}).press('Enter');
          const clear = await page.locator('#qf .tapwrap').evaluate(w => {
            const target = w.querySelector('[data-k="3"]').getBoundingClientRect();
            const rect = e => e.getBoundingClientRect();
            const intersects = r => target.left < r.right && target.right > r.left && target.top < r.bottom && target.bottom > r.top;
            const guards = [...w.querySelectorAll('ellipse')].slice(-2);
            const text = w.querySelector('svg text');
            const bounds = rect(w);
            const ctm = text.getScreenCTM();
            return !guards.some(e => intersects(rect(e))) && !intersects(rect(text)) &&
              target.left >= bounds.left && target.right <= bounds.right && target.bottom <= bounds.bottom &&
              parseFloat(getComputedStyle(text).fontSize) * Math.hypot(ctm.a,ctm.b) >= 14;
          });
          assert.ok(clear, `Guard cell/stoma visible with ${name} at ${width}px ${colorScheme}`);
          await page.getByRole('button',{name:`Position 4: ${name}. Tap to remove.`,exact:true}).press('Enter');
        }
      }
      const alt = await page.locator('svg[role="img"]').last().getAttribute('aria-label');
      assert.match(alt, fig === 'leafFig' ? /Position 1 points to.*Position 4 points to/ : fig === 'heartA' ? /Positions 1 to 6 point, respectively/ : /Positions 1 to 5 point, respectively/);
      for (const [i,name] of labels.entries()) {
        await page.getByRole('button',{name,exact:true}).click();
        await page.getByRole('button',{name:`Position ${i+1}: empty`}).click();
      }
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
      if (fig === 'heartA') {
        const clear = await page.locator('#qf .tapwrap').evaluate(w => {
          const rect=e=>e.getBoundingClientRect();
          const targets=[...w.querySelectorAll('.tgt')].map(rect);
          const parts=[...w.querySelectorAll('svg rect,svg path,svg line')].filter(e=>!e.classList.contains('f-thin')).map(rect);
          const texts=[...w.querySelectorAll('svg text')];
          const frame=rect(w.closest('figure'));
          const overlaps=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
          const leader=w.querySelector('svg path.f-thin');
          const segment=leader.getAttribute('d').match(/M[^M]+/g)[4].match(/^M([\d.]+) ([\d.]+)/);
          const point=new DOMPoint(+segment[1],+segment[2]);
          const valve=w.querySelector('svg path[d^="M64 128"]');
          const onValve=valve.isPointInStroke(point.matrixTransform(leader.getScreenCTM()).matrixTransform(valve.getScreenCTM().inverse()));
          const backgrounds=[...w.querySelectorAll('svg .f-vac')].every(e=>getComputedStyle(e).fill==='rgb(214, 234, 248)')
            &&getComputedStyle(w.querySelector('svg .f-mito')).fill==='rgb(242, 184, 128)';
          return backgrounds&&onValve&&targets.every((r,i)=>r.left>=frame.left&&r.right<=frame.right&&r.top>=frame.top&&r.bottom<=frame.bottom
            &&!parts.some(p=>overlaps(r,p))&&!targets.slice(i+1).some(t=>overlaps(r,t)))
            &&texts.every(t=>parseFloat(getComputedStyle(t).fontSize)*Math.hypot(t.getScreenCTM().a,t.getScreenCTM().b)>=14
              &&!targets.some(r=>overlaps(r,rect(t))));
        });
        assert.ok(clear,`Heart, valves and orientation note remain visible, ${width}px ${colorScheme}`);
      }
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
    for (const [fig,description,accessibleName] of [
      ['polyChain','first, third and fourth bonds','Bond between the first two amino acids (at the end of the chain)'],
      ['polyChain2','first, fourth and sixth bonds','Bond between the fourth and fifth amino acids (in the middle)']
    ]) {
      await page.evaluate(f => window.__auditShow('digestion',f),fig);
      const alt = await page.locator('svg[role="img"]').last().getAttribute('aria-label');
      assert.ok(alt.includes(description));
      await page.getByRole('button',{name:accessibleName,exact:true}).click();
      await page.getByRole('button',{name:'Check',exact:true}).click();
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    await page.close();
  }
  console.log('A-level gas-exchange alternatives and answer checks passed.');
} finally {
  await browser.close();
  server.close();
}
