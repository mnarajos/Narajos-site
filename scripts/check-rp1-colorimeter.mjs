import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
try {
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/alevel/enzyme-rate/colorimeter/#step-3');assert.match(await page.locator('#prog').innerText(),/Step 3 of 10/);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.goto(base+'/alevel/enzyme-rate/colorimeter/#step-1');
  await page.screenshot({path:`/tmp/rp1-colorimeter-opening-${width}.png`,fullPage:true});
  await page.locator('[data-hint="s1"]').click();assert.equal(await page.locator('[data-reveal="s1"]').count(),0);
  await page.evaluate(()=>{let x=window.__col;x.ST().help.s1.at-=10001;});await page.reload();await page.locator('[data-reveal="s1"]').click();assert.match(await page.locator('#task').innerText(),/Answer and explanation/);
  for(let i=0;i<10;i++){
   let st=await page.evaluate(()=>{let x=window.__col,s=x.STEPS[x.ST().step];return {type:s.type,id:s.id,wt:x.WT,v:x.V};});
   if(st.type==='zero'){
    await page.locator('[data-col="milk"]').click();await page.locator('[data-col="zero"]').click();assert.match(await page.locator('#task').innerText(),/blank/);
    await page.locator('[data-col="blank"]').click();await page.locator('[data-col="zero"]').click();await page.locator('[data-col="milk"]').click();
   }
   if(st.type==='mcq'||st.type==='zero'){
    await page.locator('#task input[type=radio][value="1"]').check();await page.locator('#check').click();assert.match(await page.locator('#task').innerText(),/Not yet/);
    await page.locator('#task input[type=radio][value="0"]').check();
   }else if(st.type==='grad'){
    await page.locator('[data-k=dA]').fill('1');await page.locator('[data-k=dt]').fill('60');await page.locator('[data-k=g]').fill('-0.0167');await page.locator('#check').click();assert.match(await page.locator('#task').innerText(),/Not yet/);await page.locator('[data-k=dA]').fill('-1');
   }else if(st.type==='endp'){
    await page.locator('[data-k=r]').fill(String(1/st.wt));await page.locator('[data-k=av]').fill(String(-1.15/st.wt));await page.locator('#check').click();assert.match(await page.locator('#task').innerText(),/Not yet/);await page.locator('[data-k=av]').fill(String(1.15/st.wt));
   }else if(st.type==='apply'){
    await page.locator('[data-k=ya]').fill(String(st.v.ty));await page.locator('[data-k=ga]').fill(String(st.v.slope));
   }
   await page.locator('#check').click();assert.match(await page.locator('#task').innerText(),/Correct|Well done|Nicely done|That’s right|Spot on|Academic weapon|Nailed it|Lovely stuff|That’s the one/g);
   if(st.type==='mcq'||st.type==='zero'){
    const selected=await page.locator('#task input:checked').inputValue();
    const label=await page.locator('#task input:checked').locator('..').innerText();
    await page.reload();
    assert.equal(await page.locator('#task input:checked').inputValue(),selected);
    assert.equal(await page.locator('#task input:checked').locator('..').innerText(),label);
   }
   if(i===4){await page.reload();assert.match(await page.locator('#task').innerText(),/Correct|Well done|Nicely done|That’s right|Spot on|Academic weapon|Nailed it|Lovely stuff|That’s the one/g);}
   await page.locator('#next').click();
  }
  assert.match(await page.locator('#task').innerText(),/Done/);assert.deepEqual(errors,[]);
  await page.screenshot({path:`/tmp/rp1-colorimeter-${width}.png`,fullPage:true});await page.close();
 }
 for(const seed of [0,1,2]){
  const page=await browser.newPage();await page.addInitScript(seed=>{localStorage.setItem('nj-rp1-v1','core progress');localStorage.setItem('nj-rp1-colorimeter-v1',JSON.stringify({step:8,done:{},ans:{},tries:{},help:{},seed}));},seed);
  await page.goto(base+'/alevel/enzyme-rate/colorimeter/#step-9');const v=await page.evaluate(()=>window.__col.V);await page.locator('[data-k=ya]').fill(String(v.ty));await page.locator('[data-k=ga]').fill(String(v.slope));await page.locator('#check').click();assert.match(await page.locator('#task').innerText(),/Correct|Well done|Nicely done|That’s right|Spot on|Academic weapon|Nailed it|Lovely stuff|That’s the one/g);assert.equal(await page.evaluate(()=>localStorage.getItem('nj-rp1-v1')),'core progress');await page.close();
 }
 console.log('RP1 colorimeter: all ten tasks, wrong and correct feedback, direct entry, help timing, persistence and layouts passed.');
}finally{await browser.close();await new Promise(r=>server.close(r));}
