import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,1280]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/alevel/',async route=>{
      const response=await route.fetch();let body=await response.text();
      const marker='if(window.name==="kstest")window.__k=';
      assert.ok(body.includes(marker));
      body=body.replace(marker,`if(window.name==="kstest")window.__auditShow=(kind,edge,level)=>{var sk=SKILLS.filter(s=>s.id==='logs')[0];startSlop(sk);L.lv=level;L.phase='q';var save=Math.random,seq=[kind==='many'?.99:kind==='bacteria'?.01:.55,edge];Math.random=function(){return seq.length?seq.shift():.5};var q=GEN.logs(false);Math.random=save;if(level===1)q=toMC(q,'logs');q.lv=level;L.queue=[q];L.i=0;L.first=new Map();L.retried=new Set();showQ();return L.cur.q};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest';});
    await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    for(const kind of ['bacteria','pcr']) for(const level of [1,2]) for(const [edge,n,answer] of [[0,4,16],[.999,10,1024]]) {
      const q=await page.evaluate(([k,e,l])=>window.__auditShow(k,e,l),[kind,edge,level]);
      assert.ok(q.q.includes(`after ${n} `));
      assert.equal(q.fig,kind==='bacteria'?'dblBact':'dblDNA');
      if(level===1)assert.ok(q.opts[q.a].startsWith(String(answer)+' '));
      else assert.equal(q.a,answer);
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      const figure=page.locator('#qf > figure svg').first();
      assert.ok((await figure.getAttribute('aria-label')).includes('8'));
      assert.ok(!(await figure.getAttribute('aria-label')).includes(String(answer)));
      if(level===1){await page.locator(`label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');}
      else await page.locator('#numin').fill(String(answer));
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'));
    }
    for(const level of [1,2]) {
      const q=await page.evaluate(l=>window.__auditShow('many',0,l),level);
      assert.ok(q.q.includes('starts with 5 bacteria'));
      assert.equal(q.fig,'dblBact');
      assert.equal(await page.locator('#qf > figure figcaption').innerText(),'Example: doubling from one bacterium.');
      if(level===1){await page.locator(`label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');}
      else await page.locator('#numin').fill(String(q.a));
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'));
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('A-level doubling practice boundaries, alternatives and keyboard feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
