import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
try {
  for(const width of [320,1280]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    await page.goto(base+'/alevel/antimicrobial-agar/');
    const section=await page.evaluate(()=>window.__rp6.SECTIONS.findIndex(s=>s.id==='dil'));
    await page.locator('[data-area="explore"]').click();await page.locator(`[data-sec="${section}"]`).click();
    await page.locator('[data-wact="dmake"]').click();await page.locator('#task-s1 [data-act="adv"]').click();
    await page.locator('#task-s2 input[value="0"]').check();await page.locator('#task-s2 [data-act="check"]').click();await page.locator('#task-s2 [data-act="adv"]').click();
    await page.locator('[data-tube="6"]').click();await page.locator('[data-wact="dinc"]').click();
    await page.reload();await page.waitForFunction(()=>window.__rp6.wst().wd.t>=48,null,{timeout:15000});
    await page.locator('#task-s3 [data-act="adv"]').click();await page.locator('#task-s4 input[value="0"]').check();await page.locator('#task-s4 [data-act="check"]').click();await page.locator('#task-s4 [data-act="adv"]').click();
    const task=page.locator('#task-s5'),plate=await page.evaluate(()=>window.__rp6.wst().wd.plate),count=plate.n;
    assert(count>=20&&count<=100);const colonies=page.locator('#wdsvg [data-col]');assert.equal(await colonies.count(),count);
    for(let i=0;i<3;i++)await colonies.nth(i).click({force:true});
    await task.locator('input[type="text"]').fill('1');await page.reload();
    const retained=async()=>{assert.equal(await page.evaluate(()=>window.__rp6.wst().wd.plate.seed),plate.seed);assert.equal(await page.evaluate(()=>window.__rp6.wst().wd.marks.length),3);assert.equal(await page.locator('#wdsvg [data-col]').count(),count);assert.equal(await task.locator('input[type="text"]').inputValue(),'1');};
    await retained();await page.getByRole('link',{name:'Back to the practical'}).click();await page.waitForURL('**/alevel/#practical-6');await page.goBack();await retained();
    await page.locator('[data-wact="dclear"]').click();await page.reload();assert.equal(await page.evaluate(()=>window.__rp6.wst().wd.marks.length),0);assert.equal(await page.locator('#wdsvg [data-col]').count(),count);
    await task.locator('input[type="text"]').fill(String(count));await task.locator('[data-act="num"]').click();assert.match(await task.innerText(),/Correct/);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await page.close();
  }
  console.log('RP6 generated colony plate, marks and draft survive reload and teaching return at 320 and 1280 px.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
