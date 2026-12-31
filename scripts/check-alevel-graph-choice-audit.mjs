import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const cases = [{"topic":"a1","concept":"enzfactors","index":4},{"topic":"a1","concept":"enzfactors","index":10},{"topic":"a2","concept":"diffusion","index":13},{"topic":"a2","concept":"osmosis","index":15},{"topic":"a3","concept":"haemo","index":16},{"topic":"a3","concept":"heart","index":17},{"topic":"a4","concept":"meiosis","index":17},{"topic":"a5","concept":"limiting","index":12},{"topic":"a5","concept":"respiro","index":11},{"topic":"a6","concept":"actionpot","index":17},{"topic":"a6","concept":"glucose","index":14},{"topic":"a7","concept":"interact","index":8},{"topic":"a7","concept":"interact","index":9},{"topic":"a8","concept":"fragments","index":12}];
const {server, base} = await servePublic();
let browser;
try {
  const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
  browser = await chromium.launch({headless:true, ...(systemChromium ? {executablePath:'/usr/bin/chromium'} : {})});
  for (const width of [320,1280]) {
    const page = await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror', e=>errors.push(e.message));
    await page.route('**/alevel/',async route=>{
      const response=await route.fetch();
      let body=await response.text();
      const marker='if(window.name==="kstest")window.__k=';
      assert.ok(body.includes(marker));
      body=body.replace(marker,`if(window.name==="kstest")window.__auditShow=(topic,concept,index)=>{const c=DATA[topic].byId[concept];startLesson(topic,c);L.queue=[c.qs[index],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ();return L.cur.q};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest';});
    await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    for(const entry of cases) {
      await page.waitForTimeout(350);
      const q=await page.evaluate(x=>window.__auditShow(x.topic,x.concept,x.index),entry);
      assert.equal(q.graphs.length,4);
      const axes=page.locator('.graph-axes');
      assert.equal(await axes.isVisible(),width===320);
      assert.equal(await axes.locator('span').nth(0).innerText(),'Horizontal axis: '+q.ax[0]);
      assert.equal(await axes.locator('span').nth(1).innerText(),'Vertical axis: '+q.ax[1]);
      assert.equal(await axes.locator('span').count(),entry.concept==='osmosis'?3:2);
      if(entry.concept==='osmosis') assert.equal(await axes.locator('span').nth(2).innerText(),'Horizontal line: zero on the vertical axis');
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      for(let i=0;i<4;i++) {
        const label=page.locator(`label.gopt[data-i="${i}"]`);
        assert.equal(await label.locator('svg').getAttribute('aria-hidden'),'true');
        assert.equal(await page.getByRole('radio',{name:q.opts[i],exact:true}).count(),1);
      }
      await page.locator(`label.gopt[data-i="${q.a}"] input`).focus();
      await page.keyboard.press('Space');
      await page.getByRole('button',{name:'Check',exact:true}).click();
      assert.ok((await page.locator('body').innerText()).includes(q.why));
    }
    await page.evaluate(()=>window.__auditShow('a1','sugars',0));
    assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'sticky');
    assert.deepEqual(errors,[]);
    await page.close();
  }
  console.log('A-level graph-choice names and keyboard feedback passed.');
} finally {
  await browser?.close();
  await new Promise(resolve=>server.close(resolve));
}
