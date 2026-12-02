import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
try {
 for(const [name,key] of [['enzyme-rate','nj-rp1-v1'],['root-tip-mitosis','kst-rp2-v1']]) {
  for(const width of [320,1280]){
   const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(`${base}/alevel/${name}/`);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`${name} ${width} overflow`);
   assert.match(await page.locator('main').innerText(),/simulated/i);
   await page.getByRole('button',{name:'Next',exact:true}).first().click();
   assert.match(await page.locator('#tasks').innerText(),/Task 2 of/);
   await page.reload(); assert.match(await page.locator('#tasks').innerText(),/Task 2 of/);
   assert.ok(await page.evaluate(k=>localStorage.getItem(k),key));
   if(name==='enzyme-rate'){
    await page.locator('#task-c2 input[value="1"]').check();await page.locator('#task-c2 button[data-act=check]').click();
    assert.match(await page.locator('#task-c2').innerText(),/Not quite/);
    await page.getByRole('button',{name:'Try this one again'}).click();
    await page.locator('#task-c2 input[value="0"]').check();await page.locator('#task-c2 button[data-act=check]').click();
    assert.match(await page.locator('#task-c2').innerText(),/Correct|Well done|Excellent|Great/);
   }
   assert.deepEqual(errors,[]);await page.close();
  }
 }
 const dataPage=await browser.newPage({viewport:{width:1280,height:900}});
 await dataPage.goto(`${base}/alevel/enzyme-rate/`);
 await dataPage.evaluate(()=>{const x=window.__rp1; x.runs().push({id:100,s:{ev:'all15'},d:{rows:[20,30,40,50,60].map((T,i)=>({T,times:i===4?[null,120,180]:[100,120,140],eye:[false,false,false]}))}}); x.setPanel('data');});
 assert.match(await dataPage.locator('#p-data').innerText(),/only tubes that cleared/);
 for(const T of [20,30,40,50,60]){const m=T===60?150:120;await dataPage.locator(`[data-cell="${T}m"]`).fill(String(m));await dataPage.locator(`[data-cell="${T}r"]`).fill(String(1/m));}
 await dataPage.locator('#dcheck').click();assert.match(await dataPage.locator('#p-data').innerText(),/All rows correct/);
 await dataPage.reload();await dataPage.evaluate(()=>window.__rp1.setPanel('data'));assert.match(await dataPage.locator('#p-data').innerText(),/All rows correct/);
 await dataPage.evaluate(()=>{const x=window.__rp1;x.runs().push({id:101,s:{ev:'all15'},d:{rows:[20,30,40,50,60].map(T=>({T,times:[40,50,60],eye:[false,false,false]}))}});x.setPanel('lab');x.setPanel('data');});
 assert.equal(await dataPage.locator('[data-cell="20m"]').inputValue(),'');
 await dataPage.close();
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 await page.goto(`${base}/alevel/root-tip-mitosis/`);await page.getByRole('button',{name:'Next',exact:true}).first().click();
 await page.getByLabel('Fast').click();await page.getByRole('button',{name:'All steps'}).click();
 await page.waitForFunction(()=>window.__rp2.runs.length===1,null,{timeout:25000});
 assert.match(await page.locator('#tasks').innerText(),/Slide 1 is on the microscope stage/);
 await page.reload();assert.equal(await page.evaluate(()=>window.__rp2.runs.length),1);
 await page.getByRole('button',{name:'Next',exact:true}).first().click();
 assert.match(await page.locator('#tasks').innerText(),/Why the acid/);
 for(const title of ['Why the acid','The stain']){
  assert.match(await page.locator('#tasks').innerText(),new RegExp(title));
  await page.locator('#tasks input[value="0"]').check();await page.locator('#tasks button[data-act="check"]').click();
  assert.match(await page.locator('#tasks').innerText(),/Correct|Well done|Excellent|Great/);
  await page.getByRole('button',{name:'Next',exact:true}).first().click();
 }
 assert.match(await page.locator('#tasks').innerText(),/Find a suitable field/);
 for(let i=0;i<15 && !(await page.locator('#mstat').innerText()).includes('In focus');i++) await page.getByRole('button',{name:'Coarse focus down'}).click();
 assert.match(await page.locator('#mstat').innerText(),/In focus/);
 await page.locator('#mobj input[value="40"]').check();
 const field=await page.evaluate(()=>window.__rp2.findField(1));assert.ok(field);
 await page.evaluate(({x,y})=>window.__rp2.moveTo(x,y),field);await page.waitForTimeout(300);
 for(let i=0;i<80 && !(await page.locator('#mstat').innerText()).includes('In focus');i++) await page.getByRole('button',{name:'Fine focus up'}).click();
 if(!(await page.locator('#mstat').innerText()).includes('In focus')) for(let i=0;i<160 && !(await page.locator('#mstat').innerText()).includes('In focus');i++) await page.getByRole('button',{name:'Fine focus down'}).click();
 assert.match(await page.locator('#mstat').innerText(),/In focus/);
 await page.getByRole('button',{name:'Check my field'}).click();
 assert.match(await page.locator('#tasks').innerText(),/good field|suitable field/i);
 await page.getByRole('button',{name:'Next',exact:true}).first().click();
 assert.match(await page.locator('#tasks').innerText(),/Identify five cells/);
 for(let i=0;i<5;i++){
  await page.waitForTimeout(800);
  const cell=await page.evaluate(()=>{const x=window.__rp2,m=x.MS,id=m.guide[m.gi],c=x.slideOf(x.runs.find(r=>r.id===m.rid)).cells[id];return {pos:x.cellXY(id),stage:c.acc[0]};});
  await page.mouse.click(...cell.pos);await page.locator(`#mtools [data-cat="${cell.stage}"]`).click();
  assert.match(await page.locator('#mnote').innerText(),/✓/);
  await page.locator('#mtools [data-mt="gnext"]').click();
 }
 assert.match(await page.locator('#tasks').innerText(),/5 of 5 right first time/);



 await page.getByRole('button',{name:'Apply',exact:true}).click();
 assert.match(await page.locator('#tasks').innerText(),/Unfamiliar cells/);
 await page.locator('#tasks label').filter({hasText:'Cell C'}).locator('input').check();
 await page.locator('#tasks button[data-act="check"]').click();
 assert.match(await page.locator('#tasks').innerText(),/Correct|Well done|Excellent|Great/);
 await page.reload();assert.match(await page.locator('#tasks').innerText(),/Unfamiliar cells/);
 await page.close();
 console.log('RP1 and RP2: direct entry, initial feedback, narrow/desktop overflow, task restore and RP2 slide creation/restore passed.');
} finally {await browser.close();await new Promise(r=>server.close(r));}
