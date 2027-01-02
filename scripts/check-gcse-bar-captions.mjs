import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const cases=[['airBar',0],['travelBar',0],['aluBar',0],['isotopeBar',0],['g1Bar',0],['energyMix',0],['energyMix',1],['mitosisBar',0],['mitosisBar',1],['savBar',0],['ionBar',0],['drugTrial',0],['drugTrial',1],['smokeBar',0],['transBar',0],['malariaBar',0],['speciesBar',0],['breedBar',0],['enzymeGraph',0],['photoGraph',0],['photoGraph',1],['antibodyGraph',0],['glucoseGraph',0],['thyGraph',0]];
const captions={airBar:['Horizontal axis: Gas — nitrogen, oxygen, other gases','Vertical axis: Percentage of dry air (%)'],travelBar:['Horizontal axis: Way of travelling — car, bus, train, bicycle (made-up data)','Vertical axis: Carbon dioxide (g per km)'],aluBar:['Horizontal axis: Source of the aluminium — from ore, from recycled metal (made-up data)','Vertical axis: Energy needed (MJ per kg)'],isotopeBar:['Horizontal axis: Isotope — chlorine-35, chlorine-37','Vertical axis: Abundance (%)'],g1Bar:['Horizontal axis: Group 1 metal — lithium, sodium, potassium, rubidium','Vertical axis: Melting point (°C)'],energyMix:['Horizontal axis: Energy resource — gas, wind, nuclear, bio-fuel, solar, hydro, coal (made-up data)','Vertical axis: Share of electricity (%)'],mitosisBar:['Horizontal axis: Stage — not dividing, in mitosis','Vertical axis: Number of cells'],savBar:['Horizontal axis: Length of cube side — 1 cm, 2 cm, 3 cm, 4 cm','Vertical axis: Surface area to volume ratio (number : 1)'],ionBar:['Horizontal axis: Location — soil, root hair cell','Vertical axis: Potassium ions (arbitrary units)'],drugTrial:['Horizontal axis: Group — new drug, placebo (made-up data)','Vertical axis: Patients with less pain (%)'],smokeBar:['Horizontal axis: Cigarettes smoked per day — none, 1–14, 15–24, 25+ (made-up data)','Vertical axis: Deaths per 100,000 per year'],transBar:['Horizontal axis: Conditions — still air, moving air, humid air (made-up data)','Vertical axis: Water lost (cm³ per hour)'],malariaBar:['Horizontal axis: Before nets, after nets (made-up data)','Vertical axis: Cases of malaria per year'],speciesBar:['Horizontal axis: Unsprayed meadow, sprayed field (made-up data)','Vertical axis: Number of plant species'],breedBar:['Horizontal axis: Year — 2000, 2010, 2020 (made-up data)','Vertical axis: Number of birds in the wild'],enzymeGraph:['Horizontal axis: pH','Vertical axis: Rate of reaction (arbitrary units)'],photoGraph:['Horizontal axis: Light intensity (arbitrary units)','Vertical axis: Rate of photosynthesis'],antibodyGraph:['Horizontal axis: Time (days)','Vertical axis: Antibody concentration','Dashed markers: vaccine, infection'],glucoseGraph:['Horizontal axis: Time after meal (minutes)','Vertical axis: Blood glucose (mmol/dm³)','Solid line with crosses: Person B; dashed line with circles: Person A'],thyGraph:['Horizontal axis: Time (hours)','Vertical axis: Thyroxine level (normal = 100)','Made-up data']};
const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,768,1280]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/gcse/',{waitUntil:'domcontentloaded'});
    for(const [fig,i] of cases){
      const q=await page.evaluate(([fig,i])=>window.__k.ev(`var found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.fig==='${fig}'&&q.t!=='short')found.push([t,c,q])})));var [t,c,q]=found[${i}];startLesson(t,c);L.queue=[q,DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();L.cur.q`),[fig,i]);
      assert.equal(q.fig,fig);if(fig==='smokeBar'){assert.equal(await page.locator('figure.fig figcaption').count(),1);assert.equal(await page.locator('figure.fig figcaption').innerText(),'Lung cancer deaths');}const caption=page.locator('.gcse-graph-caption');
      assert.equal(await caption.isVisible(),false,'the axis names are on the graph, so they are not repeated under it');
      assert.deepEqual(await caption.locator(':scope > span').allTextContents(),captions[fig]);
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      if(fig==='photoGraph'||fig==='antibodyGraph'){const [tick,mark]=await page.locator('figure.fig svg').evaluate(svg=>{const t=[...svg.querySelectorAll('text')].find(e=>e.textContent==='0');return [t,svg.querySelector('path.f-ink')].map(e=>e.getBoundingClientRect().toJSON());});assert.ok(tick.right<mark.left,'origin tick clears the plotted mark');}
      const summary=page.getByText('Show data table',{exact:true});await summary.focus();await page.keyboard.press('Enter');assert.ok(await page.locator('table').isVisible());
      if(q.t==='num')await page.locator('#numin').fill(String(q.a));
      else if(q.t==='two'){
        await page.locator(`#p1 input[name=a][value="${q.a}"]`).focus();await page.keyboard.press('Space');
        await page.locator('#act').focus();await page.keyboard.press('Enter');assert.ok(await page.locator('#p2').isVisible());
        await page.locator(`#p2 input[name=b][value="${q.a2}"]`).focus();await page.keyboard.press('Space');
      } else {await page.locator(`label.opt[data-i="${q.a}"] input`).focus();await page.keyboard.press('Space');}
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'),q.q);
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('GCSE bar-chart captions, table and keyboard feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
