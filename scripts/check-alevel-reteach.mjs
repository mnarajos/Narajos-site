import assert from "node:assert/strict";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";

// In an A-level lesson's Revise, every question offers Reteach before answering. It opens the
// question's own teaching link, or else the Learn page of the lesson the question belongs to.
const {server,base}=await servePublic({resume:false});
const browser=await chromium.launch();
try{
 const page=await browser.newPage();
 const errors=[];page.on("pageerror",e=>errors.push(String(e)));
 for(const [lesson,learn] of [["#lesson-a1-replication","#catchup-a1-replication"],["#lesson-a1-proteins","#catchup-a1-proteins"]]){
  await page.goto(base+"/alevel/"+lesson);
  await page.locator("#qf").waitFor();
  const link=page.locator("#qf .q-reteach");
  assert.equal(await link.count(),1,lesson+": Reteach is offered before answering");
  const href=await link.getAttribute("href");
  assert(href.startsWith("#catchup-"),lesson+": Reteach opens a Learn page ("+href+")");
  if(href===learn)assert.equal(await link.innerText(),"Reteach");
 }
 // Paper 3 writing and investigation lessons have no Learn page, so Reteach opens that paper's exam-skills page.
 for(const [lesson,skills] of [["#lesson-p3w-eplan","#exam-essaywriting"],["#lesson-p3e-stock","#exam-investigations"]]){
  await page.goto(base+"/alevel/"+lesson);
  if(await page.locator("#go").count())await page.locator("#go").click();
  await page.locator("#qf").waitFor();
  const link=page.locator("#qf .q-reteach");
  assert.equal(await link.count(),1,lesson+": Reteach is offered before answering");
  assert.equal(await link.getAttribute("href"),skills,lesson+": Reteach opens the exam-skills page");
  await link.click();
  await page.waitForURL(new RegExp(skills+"$"));
  assert(await page.locator("main h1").first().isVisible(),lesson+": the exam-skills page opens");
 }
 assert.deepEqual(errors,[],"no page errors");
 console.log("A-level Reteach checks passed.");
}finally{await browser.close();server.close();}
