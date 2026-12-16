import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const browser = await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
const course=base+'/alevel/';
const fonts=[600,700].map(weight=>`@font-face{font-family:Poppins;src:url(data:font/woff2;base64,${readFileSync(`scripts/fixtures/poppins/Poppins-${weight}-latin.woff2`).toString('base64')}) format('woff2');font-weight:${weight}}`).join('\n');
const errors=[];

async function openInNewTab(page, link, suffix, heading) {
  assert.equal(await link.getAttribute('target'),'_blank');
  assert.match(await link.getAttribute('rel'),/noopener/);
  const description=await link.getAttribute('aria-describedby');
  assert(description,'the new-tab warning is associated with the link');
  assert.match(await page.locator(`#${description}`).innerText(),/opens? in a new tab/i);
  // Use keyboard modality before focusing, so :focus-visible is exercised.
  await page.keyboard.press('Tab');
  await link.focus();
  assert.notEqual(await link.evaluate(el=>getComputedStyle(el).outlineStyle),'none','keyboard focus is visible');
  const [popup]=await Promise.all([page.waitForEvent('popup'),page.keyboard.press('Enter')]);
  popup.on('pageerror',error=>errors.push(error.message));
  // The initial blank popup can already be loaded before its navigation begins.
  await popup.waitForURL(base+suffix);
  await popup.waitForLoadState('domcontentloaded');
  assert.equal(popup.url(),base+suffix);
  await popup.getByRole('heading',{name:heading,exact:true}).first().waitFor();
  return popup;
}

async function checkPreserved(page, feedback) {
  const first=page.locator('#rp-activity .rp-question').first();
  assert.equal(await first.getByRole('textbox').inputValue(),'5');
  assert.equal(await first.getByRole('status').innerText(),feedback);
  assert.equal(await first.getByRole('status').getAttribute('data-outcome'),'supported');
  assert.equal(await page.locator('#rp-activity .rp-question').nth(1).getByRole('textbox').inputValue(),'13.75');
}

