import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try {
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  for(const [kind,path,markup,data,key,global] of [
    ['A-level','/#catchup-a2-prok','<main><h1>Practice</h1></main>','public/alevel/exam-traps-data.js','a2-prok','ALevelExamTraps'],
    ['GCSE','/?topic=mitosis','<main><div data-catchup-lesson><div class="school-completion"></div></div></main>','public/assets/gcse-exam-traps-data.js','mitosis','GcseExamTraps'],
    ['Human Biology','/#catchup/f170/4.1.1','<main><div class="hb-next-steps"></div></main>','public/human-biology/exam-traps-data.js','f170/4.1.1','HumanExamTraps']
  ]) {
    const page=await browser.newPage({viewport:{width:320,height:850}});
    await page.goto(base+path,{waitUntil:'domcontentloaded'});await page.setContent(markup);
    await page.addScriptTag({path:data});await page.addScriptTag({path:'public/assets/exam-traps.js'});assert(await page.evaluate(()=>window.ALevelExamTrapPanel.available()),kind+': trap address is recognised: '+page.url());await page.evaluate(()=>window.ALevelExamTrapPanel.open());
    const box=page.locator('.exam-traps');await box.waitFor();
    const item=await page.evaluate(([name,id])=>window[name][id][0],[global,key]);
    await box.locator(`input[value="${item.a}"]`).check();await box.getByRole('button',{name:'Check',exact:true}).click();
    const feedback=await box.locator('.et-fb').innerText();
    assert(feedback.includes(item.write),kind+': useful marking guidance remains');
    assert(!feedback.includes(item.from),kind+': past-paper source is not learner-facing');
    assert.doesNotMatch(await box.innerText(),/examiner.{0,15}report/i);
    await page.close();console.log(kind+' exam guidance hides its source and retains the marking guidance.');
  }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
