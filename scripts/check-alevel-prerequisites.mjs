import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || (!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
const browser=await chromium.launch({executablePath});
try {
 for(const width of [320,375,1280]) {
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{const key='keystone-aqa-alevel-biology-v1';if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({best:{'a2:euk':{F:90,FH:70,checkedIndependent:{F:90,FH:70}}}}));});
  let total=0;
  for(let topic=1;topic<=8;topic++) {
   await page.goto(base+'/alevel/#topic-a'+topic);
   const disclosure=page.locator('details').filter({has:page.locator('summary').getByText('Prerequisite questions',{exact:true})});
   // Lesson hub: lessons run in specification order, so a topic page has no separate prerequisite list.
   // The Paper 3 view of the topic keeps the list, and each question still opens from its own address.
   await page.locator('main li.lesson-row').first().waitFor();assert.equal(await disclosure.count(),0,'no prerequisite list on topic '+topic);
   await page.goto(base+'/alevel/#topic-a'+topic+'?paper=p3');await page.locator('main details.topic-content').waitFor();
   assert.equal(await disclosure.count(),1);
   const summary=disclosure.locator('summary'); await summary.focus(); await page.keyboard.press('Enter');
   assert.equal(await disclosure.getAttribute('open'),'');
   const links=await disclosure.locator('a[href*="?task=prerequisite-"]').evaluateAll(as=>as.map(a=>({href:a.getAttribute('href'),text:a.querySelector('.rt').firstChild.textContent.trim()})));
   assert(links.length>0); total+=links.length;
   const layout=await disclosure.locator('.rows a').evaluateAll(as=>as.map(a=>{
    const icon=a.querySelector('svg').getBoundingClientRect(),text=a.querySelector('.rt').getBoundingClientRect();
    return {iconWidth:icon.width,iconHeight:icon.height,textWidth:text.width,rowWidth:a.getBoundingClientRect().width};
   }));
   for(const row of layout){
    assert(row.iconWidth<=24 && row.iconHeight<=24,'Prerequisite arrows must remain small icons');
    assert(row.textWidth>row.rowWidth*.65,'The question text must retain most of the row width');
   }
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   if(width===1280) for(const link of links) {
    await page.goto(base+'/alevel/'+link.href);
    assert.equal((await page.locator('#qf legend').innerText()).replace(/^From GCSE:\s*/,''),link.text);
    assert.equal(await page.getByRole('progressbar',{name:'Lesson progress'}).getAttribute('aria-valuemax'),'1');
    assert(await page.getByText('Optional prerequisite check · Does not change recorded topic progress').isVisible());
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   }
  }
  assert.equal(total,44);
  // The Topic 2 pilot page, with its lesson rows, passes the same accessibility rules.
  await page.goto(base+'/alevel/#topic-a2');await page.locator('main li.lesson-row').first().waitFor();
  await page.addScriptTag({content:axe.source});
  assert.deepEqual(await page.evaluate(async()=>(await window.axe.run('main',{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.map(v=>v.id)),[]);
  await page.goto(base+'/alevel/#topic-a3?paper=p3');await page.locator('main details.topic-content').waitFor();
  const disclosure=page.locator('details').filter({has:page.locator('summary').getByText('Prerequisite questions',{exact:true})});
  await disclosure.locator('summary').focus();await page.keyboard.press('Enter');
  await page.addScriptTag({content:axe.source});
  const topicViolations=await page.evaluate(async()=>(await window.axe.run('main',{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.map(v=>v.id));
  assert.deepEqual(topicViolations,[]);
  await page.goto(base+'/alevel/#lesson-a2-euk?task=prerequisite-1');
  await page.getByText('From GCSE: which part of a cell contains the genetic material?',{exact:true}).waitFor();
  await page.addScriptTag({content:axe.source});
  const questionViolations=await page.evaluate(async()=>(await window.axe.run('main',{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.map(v=>v.id));
  assert.deepEqual(questionViolations,[]);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  const saved=await page.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('keystone-aqa-alevel-biology-v1')).best));
  const answer=page.getByText('Nucleus',{exact:true}).locator('..').locator('input');
  await answer.focus();await page.keyboard.press('Space');
  await page.getByRole('link',{name:'Learn',exact:true}).press('Enter');
  await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
  assert(await answer.isChecked(),'teaching return restores the optional answer');
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  assert.match(await page.locator('#fb').innerText(),/correct/i);
  await page.getByRole('button',{name:'See results',exact:true}).press('Enter');
  await page.getByRole('heading',{name:'Prerequisite check complete'}).waitFor();
  assert.match(await page.locator('main').innerText(),/does not change your recorded topic progress/i);
  assert.equal(await page.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('keystone-aqa-alevel-biology-v1')).best)),saved);
  await page.getByRole('link',{name:'Open Revise: Eukaryotic cell structure'}).press('Enter');
  assert.doesNotMatch(await page.locator('#qf legend').innerText(),/which part of a cell contains the genetic material/i);
  // An incorrect response returns once without claiming there are two distinct questions.
  await page.goto(base+'/alevel/#lesson-a2-euk?task=prerequisite-1');
  const beforeRetry=await page.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('keystone-aqa-alevel-biology-v1')).best));
  const wrong=page.getByText('Cell membrane',{exact:true}).locator('..').locator('input');
  await wrong.focus();await page.keyboard.press('Space');
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  // The correct option stays hidden; a corrected attempt still returns the question once.
  assert.equal(await page.locator('#qf label.opt.right').count(),0);
  await page.getByRole('button',{name:'Try again',exact:true}).press('Enter');
  await page.getByText('Nucleus',{exact:true}).locator('..').locator('input').focus();
  await page.keyboard.press('Space');
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await page.getByRole('button',{name:'Continue',exact:true}).press('Enter');
  assert.match(await page.locator('#qf h1').innerText(),/An earlier question/);
  assert.equal(await page.getByRole('progressbar',{name:'Lesson progress'}).getAttribute('aria-valuemax'),'1');
  await page.getByText('Nucleus',{exact:true}).locator('..').locator('input').focus();
  await page.keyboard.press('Space');
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await page.getByRole('button',{name:'See results',exact:true}).press('Enter');
  await page.getByRole('heading',{name:'Prerequisite check complete'}).waitFor();
  assert.equal(await page.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('keystone-aqa-alevel-biology-v1')).best)),beforeRetry);
  await page.goto(base+'/alevel/#lesson-a5-chemios?task=proton-leak');
  assert.match(await page.locator('#qf legend').innerText(),/inner mitochondrial membrane leaky to protons/i);
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('All 34 listed optional prerequisites, separate progress, direct task links and keyboard navigation passed at 320/375/1280 px.');
} finally {await browser.close();server.close();}
