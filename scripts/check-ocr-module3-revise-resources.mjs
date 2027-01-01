import assert from 'node:assert/strict';import{chromium}from'playwright';import{servePublic}from'./browser-test-site.mjs';
const{server,base}=await servePublic();let browser;
try{browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});const page=await browser.newPage();await page.addInitScript(()=>{window.name='kstest';window.__ksNoSupportWait=true;window.__ksNoResume=true;});
 for(const [lesson,topic,id] of [['haemo','a3','haemo'],['bohr','a3','bohr'],['cardiac-coordination','a6','heartrate'],['carbon-dioxide-transport','a3','carbon-dioxide-transport'],['xylem','a3','xylem'],['phloem','a3','phloem'],['leafgas','a3','leafgas']]){
  const errors=[];const onResponse=r=>{if(r.url().startsWith(base+'/')&&r.status()>=400)errors.push(`${r.status()} ${r.url()}`)};const onError=e=>errors.push(e.message);page.on('response',onResponse);page.on('pageerror',onError);
  await page.goto(`${base}/ocr-biology-a/module3/${lesson}/revise/?lesson=${id}#lesson-${topic}-${id}`);
  await page.waitForFunction(([t,k])=>{try{return parseInt(window.__k.qs(t,k),10)>0}catch{return false}},[topic,id],{timeout:45000});
  await page.waitForTimeout(500);assert.deepEqual(errors,[],`${lesson} has missing local resources`);page.off('response',onResponse);page.off('pageerror',onError);
 }
 await page.close();console.log('Seven OCR revision pages load their question banks without missing local resources.');
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
