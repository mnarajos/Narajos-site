import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";

// Every A-level Learn page shows 2-4 Take home messages on a direct load, after the teaching.
const sandbox={window:{}};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync("public/alevel/take-home-data-1.js","utf8"),sandbox);
const data=sandbox.window.ALevelTakeHomeData;
const ids=Object.keys(data);
assert(ids.length>=167,"expected 167 A-level Learn pages, found "+ids.length);
const {server,base}=await servePublic({resume:false});
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 for(const id of ids){
  await page.goto(base+"/alevel/#catchup-"+id);
  await page.reload();
  await page.locator(".al-take-home").first().waitFor({timeout:15000});
  const n=await page.locator(".al-take-home li").count();
  assert(n>=2&&n<=4,id+" shows "+n+" take home messages");
  assert.equal(n,data[id].length,id+" shows every message");
  assert(await page.evaluate(()=>{
   const box=document.querySelector(".al-take-home");
   return [...document.querySelectorAll("main .al-catchup-journey, main .companion-key")].every(el=>el.contains(box)||!!(el.compareDocumentPosition(box)&Node.DOCUMENT_POSITION_FOLLOWING));
  }),id+" shows the messages after the teaching");
 }
 console.log("A-level take home checks passed for "+ids.length+" pages.");
}finally{await browser.close();server.close();}
