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
  const instrumented=html.replace(marker,'window.__tableTest={htmlTable,table,renderExtra,eqSheet};\n'+marker);
  const page=await browser.newPage({viewport:{width:320,height:850},reducedMotion:'reduce'});
  await page.route(`**/${course}/`,route=>route.fulfill({status:200,contentType:'text/html',body:instrumented}));
  await page.goto(`${base}/${course}/`);
  await page.evaluate(()=>{
   const root=document.createElement('section');root.className='fig';root.id='table-test';
   root.innerHTML=window.__tableTest.htmlTable('Example measurements',['Sample','Temperature','Concentration','Mass'],[['A','20 °C','0.25 mol dm⁻³','2 g'],['B','30 °C','0.50 mol dm⁻³','3 g']]);
   root.insertAdjacentHTML('beforeend',window.__tableTest.renderExtra({t:'tick',cols:['First choice','Second choice','Third choice'],rows:[['First statement'],['Second statement']]}));
   root.insertAdjacentHTML('beforeend',window.__tableTest.eqSheet());
   root.querySelector('details').open=true;
   document.body.append(root);
  });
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
