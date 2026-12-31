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
  await findQuestion(page,site.base+'/alevel/#lesson-a2-humoral',page.locator('#qf legend').filter({hasText:/^What is an antibody\?$/}));
  const leave=page.getByRole('link',{name:'Leave lesson',exact:true});
  assert(await leave.isVisible());
  assert.equal(await leave.locator('span').last().textContent(),'Leave lesson');
  const panel=page.locator('#qf');
  const answer=page.getByText('A protein that binds specifically to an antigen',{exact:true}).locator('..').locator('input');
  await answer.press("Space");
  await page.clock.runFor(10150);
  await page.locator('#hint').press('Enter');
  await panel.locator('#hintbox').waitFor({state:'visible'});
  assert.match(await panel.locator('#hintbox').innerText(),/cell that makes an antibody/);
  assert.doesNotMatch(await panel.locator('#hintbox').innerText(),/monoclonal|clone|___|Cover the options/);
  await page.clock.runFor(10150);
  await page.locator('#hint').press('Enter');
  assert.match(await panel.locator('#hintbox').innerText(),/binding sites/);
  assert(await answer.isChecked(),'Hint preserves the selected answer');
  const actionStyle=await panel.locator('.q-support').evaluate(el=>getComputedStyle(el).position);
  assert.equal(actionStyle,'static','Support controls must not inherit sticky task actions');
  // Hint and Reteach share one row. Show answer arrives later and takes its own line under them, so its label
  // never wraps (owner decision, 23 December 2026).
  const support=await panel.locator('.q-support').evaluate(el=>{const box=s=>{const b=el.querySelector(s);return b&&!b.hidden&&b.offsetParent?b.getBoundingClientRect().toJSON():null;};return {row:el.getBoundingClientRect().toJSON(),hint:box('#hint'),reteach:box('.q-reteach'),answer:box('#idk')};});
  if(support.hint&&support.reteach)assert(Math.abs(support.hint.y-support.reteach.y)<8,'Hint and Reteach share a tidy row');
  if(support.answer){
    const above=[support.hint,support.reteach].filter(Boolean);
    assert(above.every(b=>support.answer.y>=b.y+b.height-1),'Show answer sits on its own line under Hint and Reteach');
    assert(support.answer.width>=support.row.width-2,'Show answer spans the row, so its label stays on one line');
    assert(support.answer.height<=above.reduce((h,b)=>Math.max(h,b.height),48)+2,'Show answer is no taller than the buttons above it');
  }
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
