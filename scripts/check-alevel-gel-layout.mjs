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
    await page.addInitScript(()=>{window.name='kstest'});await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    for(let i=0;i<2;i++) {
      const q=await page.evaluate(i=>window.__auditGel(i),i);assert.equal(q.fig,'gelFig'); await page.waitForTimeout(700);
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      const fig=page.locator('#qf figure').first(),svg=fig.locator('svg'),legend=fig.locator('figcaption.gel-legend');
      assert.equal((await legend.innerText()).replaceAll('\u2060',''),'M = marker · C = crime scene · 1–3 = suspects');
      assert(parseFloat(await legend.evaluate(el=>getComputedStyle(el).fontSize))>=14,'legend uses readable HTML text');
      assert.match(await svg.getAttribute('aria-label'),/crime scene, bands at positions 2, 4 and 7.*suspect 2, bands at 2, 4 and 7/i);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true,'gel page reflows');
      const labels=await svg.locator('text').allTextContents();
      assert.deepEqual(labels,i===0?['M','C','−','+']:['M','C','1','2','3','−','+']);
      const bands=await svg.locator('rect.f-p').evaluateAll(nodes=>nodes.map(n=>[+n.getAttribute('x'),+n.getAttribute('y')]));
      assert.deepEqual(bands,[[35,37],[35,55],[35,73],[35,91],[35,109],[35,127],[35,145],[35,163],[95,55],[95,91],[95,145],[155,55],[155,109],[155,145],[215,55],[215,91],[215,145],[275,73],[275,91],[275,163]],'band positions remain unchanged');
      if(i===0) {
        await page.waitForFunction(()=>!!document.querySelector('.tgt.spot')?.onclick);
        assert.deepEqual(await page.locator('.tgt.spot').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('aria-label'))),q.names);
        const geometry=await fig.evaluate(el=>{const r=n=>n.getBoundingClientRect(),sv=r(el.querySelector('svg')),legend=r(el.querySelector('.gel-legend'));return {svg:{x:sv.x,y:sv.y,width:sv.width,height:sv.height},legend:{top:legend.top},targets:[...el.querySelectorAll('.tgt.spot')].map(t=>{const b=r(t);return {cx:b.x+b.width/2,cy:b.y+b.height/2,bottom:b.bottom};})};});
        for(const [j,target] of geometry.targets.entries()){
          assert(Math.abs(target.cx-(geometry.svg.x+q.pts[j][0]/340*geometry.svg.width))<1,'target x remains aligned');
          assert(Math.abs(target.cy-(geometry.svg.y+q.pts[j][1]/232*geometry.svg.height))<1,'target y remains aligned');
          assert(target.bottom+3<=geometry.legend.top,'legend clears each target');
        }
        if(width===320){await fig.scrollIntoViewIfNeeded();await page.screenshot({path:'/tmp/topic8-gel-legend-320.png'});}
        const target=page.locator('.tgt.spot').nth(q.a);await target.press('Enter'); assert.equal(await target.getAttribute('aria-pressed'),'true');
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
