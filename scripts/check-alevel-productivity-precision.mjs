import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';
const source=alevelSource();
function section(id,next){return source.slice(source.indexOf(`{id:"${id}"`),source.indexOf(`{id:"${next}"`));}
function qs(s){return s.split('\n').map(x=>x.trim()).filter(x=>x.startsWith('{"t":')).map(x=>JSON.parse(x.replace(/,$/,'')));}
const biomass=qs(section('biomass','productivity')), productivity=qs(section('productivity','farming')), farming=qs(section('farming','nitrogen'));
const by=(list,part)=>{const m=list.filter(x=>x.q?.includes(part));assert.equal(m.length,1,part);return m[0]};
assert.match(by(biomass,'Why is the dry mass of a plant a better measure').why,/mineral matter/i);
const multi=by(productivity,'three are reasons');assert.deepEqual(multi.a,[0,1,2]);assert.doesNotMatch(multi.why,/most energy/i);
const pick=by(productivity,'Tap the word that is wrong');assert.equal(pick.asks[0][1],'excretion');assert.match(pick.why,/decomposers/i);
const sort=by(farming,'Sort each practice');assert.equal(sort.items.length,4);
const calves=by(farming,'Calves are suitably warm');assert.equal(calves.a,0);assert.match(calves.q,/food intake and other losses are comparable/i);assert.match(calves.why,/can reduce/i);
assert.match(by(farming,'removing weeds').fb[2],/does not establish/i);
const roaming=by(farming,'cattle roaming a large field');assert.equal(roaming.a,0);assert.equal(roaming.a2,0);assert.match(roaming.opts2[0],/intake and other losses/i);assert.match(roaming.why,/does not establish/i);assert.match(by(farming,'removing weeds').q,/How can/i);
const {server,base}=await servePublic();const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try{for(const width of [320,1280]){const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,r=>r.abort());await page.goto(`${base}/alevel/`);await page.evaluate(()=>{localStorage.clear();sessionStorage.clear()});await findQuestion(page,`${base}/alevel/#lesson-a5-farming`,page.locator('#qf legend').filter({hasText:calves.q}));const input=page.locator('#qf').getByText(calves.opts[0],{exact:true}).locator('..').locator('input');await input.focus();await page.keyboard.press('Space');assert(await input.isChecked());await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});assert.match(await page.locator('#fb').innerText(),/less movement and suitable warmth can reduce/i);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await page.screenshot({path:`/tmp/productivity-${width}.png`,fullPage:true});await page.close();}}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
console.log('Topic 5 productivity scientific keys and responsive question interaction passed');
