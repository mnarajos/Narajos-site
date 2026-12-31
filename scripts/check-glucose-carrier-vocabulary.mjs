import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {existsSync} from 'node:fs';
import {servePublic} from './browser-test-site.mjs';
const s=await servePublic();const b=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try{for(const width of [320,1280]){
 const p=await b.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
 await p.goto(s.base+'/alevel/#catchup-a6-glucose');
 const term=p.locator('button[data-vocabulary-term="glucose-carrier"]').first();await term.press('Enter');
 const panel=p.locator('dialog.vocabulary-panel[open]');await panel.waitFor();
 assert.match(await panel.innerText(),/AQA accepts ‘glucose carrier’ or ‘glucose channel’/);
 assert.match(await panel.innerText(),/insulin-stimulated glucose uptake/);
 assert.doesNotMatch(await panel.innerText(),/05\.3/,'Paper references are kept out of pupil-facing guidance');
 assert(await p.evaluate(()=>window.ALevelVocabularyData.find(e=>e.id==="glucose-carrier").sources.includes("https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-74022-W-MS-JUN19.PDF")));
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await p.screenshot({path:`/tmp/glucose-carrier-wording-${width}.png`});
 await p.keyboard.press('Escape');await panel.waitFor({state:'hidden'});
 assert(await term.evaluate(el=>el===document.activeElement),'Escape restores focus to the term');
 assert.equal(new URL(p.url()).hash,'#catchup-a6-glucose');
 await p.locator('.kc-visual').filter({hasText:'How insulin increases glucose uptake'}).screenshot({path:`/tmp/glucose-carrier-figure-${width}.png`});
 await p.close();
}console.log('Glucose carrier wording note: keyboard, source, focus return and 320/1280px passed.');}finally{await b.close();s.server.close();}
