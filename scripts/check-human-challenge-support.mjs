import assert from "node:assert/strict";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";
import { existsSync } from "node:fs";

const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try {
 for(const width of [1280,390,320]){
  const page=await browser.newPage({viewport:{width,height:844}});
  try{
   await page.clock.install({time:new Date('2026-01-01T12:00:00Z')});
   await page.addInitScript(()=>{
    const id='warm-f170-cells';
    localStorage.setItem('narajos-human-challenge-v2-session',JSON.stringify({unit:'f170',scope:'a1',route:'challenge/f170/a1',queue:[id],index:0,first:{},correctFirst:0,guidedFirst:0,phase:'ask',answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,complete:false,started:Date.now()}));
   });
   await page.goto(base+'/human-biology/#challenge/f170/a1');
   const q=await page.evaluate(()=>window.KeystoneHumanChallenges.questions.find(q=>q.id==='warm-f170-cells'));
   const hint=page.getByRole('button',{name:'Hint',exact:true});
   assert(await hint.isVisible()&&await hint.isEnabled());
   assert.equal(await page.locator('[data-k-action="skip"]').count(),0);
   assert(await page.getByRole('link',{name:'Reteach'}).isVisible());
   const radios=page.locator('input[name="kchoice"]');
   const correct=radios.locator(`xpath=self::input[@value="${q.correct}"]`);
   await correct.check();
   await hint.focus();await page.keyboard.press('Enter');
   assert(await page.locator('[data-hint-content]').isVisible());
   assert(await correct.isChecked(),'selection survives opening Hint');
   const help=page.locator('[data-k-action="help"]');
   assert(await help.isHidden());
   await page.clock.fastForward(9000);assert(await help.isHidden());
   await correct.focus();await page.keyboard.press('Space');
   await page.clock.fastForward(1010);assert(await help.isVisible());
   await help.focus();await page.keyboard.press('Enter');
   assert(await page.locator('[data-help-content]').isVisible());
   assert(await correct.isChecked());
   await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
   assert(await page.locator('[data-learning-feedback="correct"]').isVisible());
   assert.match(await page.locator('.k-feedback').innerText(),/Why it works:/);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`width ${width} overflow`);
   assert(await page.getByRole('link',{name:'Reteach'}).isVisible());
  } finally {await page.close();}
 }
 console.log('Human challenge support passed: direct route, immediate Hint, timed Help, preserved selection, keyboard, checked praise, Reteach and phone layouts.');
} finally {await browser.close();server.close();}
