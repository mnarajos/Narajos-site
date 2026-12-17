import assert from "node:assert/strict";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";
import {ks3TakeHome} from "../public/assets/ks3-take-home.js";
import {curriculum, motionLessons} from "../public/assets/ks3-lessons.js";

// Every KS3 lesson with its own explanation shows 2-3 Take home messages on a direct load.
const ids=[...Object.values(curriculum).flat().filter(l=>l.id).map(l=>l.id),...motionLessons.map(l=>l.id)];
for(const id of ids)assert(ks3TakeHome[id]?.length>=2,id+" has take home messages");
const {server,base}=await servePublic();
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 for(const id of ids){
  await page.goto(base+"/ks3/lesson/?topic="+id);
  await page.reload();
  await page.locator(".ks3-take-home").first().waitFor({timeout:8000}).catch(e=>{throw new Error(id+": "+e.message.split("\n")[0])});
  assert.equal(await page.locator(".ks3-take-home li").count(),ks3TakeHome[id].length,id+" shows its take home messages");
 }
 for(const slug of ["cells","particles","adaptation"]){
  await page.goto(base+"/ks3/"+slug+"/");
  await page.reload();
  await page.locator(".ks3-take-home").first().waitFor({timeout:8000});
  const n=await page.locator(".ks3-take-home li").count();
  assert(n>=2&&n<=3,slug+" shows "+n+" take home messages");
 }
 console.log("KS3 take home checks passed for "+ids.length+" lessons.");
}finally{await browser.close();server.close();}
