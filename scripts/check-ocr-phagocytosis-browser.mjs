import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const width of [390,1280]){
  const p=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(base+'/ocr-biology-a/module4/phagocytosis/');
  assert.equal(await p.getAttribute('meta[name="robots"]','content'),'noindex, nofollow');
  assert.doesNotMatch(await p.locator('main').innerText(),/In development/);
  assert.equal(await p.getByRole('link',{name:'Watch the phagocytosis video'}).getAttribute('href'),'https://www.youtube.com/watch?v=GTbqp5La8ls');
  await p.locator('#lesson').waitFor();
  assert.match(await p.locator('#lesson').innerText(),/lysosome|antigen/i);
  await p.addScriptTag({content:axe.source});
  assert.deepEqual(await p.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);
  await p.getByRole('button',{name:'Challenge',exact:true}).click();
  await p.locator('.osm-task').waitFor();assert.deepEqual(await p.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);assert.match(await p.locator('.osm-task').innerText(),/antigen/i);
  await p.goto(base+'/ocr-biology-a/module4/phagocytosis/');
  await p.getByRole('button',{name:'Revise',exact:true}).click();
  await p.waitForURL(url=>url.searchParams.get('lesson')==='phagocytosis'&&url.hash==='#lesson-a2-phago');
  await p.waitForSelector('#qf',{timeout:45000});await p.addScriptTag({content:axe.source});assert.deepEqual(await p.evaluate(async()=>(await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);
  assert.equal(await p.locator('#ocr-back').getAttribute('href'),'/ocr-biology-a/module4/phagocytosis/');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  assert.deepEqual(errors,[]);await p.close();console.log(`OCR phagocytosis Learn, Challenge and Revise entry passed at ${width}px.`);
 }
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
