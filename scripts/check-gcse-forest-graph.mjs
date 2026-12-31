import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
const browser=await chromium.launch(systemChromium?{executablePath:'/usr/bin/chromium'}:{});
try {
  for (const width of [320,768,1280]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/gcse/');
    for (let i=0;i<1;i++) {
      const q=await page.evaluate(i=>window.__k.ev(`var found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.fig==='forestGraph')found.push([t,c,q])})));var [t,c,q]=found[${i}];startLesson(t,c);L.queue=[q,DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();L.cur.q`),i);
      assert.equal(q.fig,'forestGraph');
      const rects=await page.locator('figure.fig svg').evaluate(svg=>{
        const tick=[...svg.querySelectorAll('text')].find(e=>e.textContent==='100');
        const marker=svg.querySelector('path.f-ink');
        const axis=[...svg.querySelectorAll('text')].find(e=>e.textContent==='Forest area (thousand km²)');
        return [tick,marker,axis].map(e=>e.getBoundingClientRect().toJSON());
      });
      assert.ok(rects[0].right < rects[1].left,'100 tick must clear the first plotted mark');
      assert.ok(rects[2].right < rects[0].left,'axis title must clear tick labels');
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      const caption=page.locator('.gcse-graph-caption');
      assert.equal(await caption.isVisible(),false,'the axis names are on the graph, so they are not repeated under it');
      assert.deepEqual(await caption.locator(':scope > span').allTextContents(),['Horizontal axis: Year (made-up data)', 'Vertical axis: Forest area (thousand km²)']);
      const inputBox=await page.locator('#numin').boundingBox();
      const checkBox=await page.locator('#act').boundingBox();
      assert.ok(inputBox.y+inputBox.height <= checkBox.y,'Check must not cover the answer field');
      await page.locator('#numin').click();
      assert.equal(await page.locator('#numin').evaluate(e=>document.activeElement===e),true);
      await page.getByText('Show data table',{exact:true}).focus();await page.keyboard.press('Enter');assert.ok(await page.locator('table').isVisible());
      await page.locator('#numin').fill(String(q.a));await page.locator('#act').focus();await page.keyboard.press('Enter');
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'));
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('GCSE forest graph: label spacing, data table and feedback passed.');
} finally {await browser.close();await new Promise(r=>server.close(r));}
