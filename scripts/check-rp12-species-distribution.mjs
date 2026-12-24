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
  await page.goto(base+'/alevel/#practical-12-simulation');
  await page.locator('#rp-activity').waitFor();
  await page.goto(base+'/teaching/simulations/');
  assert.equal(await page.getByRole('link',{name:/Species distribution in sun and shade/}).getAttribute('href'),'/alevel/species-distribution/');
  assert.equal(await page.getByRole('link',{name:/Fieldwork/}).getAttribute('href'),'/alevel/#practical-12-simulation');
  await page.goto(base+'/alevel/species-distribution/');
  await page.getByRole('heading',{name:/Distribution of a species/}).waitFor();
  const stats=await page.evaluate(()=>({tie:window.__rp12.spearman([1,1,1,1],[1,2,3,4]), rank:window.__rp12.spearman([1,2,3,4,5],[5,4,3,2,1])}));
  assert.equal(stats.tie,null); assert.equal(stats.rank.rs,-1);
  await page.locator('input[name="speed"][value="fast"]').locator('..').click();
  await page.locator('#call').click();
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('nj-rp12-v1')||'{}').runs?.length===1,null,{timeout:90000});
  const run=await page.evaluate(()=>JSON.parse(localStorage.getItem('nj-rp12-v1')).runs[0]);
  assert.deepEqual(run.zones.map(z=>z.quads.length),[10,10]);
  assert(await page.locator('#statbox').isHidden(), 'Two-area run has no inferential statistic');
  const table=page.locator('#results table').filter({has:page.locator('caption', {hasText:'Summary for each area'})});
  assert.match(await table.innerText(),/Mean plants per quadrat/);
  assert.match(await table.innerText(),/Standard deviation of plants per quadrat/);
  for(const zone of run.zones){
    const counts=zone.quads.map(q=>q.n), mean=counts.reduce((a,b)=>a+b,0)/counts.length;
    const sd=Math.sqrt(counts.reduce((a,b)=>a+(b-mean)**2,0)/(counts.length-1));
    const cells=await table.getByRole('row',{name:new RegExp(zone.key==='open'?'Open area':'Shaded area')}).locator('td').allTextContents();
    assert.equal(cells[1],(Math.round(mean*10)/10).toFixed(1));
    assert.equal(cells[5],(Math.round(sd*10)/10).toFixed(1));
  }
  assert.equal(await page.locator('#results table').count(),3);
  await page.reload();
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('nj-rp12-v1')).runs[0]),run);

  // An older draft may have answers for questions whose meaning has changed.
  await page.evaluate(()=>{
    const d=JSON.parse(localStorage.getItem('nj-rp12-v1'));
    delete d.revision;
    d.st.adv.c2=true;d.st.adv.c3=true;d.st.adv.c8=true;d.st.res.c3='ind';d.st.res.c8='ind';
    d.st.txt.c12='My retained method draft is available.';
    sessionStorage.setItem('rp12-review-seed',JSON.stringify(d));
  });
  await page.reload();
  const migrated=await page.evaluate(()=>JSON.parse(localStorage.getItem('nj-rp12-v1')));
  assert.equal(migrated.revision,2);assert.equal(migrated.st.adv.c2,true);
  assert.equal(migrated.st.adv.c3,undefined);assert.equal(migrated.st.adv.c8,undefined);
  assert.equal(migrated.st.txt.c12,'My retained method draft is available.');
  assert.deepEqual(migrated.runs[0],run);
  async function openTask(area, section, previous) {
    await page.evaluate(({area,section,previous,run})=>{
      const d=JSON.parse(localStorage.getItem('nj-rp12-v1'));
      d.st.area=area;d.st.sec=window.__rp12.SECTIONS.findIndex(s=>s.id===section);
      d.st.adv=Object.fromEntries(previous.map(id=>[id,true]));
      d.st.res={c3:'seen'};d.st.seen={c3:run,l1:run};d.st.pick={};d.st.wr={};d.st.vr={};d.st.txt={};d.st.self={};
      sessionStorage.setItem('rp12-review-seed',JSON.stringify(d));
    },{area,section,previous,run});
    await page.reload();
  }
  await openTask('core','core',['c1','c2','c3','c4','c5','c6','c7']);
  assert.match(await page.locator('#tasks').innerText(),/counts, means and standard deviations suggest/);
  await page.locator('#wr-c8').fill('The open area has a different mean, and the spread varies across the sampled quadrats.');
  await page.locator('#task-c8').getByRole('button',{name:/Hint/}).press('Enter');
  assert.match(await page.locator('#task-c8 .hint').innerText(),/means compare/);
  assert.match(await page.locator('#wr-c8').inputValue(),/different mean/);
  await page.locator('#tasks [data-act="write"]').click();
  assert.match(await page.locator('#tasks').innerText(),/Limit the conclusion to these two sampled areas/);
  await openTask('core','core',['c1','c2','c3','c4','c5','c6','c7','c8']);
  await page.locator('.otext').getByText(/They improve estimates for these areas/).click();
  await page.locator('#tasks [data-act="check"]').click();
  assert.match(await page.locator('#tasks').innerText(),/independently replicate across multiple suitable areas/);
  await openTask('explore','elight',['l1']);
  const lightTask=page.locator('#task-l2');
  await lightTask.locator('input[data-multi="l2"][value="0"]').check();
  await lightTask.getByRole('button',{name:/Hint/}).press('Enter');
  assert.equal(await lightTask.locator('input[data-multi="l2"][value="0"]').isChecked(),true);
  assert.match(await lightTask.locator('.hint').innerText(),/change light measurements/);
  await lightTask.locator('input[data-multi="l2"][value="3"]').check();await lightTask.locator('[data-act="multi"]').click();
  assert.match(await lightTask.locator('.fb.bad').innerText(),/Some correct choices are still missing/);assert.match(await lightTask.locator('.fb.bad').innerText(),/Not this one/);assert.doesNotMatch(await page.locator('#announce').innerText(),/Missing:/);
  await lightTask.locator('input[data-multi="l2"][value="3"]').uncheck();
  for(const i of [1,2])await lightTask.locator(`input[data-multi="l2"][value="${i}"]`).check();
  await lightTask.locator('[data-act="multi"]').click();assert.match(await lightTask.innerText(),/Correct/);
  const samplingReview=await page.evaluate(()=>window.__rp12.SECTIONS.find(s=>s.id==='enum').tasks.find(t=>t.id==='n2').v[0]);
  assert.match(samplingReview.opts.find(o=>o.ok).t,/stays broadly stable/);
  assert.match(samplingReview.why,/A short plateau alone does not guarantee a representative estimate/);
  await openTask('apply','apply',['a1','a2']);
  await page.locator('.otext').getByText('Student’s t-test',{exact:true}).click();
  await page.locator('#tasks [data-act="check"]').click();
  assert.match(await page.locator('#tasks').innerText(),/independent group means/);
  await openTask('apply','apply',['a1','a2','a3']);
  assert.match(await page.locator('#tasks').innerText(),/P = 0.02/);
  await page.locator('.otext').getByText(/Reject the null hypothesis of equal mean growth/).click();
  await page.locator('#tasks [data-act="check"]').click();
  assert.match(await page.locator('#tasks').innerText(),/probability of a result at least as extreme/);
  await openTask('explore','etrans',[]);
  await page.evaluate(()=>window.__rp12.cApply({design:'transect'}));
  await page.locator('input[name="speed"][value="fast"]').locator('..').click();
  await page.locator('#call').click();
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('nj-rp12-v1')||'{}').runs?.some(r=>r.s.design==='transect'),null,{timeout:90000});
  assert.match(await page.locator('#statbox').innerText(),/Spearman/);
  await page.setViewportSize({width:320,height:800});
  const assertMobileWidth=async label=>{
    const geometry=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,buttons:[...document.querySelectorAll('.phases .chip')].map(el=>({text:el.textContent.trim(),left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right}))}));
    assert(geometry.scrollWidth<=geometry.width,`${label}: document overflows: ${JSON.stringify(geometry)}`);
    assert(geometry.buttons.every(button=>button.left>=0&&button.right<=geometry.width),`${label}: section button is clipped: ${JSON.stringify(geometry)}`);
  };
  await assertMobileWidth('Completed transect');
  // Wider system fonts and enlarged text previously pushed Apply off-screen.
  await page.addStyleTag({content:'body { font-family: "DejaVu Sans", sans-serif; } .phases .chip { font-size: 1rem; }'});
  await assertMobileWidth('Completed transect with wider labels');
  await page.addScriptTag({content:axe.source});
  const audit=await page.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
  assert.deepEqual(audit,[]); assert.deepEqual(errors,[]);
  const blocked=await browser.newPage();
  await blocked.addInitScript(()=>{Storage.prototype.setItem=function(){throw new Error('blocked');};});
  await blocked.goto(base+'/alevel/species-distribution/');
  assert(await blocked.locator('#save-warning').isVisible()); await blocked.close();
  console.log('RP12 routes, descriptive results, inference questions, separate test example, transect, persistence, mobile and accessibility passed.');
} finally {await browser.close(); await new Promise(resolve=>server.close(resolve));}
