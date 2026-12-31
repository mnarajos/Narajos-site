import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,768,1280]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/alevel/',async route=>{
      const response=await route.fetch();let body=await response.text();
      const marker='if(window.name==="kstest")window.__k=';assert.ok(body.includes(marker));
      body=body.replace(marker,`if(window.name==="kstest")window.__auditAP=(i)=>{let c=DATA.a6.byId.actionpot, qs=c.qs.filter(q=>q.fig==='apGraph'),q=qs[i];startLesson('a6',c);L.queue=[q,DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    for(let i=0;i<7;i++) {
      const q=await page.evaluate(i=>window.__auditAP(i),i);assert.equal(q.fig,'apGraph');
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      const summary=page.getByText('Show data table',{exact:true});await summary.focus();await page.keyboard.press('Enter');assert.ok(await page.locator('figure table').isVisible());
      const caption=page.locator('figure .rate-axis-caption');
      assert.equal(await caption.isVisible(),width===320);
      assert.deepEqual(await caption.locator(':scope > span').allTextContents(),['Horizontal axis: Time (ms)','Vertical axis: Membrane potential (mV)']);
      assert.equal(await page.locator('figure figcaption').count(),1);
      if(q.t==='tap') {
        assert.deepEqual(await page.locator('button.tgt').evaluateAll(es=>es.map(e=>e.getAttribute('aria-label'))),['Position 1','Position 2','Position 3','Position 4']);
        await page.locator(`button.tgt[data-k="${q.a}"]`).focus();await page.keyboard.press('Space');
      } else {
        await page.locator('#numin').fill(String(q.a));
      }
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      await page.waitForFunction(()=>document.querySelector('#fb')?.textContent.includes('Correct'));
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('Action-potential figures: names, axes, keyboard and feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
