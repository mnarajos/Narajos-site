import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [280,320,768,1280]) {
    const page = await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      const html = (await response.text()).replace('if(window.name==="kstest")window.__k=',
        'if(window.name==="kstest")window.__auditGen=(hard)=>{const cc=DATA.p3s.byId.logscale;startLesson("p3s",cc);let q=logTapQ(hard);L.queue=[q,DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ();return {pts:q.pts,a:q.a}};if(window.name==="kstest")window.__auditShow=(f)=>{const cc=DATA.p3s.byId.logscale;startLesson("p3s",cc);L.queue=[cc.qs.find(q=>q.fig===f),DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};if(window.name==="kstest")window.__k=');
      await route.fulfill({response,body:html});
    });
    await page.addInitScript(() => { window.name='kstest'; });
    await page.goto(base + '/alevel/');
    for (const [fig,description,position] of [
      ['logTap300','position 2 is at the second small tick',2],
      ['logTap1000','position 3 is at the fourth',3]
    ]) {
      await page.evaluate(f => window.__auditShow(f),fig);
      const alt = await page.locator('svg[role="img"]').last().getAttribute('aria-label');
      assert.ok(alt.includes(description));
      if (fig === 'logTap1000') {
        const geometry = await page.locator('#qf figure').evaluate(figure => {
          const targets = [...figure.querySelectorAll('.tgt.spot')].map(target => {
            const r = target.getBoundingClientRect();
            return {left:r.left, right:r.right, top:r.top, bottom:r.bottom};
          });
          const pointers = [...figure.querySelectorAll('line.f-zero')].map(line => ({
            x1:line.getAttribute('x1'), x2:line.getAttribute('x2'), y2:line.getAttribute('y2')
          }));
          return {targets,pointers};
        });
        const [first,second] = geometry.targets;
        assert.ok(first.bottom <= second.top || second.bottom <= first.top || first.right <= second.left || second.right <= first.left, 'first two targets do not overlap');
        assert.deepEqual(geometry.pointers.map(p => p.x1), ['118.3','155.4','221.7','274.8']);
        assert.ok(geometry.pointers.every(p => p.x1 === p.x2), 'pointers remain vertical');
        assert.equal(geometry.pointers[0].y2, '130');
      }
      await page.getByRole('button',{name:`Point ${position} from the left`,exact:true}).click();
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    const ticks = [2,3,4,5,6,7,8,9].map(Math.log10);
    const ord = ['first','second','third','fourth','fifth','sixth','seventh','eighth'];
    for (const hard of [false,true]) for (let run=0; run<8; run++) {
      const sample = await page.evaluate(h => window.__auditGen(h),hard);
      const alt = await page.locator('svg[role="img"]').last().getAttribute('aria-label');
      const layout = await page.locator('#qf figure').evaluate(figure => ({
        targets:[...figure.querySelectorAll('.tgt.spot')].map(node => {const r=node.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom}}),
        pointers:[...figure.querySelectorAll('line.f-zero')].map(node => ({x1:+node.getAttribute('x1'),x2:+node.getAttribute('x2'),y2:+node.getAttribute('y2')}))
      }));
      assert.equal(layout.targets.length,4);
      assert.equal(layout.pointers.length,4);
      for (let i=0;i<4;i++) {
        assert.ok(Math.abs(layout.pointers[i].x1-sample.pts[i][0])<0.1 && layout.pointers[i].x1===layout.pointers[i].x2, 'pointer retains its scale position');
        assert.equal(layout.pointers[i].y2, i%2===0?130:72);
        for(let j=i+1;j<4;j++){const a=layout.targets[i],b=layout.targets[j];assert.ok(a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top,'generated targets do not overlap');}
      }
      for (const [i,[x]] of sample.pts.entries()) {
        const f = (x-40)/260, at = ticks.findIndex(t => Math.abs(t-f)<0.000001);
        const next = ticks.findIndex(t => t>f);
        const place = at>=0 ? `at the ${ord[at]} small tick` : next===0 ? 'before the first small tick' : next<0 ? 'after the eighth small tick' : `between the ${ord[next-1]} and ${ord[next]} small ticks`;
        assert.ok(alt.includes(`position ${i+1} is ${place}`));
      }
      if (run===0) {
        await page.getByRole('button',{name:`Point ${sample.a+1} from the left`,exact:true}).click();
        await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
      }
    }
    await page.close();
  }
  console.log('A-level log-scale alternatives and answer checks passed.');
} finally {
  await browser.close();
  server.close();
}
