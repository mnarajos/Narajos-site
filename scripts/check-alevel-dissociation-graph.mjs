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
      body=body.replace(marker,`if(window.name==="kstest")window.__auditDissoc=(i)=>{let found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.fig==='dissocCurve')found.push([t,c,q])})));let [t,c,q]=found[i];startLesson(t,c);L.queue=[q,DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    for(let i=0;i<8;i++) {
      const q=await page.evaluate(i=>window.__auditDissoc(i),i);assert.equal(q.fig,'dissocCurve');
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      const alt=await page.locator('figure svg').getAttribute('aria-label');assert.match(alt,/dissociation curves at low and high carbon dioxide/);assert.doesNotMatch(alt,/55%|35%/);
      const cap=page.locator('figure .rate-axis-caption');assert.equal(await cap.isVisible(),width===320);assert.deepEqual(await cap.locator(':scope > span').allTextContents(),['Horizontal axis: Partial pressure of oxygen (kPa)','Vertical axis: Saturation of haemoglobin (%)','Solid line with crosses: Low CO₂; dashed line with circles: High CO₂']);
      const summary=page.getByText('Show data table',{exact:true});await summary.focus();await page.keyboard.press('Enter');assert.ok(await page.locator('figure table').isVisible());assert.match(await page.locator('figure table').innerText(),/55/);assert.match(await page.locator('figure table').innerText(),/35/);
      if(q.t==='num') await page.locator('#numin').fill(String(q.a));
      else if(q.t==='two') {
        await page.locator(`#p1 input[name=a][value="${q.a}"]`).focus();await page.keyboard.press('Space');
        await page.locator('#act').focus();await page.keyboard.press('Enter');assert.ok(await page.locator('#p2').isVisible());
        await page.locator(`#p2 input[name=b][value="${q.a2}"]`).focus();await page.keyboard.press('Space');
      } else {await page.locator(`label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');}
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      await page.waitForFunction(()=>document.querySelector('#fb')?.textContent.includes('Correct'));
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('A-level haemoglobin dissociation graph layout and feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
