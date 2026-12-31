import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try {
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  for(const width of [320,1280]) {
    const page=await browser.newPage({viewport:{width,height:850}});
    await page.route(/^https:\/\/fonts\./,route=>route.abort());
    await page.goto(base+'/alevel/#catchup-a2-micro',{waitUntil:'domcontentloaded',timeout:60000});
    const home=page.locator('.al-take-home').first();await home.waitFor({timeout:45000});
    const equation=home.locator('li').first();assert.equal(await equation.locator('br').count(),2,'each magnification equation has its own line');
    const equationText=await equation.innerText();assert.match(equationText,/magnification\s*=/i);assert.match(equationText,/actual size\s*=/i);assert.match(equationText,/image size\s*=/i);assert.doesNotMatch(equationText,/A\s*=\s*I/);
    assert.match(await home.locator('li').nth(1).innerText(),/same unit/i);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    await page.getByRole('button',{name:'Start step by step'}).click({timeout:45000});
    const step=page.locator('.al-step').first();
    assert.equal(await step.isVisible(),false,'empty introduction is not rendered');
    const check=page.locator('.al-step-check-host');
    assert.match(await check.innerText(),/Type the number\. The unit is given\./);
    await check.locator('input[name=number]').fill('1 mm');
    await check.getByRole('button',{name:'Check',exact:true}).click();
    assert.match(await check.locator('[role=status]').innerText(),/unit given is µm/i);
    await check.locator('input[name=number]').fill('1000');
    await check.getByRole('button',{name:'Check',exact:true}).click();
    assert.match(await check.locator('[role=status]').innerText(),/well done|correct/i);
    await page.getByRole('button',{name:'Next step'}).click();
    assert.doesNotMatch(await page.locator('main').innerText(),/magnification triangle|cover.*triangle/i);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    await page.close();console.log(`Microscopy units and empty step passed at ${width}px.`);
  }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
