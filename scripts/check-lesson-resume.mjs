import assert from "node:assert/strict";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";

// Leaving a saved lesson shows no "Leave this activity?" box, and re-opening it resumes.
const {server,base}=await servePublic({resume:true});
const browser=await chromium.launch();
try{
 for(const [app,lesson,topic,key] of [
  ["alevel","#lesson-a1-replication","#topic-a1","keystone-aqa-alevel-paused-lessons-v1"],
  ["gcse","#lesson-b1-cells","#topic-b1","keystone-gcse-paused-lessons-v1"]
 ]){
  const page=await browser.newPage();
  const errors=[];page.on("pageerror",e=>errors.push(String(e)));
  await page.goto(base+"/"+app+"/"+lesson);
  await page.locator("#qf input[type=radio]").first().waitFor();
  await page.locator("#qf input[type=radio]").first().check();
  await page.locator("#act").click();
  await page.locator("#fb").waitFor();
  await page.evaluate(()=>{window.testLessonExit=new Promise(resolve=>addEventListener("hashchange",()=>resolve(),{once:true}));});
  await page.locator("a.exit").first().click();
  await page.evaluate(()=>window.testLessonExit);
  await page.waitForURL("**/"+app+"/"+topic);
  assert.equal(await page.locator(".navleave-overlay").count(),0,app+": no leave box when saved");
  const saved=await page.evaluate(k=>localStorage.getItem(k),key);
  assert(saved&&saved.length>10,app+": lesson place saved");
  await page.goto(base+"/"+app+"/"+lesson);
  await page.locator("#qf").waitFor();
  assert.deepEqual(errors,[],app+": no page errors");
  await page.close();
 }
 console.log("Lesson resume checks passed.");
}finally{await browser.close();server.close();}
