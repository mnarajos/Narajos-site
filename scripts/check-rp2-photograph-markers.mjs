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
const titles={'rp2-onion-stages':'Field C','rp2-onion-cut-off':'top edge of Field C','rp2-onion-telophase':'Field D','rp2-onion-series':'Field E'};
const form=p.locator(`.rp-card:has(figure img[src$="${file}.webp"])`).locator('form.rp-question').first();
const answer=file==='rp2-onion-stages'?0:1;
await form.locator(`input[value="${answer}"]`).focus();await p.keyboard.press('Space');
const enlarge=p.getByRole('button',{name:'Enlarge '+titles[file],exact:true});await enlarge.press('Enter');
const dialog=p.locator('dialog[open]');await dialog.waitFor();
assert.equal(await dialog.locator('svg text').count(),metrics.letters.length);
assert.ok(await dialog.locator('svg').evaluate(s=>[...s.querySelectorAll('text')].every(t=>parseFloat(getComputedStyle(t).fontSize)*Math.hypot(t.getScreenCTM().a,t.getScreenCTM().b)>=14)),'Enlarged labels remain readable');
const view=dialog.locator('.al-drawing-zoom');await view.focus();
if(await view.evaluate(e=>e.scrollWidth>e.clientWidth+2)){for(let i=0;i<8;i++)await p.keyboard.press('ArrowRight');await p.waitForFunction(()=>document.querySelector('dialog[open] .al-drawing-zoom').scrollLeft>0,{},{timeout:3000});assert.ok(await view.evaluate(e=>e.scrollLeft>0),'Enlargement must scroll by keyboard');}
assert.ok(await dialog.locator('svg').evaluate(s=>{const r=s.getBoundingClientRect();return [...s.querySelectorAll('text')].every(t=>{const b=t.getBoundingClientRect();return b.left>=r.left-.5&&b.right<=r.right+.5&&b.top>=r.top-.5&&b.bottom<=r.bottom+.5})}),'Enlarged labels stay inside source frame');
await p.keyboard.press('Escape');assert.equal(await dialog.count(),0);assert.ok(await enlarge.evaluate(e=>e===document.activeElement),'Close returns focus to Enlarge');
assert.ok(await form.locator(`input[value="${answer}"]`).isChecked(),'Draft retained after enlargement');
await form.getByRole('button',{name:'Check answer',exact:true}).press('Enter');assert.ok(['supported','independent'].includes(await form.locator('[data-outcome]').getAttribute('data-outcome')),'Keyboard answer receives positive feedback');
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'No page overflow');
}await p.close();}
// A 295 by 189 CSS viewport reproduces the short viewing area observed at native 400% zoom.
// The full-resolution viewer must fit a complete badge, even though the image itself can pan.
for(const colorScheme of ['light','dark']){
const p=await browser.newPage({viewport:{width:295,height:189},colorScheme,reducedMotion:'reduce'});
await p.goto(base+'/alevel/#practical-2?route=challenge');await p.getByText('Explore the full practical and worked answers',{exact:true}).click();
for(const title of ['Field C','top edge of Field C','Field D','Field E']){
await p.getByRole('button',{name:'Enlarge '+title,exact:true}).press('Enter');const dialog=p.locator('dialog[open]');await dialog.waitFor();
const size=await dialog.evaluate(d=>({view:d.querySelector('.al-drawing-zoom').clientHeight,
 text:Math.max(...[...d.querySelectorAll('[data-rp2-marker-letter]')].map(t=>t.getBoundingClientRect().height)),
 badge:Math.max(...[...d.querySelectorAll('[data-rp2-marker-badge]')].map(t=>t.getBoundingClientRect().height))}));
assert.ok(size.text>0&&size.text<=size.view&&size.badge<=size.view,JSON.stringify({title,colorScheme,...size}));
await p.keyboard.press('Escape');}
await p.close();}
console.log('RP2 photograph-marker checks passed:32 width/theme placements and8 short-view enlargements.');
}finally{await browser.close();await new Promise(r=>server.close(r))}
