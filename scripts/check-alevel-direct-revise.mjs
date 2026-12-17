import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
async function hashAction(page, action){
 await page.evaluate(()=>{window.testHashChanged=new Promise(resolve=>addEventListener('hashchange',()=>resolve(),{once:true}));});
 await action();await page.evaluate(()=>window.testHashChanged);
}
const {server,base}=await servePublic({resume:true});const b=await chromium.launch();
try{for(const width of [320,1280]){const p=await b.newPage({viewport:{width,height:900}});
for(const [topic,id] of [['a2','humoral'],['a2','pass2'],['p3e','wordp3']]){
 await p.goto(base+'/alevel/#topic-'+topic);await p.locator('h1').waitFor();
 await hashAction(p,()=>p.evaluate(id=>{location.hash='#lesson-'+id},topic+'-'+id));await p.locator('#qf').waitFor();assert.equal(await p.locator('#go').count(),0);
 const legend=await p.locator('#qf legend').innerText();
 await hashAction(p,()=>p.locator('#qback').click());await p.waitForURL('**/#topic-'+topic);await p.locator('#qf').waitFor({state:'detached'});assert.equal(await p.locator('#go').count(),0);
 await hashAction(p,()=>p.evaluate(id=>{location.hash='#lesson-'+id},topic+'-'+id));await p.locator('#qf').waitFor();assert.equal(await p.locator('#qf legend').innerText(),legend);
 await hashAction(p,()=>p.goBack());await p.waitForURL('**/#topic-'+topic);await p.locator('#qf').waitFor({state:'detached'});assert.equal(await p.locator('.lvdlg').count(),0);
}
await p.goto(base+'/alevel/#lesson-a2-humoral');await p.locator('#qf').waitFor();
await p.screenshot({path:'/tmp/direct-revise-'+width+'.png'});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await p.close();}console.log('Direct Revise, passage/Paper3 entry, browser and control Back, direct entries passed320/1280.');}finally{await b.close();server.close()}
