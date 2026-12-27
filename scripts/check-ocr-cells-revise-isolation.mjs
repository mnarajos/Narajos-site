import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try {
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{window.name='kstest';window.__ksNoSupportWait=true;});
 const saved={};
 for(const [slug,id,section,topic='a2'] of [['microscopy','micro','cells'],['eukaryotic','euk','cells'],['prokaryotic','prok','cells'],['membranes','membrane','module2'],['diffusion','diffusion','module2'],['active','active','module2'],['active-challenge','pass2','module2'],['osmosis','osmosis','module2'],['monomers','monopoly','module2','a1']]){
  await page.goto(`${base}/ocr-biology-a/${section}/${slug==='active-challenge'?'active':slug}/`);
  await page.locator(`[data-route="${slug==='active-challenge'?'challenge':slug==='osmosis'?'questions':'revise'}"]`).click();
  await page.waitForURL(url=>url.hash==='#lesson-'+topic+'-'+id&&url.searchParams.get('lesson')===slug);
  await page.waitForSelector('#qf',{timeout:45000});
  const q=await page.evaluate(()=>window.__k.cur().q);assert.equal(q.t,'mcq');
  await page.locator(`input[name="a"][value="${q.a}"]`).evaluate(input=>input.checked=true);
  await page.locator('#act').click();await page.locator('#act').click();
  saved[id]=await page.locator('#qf legend').innerText();
  await page.locator('a.exit').click();
  await page.waitForURL(url=>url.pathname===`/ocr-biology-a/${section}/${slug==='active-challenge'?'active':slug}/`);
 }
 const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-ocr-microscopy-revise-paused-v1')));
 assert(state['a2:micro']&&state['a2:euk']&&state['a2:prok']&&state['a2:membrane']&&state['a2:diffusion']&&state['a2:active']&&state['a2:pass2']&&state['a2:osmosis']&&state['a1:monopoly'],'All lesson states should be stored independently');
 await page.goto(base+'/ocr-biology-a/cells/microscopy/');await page.locator('[data-route="revise"]').click();await page.waitForSelector('#qf',{timeout:45000});
 assert.equal(await page.locator('#qf legend').innerText(),saved.micro);
 assert.deepEqual(errors,[]);console.log('The OCR cells, membrane, diffusion, active, passage, osmosis and monomers lessons retain separate paused questions.');
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
