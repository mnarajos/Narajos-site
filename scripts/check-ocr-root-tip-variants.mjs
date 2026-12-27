import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
try{
 const page=await browser.newPage({viewport:{width:1280,height:900}});let errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/ocr-biology-a/module2/mitosis/root-tip/');
 await page.getByRole('button',{name:/Investigate further/}).first().click();
 const cards=page.locator('.vcard');assert.equal(await cards.count(),4);
 for(let i=0;i<4;i++){const name=await cards.nth(i).locator('h3').innerText();await cards.nth(i).getByRole('button',{name:'Open'}).click();assert.match(await page.locator('#tasks').innerText(),new RegExp(name.replace(/Not started|Done/g,'').trim()));await page.getByRole('button',{name:/Investigate further/}).first().click();}
 const cases=await page.evaluate(()=>window.__rp2.SECTIONS.flatMap((s,si)=>s.tasks.flatMap((t,ti)=>t.type==='mcq'?(t.v||[]).map((v,vi)=>({si,ti,vi,id:t.id,correct:v.opts.findIndex(o=>o.ok),wrong:v.opts.findIndex(o=>!o.ok)})):[])));
 for(const c of cases){
  await page.evaluate(c=>{const z=window.__rp2,st=z.ST;st.adv={};for(let j=0;j<c.ti;j++)st.adv[z.SECTIONS[c.si].tasks[j].id]=true;st.res={};st.wr={};st.vr={[c.id]:c.vi};st.pick={};st.rt={};},c);
  const area=await page.evaluate(si=>window.__rp2.SECTIONS[si].area,c.si);await page.locator(`[data-area="${area}"]`).click();
  if(area==='explore')await page.locator(`[data-sec="${c.si}"]`).click();
  const task=page.locator('#task-'+c.id);assert.equal(await task.count(),1,`${c.id} variant ${c.vi}`);
  await task.locator(`input[value="${c.wrong}"]`).check();await task.locator('[data-act="check"]').click();assert.match(await task.innerText(),/Not quite/,c.id);
  await task.getByRole('button',{name:'Try this one again'}).click();await task.locator(`input[value="${c.correct}"]`).check();await task.locator('[data-act="check"]').click();assert.match(await task.innerText(),/Correct/,c.id);
 }
 for(const id of ['c16','a7']){
  const area=await page.evaluate(id=>{const z=window.__rp2,s=z.SECTIONS.find(s=>s.tasks.some(t=>t.id===id)),st=z.ST;st.adv={};for(const t of s.tasks){if(t.id===id)break;st.adv[t.id]=true;}st.res={};st.wr={};st.pick={};st.hint={};return s.area;},id);
  await page.locator(`[data-area="${area}"]`).click();const task=page.locator('#task-'+id),first=task.locator(`input[data-multi="${id}"][value="0"]`);
  await first.check();await task.getByRole('button',{name:/Hint/}).press('Enter');assert.equal(await first.isChecked(),true);assert.equal(await task.locator('.hint').count(),1);
  await task.locator(`input[data-multi="${id}"][value="4"]`).check();
  await task.locator('[data-act="multi"]').click();assert.match(await task.innerText(),/Some correct choices are still missing/);assert.doesNotMatch(await task.locator('.fb.bad').innerText(),/Missing:/);assert.doesNotMatch(await page.locator('#announce').innerText(),/Missing:/);assert.match(await task.locator('.fb.bad').innerText(),/Not this one/);assert.equal(await task.locator('.hint').count(),1);
  await task.locator(`input[data-multi="${id}"][value="4"]`).uncheck();
  for(const i of [1,2,3])await task.locator(`input[data-multi="${id}"][value="${i}"]`).check();await task.locator('[data-act="multi"]').click();assert.match(await task.innerText(),/Correct/);
 }
 for(const id of ['s5','a8']){
  const dest=await page.evaluate(id=>{const z=window.__rp2,si=z.SECTIONS.findIndex(s=>s.tasks.some(t=>t.id===id)),s=z.SECTIONS[si],st=z.ST;st.adv={};for(const t of s.tasks){if(t.id===id)break;st.adv[t.id]=true;}st.res={};st.wr={};st.pick={};st.hint={};st.txt={};st.self={};return {si,area:s.area};},id);
  await page.locator(`[data-area="${dest.area}"]`).click();if(dest.area==='explore')await page.locator(`[data-sec="${dest.si}"]`).click();
  const task=page.locator('#task-'+id),input=task.locator('#wr-'+id),draft='Compare the samples and consider variation.';
  await input.fill(draft);await task.getByRole('button',{name:/Hint/}).press('Enter');assert.equal(await input.inputValue(),draft);assert.equal(await task.locator('.hint').count(),1);
  await task.getByRole('button',{name:'Compare with the checklist'}).click();assert.equal(await input.inputValue(),draft);
  await task.getByRole('button',{name:'Revise my answer'}).click();assert.equal(await input.inputValue(),draft);assert.equal(await task.locator('.hint').count(),1);
 }
 assert.deepEqual(errors,[]);console.log(`OCR root-tip: all four card entry points and ${cases.length} MCQ variants tested for incorrect and correct feedback.`);
}finally{await browser.close();await new Promise(r=>server.close(r));}
