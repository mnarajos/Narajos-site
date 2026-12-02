import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{})});
try{
 for(const width of [320,390,1280]){
  const p=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  await p.goto(base+'/alevel/root-tip-mitosis/');
  await p.getByRole('button',{name:/Investigate further/}).first().click();
  await p.locator('.vcard').filter({hasText:'Sampling: fields and roots'}).getByRole('button',{name:'Open'}).click();
  const regions=p.locator('#p-task [role=region][aria-label="Cell count data"]');
  assert.equal(await regions.count(),2,'Keep both sampling tables');
  for(const region of await regions.all()){
   assert(await region.locator('table caption').innerText(),'A table must retain its caption');
   assert.equal(await region.getAttribute('tabindex'),'0');
   assert.equal(await region.evaluate(el=>getComputedStyle(el).overflowX),'auto');
   assert(await region.locator('th').first().evaluate(el=>parseFloat(getComputedStyle(el).paddingLeft)>0),'Table headings need cell spacing');
  }
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`Root-tip page overflow at ${width}`);
  if(width===320){
   await p.evaluate(()=>document.body.style.zoom='2');
   const region=regions.last();assert(await region.evaluate(el=>el.scrollWidth>el.clientWidth),'Enlarged table should scroll locally');
   await region.focus();await p.keyboard.press('ArrowRight');await p.waitForFunction(el=>el.scrollLeft>0,await region.elementHandle(),{timeout:2000});
  }
  await p.goto(base+'/alevel/glucose-calibration/');
  await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
  const standards=p.locator('[role=region][aria-label="Glucose standard readings"]');
  assert.equal(await standards.getAttribute('tabindex'),'0');
  assert.equal(await standards.evaluate(el=>getComputedStyle(el).overflowX),'auto');
  assert.equal(await standards.locator('th').count(),2);
  await p.close();
 }
 const muscle=await browser.newPage({viewport:{width:320,height:850},reducedMotion:'reduce'});
 await muscle.goto(base+'/alevel/muscle-contraction/');
 await muscle.evaluate(()=>{
  const api=window.__mc,index=api.SECTIONS.findIndex(section=>section.tasks.some(task=>task.id==='h5'));
  const section=api.SECTIONS[index],state=api.st();state.area=section.area;state.sec=index;state.adv={};
  for(const task of section.tasks){if(task.id==='h5')break;state.adv[task.id]=true;}
  api.renderTasks(false);
 });
 await muscle.locator('#ptabs [data-p="task"]').click();
 const bandData=muscle.getByRole('region',{name:'Scrollable data table'});
 assert.equal(await bandData.locator('tbody tr').count(),3);
 assert.equal(await bandData.evaluate(el=>getComputedStyle(el).overflowX),'auto');
 assert.equal(await bandData.getAttribute('tabindex'),'0');
 await muscle.close();
 const year9=await browser.newPage({viewport:{width:320,height:850},reducedMotion:'reduce'});
 await year9.goto(base+'/science-catch-up/lesson/?topic=atomic-number');
 await year9.getByRole('button',{name:/^(Check|Resume check)$/}).press('Enter');
 const sodium=year9.getByRole('region',{name:'Three sodium examples'});
 assert.equal(await sodium.locator('table th').count(),4);
 assert.equal(await sodium.getAttribute('tabindex'),'0');
 assert.equal(await sodium.evaluate(el=>getComputedStyle(el).overflowX),'auto');
 assert(await year9.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Year 9 table must not cause page overflow');
 await year9.close();
 const osmosis=await browser.newPage({viewport:{width:320,height:850},reducedMotion:'reduce'});
 await osmosis.goto(base+'/alevel/#practical-3?route=challenge&task=challenge-interpret');
 const osmTable=osmosis.getByRole('region',{name:'Osmosis data table'});
 await osmTable.first().waitFor();
 assert.equal(await osmTable.first().getAttribute('tabindex'),'0');
 assert.equal(await osmTable.first().evaluate(el=>getComputedStyle(el).overflowX),'auto');
 const unitHeading=osmTable.first().locator('th').first();
 assert.equal(await unitHeading.evaluate(el=>{const n=el.firstChild,i=n.textContent.indexOf('mol');const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+'mol dm⁻³'.length);return r.getClientRects().length}),1,'Keep the compound concentration unit on one line');
 await osmosis.close();
 const enzyme=await browser.newPage({viewport:{width:320,height:850},reducedMotion:'reduce'});
 await enzyme.goto(base+'/teaching/simulations/enzyme-kinetics/?activity=gcse');
 await enzyme.getByRole('group',{name:'Simulation controls'}).getByRole('button',{name:'Start',exact:true}).click();
 await enzyme.getByRole('group',{name:'Simulation controls'}).getByRole('button',{name:'Pause',exact:true}).click();
 await enzyme.locator('#graph-readout summary').click();
 const enzymeTable=enzyme.getByRole('region',{name:'Recorded reaction rates'});
 assert(await enzymeTable.isVisible());
 assert.equal(await enzymeTable.getAttribute('tabindex'),'0');
 assert(await enzymeTable.locator('th').first().evaluate(el=>parseFloat(getComputedStyle(el).paddingLeft)>0));
 assert(await enzyme.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Enzyme data must not cause page overflow');
 await enzyme.goto(base+'/teaching/simulations/enzyme-inhibition/');
 await enzyme.locator('button[data-level="3"]').click();
 await enzyme.getByText('Graph values as a table',{exact:true}).click();
 const inhibition=enzyme.getByRole('region',{name:'Initial rate table'});
 await inhibition.locator('tbody tr').first().waitFor();
 assert.equal(await inhibition.locator('tbody tr').count(),18);
 assert.equal(await inhibition.locator('th').first().evaluate(el=>getComputedStyle(el).overflowWrap),'normal');
 assert.equal(await inhibition.getAttribute('tabindex'),'0');
 assert(await enzyme.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Inhibition data must not cause page overflow');
 await enzyme.close();
 const human=await browser.newPage({viewport:{width:320,height:850},reducedMotion:'reduce'});
 await human.goto(base+'/human-biology/#catchup/f176/a2?review=6');
 const table=human.getByRole('table',{name:/Two ways to bring a receiving neurone closer/});
 await table.waitFor();
 const humanRegion=human.locator('.hb-teach-table-scroll').filter({has:table});
 assert.equal(await humanRegion.getAttribute('tabindex'),'0');
 assert.equal(await humanRegion.getAttribute('role'),'region');
 assert.equal(await table.getByRole('cell',{name:'−58 mV'}).count(),2);
 assert(await human.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Human Biology table should not cause page overflow');
 await human.evaluate(()=>document.body.style.zoom='2');
 assert(await humanRegion.evaluate(el=>el.scrollWidth>el.clientWidth),'Enlarged teaching table should scroll locally');
 await humanRegion.focus();await human.keyboard.press('ArrowRight');
 await human.waitForFunction(el=>el.scrollLeft>0,await humanRegion.elementHandle(),{timeout:2000});
 await human.close();
 console.log('Generated practical and Human Biology table layout and keyboard scrolling passed.');
}finally{await browser.close();server.close()}
