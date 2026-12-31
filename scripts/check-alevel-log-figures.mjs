import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const cases=[
  {seq:[.01,.5,.5,.5,.1],answer:1000,kind:'pair'},
  {seq:[.01,.5,.5,.5,.9,.5],answer:10000,kind:'pair'},
  {seq:[.135,.5,.01,.1],answer:10,kind:'hiv'},
  {seq:[.135,.5,.01,.9],answer:100,kind:'hiv'},
  {seq:[.26,.01,.01],answer:100,kind:'antibody'},
  {seq:[.26,.01,.99],answer:1000,kind:'antibody'},
  {seq:[.26,.99,.01],answer:100,kind:'antibody'},
  {seq:[.26,.99,.99],answer:1000,kind:'antibody'},
  {seq:[.385,.5,.5,.1],answer:10,kind:'yeast'},
  {seq:[.385,.5,.5,.9],answer:10000,kind:'yeast'}
];
const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,1280]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/alevel/',async route=>{
      const response=await route.fetch();let body=await response.text();
      const marker='if(window.name==="kstest")window.__k=';assert.ok(body.includes(marker));
      body=body.replace(marker,`if(window.name==="kstest")window.__auditLogs=(seq)=>{var sk=SKILLS.filter(s=>s.id==='logs')[0];startSlop(sk);L.lv=5;L.phase='q';var save=Math.random,values=seq.slice();Math.random=function(){return values.length?values.shift():.5};var q=GEN.logs(true);Math.random=save;q.lv=5;L.queue=[q];L.i=0;L.first=new Map();L.retried=new Set();showQ();return L.cur.q};window.__auditAxis=(v)=>{var sk=SKILLS.filter(s=>s.id==='logs')[0];startSlop(sk);L.lv=3;L.phase='q';var save=Math.random,first=true;Math.random=function(){if(first){first=false;return v}return .5};var q=GEN.logs(false);Math.random=save;q.lv=3;L.queue=[q];L.i=0;L.first=new Map();L.retried=new Set();showQ();return L.cur.q};window.__auditPairStatic=(i)=>{var c=DATA.p3s.byId.logscale;startLesson("p3s",c);L.queue=[c.qs.filter(q=>q.fig==="logPairW")[i],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ();return L.cur.q};window.__auditLogStatic=(fig)=>{var c=DATA.p3s.byId.logscale;startLesson("p3s",c);L.queue=[c.qs.filter(q=>q.fig===fig)[0],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ();return L.cur.q};window.__auditStatic=()=>{var c=DATA.p3s.byId.logscale;startLesson('p3s',c);L.queue=[c.qs.filter(q=>q.fig==='abLogW')[0],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q};${marker}`);
      await route.fulfill({response,body});
    });
    await page.addInitScript(()=>{window.name='kstest';});
    await page.goto(base+'/alevel/',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    async function checkAntibodyHeadings(){
      const values=await page.locator('#qf > figure svg').first().locator(':scope > text').evaluateAll(es=>es.map(e=>{const b=e.getBBox();return {text:e.textContent,left:b.x,right:b.x+b.width,bottom:b.y+b.height}}));
      assert.equal(values.length,2);assert.ok(values[0].text.includes('day 0'));assert.ok(values[1].text.includes('day 30'));
      assert.ok(values.every(v=>v.left>=0&&v.right<=340)&&values[1].bottom-values[0].bottom>=16,'The two headings sit on separate lines');
      assert.ok(values.every(v=>v.bottom<46));
    }
    async function checkPairAxis(){
      const svg=page.locator('#qf > figure svg').first();
      const labels=svg.locator('text').filter({hasText:'Time / hours'});
      assert.equal(await labels.count(),2);
      const bottom=await labels.nth(1).boundingBox(), bounds=await svg.boundingBox();
      assert.ok(bottom.y+bottom.height<=bounds.y+bounds.height+.5,'lower time label must remain inside the SVG');
    }
    for(const entry of cases){
      const q=await page.evaluate(seq=>window.__auditLogs(seq),entry.seq);
      assert.equal(q.a,entry.answer,entry.kind);
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      const svg=page.locator('#qf > figure svg').first();assert.ok(await svg.getAttribute('aria-label'));
      if(entry.kind==='antibody')await checkAntibodyHeadings();
      if(entry.kind==='pair')await checkPairAxis();
      await page.locator('#numin').fill(String(entry.answer));
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'),entry.kind);
    }
    for(const [kind,value] of [['tap',.01],['read',.35],['ladder',.55]]){
      const axis=await page.evaluate(v=>window.__auditAxis(v),value);
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      if(kind==='tap'){assert.equal(axis.t,'tap');await page.locator(`.tgt[data-k="${axis.a}"]`).focus();await page.keyboard.press('Space');}
      if(kind==='read'){assert.equal(axis.t,'mcq');await page.locator(`label.opt[data-i="${axis.a}"] input`).focus();await page.keyboard.press('Space');}
      if(kind==='ladder'){assert.equal(axis.t,'num');await page.locator('#numin').fill(String(axis.a));}
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'),kind);
    }
    for(let i=0;i<4;i++){
      const q=await page.evaluate(i=>window.__auditPairStatic(i),i);
      await checkPairAxis();
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      await page.locator(`label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'));
    }
    for(const fig of ['hivLogW','logLadderW']){
      const q=await page.evaluate(fig=>window.__auditLogStatic(fig),fig);
      assert.equal(q.fig,fig);
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      await page.locator(`label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'));
    }
    const q=await page.evaluate(()=>window.__auditStatic());
    assert.equal(q.fig,'abLogW');await checkAntibodyHeadings();
    assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
    await page.locator(`label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');
    await page.locator('#act').focus();await page.keyboard.press('Enter');
    assert.ok((await page.locator('#fb').innerText()).includes('Correct'));
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('A-level logarithm figure variants, descriptions and keyboard feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
