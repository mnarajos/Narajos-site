import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {existsSync} from 'node:fs';
import {servePublic} from './browser-test-site.mjs';
const after=await servePublic(), before=process.env.TOPIC7_BASELINE ? await servePublic({directory:process.env.TOPIC7_BASELINE}) : null;
const browser=await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
 for (const width of [1280,375]) {
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  for (const [site,label] of [...(before ? [[before,'before']] : []),[after,'after']]) {
   await page.goto(site.base+'/alevel/#topic-a7'); await page.locator('h1').first().waitFor();
   if (before) await page.screenshot({path:`docs/alevel-topic7-navigation/${label}-index-${width}.png`});
   await page.evaluate(()=>localStorage.setItem('keystone.alevel.exam-skills.v1',JSON.stringify({a7mono:{phase:'practice',completed:true,outcomes:{0:'independent',1:'independent'},queue:[0,1],index:0}})));
   await page.goto(site.base+'/alevel/#catchup-a7-genterms'); await page.getByRole('heading',{name:/Review your progress|Lesson questions complete/}).waitFor();
   if (label === 'after') { assert(await page.getByRole('link',{name:'Revise this subtopic'}).isVisible()); assert(await page.getByRole('link',{name:/Next subtopic: Codominance/}).isVisible()); }
   if (before) await page.locator('.al-catchup-journey').screenshot({path:`docs/alevel-topic7-navigation/${label}-completion-${width}.png`});
  }
  await page.evaluate(()=>localStorage.removeItem('keystone.alevel.exam-skills.v1'));
  await page.goto(after.base+'/alevel/#catchup-a7-genterms'); await page.reload(); await page.getByRole('button',{name:'Go straight to questions',exact:true}).waitFor();
  await page.evaluate(()=>localStorage.setItem('keystone.alevel.exam-skills.v1',JSON.stringify({a7mono:{phase:'practice',completed:true,outcomes:{0:'independent',1:'independent'},queue:[0,1],index:0}})));
  await page.goto(after.base+'/alevel/#topic-a7');
  for (const tier of ['F','FH']) {
   await page.evaluate(tier=>{const key='keystone-aqa-alevel-biology-v1';const saved=JSON.parse(localStorage.getItem(key)||'{}');saved.tier=tier;saved.tierSet=true;localStorage.setItem(key,JSON.stringify(saved));},tier);
   await page.reload();
   assert.equal(await page.locator('input[name=tier]').count(),0);
   for(const name of ['Autosomal linkage','Epistasis']) assert(await page.getByRole('heading',{name:new RegExp(name)}).count());
  }
  // Lesson hub: Topic 7 lessons sit under three headings for parts of the topic, which replace the older section links.
  assert.deepEqual((await page.locator('main > section.stage > h2').allInnerTexts()).slice(0,3).map(x=>x.toUpperCase()),['7A GENETICS','7B POPULATIONS AND EVOLUTION','7C POPULATIONS IN ECOSYSTEMS']);
  // The lesson opens with one of two rotating GCSE warm-ups; either one works for this return-to-question check.
  await page.goto(after.base+'/alevel/#lesson-a7-genterms'); await page.locator('#qf').waitFor();
  const question=await page.locator('#qf legend').innerText(); assert.match(question,/different versions of the same gene|two recessive alleles/); const radio=page.locator('#qf').getByText(/different versions/.test(question)?'gametes':'heterozygous',{exact:true}).locator('..').locator('input'); await radio.check();
  for(const checked of [false,true]) {
   if(checked) {await page.locator('#act').click();await page.locator('#fb').waitFor({state:'visible'});}
   const feedback=checked?await page.locator('#fb').innerText():'';
   await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true}).press('Enter');
   await page.locator('.al-catchup-journey').getByRole('link',{name:'Return to your question'}).waitFor();
   const [practice]=await Promise.all([page.waitForEvent('popup'),page.getByRole('link',{name:/Independent Practice: genetic crosses/}).click()]);
   const closed=practice.waitForEvent('close');
   try { await practice.getByRole('link',{name:/Return to .* Learn/}).click({noWaitAfter:true}); }
   catch (error) { if (!practice.isClosed()) throw error; }
   await closed;
   await page.getByRole('link',{name:'Return to your question',exact:true}).first().press('Enter');
   assert.equal(await page.locator('#qf legend').innerText(),question); assert(await radio.isChecked()); assert.equal(await page.locator('#fb').isVisible(),checked); if(checked)assert.equal(await page.locator('#fb').innerText(),feedback);
  }
  await page.goto(after.base+'/alevel/inheritance-carrier/#linkage'); assert.equal(await page.locator('#step-title').innerText(),'Predict linked gamete frequencies'); assert(await page.getByRole('link',{name:/Topic 7: Inheritance/}).isVisible()); assert(await page.locator('#learn-return').isHidden());
  await page.goto(after.base+'/alevel/#practical-12'); await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Revise',exact:true}).click(); await page.locator('#qf').waitFor(); await page.locator('a.exit').press('Enter'); await page.waitForURL('**/#practical-12');
  await page.goto(after.base+'/alevel/#practical-12?route=revise'); await page.locator('#qf').waitFor(); await page.locator('#qf input[type=radio]').first().check(); await page.locator('#act').press('Enter'); await page.locator('#fb').waitFor({state:'visible'}); await page.locator('a.exit').press('Enter'); await page.waitForURL('**/#practical-12');
  await page.evaluate(()=>{const k='keystone.alevel.exam-skills.v1'; const saved=JSON.parse(localStorage.getItem(k)||'{}'); saved.dihybrid={phase:'practice',completed:true,outcomes:{0:'independent',1:'independent'},queue:[0,1],index:0}; localStorage.setItem(k,JSON.stringify(saved));});
  await page.goto(after.base+'/alevel/#exam-dihybrid'); await page.getByRole('heading',{name:/Review your progress|Lesson questions complete/}).waitFor(); assert.equal(await page.getByRole('link',{name:'Revise this subtopic'}).count(),0); assert.equal(await page.getByRole('link',{name:/Next subtopic:/}).count(),0);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)); assert.deepEqual(errors,[]); await page.close();
 }
 console.log('Topic 7: checked and draft round trips, assignment direct entry, RP12, section keyboard navigation and reflow passed at desktop and 375px.');
} finally {await browser.close();after.server.close();before?.server.close();}
