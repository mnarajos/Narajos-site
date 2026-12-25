import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,768,1280]) for(const colorScheme of ["light","dark"]) {
    const page=await browser.newPage({viewport:{width,height:900},colorScheme,reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/alevel/',async route=>{
      const response=await route.fetch();let body=await response.text();
      const marker='if(window.name==="kstest")window.__k=';assert.ok(body.includes(marker));
      body=body.replace(marker,`if(window.name==="kstest")window.__auditChrom=(i)=>{let found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.fig==='chromFig')found.push([t,c,q])})));let [t,c,q]=found[i];startLesson(t,c);L.queue=[q,DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    for(let i=0;i<4;i++) {
      const q=await page.evaluate(i=>window.__auditChrom(i),i);assert.equal(q.fig,'chromFig');
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      assert.match(await page.locator('figure svg').getAttribute('aria-label'),/origin line is at 0 cm/);
      const text=await page.locator('#qf svg text').evaluateAll(nodes=>nodes.map(node=>{
        const box=node.getBBox(),matrix=node.getScreenCTM(),view=node.ownerSVGElement.viewBox.baseVal;
        return {label:node.textContent,size:parseFloat(getComputedStyle(node).fontSize)*Math.hypot(matrix.a,matrix.b),
          inside:box.x>=view.x&&box.y>=view.y&&box.x+box.width<=view.x+view.width&&box.y+box.height<=view.y+view.height};
      }));
      const spots=await page.locator('#qf svg ellipse').evaluateAll(nodes=>nodes.map(node=>{
        const style=getComputedStyle(node);
        const luminance=color=>{
          const channels=color.match(/[\d.]+/g).slice(0,3).map(Number).map(channel=>{const value=channel/255;return value<=.04045?value/12.92:((value+.055)/1.055)**2.4;});
          return channels[0]*.2126+channels[1]*.7152+channels[2]*.0722;
        };
        const paper=getComputedStyle(node.ownerSVGElement.querySelector('rect')).fill;
        const values=[luminance(style.stroke),luminance(paper)].sort((a,b)=>a-b);
        return {contrast:(values[1]+.05)/(values[0]+.05),strokeWidth:parseFloat(style.strokeWidth)};
      }));
      assert.equal(spots.length,4,'All four pigment spots must remain visible');
      for(const spot of spots)assert(spot.contrast>=3&&spot.strokeWidth>=1,`Pigment outline lacks contrast at ${width}px/${colorScheme}`);
      assert(text.length>0,'Chromatogram labels are missing');
      for(const label of text){
        assert(label.size>=14,`Unreadable chromatogram label at ${width}px/${colorScheme}: ${label.label} (${label.size}px)`);
        assert(label.inside,`Clipped chromatogram label: ${label.label}`);
      }
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Chromatogram question overflows the page');
      if(q.t==='num') await page.locator('#numin').fill(String(q.a));
      else {await page.locator(`label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');}
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      await page.waitForFunction(()=>document.querySelector('#fb')?.textContent.includes('Correct'));
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('A-level chromatography question layout and feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
