import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const cases=[['gillFlow',0],['gillFlow',1],['gillFlow',2],['gillFlow',3]];
const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,1280]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/alevel/',async route=>{
      const response=await route.fetch();let body=await response.text();
      const marker='if(window.name==="kstest")window.__k=';assert.ok(body.includes(marker));
      body=body.replace(marker,`if(window.name==="kstest")window.__auditEB=(fig,i)=>{var found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.fig===fig)found.push([t,c,q])})));var [t,c,q]=found[i];startLesson(t,c);L.queue=[q,DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});
    for(const [fig,index] of cases){
      const q=await page.evaluate(([fig,i])=>window.__auditEB(fig,i),[fig,index]);assert.equal(q.fig,fig);
      const svg=page.locator('#qf > figure svg').first();
      const texts=await svg.locator('text').evaluateAll(es=>es.map(e=>{let r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();return {text:e.textContent,inside:r.left>=s.left-0.5&&r.right<=s.right+0.5&&r.top>=s.top-0.5&&r.bottom<=s.bottom+0.5}}));
      assert.ok(texts.every(t=>t.inside),JSON.stringify(texts));
      if(q.t==='num')await page.locator('#numin').fill(String(q.a));
      else {const scope=q.t==='two'?'#p1 ':'';await page.locator(`${scope}label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');}
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      if(q.t==='two'){
        assert.ok(await page.locator('#p2').isVisible());
        await page.locator(`#p2 label.opt[data-i="${q.a2}"] input`).focus();await page.keyboard.press('Space');
        await page.locator('#act').focus();await page.keyboard.press('Enter');
      }
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'),q.q);
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('A-level fish-gill figure bounds, choices and feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
