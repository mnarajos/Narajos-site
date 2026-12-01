import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || (!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser = await chromium.launch({headless:true, executablePath});
try {
  const page = await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
  const errors=[]; page.on('pageerror', e=>errors.push(e.message));
  await page.addInitScript(()=>{const seed=sessionStorage.getItem('rp12-review-seed');if(seed){localStorage.setItem('nj-rp12-v1',seed);sessionStorage.removeItem('rp12-review-seed');}});
  await page.goto(base+'/alevel/#practical-12');
  const link=page.getByRole('link',{name:'Open simulation'}); await link.waitFor();
  assert.equal(await link.getAttribute('href'),'/alevel/species-distribution/');
  assert.equal(await page.getByRole('link',{name:'Open soil moisture and quadrats model'}).getAttribute('href'),'#practical-12-simulation');
  await page.goto(base+'/teaching/simulations/');
  assert.equal(await page.getByRole('link',{name:/Species distribution in sun and shade/}).getAttribute('href'),'/alevel/species-distribution/');
  await page.goto(base+'/alevel/species-distribution/');
  await page.getByRole('heading',{name:/Distribution of a species/}).waitFor();
  const stats=await page.evaluate(()=>({t:window.__rp12.tTest([1,2,3,4],[1,2,3,8]), flat:window.__rp12.tTest([1,1,1],[2,2,2]), tie:window.__rp12.spearman([1,1,1,1],[1,2,3,4]), rank:window.__rp12.spearman([1,2,3,4,5],[5,4,3,2,1])}));
  assert(Math.abs(stats.t.t-0.5940885)<0.001);
  assert(Math.abs(stats.t.df-4.004619)<0.01);
  assert(Math.abs(stats.t.p-0.584388)<0.0001);
  assert.equal(stats.flat,null); assert.equal(stats.tie,null); assert.equal(stats.rank.rs,-1);
  await page.locator('input[name="speed"][value="fast"]').locator('..').click();
  await page.locator('#call').click();
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('nj-rp12-v1')||'{}').runs?.length===1,null,{timeout:90000});
  const run=await page.evaluate(()=>JSON.parse(localStorage.getItem('nj-rp12-v1')).runs[0]);
  assert.deepEqual(run.zones.map(z=>z.quads.length),[10,10]);
  await page.reload();
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('nj-rp12-v1')).runs[0]),run);
  await page.locator('#nav [data-area="apply"]').click();
  assert.match(await page.locator('#tasks').innerText(), /Exam-style questions/);
  await page.reload();
  assert.match(await page.locator('#tasks').innerText(), /Exam-style questions/);
  // Open authored Apply tasks at their real UI states and check the corrected feedback.
  async function openApplyTask(previous) {
    await page.evaluate(ids=>{
      const d=JSON.parse(localStorage.getItem('nj-rp12-v1'));
      d.st.area='apply';d.st.sec=window.__rp12.SECTIONS.findIndex(s=>s.area==='apply');
      d.st.adv=Object.fromEntries(ids.map(id=>[id,true]));
      d.st.res={};d.st.pick={};d.st.wr={};d.st.vr={};d.st.txt={};d.st.self={};
      sessionStorage.setItem('rp12-review-seed',JSON.stringify(d));
    },previous);
    await page.reload();
  }
  await openApplyTask(['a1','a2','a3']);
  assert.match(await page.locator('#tasks').innerText(),/pooled equal-variance t-test/i);
  await page.locator('#in-a4').fill('28');
  await page.locator('#tasks [data-act="num"]').click();
  assert.match(await page.locator('#tasks').innerText(),/Welch’s test estimates degrees of freedom/);
  await openApplyTask(['a1','a2','a3','a4']);
  await page.getByText(/The open area has a higher mean/).click();
  await page.locator('#tasks [data-act="check"]').click();
  assert.match(await page.locator('#tasks').innerText(),/describe spread, not statistical significance/);
  await openApplyTask(['a1','a2','a3','a4','a5','a6','a7']);
  await page.locator('#wr-a8').fill('The sampling was biased and both areas need more random quadrats.');
  await page.locator('#tasks [data-act="write"]').click();
  assert.match(await page.locator('#tasks').innerText(),/independent replication across multiple areas/);
  assert.match(await page.locator('#tasks').innerText(),/improve estimates for these two areas/);
  await openApplyTask(['a1','a2','a3','a4','a5','a6','a7','a8','a9','a10']);
  assert.match(await page.locator('#p-task').innerText(),/Welch’s test estimates its degrees of freedom/);
  await page.locator('#in-a11').fill('10.8');
  await page.locator('#tasks [data-act="num"]').click();
  assert.match(await page.locator('#tasks').innerText(),/df = 10 \+ 10 − 2 = 18/);
  assert.match(await page.locator('#tasks').innerText(),/14.96/);
  await page.setViewportSize({width:320,height:800});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.addScriptTag({content:axe.source});
  const audit=await page.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
  assert.deepEqual(audit,[]); assert.deepEqual(errors,[]);
  const blocked=await browser.newPage();
  await blocked.addInitScript(()=>{Storage.prototype.setItem=function(){throw new Error('blocked');};});
  await blocked.goto(base+'/alevel/species-distribution/');
  assert(await blocked.locator('#save-warning').isVisible()); await blocked.close();
  console.log('RP12 navigation, statistical calculations, simulation run, saved progress, questions, mobile, accessibility and storage warning passed.');
} finally {await browser.close(); await new Promise(resolve=>server.close(resolve));}
