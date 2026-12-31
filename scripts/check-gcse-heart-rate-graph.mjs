import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,768,1280]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/gcse/',{waitUntil:'domcontentloaded'});
    for(let i=0;i<3;i++){
      const q=await page.evaluate(i=>window.__k.ev(`var found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.fig==='heartRateGraph'&&q.t!=='short')found.push([t,c,q])})));var [t,c,q]=found[${i}];startLesson(t,c);L.queue=[q,DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();L.cur.q`),i);
      assert.equal(q.fig,'heartRateGraph');const caption=page.locator('.hr-axis-caption');
      assert.equal(await caption.isVisible(),false,'the axis names are on the graph, so they are not repeated under it');
      assert.deepEqual(await caption.locator(':scope > span').allTextContents(),['Horizontal axis: Time (minutes)','Vertical axis: Heart rate (beats per minute)','Dashed lines: exercise starts, then stops']);
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      const summary=page.getByText('Show data table',{exact:true});await summary.focus();await page.keyboard.press('Enter');assert.ok(await page.locator('table').isVisible());
      if(q.t==='num')await page.locator('#numin').fill(String(q.a));
      else {await page.locator(`label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');}
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'),q.q);
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('GCSE heart-rate graph captions, table and keyboard feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
