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
 for(const [slug,id,section,topic='a2'] of [['microscopy','micro','cells'],['eukaryotic','euk','cells'],['prokaryotic','prok','cells'],['membranes','membrane','module2'],['diffusion','diffusion','module2'],['active','active','module2'],['active-challenge','pass2','module2'],['osmosis','osmosis','module2'],['monomers','monopoly','module2','a1'],['sugars','sugars','module2','a1'],['polysaccharides','polysac','module2','a1'],['lipids','lipids','module2','a1'],['nucleic','nucleic','module2','a1'],['atp','atp','module2','a1'],['tests','tests','module2','a1'],['mitosis','mitosis','module2','a2'],['mitindex','mitindex','module2','a2'],['meiosis','meiosis','module2','a4'],['meiosis-variation','meiosisvar','module2','a4'],['proteins','proteins','module2','a1'],['protein-challenge','pass1b','module2','a1'],['enzymes','enzymes','module2','a1'],['enzyme-passage','pass1','module2','a1'],['enzyme-factors','enzfactors','module2','a1'],['enzyme-inhibitors','enzfactors2','module2','a1'],['water','water','module2','a1'],['replication','replication','module2','a1'],['gene-code','code','module2','a4'],['gene-transcription','transcription','module2','a4'],['gene-translation','translation','module2','a4'],['stem-cells','stemcells','module2','a8'],['specialised-cells','specialised','module2','a8'],['cell-differentiation','differentiation','module2','a8'],['chromatography','chromat','module2','a5']]){
  await page.goto(`${base}/ocr-biology-a/${section}/${slug==='active-challenge'?'active':slug==='protein-challenge'?'proteins':slug==='enzyme-passage'?'enzymes':slug}/`);
  if(slug==='enzyme-passage')await page.goto(base+'/ocr-biology-a/cells/revise/?lesson=enzyme-passage#lesson-a1-pass1');
  else await page.locator(`[data-route="${(slug==='active-challenge'||slug==='protein-challenge')?'challenge':slug==='osmosis'?'questions':'revise'}"]`).click();
  await page.waitForURL(url=>url.hash==='#lesson-'+topic+'-'+id&&url.searchParams.get('lesson')===slug);
  await page.waitForSelector('#qf',{timeout:45000});
  const q=await page.evaluate(()=>window.__k.cur().q);
  if(q.t==='mcq')await page.locator(`input[name="a"][value="${q.a}"]`).evaluate(input=>input.checked=true);
  else if(q.t==='multi')for(const a of q.a)await page.locator(`input[name="a"][value="${a}"]`).evaluate(e=>e.checked=true);
  else if(q.t==='match')for(let j=0;j<q.pairs.length;j++)await page.locator('#m'+j).selectOption(String(j));
  else if(q.t==='build')for(let j=0;j<q.tiles.length;j++)await page.locator(`.tile[data-b=\"${j}\"]`).click();
  else if(q.t==='cloze'){const gaps=await page.evaluate(()=>window.__k.cur().gaps);for(let j=0;j<gaps.length;j++)await page.locator(`.gap[data-g=\"${j}\"]`).selectOption(gaps[j]);}
  else if(q.t==='two'){await page.locator(`input[name=\"a\"][value=\"${q.a}\"]`).evaluate(e=>e.checked=true);await page.locator('#act').click();await page.locator(`input[name=\"b\"][value=\"${q.a2}\"]`).evaluate(e=>e.checked=true);}
  else if(q.t==='pairs')for(let j=0;j<q.pairs.length;j++){await page.locator(`#pl [data-l=\"${j}\"]`).evaluate(e=>e.click());await page.locator(`#pr [data-r=\"${j}\"]`).evaluate(e=>e.click());}
  else if(q.t==='pick')for(let j=0;j<q.asks.length;j++){await page.locator(`.tok[data-w=\"${q.asks[j][1].toLowerCase()}\"]`).first().evaluate(e=>e.click());if(j<q.asks.length-1)await page.locator('#act').click();}
  else if(q.t==='short')await page.locator('#sa').fill('Answer for self review.');
  else if(q.t==='sort')for(let j=0;j<q.items.length;j++)await page.locator(`input[name=\"s${j}\"][value=\"${q.items[j][1]}\"]`).evaluate(e=>e.checked=true);
  else if(q.t==='tick')for(let j=0;j<q.rows.length;j++)for(const x of q.rows[j][1])await page.locator(`input[name=\"t${j}\"][value=\"${x}\"]`).evaluate(e=>e.checked=true);
  else if(q.t==='num')await page.locator('#numin').fill(String(q.a));
  else if(q.t==='table'||q.t==='flow'){const gaps=await page.evaluate(()=>window.__k.cur().gaps);for(let j=0;j<gaps.length;j++){const input=page.locator(`.fgap[data-g="${j}"]`);if(await input.evaluate(e=>e.tagName)==='SELECT')await input.selectOption(gaps[j]);else await input.fill(String(gaps[j]));}}
  else if(q.t==='order')await page.evaluate(()=>window.__k.sort());
  else if(q.t==='tap'&&q.mode==='spot')await page.locator(`#qf .tgt[data-k="${q.a}"]`).evaluate(e=>e.click());
  else if(q.t==='tap')for(let j=0;j<q.labels.length;j++){await page.locator(`#qf .chip[data-l="${j}"]`).evaluate(e=>e.click());await page.locator(`#qf .tgt[data-k="${j}"]`).evaluate(e=>e.click());}
  else throw Error(`Unexpected first question for ${slug}: ${q.t}`);
  await page.locator('#act').click();if(q.t==='short')await page.locator('#act').click();await page.locator('#act').click();
  saved[id]=await page.locator('#qf legend').innerText();
  await page.locator('a.exit').click();
  await page.waitForURL(url=>url.pathname===`/ocr-biology-a/${section}/${slug==='active-challenge'?'active':slug==='protein-challenge'?'proteins':slug==='enzyme-passage'?'enzymes':slug}/`);
 }
 const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-ocr-microscopy-revise-paused-v1')));
 assert(state['a2:micro']&&state['a2:euk']&&state['a2:prok']&&state['a2:membrane']&&state['a2:diffusion']&&state['a2:active']&&state['a2:pass2']&&state['a2:osmosis']&&state['a1:monopoly']&&state['a1:sugars']&&state['a1:polysac']&&state['a1:lipids']&&state['a1:nucleic']&&state['a1:atp']&&state['a1:tests']&&state['a2:mitosis']&&state['a2:mitindex']&&state['a4:meiosis']&&state['a4:meiosisvar']&&state['a1:proteins']&&state['a1:pass1b']&&state['a1:enzymes']&&state['a1:pass1']&&state['a1:enzfactors']&&state['a1:enzfactors2']&&state['a1:water']&&state['a1:replication']&&state['a4:code']&&state['a4:transcription']&&state['a4:translation']&&state['a8:stemcells']&&state['a8:specialised']&&state['a8:differentiation']&&state['a5:chromat'],'All lesson states should be stored independently');
 await page.goto(base+'/ocr-biology-a/cells/microscopy/');await page.locator('[data-route="revise"]').click();await page.waitForSelector('#qf',{timeout:45000});
 assert.equal(await page.locator('#qf legend').innerText(),saved.micro);
 assert.deepEqual(errors,[]);console.log('The OCR cells, membrane, diffusion, active, passage, osmosis and biological molecule lessons retain separate paused questions.');
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
