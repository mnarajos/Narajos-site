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
    const journey=page.locator('.school-journey');
    const dialog=journey.getByRole('dialog');
    for(const [index,answer] of [
      'Sediment settles and becomes compacted and cemented.',
      'It solidifies and crystals can grow.',
      'Sediment was deposited, then buried, compacted, and cemented.'
    ].entries()) {
      await journey.getByRole('button',{name:'Check',exact:true}).first().click();
      await dialog.getByRole('radio',{name:answer,exact:true}).check();
      await dialog.getByRole('button',{name:'Check answer',exact:true}).click();
      await dialog.locator('[data-learning-feedback="correct"]').waitFor();
      await dialog.getByRole('button',{name:index===2?'Finish guided checks':'Continue',exact:true}).click();
    }
    await journey.getByText('Guided checks complete').first().waitFor();
    const extras=page.locator('details.school-lesson-extras');
    await extras.locator(':scope > summary').click();
    const card=extras.locator('article[data-catchup-check]').filter({hasText:'An existing rock is changed by heat and pressure'});
    await card.waitFor({state:'visible'});
    for(const [choice,feedback] of [
      ['Igneous rock, because the rock must melt first.','Here the rock stays solid'],
      ['Sedimentary rock, because heat and pressure always form layers of loose grains.','deposited grains are compacted and cemented']
    ]) {
      await card.getByRole('button',{name:choice,exact:true}).click();
      await card.getByRole('button',{name:'Check',exact:true}).click();
      assert((await card.getByRole('status').innerText()).includes(feedback));
    }
    await card.getByRole('button',{name:'Metamorphic rock',exact:true}).click();
    await card.getByRole('button',{name:'Check',exact:true}).click();
    assert((await card.getByRole('status').innerText()).includes('remains solid'));
    assert.equal(await card.locator('[data-learning-feedback="correct"]').count(),1);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    await page.reload();
    await journey.getByText('Guided checks complete').first().waitFor();
    for (const task of [
      {id:'the-body', prompt:'What takes oxygen from the lungs', choice:'The digestive system', feedback:'oxygen diffuses into cells', role:'button'},
      {id:'periodic-table', prompt:'What would you predict about argon', choice:'It reacts like sodium.', feedback:'Argon is in Group 0', role:'radio', correct:'It is very unreactive.'}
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
        assert((await question.locator('.ks3-feedback').innerText()).includes('Argon is a Group 0 gas'));
        assert.equal(await question.locator('[data-learning-feedback="correct"]').count(),1);
      }
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    }
    await page.close();
  }
  console.log('Rock progression, feedback, retry, saved guided progress and phone layout passed.');
} finally {await browser?.close(); await new Promise(resolve=>server.close(resolve));}
