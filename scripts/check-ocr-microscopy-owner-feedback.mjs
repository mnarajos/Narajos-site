import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try {
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  for(const width of [320,1280]) {
    const page=await browser.newPage({viewport:{width,height:850}}),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route(/^https:\/\/fonts\./,route=>route.abort());
    const root=base+'/ocr-biology-a/cells/microscopy/';
    await page.goto(root,{waitUntil:'domcontentloaded'});
    const summary=page.locator('.ocr-catchup summary').first();await summary.click();
    const lines=page.locator('#take-home > li').first().locator('p');await lines.first().waitFor({timeout:45000});
    assert.equal(await lines.count(),4,'same-unit sentence and three separate equation paragraphs');
    assert.match(await lines.nth(0).innerText(),/same unit/i);
    for(const [i,label] of [[1,/magnification\s*=/i],[2,/actual size\s*=/i],[3,/image size\s*=/i]])assert.match(await lines.nth(i).innerText(),label);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await summary.click();
    await page.getByRole('button',{name:'Start step by step'}).click({timeout:45000});
    assert.equal(await page.locator('#lesson .al-step').first().isVisible(),false);
    const check=page.locator('#lesson .al-step-check-host');
    assert.match(await check.innerText(),/Type the number\. The unit is given/);
    await check.locator('input[name=number]').fill('1 mm');await check.getByRole('button',{name:'Check',exact:true}).click();
    assert.match(await check.locator('[role=status]').innerText(),/unit given is µm/i);
    await check.locator('input[name=number]').fill('1000');await check.getByRole('button',{name:'Check',exact:true}).click();
    assert.match(await check.locator('[role=status]').innerText(),/well done|correct/i);
    await page.goto(root+'#ocr-cell-challenge?route=challenge&task=magnification',{waitUntil:'domcontentloaded'});
    const challenge=page.locator('#lesson .osm-task');await challenge.waitFor();
    assert.match(await challenge.innerText(),/Magnification has no units\. Type the number/);
    assert.equal(await challenge.locator('#osm-answer-unit').count(),0);
    assert.equal(await challenge.locator('#osm-answer-notation').innerText(),'times (×)');
    await challenge.locator('#osmosis-answer').fill('400 mm');await challenge.getByRole('button',{name:'Check answer'}).click();
    assert.match(await challenge.locator('.osm-feedback').innerText(),/magnification has no units/i);
    assert.doesNotMatch(await page.locator('main').innerText(),/magnification triangle|cover.*triangle|H420\/02/i);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    assert.deepEqual(errors,[]);await page.close();console.log(`OCR microscopy units and feedback passed at ${width}px.`);
  }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
