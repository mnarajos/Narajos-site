import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
try {
 for (const width of [320,1280]) {
  const page=await browser.newPage({viewport:{width,height:850}});
  const errors=[]; page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base+'/science-catch-up/?year=7');
  await page.getByText('What’s the best way to set up a science experiment?',{exact:true}).first().waitFor();
  await page.getByText('What do cells look like?',{exact:true}).first().waitFor();
  await page.getByText('Why doesn’t ice get warmer while it’s melting?',{exact:true}).first().waitFor();
  await page.goto(base+'/science-catch-up/?year=8');
  for (const text of ['How does the protein in your lunch end up building the muscles in your body?','How can we predict how elements will react?','Why is a blocked bicycle pump harder to push?']) await page.getByText(text,{exact:true}).first().waitFor();
  await page.goto(base+'/ks3/lesson/?topic=states-of-matter&guided=1');
  assert.match(await page.locator('main').innerText(),/constant pressure[\s\S]*melting point[\s\S]*attractions between water particles/);
  await page.goto(base+'/ks3/lesson/?topic=health-and-lifestyle&guided=1');
  assert.match(await page.locator('main').innerText(),/Digestion breaks large food molecules[\s\S]*small intestine[\s\S]*blood/);
  await page.goto(base+'/ks3/lesson/?topic=respiration&guided=1');
  assert.match(await page.locator('main').innerText(),/germinating seed needs energy for growth[\s\S]*before leaves develop/);
  await page.goto(base+'/ks3/particles/?guided=1');
  assert.match(await page.locator('main').innerText(),/bicycle pump[\s\S]*traps air[\s\S]*particles[\s\S]*collid/i);
  await page.goto(base+'/ks3/cells/?guided=1');
  assert.match(await page.locator('main').innerText(),/What do cells look like\?/);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`overflow at ${width}`);
  assert.deepEqual(errors,[]);
  await page.close();
 }
 console.log('KS3 opening enquiries, supporting explanations, direct routes and responsive layout passed.');
} finally { await browser.close();server.close(); }
