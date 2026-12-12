import assert from "node:assert/strict";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";
import {schoolTakeHome} from "../public/assets/school-take-home.js";
import {gcseCatchup} from "../public/assets/gcse-catchup-data.js";
import {year9} from "../public/assets/school-catchup-year9.js";

// Every GCSE and Year 9 catch-up lesson shows 2-3 Take home messages on a direct load.
const ids=[...Object.keys(gcseCatchup),...Object.keys(year9)];
for(const id of ids)assert(schoolTakeHome[id]?.length>=2,id+" has take home messages");
const {server,base}=await servePublic();
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 for(const id of ids){
  await page.goto(base+"/science-catch-up/lesson/?topic="+id+(id==="respiration-exercise"?"&route=learn":""));
  await page.reload();
  await page.locator(".school-take-home").first().waitFor({timeout:8000}).catch(e=>{throw new Error(id+": "+e.message.split("\n")[0])});
  assert.equal(await page.locator(".school-take-home li").count(),schoolTakeHome[id].length,id+" shows its take home messages");
 }
 console.log("School take home checks passed for "+ids.length+" lessons.");
}finally{await browser.close();server.close();}
