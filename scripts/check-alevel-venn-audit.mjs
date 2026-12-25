import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const cases = [{"topic":"a1","concept":"nucleic","index":15},{"topic":"a2","concept":"prok","index":15},{"topic":"a4","concept":"meiosis","index":16},{"topic":"a5","concept":"chemios","index":11},{"topic":"a6","concept":"eye","index":12},{"topic":"a6","concept":"fibres","index":9},{"topic":"a7","concept":"speciation","index":10},{"topic":"a7","concept":"speciation","index":11},{"topic":"a7","concept":"mrrc","index":10},{"topic":"a8","concept":"invivo","index":9},{"topic":"p3s","concept":"practical","index":6}];
const {server,base}=await servePublic();
let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for (const width of [320,1280]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/alevel/',async route=>{
      const response=await route.fetch();let body=await response.text();
      const marker='if(window.name==="kstest")window.__k=';
      assert.ok(body.includes(marker));
      body=body.replace(marker,`if(window.name==="kstest")window.__auditShow=(topic,concept,index)=>{const c=DATA[topic].byId[concept];startLesson(topic,c);L.queue=[c.qs[index],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ();return L.cur.q};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest';});
    await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    for (const entry of cases) {
      const q=await page.evaluate(x=>window.__auditShow(x.topic,x.concept,x.index),entry);
      async function checkHeadings() {
        const boxes=await page.locator('svg.vennfig > text').evaluateAll(es=>es.slice(0,2).map(e=>{const b=e.getBBox();return {left:b.x,right:b.x+b.width}}));
        assert.equal(boxes.length,2);
        assert.ok(boxes[0].left>=0 && boxes[1].right<=340, q.q+': clipped heading');
        assert.ok(boxes[0].right+2<boxes[1].left, q.q+': overlapping headings');
      }
      await checkHeadings();
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      const alt=await page.locator('svg.vennfig').getAttribute('aria-label');
      assert.ok(alt.includes(q.venn[0]+' on the left'));
      assert.ok(alt.includes(q.venn[1]+' on the right'));
      for(let i=0;i<q.items.length;i++) {
        const radio=page.locator(`li.srow[data-i="${i}"] input[value="${q.items[i][1]}"]`);
        await radio.focus();await page.keyboard.press('Space');
        assert.ok(await radio.isChecked());
      }
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      await checkHeadings();
      const result=await page.locator('svg.vennfig').getAttribute('aria-label');
      for(const item of q.items) assert.ok(result.includes(item[0]),q.q+': '+item[0]);
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'));
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('A-level Venn headings, alternatives and keyboard feedback passed.');
} finally {
  await browser?.close();await new Promise(resolve=>server.close(resolve));
}
