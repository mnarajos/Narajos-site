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
 assert.deepEqual(errors,[],"no page errors");
 console.log("A-level Reteach checks passed.");
}finally{await browser.close();server.close();}
