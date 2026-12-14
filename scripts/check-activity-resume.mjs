import assert from "node:assert/strict";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";

// A-level flashcard decks, reverse cards, timed rounds, Brainstorm and skills practice
// save where you stopped: leaving shows no "Leave this activity?" box and returning resumes.
const {server,base}=await servePublic({resume:true});
const browser=await chromium.launch();
const KEY="keystone-aqa-alevel-paused-activities-v1";
const noBox=async(page,what)=>assert.equal(await page.locator(".navleave-overlay").count(),0,what+": no leave box");
const saved=(page,prefix)=>page.evaluate(([k,p])=>Object.keys(JSON.parse(localStorage.getItem(k)||"{}")).some(x=>x.startsWith(p)),[KEY,prefix]);
const leave=async page=>{await page.locator("a[href='#topics'], a[href='#flashcards'], header a, .brand").first().click();};
try{
 const errors=[];
 const open=async()=>{const page=await browser.newPage();page.on("pageerror",e=>errors.push(String(e)));return page;};

 // Flashcard deck: pass two cards, leave, come back to the same card.
 let page=await open();
 await page.goto(base+"/alevel/#cards-p1");
 await page.locator("#fcf").waitFor();
 for(let i=0;i<2;i++){await page.locator("#pass").click();await page.locator("#act").click();await page.locator("#pass").waitFor();}
 const card=await page.locator("h1.fcq").innerText();
 await page.locator("a",{hasText:"Leave flashcards"}).click();
 await page.waitForFunction(()=>!location.hash.startsWith("#cards-"));
 await noBox(page,"cards");
 assert(await saved(page,"cards:"),"deck place saved");
 await page.goto(base+"/alevel/#cards-p1");
 await page.locator("#fcf").waitFor({timeout:30000});
 assert.equal(await page.locator("h1.fcq").innerText(),card,"deck resumes at the same card");
 await page.close();

 // Timed round: answer one card wrongly, leave, resume with the next card.
 page=await open();
 await page.goto(base+"/alevel/");
 await page.goto(base+"/alevel/#timed");
 await page.locator("button[data-l]").nth(0).click();
 await page.getByRole("button",{name:"Tap to start"}).click();
 await page.locator("#gf").waitFor({timeout:15000});
 await page.locator("#fcin").fill("zzz");await page.locator("#gf button[type=submit]").click();
 await page.waitForFunction(()=>/Card 2 of/.test(document.getElementById("tgot")?.textContent||""),null,{timeout:8000});
 await page.goBack();
 await noBox(page,"timed");
 assert(await saved(page,"timed:"),"timed round saved");
 await page.goto(base+"/alevel/#timed");
 await page.locator("button[data-l]").nth(0).click();
 await page.getByRole("button",{name:"Tap to start"}).click();
 await page.locator("#gf").waitFor({timeout:15000});
 assert.match(await page.locator("#tgot").innerText(),/Card 2 of/,"timed round resumes at card 2");
 await page.close();

 // Brainstorm: wait, leave, resume with less time left.
 page=await open();
 await page.goto(base+"/alevel/");
 await page.goto(base+"/alevel/#brain");
 await page.locator("button[data-b]").first().click();
 await page.getByRole("button",{name:"Tap to start"}).click();
 await page.locator("#bf").waitFor({timeout:15000});
 await page.waitForTimeout(3200);
 await page.goBack();
 await noBox(page,"brainstorm");
 assert(await saved(page,"brain:"),"brainstorm saved");
 await page.goto(base+"/alevel/#brain");
 await page.locator("button[data-b]").first().click();
 await page.getByRole("button",{name:"Tap to start"}).click();
 await page.locator("#bf").waitFor({timeout:15000});
 assert(parseInt(await page.locator("#tm").innerText())<=57,"brainstorm resumes with the time left");
 await page.close();

 // Skills practice: answer one question, leave, resume in the questions (not the worked example).
 page=await open();
 await page.goto(base+"/alevel/");
 await page.goto(base+"/alevel/#practice-basefreq");
 await page.locator("#tryone").click();
 await page.locator("#qf").waitFor();
 if(await page.locator("#qf input[type=radio]").count())await page.locator("#qf input[type=radio]").first().check();
 else await page.locator("#qf input").first().fill("1");
 await page.locator("#act").click();
 await page.locator("#fb").waitFor();
 await page.goBack();
 await noBox(page,"skills practice");
 assert(await saved(page,"slop:"),"skills practice saved");
 await page.goto(base+"/alevel/#practice-basefreq");
 await page.locator("#qf").waitFor({timeout:15000});
 assert.equal(await page.locator("#tryone").count(),0,"skills practice resumes in the questions");
 await page.close();

 assert.deepEqual(errors,[],"no page errors");
 console.log("A-level activity resume checks passed.");
}finally{await browser.close();server.close();}
