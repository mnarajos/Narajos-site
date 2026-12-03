import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{})});
try{
 for(const course of ['gcse','alevel']){
  const html=await readFile(`public/${course}/index.html`,'utf8');
  const marker='route(false);\n})();';
  assert(html.includes(marker),`${course}: renderer test hook location`);
  const instrumented=html.replace(marker,'window.__tableTest={htmlTable,table,renderExtra,eqSheet,FIGS};\n'+marker);
  const page=await browser.newPage({viewport:{width:320,height:850},reducedMotion:'reduce'});
  await page.route(`**/${course}/`,route=>route.fulfill({status:200,contentType:'text/html',body:instrumented}));
  await page.goto(`${base}/${course}/`);
  const figureAudit=await page.evaluate(()=>{
   const container=document.createElement('div');let checked=0;const missing=[];const failed=[];
   for(const [name,render] of Object.entries(window.__tableTest.FIGS)){
    try{
     const output=render();if(typeof output!=='string'||!output.includes('<table'))continue;
     container.innerHTML=output;checked++;
     for(const table of container.querySelectorAll('table')){
      const region=table.closest('.question-table-scroll,[role="region"]');
      if(!region||region.getAttribute('tabindex')!=='0')missing.push(name);
     }
    }catch(error){failed.push(name+': '+error.message);}
   }
   return {checked,missing,failed};
  });
  assert(figureAudit.checked>100,`${course}: inspect the authored table figures`);
  assert.deepEqual(figureAudit.missing,[],`${course}: figure tables must be keyboard accessible`);
  assert.deepEqual(figureAudit.failed,[],`${course}: figure renderers must run`);
  for(const width of [320,390,1280]){
   await page.setViewportSize({width,height:850});
   const broken=await page.evaluate(()=>{
    const host=document.createElement('div');host.className='fig';host.style.cssText='position:absolute;left:0;top:0;width:calc(100% - 32px);visibility:hidden';document.body.append(host);
    const failures=[];
    for(const [name,render] of Object.entries(window.__tableTest.FIGS)){
     const output=render();if(typeof output!=='string'||!output.includes('<table'))continue;
     host.innerHTML=output;host.querySelectorAll('details').forEach(d=>d.open=true);
     for(const cell of host.querySelectorAll('th,td,caption')){
      const walker=document.createTreeWalker(cell,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()){
       const node=walker.currentNode;
       const patterns=[/[^\s]{5,}/g,/(?:mmol|mol|kJ|µL|mg|kg|cm³|m³|dm³|µm|mL|m|g|s)\s+(?:dm⁻³|g⁻¹|min⁻¹|m⁻²|s⁻¹|kg⁻¹|year⁻¹|cm⁻³)/g];
       for(const pattern of patterns)for(const match of node.textContent.matchAll(pattern)){
        if(pattern===patterns[0]&&match[0].includes('-'))continue;
        const range=document.createRange();range.setStart(node,match.index);range.setEnd(node,match.index+match[0].length);
        if([...range.getClientRects()].filter(rect=>rect.width>0).length>1)failures.push(name+': '+match[0]);
       }
      }
     }
    }
    host.remove();return failures;
   });
   assert.deepEqual(broken,[],`${course}: figure table words and compound units at ${width}px`);
  }
  await page.setViewportSize({width:320,height:850});
  await page.evaluate(()=>{
   const root=document.createElement('section');root.className='fig';root.id='table-test';
   root.innerHTML=window.__tableTest.htmlTable('Example measurements',['Sample','Temperature','Concentration','Mass'],[['A','20 °C','0.25 mol dm⁻³','2 g'],['B','30 °C','0.50 mol dm⁻³','3 g']]);
   root.insertAdjacentHTML('beforeend',window.__tableTest.renderExtra({t:'tick',cols:['First choice','Second choice','Third choice'],rows:[['First statement'],['Second statement']]}));
   root.insertAdjacentHTML('beforeend',window.__tableTest.eqSheet());
   root.querySelector('details').open=true;
   document.body.append(root);
  });
  if(course==='alevel'){
   await page.evaluate(()=>{const host=document.createElement('div');host.className='fig';host.id='concentration-test';host.innerHTML=window.__tableTest.FIGS.wpConcentrationGraph();host.querySelectorAll('details').forEach(d=>d.open=true);document.body.append(host);});
   const unit=page.locator('#concentration-test th').filter({hasText:'Sucrose concentration'});
   assert.equal(await unit.evaluate(el=>{const n=el.firstChild,i=n.textContent.indexOf('mol');const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+'mol dm⁻³'.length);return r.getClientRects().length}),1,'Keep the concentration unit together');
  }
  const data=page.locator('#table-test [aria-label="Data table"]');
  assert.equal(await data.locator('table caption').innerText(),'Example measurements');
  assert.equal(await data.locator('tbody tr').count(),2);
  assert.equal(await data.getAttribute('tabindex'),'0');
  const equations=page.locator('#table-test [aria-label="Physics equations"]');
  assert(await equations.locator('tr').count()>0);
  assert.equal(await equations.getAttribute('tabindex'),'0');
  const grid=page.locator('#table-test [aria-label="Answer grid"]');
  assert.equal(await grid.locator('input[type=checkbox]').count(),6);
  const checkbox=grid.locator('input[type=checkbox]').first();await checkbox.focus();await page.keyboard.press('Space');assert(await checkbox.isChecked());
  await page.setViewportSize({width:390,height:850});
  assert(await data.evaluate(el=>el.getBoundingClientRect().right<=innerWidth+2),`${course}: data region must fit at 390px`);
  await page.setViewportSize({width:640,height:850});
  await page.evaluate(()=>document.body.style.zoom='2');
  assert(await data.evaluate(el=>el.scrollWidth>el.clientWidth),`${course}: enlarged data should scroll`);
  await data.focus();await page.keyboard.press('ArrowRight');await page.waitForFunction(el=>el.scrollLeft>0,await data.elementHandle(),{timeout:2000});
  assert(await data.evaluate(el=>el.getBoundingClientRect().right<=innerWidth+2),`${course}: data region must fit the viewport`);
  await page.close();
 }
 console.log('GCSE and A-level generated data tables and answer grids passed.');
}finally{await browser.close();server.close()}
