import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium')
  ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const width of [295,320,390,768,1280]) for(const colorScheme of ["light","dark"]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, colorScheme, reducedMotion: 'reduce' });
    await page.clock.install();
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      const html = (await response.text()).replace('if(window.name==="kstest")window.__k=',
        `if(window.name==="kstest")window.__showLabel=(c,f)=>{const cc=DATA.a5.byId[c];startLesson('a5',cc);L.queue=[cc.qs.find(q=>q.fig===f),DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q};if(window.name==="kstest")window.__k=`);
      await route.fulfill({ response, body: html });
    });
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.goto(base + '/alevel/', { waitUntil: 'load' });
    for (const [concept, figure] of [['oxphos', 'mitoFig']]) {
      for (const scenario of ['initial','partial','partial-long-pair','partial-long-reverse','partial-bottom-long-pair','partial-bottom-long-reverse','correct', 'wrong', 'reveal']) {
        const question = await page.evaluate(([c, f]) => window.__showLabel(c, f), [concept, figure]);
        assert.equal(await page.locator('#tapres').isVisible(), false);
        const membrane=await page.locator('#qf svg[role=img]').evaluate(s=>{
          const path=s.querySelector('.f-mito'),c=getComputedStyle(path),rgb=v=>v.match(/[\d.]+/g).map(Number).slice(0,3),L=a=>a.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
          const x=L(rgb(c.stroke)),y=L(rgb(c.fill));
          const points=[...s.querySelector('.f-thin').getAttribute('d').matchAll(/M([\d.]+) ([\d.]+)/g)];
          const p=new DOMPoint(+points[1][1],+points[1][2]).matrixTransform(s.getScreenCTM()).matrixTransform(path.parentNode.getScreenCTM().inverse());
          let nearest=Infinity;for(let t=0,len=path.getTotalLength();t<=len;t+=.5){const q=path.getPointAtLength(t);nearest=Math.min(nearest,Math.hypot(q.x-p.x,q.y-p.y));}
          return {contrast:(Math.max(x,y)+.05)/(Math.min(x,y)+.05),nearest,halfStroke:parseFloat(c.strokeWidth)/2};
        });
        assert.ok(membrane.contrast>=3&&membrane.nearest<=membrane.halfStroke,JSON.stringify(membrane));
        if (scenario==='initial'||scenario.startsWith('partial')){const selections={partial:[[0,0]],'partial-long-pair':[[0,3],[1,0]],'partial-long-reverse':[[0,0],[1,3]],'partial-bottom-long-pair':[[2,3],[3,0]],'partial-bottom-long-reverse':[[2,0],[3,3]]}[scenario]||[];for(const [position,label]of selections){await page.getByRole('button',{name:question.labels[label],exact:true}).press('Enter');await page.getByRole('button',{name:`Position ${position+1}: empty`,exact:true}).press('Enter');}} else if (scenario === 'reveal') {
          await page.clock.fastForward(10001);
          await page.getByRole('button', { name: 'Hint', exact: true }).press('Enter');
          await page.clock.fastForward(10001);
          await page.getByRole('button', { name: 'Show answer', exact: true }).click();
          const list = page.locator('#fb ol');
          assert.equal(await list.isVisible(), true);
          assert.equal(await list.locator('li').count(), question.labels.length);
          for (const label of question.labels) assert.ok((await list.innerText()).includes(label));
        } else {
          const order = question.labels.map((_, i) => scenario === 'wrong' && i < 2 ? 1 - i : i);
          for (const [position, label] of order.entries()) {
            await page.getByRole('button', { name: question.labels[label], exact: true }).click();
            await page.getByRole('button', { name: `Position ${position + 1}: empty` }).click();
          }
          await page.waitForTimeout(600);
          if (!await page.locator('#fb').isVisible()) await page.getByRole('button', { name: 'Check', exact: true }).click();
          await page.locator('#fb').waitFor();
          const list = page.locator('#tapres');
          assert.equal(await list.isVisible(), true);
          assert.equal(await list.locator('li').count(), question.labels.length);
          for (const label of question.labels) assert.ok((await list.innerText()).includes(label));
          if (scenario === 'wrong') assert.match(await list.innerText(), /You put/);
        }
        if(scenario!=='reveal'){
          const bounds=await page.locator('#qf .tapwrap').evaluate(w=>{const shape=w.querySelector('svg ellipse').getBoundingClientRect();const frame=w.closest('figure').getBoundingClientRect();return [...w.querySelectorAll('.tgt')].map((t,i)=>{const b=t.getBoundingClientRect();return {i,gap:i<2?shape.top-b.bottom:b.top-shape.bottom,font:parseFloat(getComputedStyle(t).fontSize),inside:b.left>=frame.left&&b.right<=frame.right&&b.top>=frame.top&&b.bottom<=frame.bottom}})});
          assert.ok(bounds.every(b=>b.gap>=2&&b.font>=14&&b.inside),JSON.stringify({width,colorScheme,scenario,bounds}));
          const clear=await page.locator('#qf .tgt').evaluateAll(es=>{const rs=es.map(e=>e.getBoundingClientRect());return rs.every((a,i)=>rs.every((b,j)=>i===j||a.right<=b.left+.5||b.right<=a.left+.5||a.bottom<=b.top+.5||b.bottom<=a.top+.5))});
          assert.ok(clear,JSON.stringify({width,colorScheme,scenario,panels:await page.locator('#qf .tgt').evaluateAll(es=>es.map(e=>({text:e.textContent,rect:e.getBoundingClientRect().toJSON()})))}));

        }
        await page.locator('#qf svg[role=img]').evaluate(e=>e.closest('figure').scrollIntoView({block:'center'}));
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      }
    }
    await page.close();
  }
  console.log('Mitochondrion label clearance, membrane target and contrast passed:90 width/theme/state placements.');
} finally {
  await browser.close();
  server.close();
}
