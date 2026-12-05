import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||undefined});
const errors=[];
try {
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850}});page.on('pageerror',e=>errors.push(e.message));
  await page.clock.install();await page.goto(base+'/alevel/haemoglobin-evidence/');
  const pilot=page.locator('#haemo-pilot');
  assert.match(await pilot.innerText(),/Compare affinity/);await pilot.getByRole('button',{name:'Hint',exact:true}).click();assert.equal(await pilot.getByRole('button',{name:/Help \(shows answer explanation\)/}).count(),0);await page.clock.fastForward(10001);await pilot.getByRole('button',{name:/Help \(shows answer explanation\)/}).click();assert.match(await pilot.locator('.osm-hints').innerText(),/B: 65%/);await pilot.locator('summary').filter({hasText:'Reteach'}).click();assert.match(await pilot.locator('.osm-teaching').innerText(),/equal volume of blood/);await pilot.locator('summary').filter({hasText:'Reteach'}).click();
  assert.deepEqual(await pilot.locator('table tbody tr').evaluateAll(rows=>rows.map(r=>Array.from(r.querySelectorAll('td'),x=>Number(x.textContent)))),[[96,99],[72,86],[60,80],[48,65]]);
  await pilot.getByRole('radio',{name:'B',exact:true}).check();await pilot.getByRole('button',{name:'Check answer'}).click();assert.match(await pilot.locator('.osm-feedback').innerText(),/65%.*48%/s);
  await pilot.getByRole('link',{name:/Continue: Compare unloading/}).click();await pilot.getByLabel(/percentage points/).fill('48');await pilot.getByRole('button',{name:'Check answer'}).click();assert.match(await pilot.locator('.osm-feedback').innerText(),/48 percentage points/);
  await pilot.getByRole('link',{name:/Continue: Change lung conditions/}).click();await pilot.getByRole('radio',{name:'A',exact:true}).check();await pilot.getByRole('button',{name:'Check answer'}).click();assert.match(await pilot.locator('.osm-feedback').innerText(),/24.*21/s);
  await pilot.getByRole('link',{name:/Continue: Lower lung oxygen further/}).click();await pilot.getByRole('radio',{name:'B',exact:true}).check();await pilot.getByRole('button',{name:'Check answer'}).click();assert.match(await pilot.locator('.osm-feedback').innerText(),/12.*15/s);await pilot.getByRole('link',{name:/Continue: Evaluate the claim/}).click();await pilot.getByLabel(/student claims/).fill('B loads more but retains more oxygen.');await pilot.getByRole('button',{name:'Review answer'}).click();assert.match(await pilot.locator('.osm-feedback').innerText(),/blood flow/);
  await pilot.getByRole('link',{name:/Back: Lower lung oxygen further/}).click();assert.match(await pilot.locator('.osm-feedback').innerText(),/12.*15/s);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await page.screenshot({path:`/tmp/haemoglobin-challenge-${width}.png`,fullPage:true});
  await page.goto(base+'/alevel/independent-practice/haemoglobin-evidence/');
  assert.deepEqual(await page.locator('table tbody tr').evaluateAll(rows=>rows.map(r=>Array.from(r.querySelectorAll('td'),x=>Number(x.textContent)))),[[95,98],[68,80],[42,57]]);
  await page.getByRole('group').count();
  await page.locator('summary[aria-label="Review answer 3"]').press('Enter');assert.match(await page.locator('details').filter({has:page.locator('summary[aria-label="Review answer 3"]')}).innerText(),/106.*82/s);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  await page.close();
 }
 assert.deepEqual(errors,[]);console.log('Haemoglobin evidence: challenge progression, checked-answer return, independent data, keyboard disclosure and 320/1280 layouts passed.');
} finally {await browser.close();await new Promise(r=>server.close(r));}
