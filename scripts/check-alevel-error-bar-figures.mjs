import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const cases=[['ebSeedlings',0],['ebStomata',0],['ebStomata',1],['ebBP',0],['ebBand',0],['ebScatter',0]];
const captions={ebSeedlings:['Left: Without fertiliser; Right: With fertiliser','Vertical axis: Mean height (cm)','Error bars: ± 2 standard deviations'],ebStomata:['Left: Upper surface; Right: Lower surface','Vertical axis: Mean stomata per mm²','Error bars: ± 2 standard deviations'],ebBP:['Left: Group A; Right: Group B','Vertical axis: Mean blood pressure (kPa)','Error bars: ± 2 standard deviations'],ebBand:['Horizontal axis: Exercise (minutes per day)','Vertical axis: Relative risk of type 2 diabetes','Solid line: mean; dashed lines: ± 2 standard deviations'],ebScatter:['Horizontal axis: Cups of coffee per day','Vertical axis: Resting heart rate (beats per minute)','The vertical axis starts at 50']};
const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,390,768,1280])for(const colorScheme of ['light','dark']){
    const page=await browser.newPage({viewport:{width,height:900},colorScheme,reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/alevel/',async route=>{
      const response=await route.fetch();let body=await response.text();
      const marker='if(window.name==="kstest")window.__k=';assert.ok(body.includes(marker));
      body=body.replace(marker,`if(window.name==="kstest")window.__auditEB=(fig,i)=>{var found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.fig===fig)found.push([t,c,q])})));var [t,c,q]=found[i];startLesson(t,c);L.queue=[q,DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    for(const [fig,index] of cases){
      const q=await page.evaluate(([fig,i])=>window.__auditEB(fig,i),[fig,index]);assert.equal(q.fig,fig);
      const caption=page.locator('.rate-axis-caption');assert.equal(await caption.isVisible(),width<672);
      assert.deepEqual(await caption.locator(':scope > span').allTextContents(),captions[fig]);
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      if(fig==='ebSeedlings'||fig==='ebStomata'){
        const svg=page.locator('#qf > figure svg').first();
        const labels=await svg.locator('text').evaluateAll(ns=>ns.map(n=>{
          const r=n.getBoundingClientRect(),s=n.ownerSVGElement.getBoundingClientRect(),m=n.getScreenCTM();
          return {text:n.textContent,size:parseFloat(getComputedStyle(n).fontSize)*Math.hypot(m.a,m.b),
            inside:r.left>=s.left-.5&&r.right<=s.right+.5&&r.top>=s.top-.5&&r.bottom<=s.bottom+.5};
        }));
        assert.ok(labels.every(l=>l.size>=14),JSON.stringify(labels));
        assert.ok(labels.every(l=>l.inside),'Graph labels must remain within their frame');
        assert.equal(await svg.locator('tspan').count(),2,'Category labels wrap instead of shrinking');
        assert.ok(labels.some(l=>l.text==='Bars show ± 2 standard deviations'));
        if(width<672){
          const graph=await svg.boundingBox(),cap=await caption.boundingBox();
          assert.ok(cap.y>=graph.y+graph.height,'Caption must follow the graph');
        }
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No page overflow');
      }
      if(fig==='ebStomata'){
        const label=await page.locator('#qf > figure svg').first().getAttribute('aria-label');
        assert.match(label,/Upper surface: 40, range 28 to 52/);
        assert.match(label,/Lower surface: 180, range 160 to 200/);
        assert.doesNotMatch(label,/overlap|separated/i);
      }
      if(fig==='ebScatter'){
        const svg=page.locator('#qf > figure svg').first();
        const layout=await svg.evaluate(s=>{const box=s.getBoundingClientRect();const ts=[...s.querySelectorAll('text')];return {min:Math.min(...ts.map(t=>parseFloat(getComputedStyle(t).fontSize)*Math.hypot(t.getScreenCTM().a,t.getScreenCTM().b))),inside:ts.every(t=>{const r=t.getBoundingClientRect();return r.left>=box.left-.5&&r.right<=box.right+.5&&r.top>=box.top-.5&&r.bottom<=box.bottom+.5}),reflow:document.documentElement.scrollWidth<=innerWidth+2};});
        assert.ok(layout.min>=14&&layout.inside&&layout.reflow,JSON.stringify({fig,width,colorScheme,...layout}));
        const label=svg.locator('text').filter({hasText:'r ='});
        assert.equal(await label.count(),1);
        assert.equal(await label.evaluate(e=>getComputedStyle(e).fontSize),'20px');
        const box=await label.boundingBox(), bounds=await svg.boundingBox();
        assert.ok(box.x>=bounds.x&&box.y>=bounds.y&&box.x+box.width<=bounds.x+bounds.width&&box.y+box.height<=bounds.y+bounds.height);
        for(const point of await svg.locator('circle').all()){
          const p=await point.boundingBox();
          assert.ok(!(box.x<p.x+p.width&&p.x<box.x+box.width&&box.y<p.y+p.height&&p.y<box.y+box.height),'statistic must not cover plotted points');
        }
      }
      if(['ebBP','ebBand'].includes(fig)){
        const svg=page.locator('#qf > figure svg').first();
        const labels=await svg.locator('text').evaluateAll(ns=>ns.map(n=>{
          const r=n.getBoundingClientRect(),s=n.ownerSVGElement.getBoundingClientRect(),m=n.getScreenCTM();
          return {text:n.textContent,size:parseFloat(getComputedStyle(n).fontSize)*Math.hypot(m.a,m.b),
            inside:r.left>=s.left-.5&&r.right<=s.right+.5&&r.top>=s.top-.5&&r.bottom<=s.bottom+.5};
        }));
        assert.ok(labels.every(l=>l.size>=14),'Comparison graph labels must remain readable: '+JSON.stringify(labels));
        assert.ok(labels.every(l=>l.inside),'Comparison graph labels must stay inside their frame');
        assert.ok(labels.some(l=>l.text===(fig==='ebBP'?'Bars show ± 2 standard deviations':'± 2 SD')));
        if(fig==='ebBand')assert.ok(labels.some(l=>l.text==='mean'));
        if(width<672){const graph=await svg.boundingBox(),cap=await caption.boundingBox();assert.ok(cap.y>=graph.y+graph.height);}
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No page overflow');
      }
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
  console.log('A-level error-bar captions, choices and feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
