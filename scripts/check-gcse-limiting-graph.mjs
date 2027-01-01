import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try {
  for (const width of [320,768,1280]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[]; page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>{window.name='kstest';}); await page.goto(base+'/gcse/');
    for (let i=0;i<1;i++) {
      const q=await page.evaluate(i=>window.__k.ev(`var found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.fig==='limGraph')found.push([t,c,q])})));var [t,c,q]=found[${i}];startLesson(t,c);L.queue=[q,DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();L.cur.q`),i);
      const rects=await page.locator('#qf svg[role="img"]').first().evaluate(svg=>{
        const zeros=[...svg.querySelectorAll('text')].filter(e=>e.textContent==='0'||e.textContent==='0.0');
        return [...zeros,svg.querySelector('path.f-ink')].map(e=>e.getBoundingClientRect().toJSON());
      });
      assert.equal(rects.length,3);
      assert.ok(rects[0].right<rects[2].left,'vertical zero clears marker');
      assert.ok(rects[1].top>rects[2].bottom,'horizontal zero clears marker');
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      const caption=page.locator('.gcse-graph-caption');
      assert.equal(await caption.isVisible(),false,'the axis names are on the graph, so they are not repeated under it');
      assert.deepEqual(await caption.locator(':scope > span').allTextContents(),['Horizontal axis: Mass of magnesium (g)', 'Vertical axis: Volume of hydrogen (cm³)']);
      await page.locator('#qf summary').filter({hasText:/Show (?:the data as a table|data table)/}).press('Enter');
      assert.ok(await page.locator('#qf table').isVisible());
      await page.getByText('The acid is the limiting reactant, and it has all been used up',{exact:true}).click();
      await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
      assert.match(await page.locator('#fb').innerText(),/Correct/);
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('GCSE limiting-reactant graph spacing, actions, data table and feedback passed.');
} finally {await browser.close();await new Promise(r=>server.close(r));}
