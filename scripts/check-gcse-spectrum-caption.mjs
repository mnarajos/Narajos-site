import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const caption='Long wavelength → Radio waves → Microwaves → Infrared → X → Ultraviolet → X-rays → Gamma rays → Short wavelength';
const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,768,1280]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/gcse/',{waitUntil:'domcontentloaded'});
    for(const i of [0,1]){
      const q=await page.evaluate(i=>window.__k.ev(`var found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.fig==='emGap')found.push([t,c,q])})));var [t,c,q]=found[${i}];startLesson(t,c);L.queue=[q,DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();L.cur.q`),i);
      const figure=page.locator('#qf figure.fig');const description=await figure.locator('svg').getAttribute('aria-label');
      assert.match(description,/box labelled X/);assert.doesNotMatch(description,/visible light/i);
      assert.equal(await figure.locator('figcaption').innerText(),caption);assert.equal(await figure.locator('figcaption').isVisible(),width===320);
      assert.doesNotMatch(await figure.locator('figcaption').textContent(),/visible light/i);
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      await page.locator(`label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');await page.locator('#act').focus();await page.keyboard.press('Enter');
      assert.match(await page.locator('#fb').innerText(),/Correct/);
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('GCSE spectrum captions, answer safety and keyboard feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
