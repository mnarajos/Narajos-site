import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server,base}=await servePublic(); let browser;
try {
  browser=await chromium.launch({headless:true,...(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,768,1280]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    await page.route('**/alevel/glucose-calibration/**',async route=>{
      const response=await route.fetch(); let body=await response.text();
      const marker='function resolveCheck(t,usedSupport)'; if(!body.includes(marker))return route.fulfill({response,body});
      body=body.replace(marker,`window.__auditCal=(id)=>{ST.area='apply';ST.sec=SECTIONS.findIndex(s=>s.tasks.some(t=>t.id===id));let ts=SECTIONS[ST.sec].tasks,idx=ts.findIndex(t=>t.id===id);ST.adv={};ts.slice(0,idx).forEach(t=>ST.adv[t.id]=true);ST.vr={};ST.res={};ST.wr={};ST.pick={};ST.txt={};taskShown=null;renderTasks(false)};${marker}`);
      await route.fulfill({response,body});
    });
    await page.goto(base+'/alevel/glucose-calibration/?activity=apply',{waitUntil:'load'});
    for(const [id,alt,answer] of [['a1',/Sample S has absorbance 0\.42/,'5.5'],['a2',/Sample S has absorbance 0\.42/,null],['a3',/Sample W has 50% transmission/,'7.2']]) {
      await page.evaluate(id=>window.__auditCal(id),id);
      const svg=page.locator('svg[aria-label*="Calibration graph"]:visible').first();
      assert.match(await svg.getAttribute('aria-label'),alt);
      const geometry=await svg.evaluate(svg=>{const s=svg.getBoundingClientRect();const t=[...svg.querySelectorAll('text')].map(n=>{const r=n.getBoundingClientRect();return {text:n.textContent,l:r.left,t:r.top,r:r.right,b:r.bottom}});return {inside:t.every(x=>x.l>=s.left-0.5&&x.r<=s.right+0.5&&x.t>=s.top-0.5&&x.b<=s.bottom+0.5),overlap:t.some((a,i)=>t.slice(i+1).some(b=>a.l<b.r&&a.r>b.l&&a.t<b.b&&a.b>b.t))}});
      assert.ok(geometry.inside,'graph labels fit within SVG');assert.equal(geometry.overlap,false,'graph labels do not overlap');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
      if(answer)await page.locator(`#in-${id}`).fill(answer);else await page.getByText('To remove precipitate that would scatter the light',{exact:true}).click();
      await page.locator(`#task-${id}`).getByRole('button',{name:'Check',exact:true}).click();
      assert.match(await page.locator(`#task-${id}`).innerText(),/Correct/);
      const zoom=svg.locator('xpath=following-sibling::button[1]');await zoom.focus();await page.keyboard.press('Enter');await page.locator('#zoom-dialog').waitFor({state:'visible'});await page.locator('#zoom-close').press('Enter');assert.equal(await zoom.evaluate(e=>document.activeElement===e),true);
    }
    await page.close();
  }
  console.log('RP11 Apply graph layout, feedback and enlargement passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
