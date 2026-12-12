import assert from "node:assert/strict";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";

// Every F170-F177 Learn lesson shows three Take home messages when opened directly (fresh page load).
const {server,base}=await servePublic();
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 await page.goto(base+"/human-biology/");
 await page.waitForFunction(()=>window.KeystoneHumanLessons);
 const keys=await page.evaluate(()=>Object.keys(window.KeystoneHumanLessons).filter(k=>/^f17[0-7]\//.test(k)));
 assert(keys.length>=91,"expected the F170-F177 lessons, found "+keys.length);
 for(const key of keys){
  await page.goto(base+"/human-biology/#catchup/"+key);
  await page.reload();
  await page.locator(".hb-teaching").first().waitFor();
  assert.equal(await page.locator(".hb-take-home li").count(),3,key+" shows three take home messages on a direct load");
 }
 console.log("Take home message checks passed for "+keys.length+" lessons.");
}finally{await browser.close();server.close();}
