import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import {readPracticeContent} from './independent-practice-content.mjs';
const {server,base}=await servePublic();
const browser=readPracticeContent(await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||undefined}));
const errors=[];
try {
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850}});page.on('pageerror',e=>errors.push(e.message));
  await page.clock.install();await page.goto(base+'/alevel/haemoglobin-evidence/');
  const pilot=page.locator('#haemo-pilot');
  await pilot.getByRole('heading',{name:'Read the curves'}).waitFor();assert.match(await pilot.innerText(),/Challenge · 1 of 7/);assert.equal(await pilot.getByRole('img',{name:/fetal haemoglobin F and adult haemoglobin A/}).count(),1);
  await pilot.getByRole('button',{name:'Hint',exact:true}).click();assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);await page.clock.fastForward(10001);await pilot.getByRole('button',{name:/Show answer/}).click();assert.match(await pilot.locator('.osm-hints').innerText(),/Fetal haemoglobin/);await pilot.locator('summary').filter({hasText:'Reteach'}).click();assert.match(await pilot.locator('.osm-teaching').innerText(),/further to the left/);await pilot.locator('summary').filter({hasText:'Reteach'}).click();
  await pilot.getByRole('radio',{name:/^Fetal haemoglobin/}).check();await pilot.getByRole('button',{name:'Check answer'}).click();assert.match(await pilot.locator('.osm-feedback').innerText(),/higher affinity/);
  await pilot.getByRole('link',{name:/Continue: Explain the S shape/}).click();await pilot.getByRole('heading',{name:'Explain the S shape'}).waitFor();await pilot.getByRole('radio',{name:/changes shape/}).check();await pilot.getByRole('button',{name:'Check answer'}).click();
  await pilot.getByRole('link',{name:/Continue: Oxygen unloaded/}).click();await pilot.getByRole('heading',{name:'Oxygen unloaded'}).waitFor();
  assert.deepEqual(await pilot.locator('table tbody tr').evaluateAll(rows=>rows.map(r=>Array.from(r.querySelectorAll('td'),x=>Number(x.textContent)))),[[99,97],[62,40],[35,18]]);
  await pilot.getByRole('textbox').fill('57');await pilot.getByRole('button',{name:'Check answer'}).click();assert.match(await pilot.locator('.osm-feedback').innerText(),/97 − 40 = 57/);
  await pilot.getByRole('link',{name:/Continue: Explain the advantage/}).click();await pilot.getByRole('heading',{name:'Explain the advantage'}).waitFor();await pilot.getByRole('textbox').fill('Fetal haemoglobin loads at the placenta.');await pilot.getByRole('button',{name:'Review answer'}).click();assert.match(await pilot.locator('.osm-criteria').innerText(),/partial-pressure gradient/);
  await pilot.getByRole('link',{name:/Continue: Volume of oxygen carried/}).click();await pilot.getByRole('heading',{name:'Volume of oxygen carried'}).waitFor();await pilot.getByRole('textbox').fill('19.5');await pilot.getByRole('button',{name:'Check answer'}).click();assert.match(await pilot.locator('.osm-feedback').innerText(),/19\.5 cm³/);
  await pilot.getByRole('link',{name:/Back: Explain the advantage/}).click();await pilot.getByRole('heading',{name:'Explain the advantage'}).waitFor();assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await page.screenshot({path:`/tmp/haemoglobin-challenge-${width}.png`,fullPage:true});
  await page.goto(base+'/alevel/independent-practice/haemoglobin-evidence/');
  assert.deepEqual(await page.locator('table tbody tr').evaluateAll(rows=>rows.map(r=>Array.from(r.querySelectorAll('td'),x=>Number(x.textContent)))),[[95,98],[68,80],[42,57],[11,8],[8,5],[5,2]]);
  await page.locator('summary[aria-label="Review answer 11"]').press('Enter');assert.match(await page.locator('details').filter({has:page.locator('summary[aria-label="Review answer 11"]')}).innerText(),/Water potential[\s\S]*not oxygen/);
  await page.getByRole('group').count();
  await page.locator('summary[aria-label="Review answer 3"]').press('Enter');assert.match(await page.locator('details').filter({has:page.locator('summary[aria-label="Review answer 3"]')}).innerText(),/106.*82/s);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  await page.close();
 }
 assert.deepEqual(errors,[]);console.log('Haemoglobin evidence: challenge progression, checked-answer return, independent data, keyboard disclosure and 320/1280 layouts passed.');
} finally {await browser.close();await new Promise(r=>server.close(r));}
