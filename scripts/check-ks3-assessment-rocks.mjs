import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server,base}=await servePublic();
let browser;
try {
  browser=await chromium.launch({headless:true,...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {})});
  for(const width of [320,1280]) {
    const page=await browser.newPage({viewport:{width,height:850}});
    await page.goto(base+'/ks3/lesson/?topic=earth-structure&guided=1');
    // Earth Structure checks sit inline beside the teaching they depend on.
    const lesson=page.locator('.ks3-lesson');
    const checks=lesson.locator('[data-catchup-check]');
    assert.equal(await checks.count(),3,'three inline rock checks');
    for(const [index,answer] of [
      'Sediment settles and becomes compacted and cemented.',
      'It solidifies and crystals can grow.',
      'Metamorphic rock'
    ].entries()) {
      const card=checks.nth(index);
      assert.equal((await card.locator('.ks3-question-label').innerText()).trim(),`Question ${index+1} of 3`);
      if(index===2) for(const [choice,feedback] of [
        ['Igneous rock, because the rock must melt first.','Here the rock stays solid'],
        ['Sedimentary rock, because heat and pressure always form layers of loose grains.','deposited grains are compacted and cemented']
      ]) {
        await card.getByRole('radio',{name:choice,exact:true}).click();
        await card.getByRole('button',{name:'Check',exact:true}).click();
        assert((await card.getByRole('status').first().innerText()).includes(feedback));
      }
      await card.getByRole('radio',{name:answer,exact:true}).click();
      await card.getByRole('button',{name:'Check',exact:true}).click();
      await card.locator('[data-learning-feedback="correct"]').waitFor();
    }
    assert((await checks.nth(2).locator('.ks3-feedback').innerText()).includes('remains solid'));
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    await page.reload();
    assert.equal(await checks.nth(2).getByRole('radio',{name:'Metamorphic rock',exact:true}).getAttribute('aria-checked'),'true','inline answer restored after reload');
    for (const task of [
      {id:'the-body', prompt:'What takes oxygen from the lungs', choice:'The digestive system', feedback:'oxygen diffuses into cells', role:'radio', correct:'The blood', correctFeedback:'The heart pumps blood'},
      {id:'periodic-table', prompt:'What would you predict about argon', choice:'It reacts like sodium.', feedback:'Argon is in Group 0', role:'radio', correct:'It is very unreactive.', correctFeedback:'Argon is a Group 0 gas'}
    ]) {
      await page.goto(base+'/ks3/lesson/?topic='+task.id);
      const question=page.locator('[data-catchup-check]').filter({hasText:task.prompt});
      const choice=question.getByRole(task.role,{name:task.choice,exact:true});
      await choice.focus(); await page.keyboard.press('Enter');
      await question.getByRole('button',{name:'Check',exact:true}).press('Enter');
      assert((await question.locator('.ks3-feedback').innerText()).includes(task.feedback));
      if(task.role==='radio') {
        await page.reload();
        assert.equal(await question.getByRole('radio',{name:task.choice,exact:true}).getAttribute('aria-checked'),'true');
        assert((await question.locator('.ks3-feedback').innerText()).includes(task.feedback));
        await question.getByRole('radio',{name:task.correct,exact:true}).press('Enter');
        await question.getByRole('button',{name:'Check',exact:true}).press('Enter');
        assert((await question.locator('.ks3-feedback').innerText()).includes(task.correctFeedback));
        assert.equal(await question.locator('[data-learning-feedback="correct"]').count(),1);
      }
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    }
    await page.close();
  }
  console.log('Rock inline checks, feedback, retry, saved answers and phone layout passed.');
} finally {await browser?.close(); await new Promise(resolve=>server.close(resolve));}
