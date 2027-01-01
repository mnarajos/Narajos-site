import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try {
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  for(const width of [390,1280]) for(const [concept,route] of [['polysac','polysaccharides'],['enzymes','enzymes']]) {
    const page=await browser.newPage({viewport:{width,height:844}}),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const root=`${base}/ocr-biology-a/module2/${route}/polymer/`;
    await page.goto(root);
    const tasks=await page.evaluate(concept=>window.OcrPolymerEvidence.lessons[concept].tasks,concept);
    const challenge=Object.entries(tasks).filter(([,task])=>task.route==='challenge');
    assert.equal(challenge.length,8);
    for(const [id,task] of challenge){
      assert(task.teaching?.includes('<li>'),id+' has targeted teaching');
      await page.goto(root+`#polymer-${concept}?route=challenge&task=${id}`);
      await page.waitForFunction(title=>document.querySelector('#osm-task-heading')?.textContent===title,task.title);
      const reteach=page.getByRole('button',{name:'Reteach',exact:true});
      await reteach.click();
      const expected=await page.evaluate(html=>{const d=document.createElement('div');d.innerHTML=html;return d.textContent;},task.teaching);
      assert.equal(await page.locator('#osm-teaching').textContent(),expected,id+' teaching');
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
      await reteach.click();
    }
    assert.deepEqual(errors,[]);await page.close();
    console.log(`${concept}: all eight targeted Reteach controls passed at ${width}px.`);
  }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
