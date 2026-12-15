import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';
const site=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try{
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.clock.install();
  await page.addInitScript(()=>{const key="keystone-aqa-alevel-biology-v1";const state=JSON.parse(localStorage.getItem(key)||"{}");state.quick=false;localStorage.setItem(key,JSON.stringify(state));});
  await findQuestion(page,site.base+'/alevel/#lesson-a2-humoral',page.locator('#qf legend').filter({hasText:/^What is an antibody\?$/}));
  const leave=page.getByRole('link',{name:'Leave lesson',exact:true});
  assert(await leave.isVisible());
  assert.equal(await leave.locator('span').last().textContent(),'Leave lesson');
  const panel=page.locator('#qf');
  const answer=page.getByText('A protein that binds specifically to an antigen',{exact:true}).locator('..').locator('input');
  await answer.check();
  await page.clock.fastForward(10000);
  await page.locator('#hint').press('Enter');
  await panel.locator('#hintbox').waitFor({state:'visible'});
  assert.match(await panel.locator('#hintbox').innerText(),/cell that makes an antibody/);
  assert.doesNotMatch(await panel.locator('#hintbox').innerText(),/monoclonal|clone|___|Cover the options/);
  await page.clock.fastForward(10000);
  await page.locator('#hint').press('Enter');
  assert.match(await panel.locator('#hintbox').innerText(),/binding sites/);
  assert(await answer.isChecked(),'Hint preserves the selected answer');
  const actionStyle=await panel.locator('.q-support').evaluate(el=>getComputedStyle(el).position);
  assert.equal(actionStyle,'static','Support controls must not inherit sticky task actions');
  const buttons=await panel.locator('.q-support button').evaluateAll(bs=>bs.filter(b=>!b.hidden).map(b=>b.getBoundingClientRect().toJSON()));
  if(buttons.length===2)assert(Math.abs(buttons[0].y-buttons[1].y)<8,'Support buttons share a tidy row');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await panel.screenshot({path:`/tmp/alevel-support-${width}.png`});
  await leave.screenshot({path:`/tmp/alevel-leave-${width}.png`});
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  assert(await page.locator('#fb').isVisible());
  assert(await page.locator('#hint').isHidden()&&await page.locator('#idk').isHidden(),'Hint and Show answer close after checking');
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('A-level Leave control, authored antibody hint, support layout, selection and checked feedback passed at 320/1280px.');
}finally{await browser.close();site.server.close();}
