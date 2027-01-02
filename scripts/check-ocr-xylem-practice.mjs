import assert from 'node:assert/strict';import {chromium} from 'playwright';import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});for(const width of [390,1280]){
 const page=await browser.newPage({viewport:{width,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
 for(const set of ['A','B','C']){await page.goto(`${base}/ocr-biology-a/module3/xylem/practice/?set=${set}`);const v=await page.evaluate(s=>window.NARAJOS_IP.derive(s),set);
  assert(Math.abs(Number(v.vStillRaw)-3.142*.5*.5*Number(v.dStill))<.001);assert(Math.abs(Number(v.vFanRaw)-3.142*.5*.5*Number(v.dFan))<.001);assert.equal(Number(v.rate),Number((Number(v.vFanRaw)/5).toPrecision(3)));
  assert.equal(Number(await page.locator('[data-ip-v="dStill"]').first().textContent()),Number(v.dStill));assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 }
 await page.getByRole('button',{name:"I've written my answers"}).first().click();assert((await page.locator('body').innerText()).includes('xylem'));assert.deepEqual(errors,[]);await page.close();console.log(`Xylem independent practice A–C passed at ${width}px.`);
}}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
