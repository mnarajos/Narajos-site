import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,390,768,1280])for(const colorScheme of ['light','dark']){
    const page=await browser.newPage({viewport:{width,height:1100},colorScheme,reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/alevel/',async route=>{
      const response=await route.fetch();let body=await response.text();
      const marker='if(window.name==="kstest")window.__k=';assert.ok(body.includes(marker));
      body=body.replace(marker,`if(window.name==="kstest")window.__auditEB=(i)=>{var c=DATA.p3e.concepts.find(c=>c.qs.some(q=>q.fig==='ebEnzyme'));var qs=c.qs.filter(q=>q.fig==='ebEnzyme');startLesson('p3e',c);L.queue=[qs[i],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    for(let i=0;i<5;i++){
      const q=await page.evaluate(i=>window.__auditEB(i),i);assert.equal(q.fig,'ebEnzyme');
      const svg=page.locator('#qf figure svg');
      const layout=await svg.evaluate(s=>{const box=s.getBoundingClientRect();const text=[...s.querySelectorAll('text')];return {min:Math.min(...text.map(t=>parseFloat(getComputedStyle(t).fontSize)*Math.hypot(t.getScreenCTM().a,t.getScreenCTM().b))),inside:text.every(t=>{const r=t.getBoundingClientRect();return r.left>=box.left-.5&&r.right<=box.right+.5&&r.top>=box.top-.5&&r.bottom<=box.bottom+.5}),reflow:document.documentElement.scrollWidth<=innerWidth+2};});
      assert.ok(layout.min>=14&&layout.inside&&layout.reflow,JSON.stringify({width,colorScheme,i,...layout}));
      const caption=page.locator('.rate-axis-caption');assert.equal(await caption.isVisible(),width<=390);
      assert.deepEqual(await caption.locator(':scope > span').allTextContents(),['Horizontal axis: Temperature (°C)','Vertical axis: Rate (arbitrary units)','Bars: ± 2 standard deviations']);
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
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
  console.log('A-level enzyme error-bar captions, choices and feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
