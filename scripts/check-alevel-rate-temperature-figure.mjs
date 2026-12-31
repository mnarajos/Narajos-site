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
      body=body.replace(marker,`if(window.name==="kstest")window.__auditRate=()=>{var c=DATA.p3e.byId.wordp3;startLesson('p3e',c);L.queue=[c.qs.filter(q=>q.fig==='rateTemp')[0],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    const q=await page.evaluate(()=>window.__auditRate());assert.equal(q.fig,'rateTemp');
    const svg=page.locator('#qf figure svg');
    const layout=await svg.evaluate(s=>{const box=s.getBoundingClientRect();const ts=[...s.querySelectorAll('text')];return {min:Math.min(...ts.map(t=>parseFloat(getComputedStyle(t).fontSize)*Math.hypot(t.getScreenCTM().a,t.getScreenCTM().b))),inside:ts.every(t=>{const r=t.getBoundingClientRect();return r.left>=box.left-.5&&r.right<=box.right+.5&&r.top>=box.top-.5&&r.bottom<=box.bottom+.5}),reflow:document.documentElement.scrollWidth<=innerWidth+2};});
    assert.ok(layout.min>=14&&layout.inside&&layout.reflow,JSON.stringify({width,colorScheme,...layout}));
    const caption=page.locator('.rate-axis-caption');assert.equal(await caption.isVisible(),width<672);
    assert.equal(await caption.locator('span').nth(0).innerText(),'Horizontal axis: Temperature (°C)');
    assert.equal(await caption.locator('span').nth(1).innerText(),'Vertical axis: Rate of reaction (cm³ min⁻¹)');
    assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
    const summary=page.getByText('Show data table',{exact:true});await summary.focus();await page.keyboard.press('Enter');
    assert.ok(await page.locator('table').isVisible());
    await page.locator(`label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');
    await page.locator('#act').focus();await page.keyboard.press('Enter');
    assert.ok((await page.locator('#fb').innerText()).includes('Correct'));assert.deepEqual(errors,[]);await page.close();
  }
  console.log('A-level rate-temperature axis captions, table and keyboard feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
