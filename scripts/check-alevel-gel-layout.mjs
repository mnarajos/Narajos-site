import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic(); let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,768,1280]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/alevel/',async route=>{
      const response=await route.fetch();let body=await response.text();
      const marker='if(window.name==="kstest")window.__k=';assert.ok(body.includes(marker));
      body=body.replace(marker,`if(window.name==="kstest")window.__auditGel=(i)=>{const c=DATA.a8.byId.fingerprint;startLesson('a8',c);L.queue=[c.qs.filter(q=>q.fig==='gelFig')[i],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q};if(window.name==="kstest")window.__auditNeuron=()=>{const c=DATA.a6.byId.resting;startLesson('a6',c);L.queue=[c.qs.find(q=>q.fig==='neuroneFig'),DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ()};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest'});await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});
    for(let i=0;i<2;i++) {
      const q=await page.evaluate(i=>window.__auditGel(i),i);assert.equal(q.fig,'gelFig'); await page.waitForTimeout(700);
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      if(i===0) {
        await page.waitForFunction(()=>!!document.querySelector('.tgt.spot')?.onclick); const target=page.locator('.tgt.spot').nth(q.a);await target.press('Enter'); assert.equal(await target.getAttribute('aria-pressed'),'true');
      } else {
        await page.locator(`#p1 input[name=a][value="${q.a}"]`).focus();await page.keyboard.press('Space');
        await page.locator('#act').focus();await page.keyboard.press('Enter');assert.ok(await page.locator('#p2').isVisible());
        await page.locator(`#p2 input[name=b][value="${q.a2}"]`).focus();await page.keyboard.press('Space');
      }
      if(await page.locator('#act').isVisible()){await page.locator('#act').focus();await page.keyboard.press('Enter');}
      await page.waitForFunction(()=>document.querySelector('#fb')?.textContent.includes('Correct'),null,{timeout:3000});
    }
    await page.evaluate(()=>window.__auditNeuron());
    await page.waitForFunction(()=>!!document.querySelector('.tgt')?.onclick);
    for (const [i,name] of ['cell body','myelin sheath','node of Ranvier','axon'].entries()) {
      const chip=page.getByRole('button',{name,exact:true});await chip.press(i === 0 ? 'Space' : 'Enter');
      assert.equal(await chip.getAttribute('aria-pressed'),'true');
      const target=page.getByRole('button',{name:`Position ${i+1}: empty`});await target.press('Enter');
      assert.ok((await page.locator('.tgt').nth(i).getAttribute('aria-label')).includes(name));
    }
    await page.locator('#act').press('Enter');
    await page.waitForFunction(()=>document.querySelector('#fb')?.textContent.includes('Correct'),null,{timeout:3000});
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('A-level gel question layout and feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