try {
  for (const width of [320,1280]) {
    const context=await browser.newContext({viewport:{width,height:850},reducedMotion:'reduce'});
    const page=await context.newPage();
    page.on('pageerror',error=>errors.push(error.message));
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
    try {
      await page.goto(course+'#practical-11');
      await page.addStyleTag({content:fonts});
      await page.evaluate(async()=>{await document.fonts.load('700 16px "Source Sans 3"');await document.fonts.ready;});
      assert(await page.evaluate(()=>[...document.fonts].some(font=>/Source Sans 3/.test(font.family)&&font.weight==='700'&&font.status==='loaded')));
      const first=page.locator('#rp-activity .rp-question').first();
      await first.getByRole('textbox').fill('5');
      await first.getByRole('button',{name:'Check answer'}).click();
      const feedback=await first.getByRole('status').innerText();
      await page.locator('#rp-activity .rp-question').nth(1).getByRole('textbox').fill('13.75');

      const simulation=await openInNewTab(page,page.getByRole('link',{name:'Open simulation',exact:true}),'/alevel/glucose-calibration/','Glucose calibration curve');
      await page.bringToFront();
      await checkPreserved(page,feedback);
      await simulation.close();

      for(const [name,activity,heading] of [
        ['Design a calibration','chal','Challenge: choose and justify a design'],
        ['Unfamiliar data','apply','Unfamiliar data and methods']
      ]) {
        const routes=page.getByRole('navigation',{name:'Learning routes'});
        await routes.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
        await page.getByRole('heading',{name:'Challenge activities',exact:true}).waitFor();
        assert.equal(await routes.locator('[aria-current="page"]').innerText(),'Challenge');
        assert.equal(await page.getByRole('heading',{name:'Site in development'}).count(),0);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`no horizontal overflow at ${width}px`);
        const task=await openInNewTab(page,page.getByRole('link',{name,exact:true}),`/alevel/glucose-calibration/?activity=${activity}`,heading);
        await page.bringToFront();
        await routes.getByRole('link',{name:'Learn',exact:true}).press('Enter');
        await checkPreserved(page,feedback);
        assert.equal(await first.locator('[data-feedback-animate]').count(),0,'returning to Learn does not replay praise');
        await task.close();
      }

      // Same-page browser history and the original practice bookmark keep the current activity.
      await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true}).click();
      await page.goBack();
      await page.locator('#rp-learn:not([hidden])').waitFor();
      await checkPreserved(page,feedback);
      await page.goForward();
      await page.getByRole('heading',{name:'Challenge activities'}).waitFor();
      assert.equal(new URL(page.url()).hash,'#practical-11?route=challenge');
      if(process.env.RP11_ROUTE_CAPTURE_DIR){
        await page.evaluate(()=>window.scrollTo(0,0));
        await page.screenshot({path:`${process.env.RP11_ROUTE_CAPTURE_DIR}/rp11-challenge-${width}.png`,fullPage:true});
      }
      // The old practice link is also useful from Challenge and returns to Learn.
      await page.getByRole('link',{name:'Worked practice',exact:true}).click();
      await page.waitForFunction(()=>document.activeElement?.matches('[data-rp-practice] h2'));
      assert.equal(new URL(page.url()).hash,'#practical-11-practice');
      assert.match(await page.evaluate(()=>document.activeElement.textContent),/Read the glucose calibration curve/);
      await checkPreserved(page,feedback);

      // A direct activity link resumes its own saved progress across reload and history.
      const direct=await context.newPage();
      direct.on('pageerror',error=>errors.push(error.message));
      try {
        await direct.goto(course+'#practical-11?route=challenge');
        await direct.getByRole('heading',{name:'Challenge activities'}).waitFor();
        assert.equal(await direct.getByRole('navigation',{name:'Learning routes'}).locator('[aria-current="page"]').innerText(),'Challenge');
        assert(await direct.getByRole('link',{name:'Design a calibration',exact:true}).isVisible());
        assert(await direct.getByRole('link',{name:'Unfamiliar data',exact:true}).isVisible());
        await direct.goto(base+'/alevel/glucose-calibration/?activity=apply');
        await direct.locator('#in-a1').fill('5.5');
        await direct.locator('#task-a1 [data-act="num"]').click();
        await direct.locator('#task-a1 [data-act="adv"]').click();
        await direct.getByRole('heading',{name:'Why centrifuge?'}).waitFor();
        await direct.reload();
        await direct.getByRole('heading',{name:'Why centrifuge?'}).waitFor();
        await direct.goto(course+'#practical-11-practice');
        await direct.locator('#rp-activity:not([aria-busy]) h2').first().waitFor();
        await direct.waitForFunction(()=>document.activeElement?.matches('[data-rp-practice] h2'));
        assert.equal(new URL(direct.url()).hash,'#practical-11-practice');
        assert.match(await direct.evaluate(()=>document.activeElement.textContent),/Read the glucose calibration curve/);
        await direct.goBack();
        await direct.getByRole('heading',{name:'Why centrifuge?'}).waitFor();
        assert.equal(new URL(direct.url()).search,'?activity=apply');
        await direct.goForward();
        await direct.locator('#rp-activity:not([aria-busy]) h2').first().waitFor();
        assert.equal(new URL(direct.url()).hash,'#practical-11-practice');
      } finally {await direct.close();}
    } finally {await context.close();}
  }

  // Course-tab work still survives a separately opened activity when storage is blocked.
  const blocked=await browser.newContext({viewport:{width:320,height:850},reducedMotion:'reduce'});
  await blocked.addInitScript(()=>{for(const key of ['localStorage','sessionStorage'])Object.defineProperty(window,key,{configurable:true,get(){throw new Error('Storage blocked');}});});
  const page=await blocked.newPage();
  page.on('pageerror',error=>errors.push(error.message));
  try {
    await page.goto(course+'#practical-11');
    const first=page.locator('#rp-activity .rp-question').first();
    await first.getByRole('textbox').fill('5');
    await first.getByRole('button',{name:'Check answer'}).click();
    const feedback=await first.getByRole('status').innerText();
    await page.locator('#rp-activity .rp-question').nth(1).getByRole('textbox').fill('13.75');
    await page.getByRole('link',{name:'Challenge',exact:true}).click();
    const activity=await openInNewTab(page,page.getByRole('link',{name:'Unfamiliar data',exact:true}),'/alevel/glucose-calibration/?activity=apply','Unfamiliar data and methods');
    assert(await activity.locator('#save-warning').isVisible(),'simulator warns that saving is unavailable');
    await page.bringToFront();
    await page.getByRole('link',{name:'Learn',exact:true}).click();
    await checkPreserved(page,feedback);
    await activity.close();
  } finally {await blocked.close();}
  assert.deepEqual(errors,[],'no uncaught page errors');
  console.log('RP11 direct Challenge, new-tab returns, worked-practice bookmark, history, saved activity and blocked storage passed at 320 and 1280 px.');
} finally {await browser.close();server.close();}
