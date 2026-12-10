import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [320, 1280]) {
    for (const [id, kind] of [['mitindex', 'choice'], ['micro', 'number']]) {
      const page = await browser.newPage({viewport:{width,height:900}, reducedMotion:'reduce'});
      await page.clock.install();
      await page.goto(`${base}/alevel/#catchup-a2-${id}`);
      await page.getByRole('button',{name:'Start step by step'}).press('Enter');
      if (kind === 'choice') await page.getByRole('radio',{name:'Anaphase',exact:true}).check();
      else await page.locator('input[name=number]').fill('999');
      await page.getByRole('button',{name:'Hint',exact:true}).press('Enter');
      const checkResponse = async () => {
        if (kind === 'choice') assert(await page.getByRole('radio',{name:'Anaphase',exact:true}).isChecked());
        else assert.equal(await page.locator('input[name=number]').inputValue(),'999');
      };
      await checkResponse();
      await page.reload();
      await checkResponse();
      assert.equal(await page.getByRole('button',{name:'Show answer'}).isVisible(),false);
      await page.clock.fastForward(10001);
      assert(await page.getByRole('button',{name:'Show answer'}).isVisible());
      await page.getByRole('button',{name:'Next step'}).press('Enter');
      await page.getByRole('button',{name:'Previous step'}).press('Enter');
      await checkResponse();
      if (kind === 'choice') await page.getByRole('radio',{name:'Metaphase',exact:true}).check();
      else await page.locator('input[name=number]').fill('1000');
      await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
      assert.match(await page.locator('.al-step-check [role=status]').innerText(), /correct|well done|great|excellent|nice|brilliant|good|right/i);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2));
      await page.close();
    }
  }
  console.log('Teaching hints preserve unsubmitted choices and numeric drafts at 320 and 1280 px.');
} finally { await browser.close(); await new Promise(resolve=>server.close(resolve)); }
