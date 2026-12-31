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
      body=body.replace(marker,`if(window.name==="kstest")window.__auditScience=()=>({fish:DATA.a3.byId.fish,haemo:DATA.a3.byId.haemo,context:DATA.a3.byId.ctx3});if(window.name==="kstest")window.__auditGill=(i)=>{let found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.fig==='gillFlow')found.push([t,c,q])})));let [t,c,q]=found[i];startLesson(t,c);L.queue=[q,DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    const science=await page.evaluate(()=>window.__auditScience());
    assert.match(science.fish.key.join(' '),/may reach equilibrium/);
    assert.doesNotMatch(science.fish.key.join(' '),/would reach equilibrium/);
    assert.match(science.fish.qs[11].why,/depends on the conditions/);
    assert.match(science.fish.qs[13].why,/does not necessarily reach equilibrium/);
    const models=science.context.qs.find(q=>q.q.includes('Which model allows net oxygen diffusion'));
    assert.deepEqual(models.opts,['Model A','Model B','The same']);
    const binding=science.haemo.qs.find(q=>q.q.includes('first oxygen molecule'));
    assert.match(binding.opts2[binding.a2],/lower affinity/);
    const curve=science.haemo.qs.find(q=>q.q.includes('Which graph shows the oxyhaemoglobin'));
    assert.match(curve.why,/fewer binding sites remain/);
    assert.doesNotMatch(curve.why,/last is harder/);
    for(let i=0;i<4;i++) {
      const q=await page.evaluate(i=>window.__auditGill(i),i);assert.equal(q.fig,'gillFlow');
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      const fig=page.locator('figure svg');
      const description=await fig.getAttribute('aria-label');
      assert.match(description,/illustrative diagrams/);
      assert.match(description,/oxygen partial pressures in kilopascals/);
      assert.match(description,/water falls through 10, 8, 6\.5, 5\.5, 5 kPa/i);
      assert.match(await fig.textContent(),/Oxygen partial pressure \/ kPa · model/);
      if(i===1) {assert.equal(q.a,9);assert.equal(q.unit,'kPa');assert.equal(q.alt,'fx4');}
      if(i===2) {assert.equal(q.a,5);assert.equal(q.unit,'kPa');assert.equal(q.alt,'fx4');}
      if(i===3) {assert.match(q.q,/net oxygen diffusion/);assert.match(q.opts2[q.a2],/both reach 5 kPa/);assert.match(q.why,/no net diffusion/);}
      if(q.t==='num') await page.locator('#numin').fill(String(q.a));
      else if(q.t==='two') {
        await page.locator(`#p1 input[name=a][value="${q.a}"]`).focus();await page.keyboard.press('Space');
        await page.locator('#act').focus();await page.keyboard.press('Enter');assert.ok(await page.locator('#p2').isVisible());
        await page.locator(`#p2 input[name=b][value="${q.a2}"]`).focus();await page.keyboard.press('Space');
      } else {await page.locator(`label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');}
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      await page.waitForFunction(()=>document.querySelector('#fb')?.textContent.includes('Correct'));
      if(i===1||i===2) assert.match(await page.locator('#fb').innerText(),/kPa/);
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('A-level gill diagram layout and feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
