import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const cases=[['predPrey',0],['predPrey',1]];
const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,768,1280]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/gcse/',{waitUntil:'domcontentloaded'});
    for(const [fig,i] of cases){
      const q=await page.evaluate(([fig,i])=>window.__k.ev(`var found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.fig==='${fig}')found.push([t,c,q])})));var [t,c,q]=found[${i}];startLesson(t,c);L.queue=[q,DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();L.cur.q`),[fig,i]);
      assert.equal(q.fig,fig);
      assert.equal(await page.locator('figure.fig figcaption').innerText(),'Solid line with crosses: Hares\nDashed line with circles: Lynx');
      assert.match(await page.locator('figure.fig svg').getAttribute('aria-label'), /accompanying data table/);
      assert.equal(await page.locator('figure.fig svg text').filter({hasText:/^(Hares|Lynx)$/}).count(),0);
      assert.equal(await page.locator('figure.fig svg polyline.f-line').count(),1);
      assert.equal(await page.locator('figure.fig svg polyline.f-line2').count(),1);
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      const summary=page.getByText('Show data table',{exact:true});await summary.focus();await page.keyboard.press('Enter');assert.ok(await page.locator('table').isVisible());
      if(q.t==='num')await page.locator('#numin').fill(String(q.a));
      else if(q.t==='two'){
        await page.locator(`#p1 input[name=a][value="${q.a}"]`).focus();await page.keyboard.press('Space');
        await page.locator('#act').focus();await page.keyboard.press('Enter');assert.ok(await page.locator('#p2').isVisible());
        await page.locator(`#p2 input[name=b][value="${q.a2}"]`).focus();await page.keyboard.press('Space');
      } else {await page.locator(`label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');}
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'),q.q);
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('GCSE predator–prey key, table and keyboard feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
