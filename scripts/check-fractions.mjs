import assert from 'node:assert/strict';
import {mkdirSync,readdirSync,readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
// Every maintained template must load the same explicit formatter; never infer operands from prose.
for(const file of readdirSync('public',{recursive:true}).filter(f=>f.endsWith('.html')))
 assert.equal(readFileSync('public/'+file,'utf8').split('/assets/fractions.js').length-1,1,file+': fraction component must load exactly once');
const site=await servePublic(),browser=await chromium.launch();
mkdirSync('docs/reviews/mcq-math',{recursive:true});
try {
 for(const width of [320,390,1024]) {
  const page=await browser.newPage({viewport:{width,height:900}}),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  await page.route('**/fraction-startup',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><script src="/assets/units-together.js" defer></script></head><body><p id="initial">⟦16 000 µm|8000⟧ = 2 µm</p><script src="/assets/fractions.js" defer></script></body></html>'}));
  await page.goto(site.base+'/fraction-startup');
  await page.locator('#initial .frac').waitFor();
  await page.evaluate(()=>NarajosUnitsTogether.process(document.querySelector('#initial')));
  assert.equal(await page.getByRole('math',{name:'16 000 µm over 8000',exact:true}).count(),1);
  assert(await page.locator('#initial .frac .units-together').count()>0);
  assert(!((await page.locator('#initial').textContent()).includes('⟦')));
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.goto(site.base+'/gcse/');
  await page.evaluate(()=>{
   const d=document.createElement('section');d.id='frac-test';
   d.innerHTML='<p id="a">Percentage change = ⟦final mass − initial mass|initial mass⟧ × 100</p><p id="b">Hint: ⟦9.0|1.5⟧.</p><p id="raw">Power = energy transferred or work done (J) ÷ time (s). 6 ÷ 2 * 3 = 9. Units: m/s.</p><p id="incomplete">⟦unfinished; ⟦1|2|3⟧; ⟦ |2⟧</p><div id="editable" contenteditable="true"><span>⟦1|4⟧</span></div><code id="code"><span>⟦1|4⟧</span></code><fieldset id="choices"><legend>Choose a probability</legend><label><input type="radio" name="probability" value="quarter"> P = ⟦1|4⟧</label><label><input type="radio" name="probability" value="half"> P = ⟦1|2⟧</label></fieldset>';
   document.body.prepend(d);
  });
  await page.locator('#a .frac').waitFor();
  assert.equal(await page.locator('#frac-test .frac').count(),4);
  assert.equal(await page.getByRole('math',{name:'final mass minus initial mass over initial mass',exact:true}).count(),1);
  assert.match(await page.locator('#raw').innerText(),/6 ÷ 2 \* 3 = 9/);
  for(const id of ['raw','incomplete','editable','code']) assert.equal(await page.locator('#'+id+' .frac').count(),0,id);
  const parts=page.locator('#b .frac > span');
  assert((await parts.nth(1).boundingBox()).y>(await parts.nth(0).boundingBox()).y);
  const quarter=page.getByRole('radio',{name:/P = 1 over 4/});
  await quarter.focus();await page.keyboard.press('Space');
  assert(await quarter.isChecked());assert.equal(await quarter.inputValue(),'quarter');
  assert.match(await page.locator('#choices').ariaSnapshot(),/1 over 4/);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(width===320)await page.locator('#frac-test').screenshot({path:'docs/reviews/mcq-math/fractions-320.png'});
  await page.goto(site.base+'/alevel/independent-practice/enzyme-rate-evidence/');
  const review=page.locator('main details').first();
  await review.locator('summary').focus();await page.keyboard.press('Enter');
  await review.locator('.working .frac').first().waitFor();
  assert(await page.getByRole('math',{name:'1 over 60',exact:true}).count()>0);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(width===320)await review.screenshot({path:'docs/reviews/mcq-math/enzyme-working-320.png'});
  await page.goto(site.base+'/human-biology/#skills/f170/magnification');
  await page.locator('.k-skill-example .frac').first().waitFor();
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(width===320)await page.locator('.k-skill-example').screenshot({path:'docs/reviews/mcq-math/human-magnification-320.png'});
  await page.getByRole('button',{name:'Now try one',exact:true}).click();
  const task=await page.evaluate(()=>{
   const s=JSON.parse(localStorage.getItem('narajos-human-challenge-v2-session'));
   const g=s.generated[s.index],q=KeystoneHumanSkills.generate(s.skillId,g.level,g.seed);
   return {id:q.id,correct:q.correct};
  });
  const input=page.locator('input[name="kchoice"][value="'+task.correct+'"]');
  await input.focus();await page.keyboard.press('Space');
  await page.getByRole('button',{name:'Check',exact:true}).click();
  await page.locator('.k-feedback .frac').first().waitFor();
  const selected=await page.evaluate(id=>JSON.parse(localStorage.getItem('narajos-human-challenge-v2-session')).answers[id].selected,task.id);
  await page.reload();await page.locator('.k-feedback .frac').first().waitFor();
  assert.deepEqual(await page.evaluate(id=>JSON.parse(localStorage.getItem('narajos-human-challenge-v2-session')).answers[id].selected,task.id),selected);
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('Explicit fractions: grouping, units, dynamic choices, keyboard/accessible names, malformed/editable text and real enzyme working passed at 320/390/1024px.');
} finally {await browser.close();site.server.close();}
