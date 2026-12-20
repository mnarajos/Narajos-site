import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
import {existsSync} from 'node:fs';
const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
const browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
try{for(const width of [320,390,768,1280])for(const colorScheme of ['light','dark']){
const p=await browser.newPage({viewport:{width,height:1100},colorScheme,reducedMotion:'reduce'});
await p.goto(base+'/alevel/#practical-2?route=challenge');await p.getByText('Explore the full practical and worked answers',{exact:true}).click();
for(const file of ['rp2-onion-stages','rp2-onion-cut-off','rp2-onion-telophase','rp2-onion-series']){
const figure=p.locator(`figure.rp-diagram:has(img[src$="${file}.webp"])`);await figure.scrollIntoViewIfNeeded();await figure.locator('img').evaluate(e=>e.decode());
const svg=figure.locator(':scope > div > svg');assert.equal(await svg.count(),1);
const metrics=await svg.evaluate(s=>{const r=s.getBoundingClientRect();return {min:Math.min(...[...s.querySelectorAll('text')].map(t=>parseFloat(getComputedStyle(t).fontSize)*Math.hypot(t.getScreenCTM().a,t.getScreenCTM().b))),inside:[...s.querySelectorAll('text')].every(t=>{const b=t.getBoundingClientRect();return b.left>=r.left-.5&&b.right<=r.right+.5&&b.top>=r.top-.5&&b.bottom<=r.bottom+.5}),reflow:document.documentElement.scrollWidth<=innerWidth+2,letters:[...s.querySelectorAll('text')].map(t=>t.textContent)}});assert.ok(metrics.min>=14&&metrics.inside&&metrics.reflow,JSON.stringify({file,width,colorScheme,...metrics}));
const form=p.locator(`.rp-card:has(figure img[src$="${file}.webp"])`).locator('form.rp-question').first();
const answer=file==='rp2-onion-stages'?0:1;
await form.locator(`input[value="${answer}"]`).focus();await p.keyboard.press('Space');
assert.equal(await p.getByRole('button',{name:/enlarge/i}).count(),0,'Photographs have no enlarge control; students zoom the page themselves');
assert.ok(await form.locator(`input[value="${answer}"]`).isChecked(),'Draft retained');
await form.getByRole('button',{name:'Check answer',exact:true}).press('Enter');assert.ok(['supported','independent'].includes(await form.locator('[data-outcome]').getAttribute('data-outcome')),'Keyboard answer receives positive feedback');
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'No page overflow');
}await p.close();}
console.log('RP2 photograph-marker checks passed: 32 width/theme placements.');
}finally{await browser.close();await new Promise(r=>server.close(r))}
