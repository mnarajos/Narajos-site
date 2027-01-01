import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try {
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  const page=await browser.newPage({viewport:{width:320,height:850}});
  await page.goto(base+'/',{waitUntil:'domcontentloaded'});
  await page.setContent('<h1 id="heading">Practice</h1><div id="host"></div>');
  for(const path of ['public/assets/science-answer.js','public/assets/option-order.js','public/alevel/learning-pilot.js']) await page.addScriptTag({path});
  await page.evaluate(()=>{
    const tasks={length:{route:'learn',title:'Length',kind:'number',intro:'',prompt:'Calculate length in µm',unitLabel:'µm',answer:1000,tolerance:0,correct:'Correct',retry:'Try again',model:'1000',hints:[],next:'mag'},mag:{route:'learn',title:'Magnification',kind:'number',intro:'',prompt:'Calculate the magnification',unitLabel:'times',answer:400,tolerance:0,correct:'Correct',retry:'Try again',model:'400',hints:[],next:null}};
    window.testPilot=window.NarajosLearningPilot.create({practicalId:'pilot-unit-check',pageHeadingId:'heading',topicHref:'/',storagePrefix:'test.pilot.units.',tasks,previousTask:{mag:'length'},routeInfo:{learn:{title:'Learn',description:'Practice',first:'length'}}});
    window.testPilot.mount(document.querySelector('#host'),{route:'learn',task:'length'});
  });
  const host=page.locator('#host');
  assert.match(await host.innerText(),/Type the number\. The unit is given/);
  await host.locator('#osmosis-answer').fill('1 mm');await host.getByRole('button',{name:'Check answer'}).click();
  assert.match(await host.locator('.osm-feedback').innerText(),/unit given is µm/i);
  await host.locator('#osmosis-answer').fill('1000');await host.getByRole('button',{name:'Check answer'}).click();
  assert.equal(await host.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
  // After a right answer the next task sits straight under the result, and nothing invites the student back.
  assert.equal(await host.locator('.osm-feedback + .osm-next > .osm-next-link.osm-primary').count(),1);
  assert.equal(await host.getByRole('button',{name:'Try again'}).count(),0);
  assert.equal(await host.locator('.osm-primary').count(),1);
  await page.evaluate(()=>window.testPilot.mount(document.querySelector('#host'),{route:'learn',task:'mag'}));
  assert.match(await host.innerText(),/Magnification has no units\. Type the number/);
  assert.equal(await host.locator('#osm-answer-unit').count(),0);
  assert.equal(await host.locator('#osm-answer-notation').innerText(),'times (×)');
  await host.locator('#osmosis-answer').fill('400 mm');await host.getByRole('button',{name:'Check answer'}).click();
  assert.match(await host.locator('.osm-feedback').innerText(),/magnification has no units/i);
  await host.locator('#osmosis-answer').fill('×400');await host.getByRole('button',{name:'Check answer'}).click();
  assert.equal(await host.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
  console.log('Pilot unit guidance and mismatch feedback passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
