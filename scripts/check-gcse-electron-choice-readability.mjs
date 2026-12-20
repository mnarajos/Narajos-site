import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
let reviewed=0;
try {
  for(const width of [320,390,768,1280]) for(const colorScheme of ['light','dark']) {
    const page=await browser.newPage({viewport:{width,height:900},colorScheme,reducedMotion:'reduce'});
    await page.addInitScript(()=>window.name='kstest');
    await page.goto(base+'/gcse/#lesson-b1-cells');
    const cases=await page.evaluate(()=>window.__k.ev(`Object.entries(DATA).flatMap(([topic,t])=>Object.entries(t.byId||{}).flatMap(([concept,c])=>(c.qs||[]).flatMap((q,index)=>q.dc?[{topic,concept,index,kinds:q.dc.map(d=>d.k)}]:[])))`));
    assert.ok(cases.length,'Authored diagram choices must be exercised');
    for(const entry of cases) {
      const q=await page.evaluate(({topic,concept,index})=>window.__k.ev(`LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t=${JSON.stringify(topic)};L.c=DATA[L.t].byId[${JSON.stringify(concept)}];L.queue=[L.c.qs[${index}],DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase='q';showQ();L.cur.q`),entry);
      const electron=entry.kinds.every(k=>['atom','ionic','cov'].includes(k));
      const grid=page.locator('.gopts.dcopts');
      assert.equal(await grid.evaluate(e=>e.classList.contains('electron-choices')),electron);
      if(electron) {
        assert.equal(await grid.evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length),width<700?1:2);
        const labels=await grid.locator('svg text').evaluateAll(es=>es.map(e=>{
          const b=e.getBoundingClientRect(),s=e.closest('svg').getBoundingClientRect(),m=e.getScreenCTM();
          return {text:e.textContent,size:parseFloat(getComputedStyle(e).fontSize)*Math.hypot(m.a,m.b),inside:b.left>=s.left-.5&&b.right<=s.right+.5&&b.top>=s.top-.5&&b.bottom<=s.bottom+.5};
        }));
        assert.ok(labels.length&&labels.every(l=>l.size>=14&&l.inside),JSON.stringify({entry,width,colorScheme,labels}));
        assert.ok(await grid.locator('label.opt').evaluateAll(es=>es.every(e=>{const s=e.querySelector('svg').getBoundingClientRect(),b=e.getBoundingClientRect();return s.left>=b.left-.5&&s.right<=b.right+.5&&s.top>=b.top-.5&&s.bottom<=b.bottom+.5;})));
        reviewed++;
      }
      assert.equal(await grid.locator('label.opt').count(),q.dc.length);
      for(let i=0;i<q.dc.length;i++) {
        const label=grid.locator(`label.opt[data-i="${i}"]`),svg=label.locator('svg');
        assert.equal(await svg.getAttribute('aria-hidden'),'true');
        const accessible=await label.locator('.sr-only').innerText();
        if(electron) assert.equal(accessible,await svg.getAttribute('aria-label'));
        else assert.ok(accessible.length&&(await svg.getAttribute('aria-label')).length);
      }
      await grid.locator(`label.opt[data-i="${q.a}"] input`).press('Space');
      await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
      assert.ok((await page.locator('#fb').innerText()).includes(q.why));
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    }
    await page.close();
  }
  console.log(`GCSE electron choices: ${reviewed} width/theme/question placements passed; other diagram choices retain their class and accessible options.`);
} finally {await browser.close();server.close();}
