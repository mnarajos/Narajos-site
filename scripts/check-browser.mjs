/* Headless real-browser smoke checks for Narajos revision tools.
 * Distinct from unit tests: these exercise rendered DOM, navigation and mobile layout.
 * Run after: npm install --no-save playwright@1.57.0 && npx playwright install chromium
 */
import {checkAboutNavigation} from "./check-about-navigation.mjs";
import {checkAssessmentJourneys} from "./check-assessment-journeys.mjs";
import {completeInlineLesson} from "./senior-lesson-helpers.mjs";
import assert from "node:assert/strict";
import {checkSharedInteractions} from "./check-shared-interactions.mjs";
import {checkBrowserZoom} from "./check-browser-zoom.mjs";
import {servePublic} from "./browser-test-site.mjs";
import {chromium} from "playwright";
import "./check-writing-marking.mjs";
import {checkCatchupScaffolds} from "./check-catchup-scaffolds.mjs";
import {checkHumanTransplantActivities} from "./check-human-transplant-activities.mjs";

const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
const errors=[];
async function checkReadingSpacing(page, label) {
 const style=await page.addStyleTag({content:`
  * { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; }
  p { margin-bottom: 2em !important; }
 `});
 assert((await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,label+" overflows with text spacing applied");
 await style.evaluate(el=>el.remove());
}
async function screen(page,label){
 await page.screenshot({path:"/tmp/narajos-"+label+".png",fullPage:true});
}
async function checkPage(page,name){
 page.on("pageerror",err=>errors.push(name+": "+err.message));
 await page.goto(base+"/"+name+"/",{waitUntil:"load"});
 await page.locator("main").waitFor({state:"visible"});
 await page.waitForTimeout(250);
 assert(!(await page.locator("main").innerText()).includes("Loading Human Biology revision"),name+" failed to boot");
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
 assert(overflow<=3,name+" overflows viewport horizontally by "+overflow+"px");
}
try{
 await checkAboutNavigation(browser,base);
 await checkAssessmentJourneys(browser,base);
  await checkSharedInteractions(browser,base,true);
 await checkBrowserZoom(base);
 await checkCatchupScaffolds(browser,base);
 await checkHumanTransplantActivities(browser,base);
 {
 const writingTouch=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 writingTouch.on("pageerror",err=>errors.push("Sentence picker: "+err.message));
 await writingTouch.goto(base+"/teaching/focused-writing/order/");
 const touchOrder=writingTouch.locator('[data-writing-order="sandstone"]');
 const touchSlot=touchOrder.locator('[data-order-position="0"]');
 const touchControl=touchSlot.getByRole("button");
 const choices=touchOrder.locator(".paragraph-bank");
 assert(await choices.isVisible());
 await choices.getByRole("button",{name:/^Sand grains settled/}).tap();
 assert.match(await touchSlot.innerText(),/Sand grains settled/);
 await touchControl.tap();
 await choices.getByRole("button",{name:/^This sandstone/}).tap();
 assert.match(await touchSlot.innerText(),/This sandstone/);
 await touchControl.tap();
 await touchOrder.getByRole("button",{name:"Return selected sentence to choices"}).tap();
 assert.match(await touchControl.innerText(),/Place here/);
 await writingTouch.close();
 }
 {
 const pilotPage=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 pilotPage.on("pageerror",err=>errors.push("Science Catch-up: "+err.message));
 await pilotPage.goto(base+"/science-catch-up/");
 const yearNavigation=pilotPage.getByRole("navigation",{name:"Choose a year group"});
 await yearNavigation.getByRole("link",{name:/^Year 7/}).waitFor();
 assert.equal(await yearNavigation.getByRole("link").count(),5);
 await yearNavigation.getByRole("link",{name:/^Year 7/}).click();
 await pilotPage.getByRole("heading",{name:"Year 7 Science",exact:true}).waitFor();
 // Science by year carries the course bar, not the site menus (owner decision, 24 December 2026).
 assert.equal(await pilotPage.getByRole("navigation",{name:"Main navigation"}).count(),0);
 assert.equal(await pilotPage.locator("header a.course-brand [data-course-name]").textContent(),"KS3 Science");
 assert.equal(await pilotPage.locator("header a.course-brand").getAttribute("href"),"/ks3/");
 for(const width of [320,390]){
  await pilotPage.setViewportSize({width,height:844});
  const rows=await yearNavigation.getByRole("link").evaluateAll(links=>links.map(a=>Math.round(a.getBoundingClientRect().top)));
  assert.deepEqual(rows,[rows[0],rows[0],rows[2],rows[2],rows[2]]);
  assert(rows[2]>rows[0]);
  assert((await pilotPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3);
 }
 const selectedYear=yearNavigation.locator('[aria-current="page"]');
 assert.equal(await selectedYear.textContent(),"Year 7");
 const selectedStyle=await selectedYear.evaluate(el=>[getComputedStyle(el).backgroundColor,getComputedStyle(el,"::before").content]);
 // Year 7 takes the KS3 course accent (docs/course-skin-standard.md).
 assert.equal(selectedStyle[0],"rgb(152, 79, 9)");
 assert.match(selectedStyle[1],/✓/);
 await selectedYear.press("Tab");
 await pilotPage.keyboard.press("Shift+Tab");
 assert(await selectedYear.evaluate(el=>el===document.activeElement&&getComputedStyle(el).outlineStyle==="solid"));
 await screen(pilotPage,"catch-up-year-navigation-mobile");
 assert.equal(await pilotPage.locator(".school-topic-list > li").count(),12);
 assert.equal(await pilotPage.getByRole("link",{name:"Open GCSE revision"}).count(),0);
 const year7Openings=await pilotPage.locator(".school-topic-list > li").evaluateAll(rows=>rows.map(row=>[row.querySelector("a").href,row.querySelector("p").textContent]));
 await pilotPage.getByRole("link",{name:"Science Skills",exact:true}).click();
 await pilotPage.getByRole("heading",{name:"What’s the best way to set up a science experiment?",exact:true}).waitFor({timeout:10000}).catch(async error=>{
  throw new Error("Science Skills opening missing at "+pilotPage.url()+": "+(await pilotPage.locator("main").innerText()).slice(0,420),{cause:error});
 });
 const workedRamp=pilotPage.getByRole("heading",{name:"Worked example · testing ramp angle"});
 assert(await workedRamp.isVisible());
 await pilotPage.getByRole("heading",{name:"Roll a toy down a ramp",exact:true}).waitFor();
 assert(await pilotPage.evaluate(()=>{
  const parts=[".school-opening-hook",".ks3-connection",".ks3-ramp-setup","toy-ramp",".ks3-explanation"].map(selector=>document.querySelector(selector));
  return parts.every((part,i)=>part&&(i===0||Boolean(parts[i-1].compareDocumentPosition(part)&Node.DOCUMENT_POSITION_FOLLOWING)));
 }),"Think back first, then introduce the toy and model before the explanation and checks");
 const scienceSkills=pilotPage.locator(".ks3-explanation");
 assert(await scienceSkills.getByRole("heading",{name:"Change the angle",exact:true}).isVisible());
 const scienceSkillsCheck=scienceSkills.locator("[data-catchup-check]").first();
 await scienceSkillsCheck.getByRole("radio",{name:"The ramp angle",exact:true}).click();
 await scienceSkillsCheck.getByRole("button",{name:"Check",exact:true}).click();
 assert.match(await scienceSkillsCheck.locator(".ks3-feedback").innerText(),/Change the angle/);
 assert(await scienceSkills.getByRole("heading",{name:"Measure the distance",exact:true}).isVisible());
 assert(await pilotPage.getByRole("heading",{name:"Check your understanding",exact:true}).isVisible());
 assert.equal(await pilotPage.locator("[data-ks3-transfer] textarea").count(),1);
 assert(await pilotPage.locator("[data-ks3-transfer] textarea").isVisible());
 await pilotPage.goto(base+"/science-catch-up/?year=8");
 assert.equal(await pilotPage.locator(".school-topic-list > li").count(),13);
 assert.equal(await pilotPage.getByRole("link",{name:"Open GCSE revision"}).count(),0);
 const year8Openings=await pilotPage.locator(".school-topic-list > li").evaluateAll(rows=>rows.map(row=>[row.querySelector("a").href,row.querySelector("p").textContent]));
 for(const [path,opening] of [...year7Openings,...year8Openings]){
  await pilotPage.goto(path);
  const openingNode=/\/ks3\/(?:cells|particles|adaptation)\//.test(path) ? pilotPage.locator(".page-hero .lead") : pilotPage.locator(".school-opening-hook");
  assert.match(await openingNode.textContent(),new RegExp(opening.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")),path);
 }
 await pilotPage.goto(base+"/ks3/cells/");
 assert.match(await pilotPage.locator(".page-hero .lead").innerText(),/What do cells look like\?/);
 assert.match((await pilotPage.locator(".ks3-cell-functions").allInnerTexts()).join(" "),/Mitochondria\s+are the site of aerobic respiration/);
 await pilotPage.goto(base+"/ks3/cells/?route=challenge");
 const cellsAnswer=pilotPage.locator("[data-ks3-transfer]").getByRole("textbox",{name:"Your answer",exact:true});
 await cellsAnswer.fill("A cell wall supports the leaf cell.");
 await pilotPage.reload();
 assert.equal(await cellsAnswer.inputValue(),"A cell wall supports the leaf cell.");
 await pilotPage.locator("[data-ks3-transfer]").getByText("Compare your explanation",{exact:true}).click();
 assert(await pilotPage.locator("[data-ks3-transfer]").getByText(/The cell wall supports the plant cell/).isVisible());
 await pilotPage.goto(base+"/ks3/lesson/?topic=states-of-matter&guided=1");
 assert(await pilotPage.getByRole("heading",{name:"Warm the ice",exact:true}).isVisible());
 await pilotPage.goto(base+"/ks3/lesson/?topic=states-of-matter&guided=1&route=challenge");
 assert(await pilotPage.locator("[data-ks3-transfer]").getByRole("textbox",{name:"Your answer",exact:true}).isVisible());
 // The boiling application is the third Revise question.
 await pilotPage.goto(base+"/ks3/lesson/?topic=states-of-matter&guided=1&route=revise&task=3");
 const boilingCheck=pilotPage.locator(".school-check-inline");
 await boilingCheck.getByRole("radio",{name:"It stays steady while the liquid boils.",exact:true}).check();
 await boilingCheck.getByRole("button",{name:"Check",exact:true}).click();
 assert(await boilingCheck.locator('[data-learning-feedback="correct"]').isVisible());
 await pilotPage.goto(base+"/science-catch-up/?year=9");
 assert.equal(await pilotPage.locator(".school-topic-list > li").count(),5);
 await pilotPage.evaluate(()=>{
  localStorage.setItem("narajos.catchup.v1.8.periodic-table", JSON.stringify({step:2,started:true,done:true}));
 });
 const conceptLinks=await pilotPage.locator(".school-concept-list a").evaluateAll(links=>links.map(a=>[a.href,a.parentElement.querySelector("p").textContent]));
 assert.equal(conceptLinks.length,12);
 for(const [path] of conceptLinks){
  await pilotPage.goto(path);
  await pilotPage.locator("[data-catchup-check]").first().waitFor();
  // Year 9 to 11 lessons have no "Start here" box.
  assert.equal(await pilotPage.getByText("Start here:",{exact:false}).count(),0,path);
  const openingEvidence=pilotPage.locator("#catchup-evidence");
  if(path.endsWith("topic=cell-structures")){
   const comparison=openingEvidence.locator(".school-cell-comparison img");
   assert.equal(await comparison.count(),2);
   for(const diagram of await comparison.all()){
    await diagram.evaluate(img=>img.decode());
    assert.equal(await diagram.evaluate(img=>getComputedStyle(img).filter),"none");
   }
   await openingEvidence.getByRole("checkbox",{name:"Greyscale",exact:true}).check();
   for(const diagram of await comparison.all()){
    assert.equal(await diagram.evaluate(img=>getComputedStyle(img).filter),"grayscale(1)");
   }
   const stage=pilotPage.locator(".school-step-notes").filter({has:pilotPage.getByRole("heading",{name:"Inside a cell",exact:true})});
   assert(await stage.getByRole("heading",{name:"Inside a cell",exact:true}).isVisible());
   assert(await pilotPage.getByRole("img",{name:/nucleus containing DNA and ribosomes shown as small dots/}).first().isVisible());
  }
  const evidenceVisual=openingEvidence.locator(".school-evidence-visual, figure").first();
  assert(await evidenceVisual.isVisible(), path);
  assert((await pilotPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"Year 9 catch-up overflows at phone width");
 }
 await pilotPage.setViewportSize({width:320,height:844});
 await pilotPage.goto(base+"/science-catch-up/lesson/?topic=energy-transfer");
 const energyEvidence=pilotPage.locator("#catchup-evidence");
 await energyEvidence.getByRole("button",{name:"Reveal both totals",exact:true}).press("Enter");
 for(const total of ["100 J × 2 = 200 J", "50 J × 10 = 500 J"]){
   assert(await energyEvidence.getByText(total,{exact:true}).isVisible());
 }
 assert((await pilotPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"The energy timeline overflows at 320px");
 await pilotPage.goto(base+"/ks3/lesson/?topic=earth-structure&guided=1");
 const rockEvidence=pilotPage.locator("#catchup-evidence .ks3-explore");
 const specimenImages=rockEvidence.locator(".catchup-photo");
 await rockEvidence.getByRole("img",{name:/close-up of sandstone/}).waitFor();
 assert.equal(await specimenImages.count(),2);
 for(const image of await specimenImages.all()){
   await image.evaluate(img=>img.decode());
   const links=image.locator("..").getByRole("link");
   assert.match(await links.nth(0).getAttribute("href"),/^https:\/\/commons\.wikimedia\.org/);
   assert.match(await links.nth(1).getAttribute("href"),/^https:\/\/creativecommons\.org\/licenses\/by/);
 }
 await rockEvidence.getByRole("button",{name:"Heat and press solid rock",exact:true}).press("Enter");
 await rockEvidence.getByRole("img",{name:/remains solid throughout/}).waitFor();
 assert((await pilotPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"The rock model overflows at 320px");
 await pilotPage.setViewportSize({width:390,height:844});
 await pilotPage.goto(base+"/science-catch-up/lesson/?topic=osmosis");
 assert(await pilotPage.locator("#catchup-evidence").getByText("Net water movement A → B",{exact:true}).isVisible());
 const osmosisBreadcrumb=pilotPage.getByRole("navigation",{name:"Breadcrumb",exact:true});
 assert.equal(await osmosisBreadcrumb.getByRole("link",{name:"Science by year",exact:true}).getAttribute("href"),"/science-catch-up/");
 assert.equal(await osmosisBreadcrumb.getByRole("link",{name:"← Year 9 topics",exact:true}).getAttribute("href"),"/science-catch-up/?year=9");
 assert.equal(await osmosisBreadcrumb.locator('[aria-current="page"]').textContent(),"Osmosis");
 assert.equal(await pilotPage.locator('header a.course-brand [data-course-name]').textContent(),"GCSE Science");
 assert.match(await pilotPage.locator('link[rel="canonical"]').getAttribute("href"),/\?topic=osmosis$/);

 const osmosisCards=pilotPage.locator("[data-catchup-check]:not(details *)");
 await osmosisCards.first().waitFor();
 const pick=async(card,name,expected)=>{
  await card.getByRole("radio",{name,exact:true}).click();
  await card.getByRole("button",{name:"Check",exact:true}).click();
  await card.locator(".ks3-feedback").filter({hasText:expected}).waitFor();
 };
 await pick(osmosisCards.nth(0),"The dilute solution",/\S/);
 assert(await osmosisCards.nth(1).getByRole("heading",{name:"What moves through the membrane by osmosis?",exact:true}).isVisible());
 assert.equal(await osmosisCards.nth(1).getByRole("textbox").count(),0);
 await pick(osmosisCards.nth(1),"Dissolved sugar",/Not quite/);
 await screen(pilotPage,"year-9-catch-up-check-mobile");
 await pick(osmosisCards.nth(1),"Water molecules",/\S/);
 assert(await pilotPage.getByRole("heading",{name:"Which way water moves",exact:true}).first().isVisible());
 assert(await osmosisCards.nth(2).locator("summary",{hasText:"Hint"}).first().isVisible());
 assert(await pilotPage.getByRole("img",{name:/Side A is more dilute/}).first().isVisible());
 await pick(osmosisCards.nth(2),"From B to A",/B is the more concentrated side\./);
 await pick(osmosisCards.nth(2),"From A to B",/\S/);
 await pick(osmosisCards.nth(3),"Salt leaves the potato by osmosis.",/Not quite/);
 await pick(osmosisCards.nth(3),"Water moves out by osmosis.",/\S/);
 await pick(osmosisCards.nth(4),"The solution had the same concentration as the potato cell contents.",/\S/);
 await pick(osmosisCards.nth(5),"From the cells into the water",/Not quite/);
 await pick(osmosisCards.nth(5),"From the water into the leaf cells",/\S/);
 assert.equal(await pilotPage.locator(".school-completion").getByRole("link",{name:"Revise: Osmosis (part 1)",exact:true}).getAttribute("href"),"/gcse/#lesson-b1-osmosis");
 assert.equal(await pilotPage.locator(".school-completion").getByRole("link",{name:/Choose another Year/}).count(),0);
 await pilotPage.reload();
 await pilotPage.locator("[data-catchup-check]").first().waitFor();
 assert.equal(await pilotPage.locator(".school-completion").getByRole("link",{name:"Revise: Osmosis (part 1)",exact:true}).count(),1);
 const catalogueWithoutGroupBy=await browser.newPage();
 await catalogueWithoutGroupBy.addInitScript(()=>{Object.groupBy=undefined;});
 for(const year of [7,8,9,10,11]){
  await catalogueWithoutGroupBy.goto(base+"/science-catch-up/?year="+year);
  const yearCurrent=catalogueWithoutGroupBy.locator(".school-years [aria-current=page]");
  assert.equal(await yearCurrent.textContent(),"Year "+year);
  // Years 7 and 8 use the KS3 accent; Years 9 to 11 use the GCSE accent.
  assert.equal(await yearCurrent.evaluate(el=>getComputedStyle(el).backgroundColor),year<=8?"rgb(152, 79, 9)":"rgb(66, 110, 19)");
  assert.equal(await catalogueWithoutGroupBy.locator("header a.course-brand [data-course-name]").textContent(),year<=8?"KS3 Science":"GCSE Science");
  const topic=catalogueWithoutGroupBy.locator(".school-topic-list").getByRole("link").first();
  await topic.click();
  if(year <= 11) await catalogueWithoutGroupBy.locator(".ks3-lesson [data-catchup-check]").first().getByRole("button",{name:"Check",exact:true}).waitFor();
  else await catalogueWithoutGroupBy.locator(".school-journey").getByRole("button",{name:/^(Check|Resume check)$/}).waitFor();
 }
 await catalogueWithoutGroupBy.close();
 const helpPage=await browser.newPage({viewport:{width:320,height:780},isMobile:true,hasTouch:true});
 await helpPage.clock.install();
 for(const [year,id,path] of [
  [9,"osmosis","/science-catch-up/lesson/?topic=osmosis"],
  [10,"vaccine-memory","/science-catch-up/lesson/?topic=vaccine-memory&year=10"],
  [11,"wave-motion","/science-catch-up/lesson/?topic=wave-motion&year=11"],
 ]){
  await helpPage.goto(base+path);
  const card=helpPage.locator("[data-catchup-check]:not(details *)").first();
  await card.waitFor();
  const hint=card.locator("details").filter({has:helpPage.locator("summary",{hasText:"Hint"})}).first();
  await hint.locator("summary").first().tap();
  assert((await hint.locator(":scope > p").first().innerText()).trim().length>10,id+": hint text");
  await helpPage.waitForTimeout(200);
  const answer=hint.locator("details").filter({has:helpPage.locator("summary",{hasText:"Show answer"})});
  assert.equal(await answer.isVisible(),false,id+": Show answer waits for the hint");
  await helpPage.clock.fastForward("00:12");await helpPage.waitForTimeout(100);
  assert(await answer.isVisible(),id+": Show answer after the hint "+JSON.stringify(await hint.evaluate(e=>({open:e.open,html:e.outerHTML.slice(0,400)}))));
  await answer.locator("summary").tap();
  assert((await answer.locator("p").innerText()).trim().length>3,id+": answer text");
  const reteach=card.getByRole("link",{name:/Reteach/});
  assert((await reteach.getAttribute("href")).startsWith("#"),id+": Reteach links to the teaching");
  await completeInlineLesson(helpPage);
  const saved=await helpPage.evaluate(key=>JSON.parse(localStorage.getItem("narajos.catchup.v1."+key)),year+"."+id);
  assert.equal(saved.done,true,id+": completion saved");
 }
 await helpPage.close();
 const seniorLessonIds=new Set();
 for(const [year,count] of [[10,11],[11,11]]){
  await pilotPage.goto(base+"/science-catch-up/?year="+year);
  assert(await pilotPage.getByText("Choose a lesson to study a topic, or select Revise for practice questions.",{exact:true}).isVisible());
  assert(await pilotPage.getByRole("link",{name:"Open GCSE revision"}).isVisible());
  const topicCards=pilotPage.locator(".school-topic-list > li");
  assert.equal(await topicCards.count(),count);
  for(const topic of await topicCards.all()){
   assert(await topic.locator(".school-concept-list a").count()>0);
   assert(await topic.getByRole("link",{name:/^Revise and practise/}).isVisible());
  }
  const urls=await pilotPage.locator(".school-concept-list a").evaluateAll(links=>links.map(a=>a.href));
  for(const url of urls){
   const id=new URL(url).searchParams.get("topic");
   await pilotPage.goto(url);
   if(id==="respiration-exercise"){
    const routes=pilotPage.getByRole("navigation",{name:"Learning routes"});
    assert.equal(await routes.getByRole("link",{name:"Revise",exact:true}).getAttribute("aria-current"),"page","Respiration opens in Revise by default");
    assert(await pilotPage.locator(".school-check-inline").getByRole("radio").first().isVisible(),"Default respiration entry offers a revision question");
    const learnURL=new URL(url);
    learnURL.searchParams.set("route","learn");
    await pilotPage.goto(learnURL.href);
   }
   await pilotPage.locator("#catchup-evidence").waitFor({timeout:10000});
   assert(await pilotPage.locator("#catchup-evidence").locator('.catchup-picture,.gcse-catchup-punnett,.school-lesson-table').count()>0,id);
   if(id==="respiration-exercise") assert(await pilotPage.locator("#catchup-evidence").locator('.catchup-picture,.gcse-catchup-punnett,.school-lesson-table').first().isVisible(),"Respiration Learn visual is visible");
   if(id==="salt-electrolysis"){
    const chemistry=pilotPage.getByRole("link",{name:"← GCSE Chemistry · C4",exact:true});
    assert.equal(await chemistry.count(),1,id);
    assert.equal(await chemistry.getAttribute("href"),"/gcse/#topic-c4",id);
   } else assert.equal(await pilotPage.getByRole("link",{name:"← Year "+year+" topics"}).count(),1,id);
   assert((await pilotPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,id+" overflows at phone width");
   seniorLessonIds.add(id);
  }
 }
 assert.equal(seniorLessonIds.size,49);
 await pilotPage.goto(base+"/science-catch-up/lesson/?topic=vaccine-memory&year=10");
 await pilotPage.locator("[data-catchup-check]").first().waitFor();
 {
  const first=pilotPage.locator("[data-catchup-check]:not(details *)").first();
  await first.getByRole("radio",{name:"Any body cell",exact:true}).click();
  await first.getByRole("button",{name:"Check",exact:true}).click();
  assert(await first.locator(".ks3-feedback").filter({hasText:"Recognition depends on the antigen"}).isVisible());
  await completeInlineLesson(pilotPage,["Specific antigens","Their immune system has already responded to its antigens.","The virus lacks the bacterial targets of antibiotics.","Those antibodies may not bind to the new pathogen’s antigens."]);
 }
 const vaccinationRevision=pilotPage.locator(".school-completion").getByRole("link",{name:"Revise: Vaccination",exact:true});
 assert.equal(await vaccinationRevision.getAttribute("href"),"/gcse/#lesson-b3-vaccination");
 await vaccinationRevision.click();
 await pilotPage.waitForURL(base+"/gcse/#lesson-b3-vaccination");
 await pilotPage.locator("#qf legend").waitFor();
 // Open the same teaching from the course topic and retain the old filtered catalogue.
 await pilotPage.goto(base+"/science-catch-up/?topic=b3");
 await pilotPage.getByRole("link",{name:"Vaccination and the immune response",exact:true}).waitFor();
 assert.equal(await pilotPage.locator(".school-topic-list > li").count(),1);
 await pilotPage.goto(base+"/gcse/#topic-b3");
 await pilotPage.locator('li.hub-row[data-lesson="b3-vaccination"] a.hub-row-title').click();
 await pilotPage.locator(".school-completion").waitFor();
 await pilotPage.goto(base+"/science-catch-up/?year=11");
 await pilotPage.evaluate(()=>localStorage.setItem("gcse-test-progress","kept"));
 const clearCatchup=pilotPage.getByRole("button",{name:"Delete saved work for these lessons",exact:true});
 const clearDialog=pilotPage.getByRole("dialog",{name:"Delete saved work for these lessons?"});
 await clearCatchup.click();
 await clearDialog.getByRole("button",{name:"Cancel",exact:true}).click();
 assert(await pilotPage.evaluate(()=>!!localStorage.getItem("narajos.catchup.v1.9.osmosis")));
 await clearCatchup.click();
 await clearDialog.getByRole("button",{name:"Delete saved work",exact:true}).click();
 await pilotPage.getByText("Saved lesson progress cleared.",{exact:true}).waitFor();
 assert(await clearCatchup.isHidden());
 assert.deepEqual(await pilotPage.evaluate(()=>[Object.keys(localStorage).filter(k=>k.startsWith("narajos.catchup.v1.")),localStorage.getItem("gcse-test-progress")]),[[],"kept"]);
 await pilotPage.goto(base+"/science-catch-up/lesson/?topic=osmosis");
 await pilotPage.locator("[data-catchup-check]").first().waitFor();
 await pilotPage.evaluate(()=>{window.name="kstest";});
 await pilotPage.goto(base+"/gcse/#topic-p2");
 await pilotPage.waitForFunction(()=>!!window.__k);
 const diagramTasks=await pilotPage.evaluate(()=>window.__k.ev(
  '[["b1","cells","rootProfile"],["c2","covalent","waterMissing"],["p2","resistance","voltmeterPlace"],["b6","alleles","punnett"]].map(([topic,concept,fig])=>DATA[topic].byId[concept].qs.filter(q=>q.fig===fig).map(q=>q.t+":"+q.a))'
 ));
 assert.deepEqual(diagramTasks.slice(0,3),[["mcq:1","mcq:2"],["mcq:1"],["tap:1"]]);
 assert(diagramTasks[3].includes("multi:0,1,2"));
  await pilotPage.close();
 }
 const desktop=await browser.newPage({viewport:{width:1280,height:900}});
 await desktop.goto(base+"/",{waitUntil:"load"});
 assert(await desktop.title(),"Homepage title missing");
 assert.equal(await desktop.title(),"Learning & Teaching in Science | Narajos");
 assert(await desktop.getByRole("heading",{name:"Learning & Teaching in Science",exact:true}).isVisible());
 assert(await desktop.getByRole("heading",{name:"Choose your course",exact:true}).isVisible());
 const courseRoutes=[["KS3 Science","/ks3/"],["Combined Science","/gcse/?course=combined"],["Triple Science","/gcse/?course=triple"],["AQA A-level Biology","/alevel/"],["OCR Biology A","/ocr-biology-a/"],["Cambridge OCR AAQ Human Biology","/human-biology/"]];
 assert.equal(await desktop.locator(".home-courses a").count(),courseRoutes.length);
 for(const [name,route] of courseRoutes){
  const card=desktop.locator(".home-courses").getByRole("link",{name,exact:true});
  assert.equal(await card.count(),1,`Missing ${name} course entrance`);
  assert.equal(await card.getAttribute("href"),route);
  await card.click();
  // The GCSE page reads ?course= once, saves it and then drops it from the address.
  await desktop.waitForURL(base+route.split("?")[0]);
  if(route.includes("?course=")) assert.equal(await desktop.evaluate(()=>document.documentElement.dataset.gcseCourse),route.split("=")[1]);
  assert(await desktop.locator("main h1").first().isVisible(),`${name} destination did not render`);
  if(route==="/ks3/") {
   assert(await desktop.locator("#year-7 summary").isVisible());
   assert(await desktop.locator("#year-8 summary").isVisible());
  }
  await desktop.goto(base+"/");
 }
 assert(await desktop.getByRole("heading",{name:"Models and simulations",exact:true}).isVisible());
 assert(await desktop.getByRole("heading",{name:"Teaching tools",exact:true}).isVisible());
 assert.deepEqual(await desktop.locator(".home-option--sim .home-links a").evaluateAll(links=>links.map(a=>a.pathname)),["/teaching/simulations/","/teaching/enzyme-investigations/"]);
 assert((await desktop.locator(".home-philosophy").innerText()).includes("complement classroom teaching"),"Public purpose statement missing");
 assert.deepEqual(await desktop.locator(".home-option--questions .home-links a").evaluateAll(links=>links.map(a=>a.pathname)),["/teacher/","/teaching/focused-writing/"]);
 const homeMenu=desktop.locator(".site-nav details").first();
 await homeMenu.locator("summary").click();
 assert(await homeMenu.locator('a[href="/human-biology/"]').isVisible(),"Human Biology missing from homepage dropdown");
 assert.equal(await homeMenu.getByRole("link",{name:/^Year (7|8|9|10|11)$/}).count(),5);
 for(const [label, route, heading] of [
 // Each course front asks what the student is revising ; the course name is in the top bar.
  ["A-level Biology", "/alevel/", null],
  ["Human Biology", "/human-biology/", "Cambridge OCR AAQ"]
 ]){
  await homeMenu.getByRole("link",{name:label,exact:true}).press("Enter");
  await desktop.waitForURL(base+route);
  await desktop.getByRole("heading",{name:"What are we revising today?",exact:true,level:1}).waitFor();
  if(heading) await desktop.locator("main .cf-sub").getByText(heading,{exact:true}).waitFor();
  await desktop.goto(base+"/");
  await homeMenu.locator("summary").press("Enter");
 }
 await homeMenu.locator("summary").press("Enter");
 const navTargets=await desktop.locator(".site-nav a").evaluateAll(links=>links.map(a=>[a.getAttribute("href"),a.textContent]));
 assert.deepEqual(navTargets.slice(0,11).map(([route])=>route),[
  "/ks3/", "/gcse/", "/alevel/", "/human-biology/", "/teaching/simulations/", "/dictionary/",
  ...[7,8,9,10,11].map(year=>"/science-catch-up/?year="+year)
 ]);
 for(const path of ["/teaching/","/privacy/","/about/","/teaching/simulations/","/teaching/focused-writing/"]){
  await desktop.goto(base+path);
  assert.deepEqual(await desktop.locator(".site-nav a").evaluateAll(links=>links.map(a=>[a.getAttribute("href"),a.textContent])),navTargets);
 }
 await desktop.goto(base+"/");
 const menus=desktop.locator(".site-nav details");
 await menus.nth(0).locator("summary").click();
 await menus.nth(1).locator("summary").click();
 await desktop.waitForFunction(()=>!document.querySelectorAll(".site-nav details")[0].open);
 assert(await menus.nth(1).evaluate(el=>el.open),"Second dropdown did not open");
 await desktop.locator("h1").click();
 await desktop.waitForFunction(()=>![...document.querySelectorAll(".site-nav details")].some(el=>el.open));
 await menus.nth(0).locator("summary").click();
 await desktop.keyboard.press("Escape");
 await desktop.waitForFunction(()=>!document.querySelector(".site-nav details").open);
 assert(await menus.nth(0).locator("summary").evaluate(el=>document.activeElement===el),"Escape did not return focus to menu summary");
 const teacherMenu=desktop.locator(".site-nav .teacher-menu");
 await teacherMenu.locator("summary").click();
 assert(await teacherMenu.getByRole("link",{name:"Science writing practice",exact:true}).isVisible());
 assert(await teacherMenu.getByRole("link",{name:"Retrieval questions",exact:true}).isVisible());
 await teacherMenu.getByRole("link",{name:"Science writing practice",exact:true}).click();
 await desktop.getByRole("heading",{name:"Science writing practice",exact:true,level:1}).waitFor();
 assert.equal(await desktop.locator("main textarea").count(),0,"The chooser should contain links to activities");
 for (const thumbnail of await desktop.locator(".writing-choices img").all()) {
  await thumbnail.scrollIntoViewIfNeeded();
  await thumbnail.evaluate(image=>image.decode());
  assert(await thumbnail.evaluate(image=>image.naturalWidth>0 && image.alt===""),"Writing route thumbnails should load beside their text labels");
 }
 await screen(desktop,"focused-writing");
 await desktop.goto(base+"/");
 await screen(desktop,"home-structure");
 await checkPage(desktop,"teaching");
 const companionCards=desktop.locator('a.app-card[href="/gcse/"],a.app-card[href="/alevel/"],a.app-card[href="/human-biology/"]');
 assert.equal(await companionCards.count(),3,"Teaching overview must show three learner applications");
 assert(await desktop.locator('a[href="/teacher/"]').count(),"Teaching tool should remain discoverable");
 await screen(desktop,"teaching-overview");
 await checkPage(desktop,"teaching/simulations");
 const simulationCards=desktop.locator(".simulation-list a.sim-card");
 const expectedDestinations=[
  "/teaching/simulations/enzyme-kinetics/", "/teaching/simulations/enzyme-inhibition/?board=ocr",
  "/alevel/muscle-contraction/", "/alevel/synapse/", "/alevel/summation/", "/alevel/synapse-drugs/", "/alevel/water-potential/", "/alevel/species-distribution/", "/teaching/simulations/cardiac-cycle/?board=ocr",
  "https://phet.colorado.edu/sims/html/neuron/latest/neuron_all.html", "/alevel/beetroot/", "/alevel/chromatography/",
  "/alevel/#practical-8-simulation", "/alevel/respiration/", "/alevel/#practical-10-simulation",
  "/alevel/glucose-calibration/", "/teaching/simulations/cell-fractionation/", "/teaching/simulations/kidney/?board=ocr", "/teaching/simulations/lac-operon/", "/teaching/simulations/gene-control/", "/teaching/simulations/mitosis-apoptosis/", "/teaching/simulations/eye/", "/teaching/simulations/motion-graphs/", "/teaching/simulations/acceleration-practical/", "/teaching/simulations/falling-and-parachutes/", "/teaching/simulations/molecular-biology/", "/teaching/simulations/gene-expression-mutation/", "/teaching/simulations/gene-technologies/",
  "/teaching/simulations/bioenergetics/", "/alevel/#practical-12-simulation"
 ];
 assert.equal(await desktop.locator('.simulation-list .sim-card').count(),await simulationCards.count(),"Each simulation card must be a link");
 const destinations=await simulationCards.evaluateAll(cards=>cards.map(card=>card.getAttribute('href')));
 assert(destinations.every(Boolean),"Every simulation card must have a destination");
 for(const href of expectedDestinations) assert.equal(destinations.filter(value=>value===href).length,1,`Missing or duplicate simulation card: ${href}`);
 assert.equal(new Set(destinations).size,destinations.length,"Duplicate simulation catalogue destination");
 const neuronCard=simulationCards.filter({has:desktop.getByRole("heading",{name:"Neuron: action potential",exact:true})});
 assert.equal(await neuronCard.count(),1);
 assert.equal(await neuronCard.getAttribute("href"),"https://phet.colorado.edu/sims/html/neuron/latest/neuron_all.html");
 assert.equal(await neuronCard.getAttribute("target"),"_blank");
 const beetrootCard=simulationCards.filter({has:desktop.getByRole("heading",{name:"Membrane permeability in beetroot",exact:true})});
 assert.equal(await beetrootCard.count(),1);
 assert.equal(await beetrootCard.locator(".sim-meta").innerText(),"A-level Biology · AQA required practical 4");
 assert.equal(await beetrootCard.getAttribute("href"),"/alevel/beetroot/");
 await beetrootCard.click();
 await desktop.waitForURL("**/alevel/beetroot/");
 await desktop.getByRole("heading",{name:"Membrane permeability in beetroot",exact:true}).waitFor();
 await desktop.goBack();
 const glucoseCard=simulationCards.filter({has:desktop.getByRole("heading",{name:"Glucose calibration",exact:true})});
 assert.equal(await glucoseCard.count(),1);
 assert.equal(await glucoseCard.locator(".sim-meta").innerText(),"A-level Biology · AQA required practical 11");
 assert.equal(await glucoseCard.getAttribute("href"),"/alevel/glucose-calibration/");
 assert(!(await simulationCards.first().innerText()).includes("Open simulation"),"Redundant simulation CTA is still visible");
 await simulationCards.first().click();
 await desktop.waitForURL("**/teaching/simulations/enzyme-kinetics/");
 await desktop.goBack();
 await screen(desktop,"simulation-catalogue");
 await checkPage(desktop,"alevel");
 await desktop.goto(base+"/alevel/#catchup");
 await desktop.waitForURL("**/alevel/#catchup");
 const selectorPaperGroups=desktop.locator(".catchup-paper-group");
 await selectorPaperGroups.first().waitFor({state:"visible",timeout:10000});
 assert.equal(await selectorPaperGroups.count(),2,"A-level catch-up should have Paper 1 and Paper 2 columns");
 assert((await selectorPaperGroups.nth(0).innerText()).includes("Topic 4"),"Left column must contain Topics 1–4");
 assert((await selectorPaperGroups.nth(1).innerText()).includes("Topic 8"),"Right column must contain Topics 5–8");
 const settingsLink=desktop.locator(".settings-shortcut");
 assert(await settingsLink.isVisible(),"Settings shortcut missing from A-level header");
 assert((await settingsLink.boundingBox()).x>600,"Settings should sit at the right-hand side of the header");
 assert((await settingsLink.boundingBox()).width<=46,"Settings should be a compact icon on desktop");
 assert(await settingsLink.getAttribute("aria-label"),"Icon-only Settings needs an accessible name");
 for(const width of [1024,1280]){
  await desktop.setViewportSize({width,height:900});
  const gear=await settingsLink.boundingBox();
  const brand=await desktop.locator(".top-inner .brand").boundingBox();
  assert(gear.x>=brand.x+brand.width+8||gear.y>=brand.y+brand.height||brand.y>=gear.y+gear.height,"Settings overlaps or crowds the course name on a laptop");
 }
 const flashHome=await browser.newPage({viewport:{width:320,height:844},hasTouch:true});
 for(const subject of ["alevel","gcse"]) for(const width of [320,390]){
  await flashHome.setViewportSize({width,height:844});
  await flashHome.goto(base+"/"+subject+"/");
  const link=flashHome.locator('main a[href="#flashcards"]');
  await link.waitFor({state:"visible"});
  assert.equal(await link.count(),1,subject+" Flashcards home entry");
  assert((await flashHome.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,subject+" home overflows at "+width);
  await link.click();
  await flashHome.getByRole("heading",{name:"Flashcards",exact:true}).waitFor();
 }
 await flashHome.close();
 await desktop.locator('a[href="#catchup-a1"]').first().click();
 await desktop.waitForURL("**/alevel/#catchup-a1");
 const firstConcept=desktop.locator('a[href^="#catchup-a1-"]').first();
 await firstConcept.waitFor({state:"visible",timeout:10000}).catch(async()=>{throw new Error("A-level catch-up concepts not rendered: "+(await desktop.locator("main").innerText()).slice(0,700));});
 await firstConcept.click();
 await desktop.locator("section.companion-key").waitFor({state:"visible",timeout:10000});
 assert((await desktop.locator("main").innerText()).includes("Key idea"),"A-level key knowledge step not visible");
 await screen(desktop,"alevel-catchup");
 await desktop.goto(base+"/alevel/#catchup-a1-enzfactors",{waitUntil:"load"});
 const enzymeRateVisual=desktop.getByRole("img",{name:/With enzyme concentration and other conditions fixed/});
 await enzymeRateVisual.waitFor({state:"visible"});
 assert.equal(await desktop.locator(".kc-simulation-link").count(),2,"Enzyme catch-up should link to both relevant simulations");
 assert.match(await enzymeRateVisual.getAttribute("aria-label"),/rate curve rises.*plateau/,"Accessible enzyme schematic missing");
 await screen(desktop,"alevel-enzyme-visual");

 await checkPage(desktop,"human-biology");
 assert(await desktop.getByRole("heading",{name:"Externally assessed units",exact:true}).isVisible());
 assert.equal(await desktop.locator(".hb-nea-list a").count(),6);
 assert.equal(await desktop.locator("main").evaluate(el=>getComputedStyle(el).outlineStyle),"none","Main-content focus outline should not frame the whole app");
 await desktop.goto(base+"/human-biology/#challenge/f170");
 // Unit overview: step 1 topics, step 2 whole-unit Revise/Challenge links (no competing route tabs).
 assert.equal(await desktop.getByRole("navigation",{name:"Learning routes"}).count(),0);
 assert(await desktop.getByRole("heading",{name:/Start with a topic/}).isVisible());
 assert.equal(await desktop.locator('.hb-practice-pills a[href="#challenge/f170/unit-revise"]').count(),1);
 assert.equal(await desktop.locator('.hb-practice-pills a[href^="#unit/f170?route="]').count(),0,"Unit page has one Mixed questions button, not Revise and Challenge");
 // The overview no longer carries a row of separate practice buttons.
 for(const gone of [/Exam-style focus/,/Fix mistakes/,/Quick mix/,/Explanation practice/])assert.equal(await desktop.getByRole("link",{name:gone}).count(),0,"Overview should not list "+gone);
 await desktop.setViewportSize({width:320,height:800});
 await checkReadingSpacing(desktop,"F170 start");
 await desktop.setViewportSize({width:1280,height:900});
 // Hint is available immediately; editing an answer does not postpone Help.
 // Exercise the support controls and an answer choice by keyboard.
 await desktop.goto(base+"/human-biology/#skills/f170/units");
 await desktop.getByRole("button",{name:"Now try one"}).click();
 // Make a guaranteed wrong attempt: option order is shuffled, so the last option
 // can be correct and repeated guesses can advance into a numeric-only level.
 const unitsTask=await desktop.evaluate(()=>{
  const s=JSON.parse(localStorage.getItem("narajos-human-challenge-v2-session"));
  const g=s.generated[s.index];return window.KeystoneHumanSkills.generate(s.skillId,g.level,g.seed);
 });
 assert.equal(unitsTask.type,"single");
 const wrongUnitsChoice=(unitsTask.correct+1)%unitsTask.options.length;
 await desktop.locator('input[name="kchoice"][value="'+wrongUnitsChoice+'"]').check();
 await desktop.getByRole("button",{name:"Check",exact:true}).click();
 await desktop.getByRole("button",{name:"Try again",exact:true}).click();
 const hint=desktop.locator('[data-k-action="hint"]');
 assert(await hint.isVisible(),"Hint must be available immediately");
 await hint.focus();await desktop.keyboard.press("Enter");
 await desktop.locator('[data-hint-content]').waitFor();
 const help=desktop.locator('[data-k-action="help"]');
 assert(await help.isHidden(),"Answer-explaining Help must initially be hidden");
 await desktop.waitForTimeout(6000);
 await desktop.locator('input[name="kchoice"]').first().focus();
 await desktop.keyboard.press("Space");
 await desktop.waitForTimeout(1500);
 assert(await help.isHidden(),"Help must remain hidden until ten seconds after Hint");
 await help.waitFor({state:"visible",timeout:5000});
 assert.match(await help.innerText(),/Show answer/);
 await help.focus();await desktop.keyboard.press("Enter");
 assert(await desktop.locator('[data-help-content]').isVisible(),"Keyboard activation must open Help");
 assert(await desktop.locator('input[name="kchoice"]').first().isChecked(),"Opening support must preserve the answer");
 await desktop.getByRole("link",{name:"← Leave this set"}).click();
 await desktop.getByRole("link",{name:"← Home",exact:true}).click();
 // Generated skills use the same real DOM checker and navigation protection.
 await desktop.locator('.hb-unit-list a[href="#challenge/f170"]').click();
 await desktop.getByRole("link",{name:"Skills Practice",exact:true}).click();
 await desktop.getByRole("link",{name:"All skills",exact:true}).click();
 await desktop.waitForURL("**/#skills");
 await desktop.locator(".k-skill-card").nth(23).waitFor();
 assert.equal(await desktop.locator(".k-skill-card").count(),24);
 await screen(desktop,"human-skills-desktop");
 await desktop.locator('a[href="#skills/f170/magnification"]').click();
 await desktop.getByRole("heading",{name:"Worked example",exact:true}).waitFor();
 await desktop.getByRole("button",{name:"Now try one"}).click();
 await desktop.locator(".k-question-view").waitFor();
 assert(await desktop.locator(".k-reading-context").isVisible());
 assert.equal(await desktop.getByRole("button",{name:"Listen to the question"}).count(),0);
 for(let i=0;i<10;i++){
  const task=await desktop.evaluate(()=>{
   const s=JSON.parse(localStorage.getItem("narajos-human-challenge-v2-session"));
   const g=s.generated[s.index];return window.KeystoneHumanSkills.generate(s.skillId,g.level,g.seed);
  });
  if(task.type==="single"){await desktop.locator('input[name="kchoice"][value="'+task.correct+'"]').focus();await desktop.keyboard.press("Space");}
  else await desktop.locator("#k-number").fill(String(task.correct));
  if(await desktop.locator('[data-k-action="check"]').count())await desktop.locator('[data-k-action="check"]').click();
  await desktop.locator(".k-feedback.correct").waitFor();
  if(i===2){
   await desktop.reload();await desktop.locator(".k-feedback.correct").waitFor();
   // Leaving saves and goes, with no box; the set resumes where it was.
   const setRoute=await desktop.evaluate(()=>location.hash);
   await desktop.getByRole("link",{name:"← Leave this set"}).click();
   assert(await desktop.locator("#leave-dialog").isHidden());
   await desktop.goto(base+"/human-biology/"+setRoute);await desktop.locator(".k-feedback.correct").waitFor();
  }
  await desktop.locator('[data-k-action="next"]').click();
 }
 await desktop.getByRole("heading",{name:"Skills set complete"}).waitFor();
 await desktop.getByRole("button",{name:"Practise this skill again"}).click();
 await desktop.locator(".k-question-view").waitFor();
 await desktop.getByRole("link",{name:"← Leave this set"}).click();
 await desktop.getByRole("heading",{name:"Skills practice",exact:true}).waitFor();
 await desktop.getByRole("link",{name:"Resume practice"}).click();
 await desktop.locator(".k-question-view").waitFor();
 await desktop.getByRole("link",{name:"← Leave this set"}).click();
 await desktop.goto(base+"/human-biology/#skills/f171/rate");
 await desktop.locator(".k-skill-graph svg").waitFor();
 await screen(desktop,"human-skill-graph");
 await desktop.goto(base+"/human-biology/#catchup/f171",{waitUntil:"load"});
 const immuneArea=desktop.locator(".hb-unit-area-f171").filter({has:desktop.locator('a[href="#catchup/f171/3.2.2"]')});
 await immuneArea.locator('a[href="#catchup/f171/3.2.2"]').click();
 await desktop.locator(".k-catchup-concept").waitFor({state:"visible",timeout:10000});
 assert((await desktop.locator("main").innerText()).includes("Vaccine types"),"F171 vaccine catch-up not visible");
 await desktop.goto(base+"/human-biology/#catchup/f171/3.2.2/1");
 await desktop.getByRole("heading",{name:"Key idea 2"}).waitFor({state:"visible",timeout:10000});
 assert((await desktop.locator("main").innerText()).includes("Key idea 2"),"Catch-up step did not advance");
 await screen(desktop,"human-vaccines");
 await desktop.goto(base+"/human-biology/#catchup/f170/3.2.1",{waitUntil:"load"});
 // One-page lesson: one reflex arc drawing sits with the teaching.
 await desktop.locator(".hb-sequence").waitFor({state:"visible"});
 assert((await desktop.locator('img[src$="/reflex-pathway.svg"]').count())>=1,"Reflex arc drawing missing");
 assert.equal(await desktop.locator('science-sequence[kind="reflex"]').count(),0);
 // 1.1.2 is a one-page lesson: its micrographs load beside the comparison table.
 await desktop.goto(base+"/human-biology/#catchup/f170/1.1.2",{waitUntil:"load"});
 await desktop.locator(".hb-sequence").waitFor();
 const microscopeSection=desktop.locator(".hb-seq-input",{hasText:"What kind of representation am I reading?"});
 for(const micrograph of await microscopeSection.locator("img[src$='.webp']").all()){
  await micrograph.scrollIntoViewIfNeeded();
  assert(await micrograph.evaluate(async img=>{await img.decode();return img.naturalWidth>0;}));
 }
 await desktop.goto(base+"/human-biology/#catchup/f170/2.1.2",{waitUntil:"load"});
 await desktop.locator(".kc-simulation-link").waitFor({state:"visible"});
 assert((await desktop.locator(".kc-simulation-link").getAttribute("href"))==="/teaching/simulations/cardiac-cycle/","Heart concept should link to cardiac-cycle simulation");
 await screen(desktop,"human-cardiac-visual");
 const heartVideo=desktop.locator(".kc-video");
 await heartVideo.getByText("Video · Blood flow through the heart",{exact:true}).press("Enter");
 const hhmi=heartVideo.getByRole("link",{name:/HHMI BioInteractive/});
 assert.equal(await hhmi.getAttribute("href"),"https://www.biointeractive.org/classroom-resources/heart-function");
 assert.equal(await hhmi.getAttribute("target"),"_blank");
 await heartVideo.getByText("Check your answer",{exact:true}).press("Enter");
 await heartVideo.getByText(/enters the left atrium/).waitFor();
 await desktop.goto(base+"/alevel/#catchup-a6-synapse",{waitUntil:"load"});
 const synapseVideo=desktop.locator(".kc-video");
 await synapseVideo.locator(":scope > summary").click();
 assert(await synapseVideo.evaluate(el=>el.open),"Video disclosure should open on activation");
 assert.match(await synapseVideo.locator("p").first().innerText(),/31:12\s+to\s+36:45/);
 const estruch=synapseVideo.getByRole("link",{name:/Miss Estruch/});
 assert.equal(await estruch.getAttribute("href"),"https://www.youtube.com/watch?v=DVqHoZTZedw&t=1872s");
 assert.equal(await synapseVideo.locator("iframe").count(),0);
 await desktop.goto(base+"/human-biology/#catchup/f170/3.3.1",{waitUntil:"load"});
 const reproductiveOverview=desktop.locator(".kc-visual-art svg");
 await reproductiveOverview.getByText("cervical canal",{exact:true}).waitFor();
 assert(await reproductiveOverview.getByText("vagina",{exact:true}).isVisible());
 await desktop.emulateMedia({reducedMotion:"reduce"});
 await desktop.goto(base+"/human-biology/#catchup/f175/a1/2",{waitUntil:"load"});
 await desktop.locator("#krp-model").waitFor({state:"visible",timeout:10000});
 assert(await desktop.locator(".krp-diagram").isVisible(),"F175 anatomy simulation missing");
 assert(await desktop.locator(".krp-diagram").getByText("Cervix",{exact:true}).isVisible());
 assert(await desktop.locator(".krp-diagram").getByText("Cervical canal",{exact:true}).isVisible());
 assert(await desktop.locator(".krp-diagram").getByText("Vagina",{exact:true}).isVisible());
 await desktop.getByText("Look closer at the cervix",{exact:true}).click();
 assert(await desktop.getByText(/The cervix is the narrow lower part of the uterus/).isVisible());
 assert(await desktop.locator('[data-krp="lh"]').isHidden(),"LH should not appear before follicle maturation");
 await screen(desktop,"human-f175-anatomy");
 await desktop.locator('[data-krp="fsh"]').press("Enter");
 await desktop.locator('[data-krp="lh"]').waitFor({state:"visible",timeout:8000});
 assert(await desktop.locator('[data-krp="lh"]').evaluate(el=>el===document.activeElement),"Focus should move to LH when the follicle is ready");
 assert((await desktop.locator(".krp-status").innerText()).includes("LH surge"),"Mature follicle should introduce LH surge");
 assert(await desktop.locator("#krp-follicle").isVisible(),"Mature follicle must be visible in the diagram");
 await desktop.locator('[data-krp="lh"]').click();
 const spermEntry=desktop.getByRole("button",{name:"Sperm entry on the diagram"});
 await spermEntry.focus();
 await desktop.keyboard.press("Enter");
 assert.equal(await spermEntry.getAttribute("aria-disabled"),"true");
 await desktop.locator('[data-krp="fert"]').waitFor({state:"visible",timeout:8000});
 await desktop.getByRole("status").filter({hasText:"are in the same oviduct"}).waitFor();
 assert(await desktop.locator("#krp-egg").isVisible() && await desktop.locator("#krp-sperm").isVisible(),"Gametes must appear in the diagram");
 await desktop.locator('[data-krp="fert"]').click();
 await desktop.getByRole("status").filter({hasText:"The blastocyst is now shown in the uterus"}).waitFor();
 assert(await desktop.locator("#krp-blastocyst").isVisible(),"The blastocyst must be distinct from the earlier cleavage stage");
 await screen(desktop,"human-f175-embryo");
 await desktop.locator('[data-krp="reset"]').click();
 assert(await desktop.locator('[data-krp="lh"]').isHidden(),"Reset should hide LH until follicle matures");
 await desktop.locator('[data-krp="sperm"]').click();
 await desktop.getByRole("status").filter({hasText:"The representative sperm has reached an oviduct."}).waitFor();
 await desktop.getByRole("button",{name:/^Select right ovary/}).click();
 await desktop.locator('[data-krp="lh"]').click();
 await desktop.getByRole("status").filter({hasText:"The representative sperm is in the other oviduct"}).waitFor();
 assert(await desktop.locator('[data-krp="fert"]').isHidden());
 await desktop.goto(base+"/human-biology/#challenge/f171/case-follow-up-response");
 await desktop.getByRole("table",{name:"Fictional booking data"}).waitFor();
 assert(await desktop.getByRole("rowheader",{name:"A · reminder text"}).isVisible());
 await desktop.getByRole("link",{name:"← Leave this set"}).click();
 await desktop.waitForURL("**/#challenge/f171");
 await desktop.getByRole("heading",{name:"Health and disease",exact:true,level:1}).waitFor();


 await desktop.goto(base+"/human-biology/#challenge/f171/a3",{waitUntil:"load"});
 await desktop.locator(".k-question-view").waitFor({state:"visible"});
 const counts=await desktop.evaluate(()=>({engine:window.KeystoneHumanChallenge?.questionCount,bank:window.KeystoneHumanChallenges?.questions.length}));
 assert(counts.bank>=602,"Live question bank unexpectedly reduced");
 assert.equal(counts.engine,counts.bank,"Live engine did not load the complete question bank");
 assert((await desktop.locator("main").innerText()).length>90,"Question activity is blank");
 // Saved work: the site home link leaves straight away.
 await desktop.locator("#site-home").click();
 await desktop.waitForURL(base+"/");
 await screen(desktop,"homepage");

 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await mobile.goto(base+"/",{waitUntil:"load"});
 await mobile.locator(".home-philosophy").waitFor({state:"visible"});
 const mobileMenu=mobile.locator(".site-nav details").first();
 await mobileMenu.locator("summary").click();
 assert(await mobileMenu.locator('a[href="/human-biology/"]').isVisible(),"Human Biology missing from mobile homepage dropdown");
 assert((await mobile.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth))<=3,"Mobile homepage has horizontal overflow");
 await mobile.setViewportSize({width:320,height:780});
 assert.equal(await mobileMenu.getByRole("group",{name:"Browse by year"}).getByRole("link").count(),5);
 assert.equal(await mobileMenu.getByRole("group",{name:"Courses"}).getByRole("link").count(),4);
 const dropdown=await mobileMenu.locator(".site-dropdown").boundingBox();
 assert(dropdown.x>=0&&dropdown.x+dropdown.width<=321,"The grouped menu must fit a narrow phone");
 await mobile.setViewportSize({width:390,height:844});
 await screen(mobile,"home-mobile");
 for(const name of ["teaching","teaching/simulations","privacy","about","alevel","human-biology"]){
  await checkPage(mobile,name);
  if(name==="teaching"||name==="alevel"||name==="human-biology")await screen(mobile,name.replaceAll("/","-")+"-mobile");
 }
 await mobile.goto(base+"/human-biology/#catchup/f175/a1/2",{waitUntil:"load"});
 await mobile.locator("#krp-model").waitFor({state:"visible"});
 assert((await mobile.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth))<=3,"F175 diagram must fit the page width");
 assert((await mobile.locator(".krp-view").evaluate(el=>el.scrollWidth<=el.clientWidth+2)),"F175 labelled diagram must fit the phone screen without scrolling sideways");
 assert.equal(await mobile.getByRole("button",{name:/follow the current stage|enlarge|zoom/i}).count(),0,"F175 diagram has no zoom or enlarge control");
 assert.equal(await mobile.locator(".krp-diagram").getAttribute("viewBox"),"0 0 900 600");
 await screen(mobile,"human-f175-mobile");
 await mobile.goto(base+"/human-biology/#skills");
 await mobile.getByRole("heading",{name:"Skills practice",exact:true}).waitFor();
 assert((await mobile.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth))<=3,"Skills menu overflows on phone");
 assert.equal(await mobile.getByRole("navigation",{name:"Human Biology app navigation"}).count(),0);
 await screen(mobile,"human-skills-mobile");
 await mobile.locator('a[href="#skills/f171/rate"]').click();
 await mobile.locator(".k-skill-graph svg").waitFor();
 assert((await mobile.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth))<=3,"Skills graph overflows on phone");
 await mobile.getByText("Graph values in a table",{exact:true}).click();
 assert(await mobile.getByRole("table").isVisible(),"Accessible graph table cannot be opened");
 await screen(mobile,"human-skills-graph-mobile");
 // Shared site-return control must look and behave consistently across every page.
 const navPage=await browser.newPage({viewport:{width:1280,height:900}});
 navPage.on("pageerror",e=>errors.push("Shared navigation: "+e.message));
 let standard=null;
 await navPage.setViewportSize({width:320,height:800});
 await navPage.goto(base+"/");
 const homeFooter=navPage.locator("footer");
 const copyright=homeFooter.locator(".site-copyright");
 const constrained=await navPage.addStyleTag({content:".site-copyright { max-inline-size: 12ch; }"});
 assert(await copyright.evaluate(line=>{
  const name=line.querySelector("strong").getBoundingClientRect();
  const pronunciation=line.querySelector("em").getBoundingClientRect();
  return pronunciation.bottom>name.bottom && line.scrollWidth<=line.clientWidth+1;
 }),"The copyright must wrap within a narrow column");
 await constrained.evaluate(style=>style.remove());
 assert.equal(await homeFooter.getByRole("link",{name:"Privacy",exact:true}).getAttribute("href"),"/privacy/");
 assert.equal(await homeFooter.getByRole("link",{name:"About",exact:true}).getAttribute("href"),"/about/");
 await homeFooter.getByRole("link",{name:"Feedback",exact:true}).click();
 await navPage.waitForURL(base+"/about/#feedback");
 assert(await navPage.getByRole("heading",{name:"Feedback and suggestions"}).isVisible());
 assert.equal(await navPage.getByRole("link",{name:"support@narajos.com"}).getAttribute("href"),"mailto:support@narajos.com");
 await navPage.goto(base+"/");
 await homeFooter.getByRole("link",{name:"Terms of Use",exact:true}).click();
 await navPage.getByRole("heading",{name:"Terms of Use",exact:true}).waitFor();
 assert(await navPage.getByRole("heading",{name:"Third-party materials",exact:true}).isVisible());
 assert((await navPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"Terms overflow at phone width");
 await navPage.goto(base+"/science-catch-up/?year=8");
 assert(await navPage.locator("footer").getByRole("link",{name:"Terms of Use",exact:true}).isVisible());
 await navPage.setViewportSize({width:1280,height:900});

 const supporter=await browser.newPage({viewport:{width:320,height:780},isMobile:true,hasTouch:true});
 // The support form resets on pageshow. Wait for that lifecycle event before tapping.
 await supporter.addInitScript(()=>{
  window.addEventListener("pageshow",()=>{document.documentElement.dataset.smokePageShown="true";});
 });
 let kofiRequests=0;
 await supporter.route("https://ko-fi.com/narajos",route=>{
  kofiRequests++;
  return route.fulfill({status:200,contentType:"text/html",body:"<!doctype html><title>Ko-fi link test</title><h1>Ko-fi link test</h1>"});
 });
 await supporter.goto(base+"/");
 await supporter.locator("footer").getByRole("link",{name:"Support this website",exact:true}).tap();
 await supporter.getByRole("heading",{name:"Support this website",exact:true}).waitFor();
 await supporter.locator("html[data-smoke-page-shown]").waitFor({state:"attached"});
 const continueToKofi=supporter.getByRole("link",{name:"Continue to Ko-fi",exact:true});
 const adult=supporter.getByRole("checkbox",{name:"I am aged 18 or over.",exact:true});
 const outsideClass=supporter.getByRole("checkbox",{name:"I am not one of the website creator’s current students.",exact:true});
 assert.equal(await continueToKofi.getAttribute("href"),null);
 assert(await continueToKofi.isDisabled());
 await adult.tap();
 assert.equal(await continueToKofi.getAttribute("href"),null);
 await outsideClass.tap();
 assert.equal(await continueToKofi.getAttribute("href"),"https://ko-fi.com/narajos");
 await adult.tap();
 assert.equal(await continueToKofi.getAttribute("href"),null);
 await adult.tap();
 assert((await supporter.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"Support page overflows on a phone");
 assert.equal(kofiRequests,0,"The page must not contact Ko-fi before the visitor follows the link");
 await continueToKofi.tap();
 await supporter.getByRole("heading",{name:"Ko-fi link test",exact:true}).waitFor();
 assert.equal(kofiRequests,1);
 await supporter.goBack();
 await supporter.getByRole("heading",{name:"Support this website",exact:true}).waitFor();
 assert.equal(await continueToKofi.getAttribute("href"),null);
 assert(!(await adult.isChecked())&&!(await outsideClass.isChecked()));
 await supporter.setViewportSize({width:1280,height:900});
 assert((await supporter.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3);
 for(const path of ["/science-catch-up/","/science-catch-up/lesson/?topic=diffusion&year=10","/teaching/focused-writing/order/","/gcse/","/alevel/","/human-biology/","/teacher/"]){
  await supporter.goto(base+path);
  assert.equal(await supporter.locator('a[href="/support/"]').count(),0,"Support link in a learning or teaching activity "+path);
 }
 await supporter.close();

 const fq=await browser.newPage({viewport:{width:1280,height:900}});
 await fq.context().grantPermissions(["clipboard-read","clipboard-write"]);
 await fq.addInitScript(()=>{
  const open=window.open.bind(window);
  window.open=(...args)=>{
   const popup=open(...args);
   if(popup)popup.print=()=>{popup.document.documentElement.dataset.printCalled="true";};
   return popup;
  };
 });
 await fq.goto(base+"/teacher/");
 const setup=fq.getByRole("region",{name:"Set up",exact:true});
 await setup.getByRole("button",{name:"Year 11",exact:true}).click(); // a first visit asks for the year group
 await setup.getByRole("button",{name:"Do Now",exact:true}).click();
 assert.deepEqual((await setup.locator(".step h2").allTextContents()).map(x=>x.trim()),["Year","Topic"]);
 for(const year of [7,8,9,10,11]){
  const toggle=setup.getByRole("button",{name:"Year "+year,exact:true});
  await toggle.click();
  assert.equal(await toggle.getAttribute("aria-pressed"),"true");
  assert(await fq.locator("#lesson option").count()>0);
 }
 const topic=setup.getByLabel("Topic",{exact:true});
 assert.equal(await topic.inputValue(),await topic.locator("option").first().getAttribute("value"));
 await topic.selectOption({index:2});
 await setup.locator("#options summary").click();
 const remember=setup.getByRole("button",{name:"Remember",exact:true});
 const understanding=setup.getByRole("button",{name:"Check understanding",exact:true});
 if(await understanding.getAttribute("aria-pressed")==="true") await understanding.click();
 await understanding.click();
 assert.equal(await remember.getAttribute("aria-pressed"),"true");
 assert.equal(await understanding.getAttribute("aria-pressed"),"true");
 assert(await understanding.locator("svg").isVisible());
 await setup.getByRole("button",{name:"Securing basics",exact:true}).click();
 assert.equal(await setup.getByRole("button",{name:"Securing basics",exact:true}).getAttribute("aria-pressed"),"true");
 // The challenge question is its own card: ticking it adds it; an MWB quiz has none.
 const challenge=fq.getByRole("checkbox",{name:"Use challenge question",exact:true});
 await challenge.check();
 assert(await challenge.isChecked());
 await setup.getByRole("button",{name:"MWB quiz",exact:true}).click();
 assert.equal(await challenge.count(),0);
 const startQuiz=fq.getByRole("button",{name:"Start MWB quiz",exact:true});
 await startQuiz.click();
 await fq.locator("#stage.open").getByText(/Write your answer on your whiteboard/).waitFor();
 await fq.keyboard.press("Escape");
 await setup.getByRole("button",{name:"Do Now",exact:true}).click();
 assert(await challenge.isChecked());
 const startDoNow=fq.getByRole("button",{name:"Start Do Now",exact:true});
 await startDoNow.click();
 await fq.locator("#stage.open").getByRole("button",{name:"Go to answers",exact:true}).click();
 await fq.locator("#stage.open").getByRole("button",{name:"3, 2, 1, show me",exact:true}).waitFor();
 await fq.keyboard.press("Escape");

 const bank=fq.getByRole("checkbox",{name:"Use question",exact:true});
 await bank.first().uncheck();
 const snapshot=()=>fq.locator("#qlist .q:not(.ext)").evaluateAll(rows=>rows.map(row=>[row.querySelector(".txt").textContent,row.querySelector("input").checked]));
 const customSet=await snapshot();
 await fq.reload();
 assert.deepEqual(await snapshot(),customSet);
 fq.once("dialog",dialog=>dialog.dismiss());
 const generate=fq.getByRole("button",{name:"New set",exact:true});
 await generate.click();
 assert.deepEqual(await snapshot(),customSet);
 fq.once("dialog",dialog=>dialog.accept());
 await generate.click();
 assert.notDeepEqual((await snapshot()).map(([question])=>question),customSet.map(([question])=>question));

 // Use an actual question with an authored common error for the clipboard and print checks.
 let questionWithError=await fq.evaluate(()=>sugg.findIndex(q=>q.w));
 for(let attempt=0;questionWithError<0&&attempt<4;attempt++){
  await generate.click();
  questionWithError=await fq.evaluate(()=>sugg.findIndex(q=>q.w));
 }
 assert(questionWithError>=0,"The selected bank should supply a common error for this check");
 await bank.nth(questionWithError).check();
 const readClipboard=()=>fq.evaluate(()=>navigator.clipboard.readText());
 const questionsButton=fq.getByRole("button",{name:"Copy questions",exact:true});
 const markButton=fq.getByRole("button",{name:"Copy mark scheme",exact:true});
 await questionsButton.click();
 await fq.getByRole("status").filter({hasText:"Questions copied"}).waitFor();
 const initialQuestions=await readClipboard();
 assert.match(initialQuestions,/Do Now.*Year 11/);
 assert.doesNotMatch(initialQuestions,/Watch for:/);
 await markButton.click();
 await fq.getByRole("status").filter({hasText:"Mark scheme copied"}).waitFor();
 assert.doesNotMatch(await readClipboard(),/Watch for:/);
 const chosenBefore=await snapshot();
 const commonErrors=async enabled=>{
  await fq.locator("#print-menu summary").click();
  await fq.getByLabel("Mark scheme: add common errors",{exact:true}).setChecked(enabled);
  await fq.keyboard.press("Escape");
 };
 await commonErrors(true);
 assert.deepEqual(await snapshot(),chosenBefore);
 await markButton.click();
 await fq.getByRole("status").filter({hasText:"Mark scheme copied"}).waitFor();
 assert.match(await readClipboard(),/Watch for:/);
 await questionsButton.click();
 await fq.getByRole("status").filter({hasText:"Questions copied"}).waitFor();
 assert.equal(await readClipboard(),initialQuestions);
 const sheet=async name=>{
  await fq.locator("#print-menu summary").click();
  const opened=fq.waitForEvent("popup");
  await fq.getByRole("button",{name,exact:true}).click();
  const popup=await opened;
  await popup.locator("html[data-print-called=true]").waitFor({state:"attached"});
  return popup;
 };
 const questionsSheet=await sheet("Question sheet");
 assert(await questionsSheet.locator(".question-sheet").isVisible());
 assert.equal(await questionsSheet.locator(".answer-sheet").count(),0);
 assert.doesNotMatch(await questionsSheet.locator("body").innerText(),/Watch for:/);
 await questionsSheet.close();
 const answersSheet=await sheet("Answer sheet");
 assert(await answersSheet.locator(".answer-sheet").isVisible());
 assert.match(await answersSheet.locator("body").innerText(),/Watch for:/);
 await answersSheet.close();
 await commonErrors(false);
 const combined=await sheet("Questions + answers");
 assert.deepEqual(await combined.locator("body>section").evaluateAll(el=>el.map(section=>section.className)),["question-sheet","answer-sheet"]);
 assert.doesNotMatch(await combined.locator("body").innerText(),/Watch for:/);
 await combined.emulateMedia({media:"print"});
 assert.equal(await combined.locator(".answer-sheet").evaluate(el=>getComputedStyle(el).breakBefore),"page");
 const combinedPdf=await combined.pdf({preferCSSPageSize:true});
 assert((combinedPdf.toString("latin1").match(/\/Type \/Page\b/g)||[]).length>=2,"The combined printout must use at least two pages");
 await combined.close();
 for(const width of [320,390,768,1280]){
  await fq.setViewportSize({width,height:844});
  const fqOverflow=await fq.evaluate(()=>{
   if(document.documentElement.scrollWidth-innerWidth<=3)return [];
   return [...document.body.querySelectorAll("*")].filter(el=>el.getBoundingClientRect().right>innerWidth+3)
    .slice(0,8).map(el=>[el.tagName,el.className,Math.round(el.getBoundingClientRect().right)]);
  });
  assert.deepEqual(fqOverflow,[],"Retrieval questions overflows at "+width);
  const bar=fq.locator("#sumbar");
  await bar.evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+scrollY+200,behavior:"instant"}));
  assert((await bar.boundingBox()).y>=-1,"The question actions should stay visible while scrolling");
  await fq.locator("#print-menu summary").click();
  const popoverBox=await fq.locator("#print-menu .action-panel").boundingBox();
  assert(popoverBox.x>=0&&popoverBox.x+popoverBox.width<=width+1,"Mark scheme settings overflow at "+width);
  await fq.keyboard.press("Escape");
 }
 await fq.setViewportSize({width:390,height:844});
 await screen(fq,"focused-questions-mobile");
 await fq.close();

 for(const path of ["/","/404.html","/privacy/","/terms/","/teaching/","/teacher/","/gcse/","/alevel/","/human-biology/","/science-practice/","/teaching/simulations/",...['barn-owls','kidney','lac-operon','mitosis-apoptosis','gene-control','bioenergetics','cardiac-cycle','cell-fractionation','eye','enzyme-inhibition','enzyme-kinetics','gene-expression-mutation','gene-technologies','molecular-biology'].map(x=>"/teaching/simulations/"+x+"/")]){
  await navPage.goto(base+path,{waitUntil:"load"});
  const control=navPage.locator("#site-home");assert(await control.isVisible(),"Missing homepage control: "+path);
  assert.equal(await control.getAttribute("href"),"/");assert.equal(await control.innerText(),"narajos");
  const style=await control.evaluate(el=>{const s=getComputedStyle(el);return [s.fontSize,s.fontWeight,s.color,s.backgroundColor,s.borderRadius,s.minHeight];});
  if(!standard)standard=style;else assert.deepEqual(style,standard,"Homepage control style differs: "+path);
  const line=navPage.locator(".site-copyright");
  assert(await line.isVisible(),"Missing copyright: "+path);
  assert.equal((await line.textContent()).replace(/\s+/g," ").trim(),"© 2026 Narajos /nerr-RA-hoss/",path);
  const [baseStyle,name,pronunciation]=await line.evaluate(el=>
   [el,el.querySelector("strong"),el.querySelector("em")].map(node=>{
    const {fontFamily,fontSize,color,fontStyle,fontWeight}=getComputedStyle(node);
    return {type:[fontFamily,fontSize,color],fontStyle,fontWeight};
   })
  );
  assert.deepEqual(name.type,baseStyle.type,path);
  assert.deepEqual(pronunciation.type,baseStyle.type,path);
  assert.deepEqual([baseStyle.fontStyle,name.fontStyle,pronunciation.fontStyle],["normal","normal","italic"],path);
  assert.equal(pronunciation.fontWeight,baseStyle.fontWeight,path);
  assert(Number(name.fontWeight)>=600 && Number(baseStyle.fontWeight)<600,"Only the name should be bold: "+path);
 }
 await navPage.goto(base+"/teaching/simulations/molecular-biology/");
 const molecularPlay=navPage.getByRole("button",{name:/Play/});
 await molecularPlay.waitFor();
 await navPage.getByText("Find the base pairs that hold the two strands together.",{exact:true}).waitFor();
 assert(await navPage.locator("#step-desc").isHidden());
 await navPage.getByRole("button",{name:/Step/,exact:false}).press("Enter");
 await navPage.getByText("Watch the two DNA strands separate at helicase.",{exact:true}).waitFor();
 assert(await molecularPlay.isVisible(),"Molecular Biology should stop after one step");
 await navPage.getByRole("button",{name:"Transcription",exact:true}).click();
 assert(await molecularPlay.isVisible(),"Changing process should start paused");
 await navPage.getByRole("button",{name:/Step/,exact:false}).press("Enter");
 await navPage.getByText("Look for the exposed bases on the template strand.",{exact:true}).waitFor();
 await navPage.getByText("Read the explanation",{exact:true}).press("Enter");
 assert.match(await navPage.locator("#step-desc").textContent(),/hydrogen bonds between the paired bases break/);
 assert.equal(await navPage.getByRole("button",{name:"Gene expression",exact:true}).count(),0,"Gene expression now has its own page");
 await navPage.setViewportSize({width:320,height:800});
 await checkReadingSpacing(navPage,"Molecular Biology");
 await navPage.setViewportSize({width:1280,height:900});
 await navPage.getByRole("link",{name:"Control of gene expression",exact:true}).click();
 await navPage.waitForURL(u=>u.pathname==="/teaching/simulations/gene-expression-mutation/");
 await navPage.getByRole("heading",{level:1,name:"Gene expression and mutation"}).waitFor();
 assert.equal(await navPage.locator("#tabs .on").innerText(),"Control of gene expression");
 const overview=navPage.getByRole("region",{name:"Explore the gene expression diagram"});
 await overview.getByRole("button",{name:"1. Epigenetic control",exact:true}).press("Enter");
 assert.equal(await overview.getByRole("button",{name:"1. Epigenetic control",exact:true}).getAttribute("aria-pressed"),"true");
 await overview.getByRole("status").filter({hasText:/tightly the DNA is wound/}).waitFor();
 await overview.getByText("Parts of the cell",{exact:true}).press("Enter");
 await overview.getByRole("button",{name:"Chromatin",exact:true}).press("Space");
 await overview.getByRole("status").filter({hasText:"A nucleosome is a length of DNA wrapped around a histone core."}).waitFor();
 await overview.getByRole("button",{name:"Ribosome",exact:true}).press("Space");
 await overview.getByRole("status").filter({hasText:"Where mRNA is translated into a polypeptide."}).waitFor();
 await navPage.setViewportSize({width:320,height:800});
 await checkReadingSpacing(navPage,"Control of gene expression");
 await navPage.locator("#tabs").getByRole("button",{name:"Gene mutations"}).click();
 await checkReadingSpacing(navPage,"Gene mutations");
 await navPage.setViewportSize({width:1280,height:900});
 await navPage.goto(base+"/teaching/simulations/enzyme-inhibition/");
 await navPage.locator('button[data-level="3"]').click();
 const enzymePatterns=await navPage.locator("#series .series-swatch line").evaluateAll(lines=>lines.map(line=>line.getAttribute("stroke-dasharray")));
 assert.deepEqual(enzymePatterns,["none","7 4","1 4"]);
 await navPage.getByText("Graph values as a table",{exact:true}).press("Enter");
 const inhibitionTable=navPage.getByRole("table",{name:"Modelled values for the visible curves"});
 await inhibitionTable.locator("tbody tr").first().waitFor();
 assert.equal(await inhibitionTable.locator("tbody tr").count(),18);
 await navPage.locator("#series input").first().uncheck();
 assert.equal(await inhibitionTable.locator("tbody tr").count(),12);
 await navPage.setViewportSize({width:390,height:844});
 assert((await inhibitionTable.boundingBox()).width<=390,"Enzyme Inhibition data table is wider than the phone");
 // Two modes (/assets/sim-modes.js): Explore is the model, Practice is the questions. There is no Guided mode here yet.
 const simMode=()=>navPage.locator('#sim-modes [aria-pressed="true"]').getAttribute("data-sim-mode");
 await navPage.setViewportSize({width:1280,height:900});
 await navPage.goto(base+"/teaching/simulations/enzyme-inhibition/?board=ocr&mode=guided");
 assert.deepEqual(await navPage.locator("#sim-modes button b").allInnerTexts(),["Explore","Practice"]);
 assert.equal(await simMode(),"explore","A mode the page does not have opens Explore");
 assert(await navPage.locator("#chamber").isVisible());assert(await navPage.locator("#ask-panel").isHidden());
 // Practice: a still figure beside one question; both boards share the set. The earlier address for the questions still opens them.
 await navPage.goto(base+"/teaching/simulations/enzyme-inhibition/?board=ocr&view=questions");
 assert.equal(await navPage.locator(".board-seg [aria-current]").innerText(),"OCR A");
 assert.equal(await simMode(),"practice");
 assert(await navPage.locator("#ask-panel").isVisible());assert(await navPage.locator("#chamber").isHidden());
 assert(await navPage.locator("header .tabs").isHidden(),"The views of the model are not offered beside the questions");
 await navPage.locator("#tasks .opt",{hasText:"It denatures the enzyme"}).click();await navPage.locator('#tasks button[data-act="check"]').click();
 assert.match(await navPage.locator("#tasks .fb.bad").innerText(),/does not denature the enzyme/);
 assert(await navPage.locator('#tasks .rt-row button[data-act="teach"]').isVisible(),"Reteach is offered from the start");
 await navPage.locator("#tasks .opt",{hasText:"It binds to the active site"}).click();await navPage.locator('#tasks button[data-act="check"]').click();
 assert(await navPage.locator("#tasks .fb.good").isVisible());
 await navPage.locator('#tasks button[data-area="further"]').click();
 await navPage.locator("#ask-sub").press("End");
 assert.match(await navPage.locator("#ask-read").innerText(),/0\.98 AU.*0\.93 AU/);
 await navPage.evaluate(()=>localStorage.removeItem("nj-enzyme-inhibition-ocr-v1"));
 await navPage.locator('button[data-sim-mode="explore"]').click();
 assert(await navPage.locator("#chamber").isVisible());assert(await navPage.locator("#btn-run").isVisible());
 assert(await navPage.locator("#ask-panel").isHidden(),"Explore asks no questions");
 await navPage.getByRole("button",{name:"Non-reversible",exact:true}).click();
 assert.equal(await navPage.evaluate(()=>S.nonrev),true);
 // OCR 2.1.4(f): more end product means that enzyme 1 is inhibited more of the time.
 await navPage.getByRole("button",{name:"End-product inhibition",exact:true}).click();
 assert(await navPage.locator("#path-canvas").isVisible());assert(await navPage.locator("#chamber").isHidden());
 const endProduct=await navPage.evaluate(()=>["slow","fast"].map(use=>{PA.use=use;pwReset();let on=0,d=0;for(let i=0;i<40000;i++){pwStep();on+=PA.enz[0].allo?1:0;d+=PA.mols.filter(m=>m.k==="D").length;}return[on,d];}));
 assert(endProduct[0][0]>endProduct[1][0]*1.4&&endProduct[0][1]>endProduct[1][1]*1.4,"Slow use of the end product should leave more of it, and inhibit enzyme 1 for longer");
 await navPage.goto(base+"/teaching/simulations/enzyme-inhibition/");
 assert(await navPage.locator('.tab[data-view="path"]').isHidden(),"AQA does not name end-product inhibition");
 assert(await navPage.locator(".nonrev").isHidden(),"AQA does not name non-reversible inhibitors");
 // Lac operon (OCR A 6.1.1(b)): no transcription without lactose; lactose switches it on, and using it up switches it off.
 await navPage.goto(base+"/teaching/simulations/lac-operon/");
 const lac=await navPage.evaluate(()=>{reset();const on=()=>S.pol.some(p=>p.st==="dna");let before=false,after=false,off=false;
  for(let i=0;i<6000;i++){step();before=before||on();}
  addLactose();for(let i=0;i<60000&&!off;i++){step();after=after||on();off=S.used&&S.rep.st==="bound"&&!on();}
  return {before,after,off,enzyme:S.pro.some(p=>p.k==="gal")};});
 assert.equal(lac.before,false,"With no lactose, the repressor must block transcription");
 assert.equal(lac.after,true,"Lactose must allow transcription");assert.equal(lac.off,true,"Transcription must stop when the lactose is used up");
 await navPage.reload();await navPage.locator("#lac-add").press("Enter");
 await navPage.waitForFunction(()=>S.t>10&&S.lac.length===8);
 await navPage.locator("#lac-run").click();assert.equal(await navPage.evaluate(()=>S.run),false);
 // Three modes: Explore asks nothing, Guided puts a short check under the model's buttons, and Practice is the question sets.
 assert.equal(await simMode(),"explore");assert(await navPage.locator("#tasks").isHidden(),"Explore asks no questions");
 await navPage.locator('button[data-sim-mode="guided"]').click();
 assert(await navPage.locator("#lac-canvas").isVisible()&&await navPage.locator("#tasks").isVisible(),"A guided question is asked beside the model");
 assert.equal(await navPage.locator("#tasks [data-area]").count(),0,"Guided has no sets to choose from");
 assert.match(await navPage.locator("#tasks .n").innerText(),/Question 1 of 3/);
 await navPage.locator("#tasks .opt",{hasText:"The promoter"}).click();await navPage.locator('#tasks button[data-act="check"]').click();
 assert.match(await navPage.locator("#tasks .fb.bad").innerText(),/RNA polymerase binds/);
 await navPage.locator("#tasks .opt",{hasText:"The operator"}).click();await navPage.locator('#tasks button[data-act="check"]').click();
 assert(await navPage.locator("#tasks .fb.good").isVisible());
 // The gap-fill marks each gap, keeps the right ones, and gives no answer away.
 await navPage.evaluate(()=>{const s=JSON.parse(localStorage.getItem("nj-lac-operon-v1"));s.at.core=3;localStorage.setItem("nj-lac-operon-v1",JSON.stringify(s));});
 await navPage.goto(base+"/teaching/simulations/lac-operon/?view=questions");
 assert.equal(await simMode(),"practice","The earlier address for the questions opens Practice");
 assert.match(await navPage.locator("#tasks .n").innerText(),/Question 4 of 4/,"The guided questions are not repeated in the Core set");
 const gaps=["active","bind to","operator","inactivates","transcription","expression"];
 await navPage.locator('#tasks button[data-act="check"]').click();assert.match(await navPage.locator("#tasks .fb.bad").innerText(),/every gap/);
 for(let i=0;i<gaps.length;i++) await navPage.getByLabel(`Gap ${i+1}`).selectOption(i===2?"promoter":gaps[i]);
 await navPage.locator('#tasks button[data-act="check"]').click();
 assert.match(await navPage.locator("#tasks .fb.bad").innerText(),/5 of 6 gaps are right/);
 assert.deepEqual(await navPage.locator("#tasks select.wrong").evaluateAll(x=>x.map(e=>e.dataset.gap)),["2"]);
 await navPage.getByLabel("Gap 3").selectOption("operator");await navPage.locator('#tasks button[data-act="check"]').click();
 assert(await navPage.locator("#tasks .fb.good").isVisible());
 await navPage.evaluate(()=>localStorage.removeItem("nj-lac-operon-v1"));
 // Gene control after transcription (OCR A 6.1.1(b)): remove introns by keyboard, then cyclic AMP with a free and a blocked receptor.
 await navPage.goto(base+"/teaching/simulations/gene-control/");
 await navPage.locator("#rna-go").click();assert.match(await navPage.locator("#rna-msg").innerText(),/translated an intron/);
 await navPage.locator("#rna-strip .ex").first().click();assert.match(await navPage.locator("#rna-msg").innerText(),/must stay/);
 for(let i=1;i>=0;i--){await navPage.locator("#rna-strip .in:not(.gone)").first().press("Enter");await navPage.waitForFunction(n=>document.getElementById("rna-n").textContent===String(n),i);}
 await navPage.locator("#rna-go").click();assert.equal(await navPage.locator("#rna-chain i").count(),9);assert.equal(await navPage.locator("#rna-chain .bad").count(),0);
 await navPage.locator('.tab[data-view="camp"]').click();
 const camp=await navPage.evaluate(()=>[false,true].map(block=>{S.block=block;reset();addHormone();let most=0;for(let i=0;i<12000;i++){step();most=Math.max(most,S.pro.filter(p=>p.on).length);}return [S.made,most,S.pro.filter(p=>p.on).length];}));
 assert(camp[0][0]>2&&camp[0][1]>1&&camp[0][2]===0,"The hormone must activate proteins, which become inactive again when it has gone");
 assert.deepEqual(camp[1],[0,0,0],"A blocked receptor must make no cyclic AMP");
 await navPage.goto(base+"/teaching/simulations/gene-control/?mode=guided");
 assert.match(await navPage.locator("#tasks .n").innerText(),/Question 1 of 2/);
 assert(await navPage.locator("#rna-strip").isVisible()&&await navPage.locator("#tasks").isVisible(),"A guided question is asked beside the model");
 await navPage.locator('.tab[data-view="camp"]').click();
 assert.match(await navPage.locator("#tasks").innerText(),/cyclic AMP/,"Each view of the model has its own guided questions");
 await navPage.goto(base+"/teaching/simulations/gene-control/?view=questions");
 assert.equal(await simMode(),"practice");
 for(const [i,w] of ["transcriptional","post-transcriptional","post-translational"].entries()) await navPage.getByLabel(`Gap ${i+1}`).selectOption(w);
 await navPage.locator('#tasks button[data-act="check"]').click();assert(await navPage.locator("#tasks .fb.good").isVisible());
 await navPage.evaluate(()=>localStorage.removeItem("nj-gene-control-v1"));
 // OCR review: questions on the pressure graph for both boards, two question sets that do not interfere, and mutants to test.
 for(const board of ["","&board=ocr"]){
  await navPage.goto(base+"/teaching/simulations/cardiac-cycle/?view=questions"+board);
  assert.deepEqual(await navPage.locator("#sim-modes button b").allInnerTexts(),["Explore","Practice"]);assert.equal(await simMode(),"practice");
  await navPage.locator("#tasks .opt",{hasText:"atrioventricular valves close"}).click();await navPage.locator('#tasks button[data-act="check"]').click();
  assert(await navPage.locator("#tasks .fb.good").isVisible(),"Point A is where the atrioventricular valves close");
  await navPage.evaluate(()=>localStorage.removeItem("nj-cardiac-pressure-v1"));
 }
 for(const set of ["read","ask","read","ask"]) await navPage.locator(`.tab[data-scene="${set}"]`).click();
 await navPage.locator('#tasks button[data-act="next"]').click();assert.match(await navPage.locator("#tasks .n").innerText(),/Question 2 of 6/);
 await navPage.evaluate(()=>{localStorage.removeItem("nj-cardiac-pressure-v1");localStorage.removeItem("nj-cardiac-ecg-v1");});
 await navPage.goto(base+"/teaching/simulations/lac-operon/");
 const mutants=await navPage.evaluate(()=>["normal","op","lac"].map(m=>{S.mut=m;reset();const ran=()=>{let r=false;for(let i=0;i<6000;i++){step();if(S.pol.some(p=>p.st==="dna"))r=true;}return r;};const without=ran();addLactose();return [without,ran()];}));
 assert.deepEqual(mutants,[[false,true],[true,true],[false,false]],"Each repressor must give the expected transcription without and with lactose");
 // The kidney and ADH (AQA 3.6.4.3, OCR A 5.1.2(c), (d)): the steps, the close-ups by keyboard, and what each model must show.
 await navPage.goto(base+"/teaching/simulations/kidney/");
 await navPage.locator("#n-next").click();
 for(let i=0;i<2;i++) await navPage.locator("#stage .part").last().press("Enter");
 for(let i=0;i<3;i++) await navPage.locator("#n-next").click();
 assert.match(await navPage.locator("#n-msg").innerText(),/proximal convoluted tubule/);
 await navPage.locator('#stage .part[data-part="loop"]').press("Enter");assert.match(await navPage.locator("#n-count").innerText(),/Loop of Henle: step 1 of 4/);
 const kidney=await navPage.evaluate(()=>{const run=(k,step,set)=>{open(k,step);set();render();for(let i=0;i<6000;i++)SC[k].step();return D;},r={};
  run("glom",2,()=>{});r.protein=pts.some(p=>p.k==="pro"&&p.z==="f");run("glom",2,()=>{GL.leak=true;});r.leak=D.pro>0;r.cells=pts.some(p=>p.k==="rbc"&&p.z!=="b");
  r.pump=run("loop",3,()=>{}).g;r.blocked=run("loop",3,()=>{LP.pump=false;}).g;
  const out=n=>{const a=D.out;for(let i=0;i<4000;i++)ductStep();return D.out-a;};run("duct",0,()=>{});r.none=out();run("duct",3,()=>{});r.adh=out();return r;});
 assert(!kidney.protein&&kidney.leak&&!kidney.cells,"Protein must reach the filtrate only when the basement membrane is damaged");
 assert(kidney.pump>.6&&kidney.blocked<.1,"Active transport must lower the water potential of the medulla");
 assert(kidney.adh>kidney.none*2,"More water must leave the collecting duct with ADH");
 await navPage.goto(base+"/teaching/simulations/kidney/?view=adh");
 const balance=await navPage.evaluate(()=>["sweat","drink"].map(k=>{adhReset();adhEvent(k);let a=A.a;for(let i=0;i<6000;i++){adhStep();a=k==="sweat"?Math.max(a,A.a):Math.min(a,A.a);}return [a,A.w];}));
 assert(balance[0][0]>.8&&balance[1][0]<.2&&balance.every(b=>Math.abs(b[1])<.05),"ADH must rise after sweating, fall after drinking, and the blood must return to normal");
 for(const board of ["","&board=ocr"]){await navPage.goto(base+"/teaching/simulations/kidney/?view=questions"+board);
  for(const [i,w] of ["glomerulus","proximal convoluted tubule","loop of Henle","collecting duct"].entries()) await navPage.getByLabel(`Gap ${i+1}`).selectOption(w);
  await navPage.locator('#tasks button[data-act="check"]').click();assert(await navPage.locator("#tasks .fb.good").isVisible());await navPage.evaluate(()=>localStorage.removeItem("nj-kidney-v1"));}
 // Mitosis and apoptosis (OCR A 6.1.1(d)): apoptosis separates the digits; with less of it, webbing is left.
 await navPage.goto(base+"/teaching/simulations/mitosis-apoptosis/");
 const hands=await navPage.evaluate(()=>[["normal","normal"],["normal","less"],["less","normal"]].map(([m,a])=>{S.mit=m;S.apo=a;reset();const start=S.cells.length;while(!S.done&&S.t<9000)step();
  return {done:S.done,web:S.cells.filter(c=>c.s.part==="web").length,digits:S.cells.filter(c=>c.s.part==="digit").length,all:SITES.filter(s=>s.part==="digit").length,sum:start+S.made-S.gone===S.cells.length,made:S.made,gone:S.gone,now:S.cells.length};}));
 assert(hands.every(h=>h.done&&h.sum&&h.made>h.gone&&h.digits===h.all),"Each run must finish with whole digits, and the counts must agree");
 assert.equal(hands[0].web,0,"Apoptosis must remove every cell between the digits");assert(hands[1].web>20,"Less apoptosis must leave webbing");
 assert(hands[2].now<hands[0].now*.8&&hands[2].web===0&&hands[2].gone>0,"Less mitosis must give a smaller hand that still needs apoptosis");
 await navPage.reload();await navPage.locator('[data-set="apo"][data-to="less"]').press("Enter");assert.equal(await navPage.evaluate(()=>S.apo),"less");
 await navPage.locator('.tab[data-view="cell"]').click();await navPage.locator("#cell-next").press("Enter");
 assert.match(await navPage.locator("#mit-msg").innerText(),/Step 1 of 4/);
 await navPage.goto(base+"/teaching/simulations/mitosis-apoptosis/?view=questions");
 assert.equal(await simMode(),"practice");assert(await navPage.locator("#tasks").isVisible());
 await navPage.goto(base+"/teaching/simulations/mitosis-apoptosis/?mode=guided");
 assert.match(await navPage.locator("#tasks .n").innerText(),/Question 1 of 2/);
 await navPage.locator("#tasks .opt",{hasText:"die by apoptosis"}).click();await navPage.locator('#tasks button[data-act="check"]').click();
 assert(await navPage.locator("#tasks .fb.good").isVisible());
 await navPage.evaluate(()=>localStorage.removeItem("nj-mitosis-apoptosis-v1"));
 await navPage.setViewportSize({width:1280,height:900});
 await navPage.goto(base+"/teaching/simulations/bioenergetics/");
 // Exercise the terminal reaction independently of random particle timing.
 const nadpReduction=await navPage.evaluate(()=>{
  S.playing=false;
  const state=chemiOf();
  state.sub={state:"bound",e:1,h:1,t:0,charge:0,x:590,y:300};
  updateChemi(.01);
  const oneElectron=state.sub?.state;
  state.sub.e=2;
  updateChemi(.01);
  const twoElectrons=state.sub?.state;
  updateChemi(.5);
  return {oneElectron,twoElectrons,products:state.totals.term,oxygenThreshold:CH_CFG.oxphos.needE};
 });
 assert.deepEqual(nadpReduction,{oneElectron:"bound",twoElectrons:"charging",products:1,oxygenThreshold:4});
 await navPage.reload();
 const guide=navPage.getByRole("region",{name:"Guided observations"});
 const guidePlay=guide.locator("#btn-guide-play");
 const guideNext=guide.getByRole("button",{name:"Next observation"});
 await guidePlay.waitFor();
 assert(await navPage.locator("#full-controls").isHidden());
 assert(await guideNext.isHidden());
 assert(await navPage.evaluate(()=>!S.playing && chemiOf().split===null),"Guided model should start still");
 await guidePlay.press("Enter");
 await navPage.waitForFunction(()=>chemiOf().totals.byp>0);
 assert(await navPage.evaluate(()=>chemiOf().protons.filter(p=>p.state==="high"&&p.y<LG.memTop).length>=4),"Photolysis should release protons into the lumen");
 await guide.getByText("What happened?",{exact:true}).click();
 assert(await guide.getByText(/releases oxygen and hydrogen ions into the thylakoid lumen/).isVisible());
 await guideNext.click();
 await guide.getByText("Observation 2 of 3",{exact:true}).waitFor();
 assert(await guidePlay.evaluate(el=>el===document.activeElement));
 await navPage.setViewportSize({width:320,height:800});
 assert((await navPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"Guided bioenergetics overflows a narrow viewport");
 await navPage.waitForFunction(()=>{
  const canvas=document.querySelector("#viz");
  return canvas.getBoundingClientRect().width<=320 && canvas.width<=640;
 });
 await checkReadingSpacing(navPage,"Bioenergetics guide");
 await navPage.getByRole("button",{name:"Open full model"}).click();
 assert(await navPage.getByRole("button",{name:/Switch to dark/}).isVisible());
 assert(await guide.isHidden());
 const modelNote=navPage.locator("#oxphos-note");
 assert(await modelNote.isHidden());
 await navPage.getByRole("button",{name:/Aerobic respiration/}).click();
 await navPage.getByRole("button",{name:"Oxidative phosphorylation",exact:true}).click();
 assert(await modelNote.isVisible());
 assert.match(await modelNote.innerText(),/reduced NAD and reduced FAD feed electrons into the chain at different points/i);
 assert.equal(await modelNote.getByRole("link",{name:"Explore the electron transport chain (OpenStax)"}).getAttribute("href"),"https://openstax.org/books/biology-2e/pages/7-4-oxidative-phosphorylation");
 assert((await navPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"Oxidative phosphorylation note overflows a narrow viewport");
 await navPage.getByRole("button",{name:/Photosynthesis/}).click();
 assert(await modelNote.isHidden());
 await navPage.getByRole("button",{name:"Calvin cycle",exact:true}).click();
 assert(await navPage.getByRole("button",{name:/Remove CO₂/}).isVisible());
 await navPage.setViewportSize({width:1280,height:900});
 await navPage.goto(base+"/teaching/simulations/cardiac-cycle/");
 await navPage.locator("body:not(.booting)").waitFor();
 const cardiacPatterns=await navPage.locator("#more .line-picks .series-swatch line").evaluateAll(lines=>lines.map(line=>line.getAttribute("stroke-dasharray")));
 assert.deepEqual(cardiacPatterns,["none","7 4","1 4","9 3 2 3"],"Each graph line keeps its own pattern beside its switch");
 assert.deepEqual(await navPage.evaluate(()=>CARDIAC_TRACES.map(t=>t.label)),["Aorta","Ventricle","Atrium","Volume"],"Each line is named on the graph");
 const cycleSlider=navPage.getByRole("slider",{name:"Position in the cycle"});
 assert.equal(await navPage.locator("#sound-flash").textContent(),"","No heart sound should appear before the first valve event");
 await cycleSlider.press("End");
 assert.equal(await cycleSlider.inputValue(),"100");
 assert.equal(await navPage.locator("#sound-flash").textContent(),"","Scrubbing should not claim a valve event");
 await cycleSlider.press("Home");
 await cycleSlider.press("ArrowRight");
 assert.equal(await cycleSlider.inputValue(),"1");
 const ecg=navPage.locator("#ecg-panel"),mechanical=navPage.locator("#mechanical-graph-panel");
 assert(await ecg.isHidden());assert(await mechanical.isVisible());
 for(const level of [1,2,3]){await navPage.locator('button[data-level="'+level+'"]').click();assert(await ecg.isHidden(),"Detail level must not reveal optional ECG");}
 await navPage.locator("#btn-ecg").click();assert(await ecg.isVisible());assert(await mechanical.isVisible());
 assert.equal(await navPage.locator("#btn-ecg").getAttribute("aria-expanded"),"true");
 await navPage.waitForFunction(()=>{const canvas=document.querySelector("#ecg");return canvas?.width>100&&canvas.height>80;},null,{timeout:5000});
 const heartBox=await navPage.locator(".heartbox").boundingBox(),ecgBox=await ecg.boundingBox();
 assert(ecgBox.x>=heartBox.x+heartBox.width,"Desktop ECG must sit beside heart");
 const pressureBox=await navPage.locator("#graph").boundingBox(),pressurePanel=await mechanical.boundingBox();
 assert(pressureBox.y+pressureBox.height<=pressurePanel.y+pressurePanel.height+1,"Pressure graph is clipped inside its panel");
 await screen(navPage,"cardiac-optional-ecg");
 await navPage.locator('button[data-scene="elec"]').click();assert(await ecg.isVisible());assert(await mechanical.isHidden());
 await navPage.locator("#hide-ecg").click();assert(await ecg.isHidden());
 assert(await navPage.locator("#btn-ecg").evaluate(el=>document.activeElement===el));
 const coreCopy=await navPage.locator(".stage").innerText();assert(!/P wave|QRS|T wave/.test(coreCopy),"Core conduction view still exposes ECG wave labels");
 await navPage.locator("#btn-ecg").click();
 await navPage.evaluate(()=>setRunning(false));
 const canvas=await navPage.locator("#ecg").boundingBox();
 await navPage.mouse.click(canvas.x+canvas.width*.6,canvas.y+canvas.height*.5);
 const scrubbedPhase=await navPage.evaluate(()=>S.phi);assert(scrubbedPhase>.4&&scrubbedPhase<.8,"ECG scrubbing did not change the shared heart clock");
 await navPage.evaluate(()=>{S.block=true;S.ventPhi=.4;S.phi=.2;});
 assert(await navPage.evaluate(()=>Math.abs(ecgVentricularPhase(S.phi)-S.ventPhi)<1e-9),"ECG cursor must share the ventricular clock during block");
 await navPage.evaluate(()=>{S.block=false;});

 await navPage.setViewportSize({width:1280,height:720});
 await navPage.locator('button[data-scene="mech"]').click();
 assert(await ecg.isVisible());assert((await navPage.locator("#ecg").boundingBox()).height>80);
 await navPage.setViewportSize({width:390,height:844});
 assert((await navPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"Optional ECG overflows phone width");
 const phoneHeart=await navPage.locator(".heartbox").boundingBox(),phoneEcg=await ecg.boundingBox();
 assert(phoneEcg.y>phoneHeart.y,"Phone ECG should stack below the heart");
 await ecg.scrollIntoViewIfNeeded();
 await screen(navPage,"cardiac-optional-ecg-mobile");
 await navPage.setViewportSize({width:1280,height:900});
 // OCR A version of the cardiac cycle: the link sets the board; AQA above is the default.
 await navPage.setViewportSize({width:1280,height:900});
 await navPage.goto(base+"/teaching/simulations/cardiac-cycle/?board=ocr");
 await navPage.locator("body:not(.booting)").waitFor();
 assert.equal(await navPage.locator(".board-seg [aria-current]").innerText(),"OCR A");
 assert.match(await navPage.locator("#spec-ref").innerText(),/OCR A 3\.1\.2/i);
 assert(await navPage.locator("#ecg-panel").isHidden(),"OCR cardiac cycle view keeps the pressure graph clear of the ECG");
 await navPage.locator('button[data-scene="elec"]').click();
 assert(await navPage.locator("#ecg-panel").isVisible(),"OCR conduction view shows the ECG that 3.1.2(h) requires");
 await navPage.locator('button[data-level="3"]').click();
 assert(await navPage.locator("#e-avn").isVisible(),"Conduction controls must show in the conduction view");
 assert(await navPage.locator("#e-block").locator("xpath=ancestor::label").isHidden(),"OCR names four abnormal rhythms; heart block is not one");
 await navPage.locator('button[data-scene="mech"]').click();
 assert(await navPage.locator('[data-focus="0"]').isVisible(),"Cardiac cycle controls must return after visiting conduction");
 assert(await navPage.locator("#t-flow").isHidden(),"Display settings start folded");await navPage.locator("#more summary").first().click();
 assert(await navPage.locator("#t-flow").locator("xpath=ancestor::label").isVisible(),"Opening the settings shows the display switches");
 // OCR "Reading ECG traces" is a set of questions in Practice: one trace on screen with the question; answers are checked with feedback.
 assert(await navPage.locator('.tab[data-scene="read"]').isHidden(),"Explore offers the views of the model, not the question sets");
 await navPage.locator('button[data-sim-mode="practice"]').click();
 assert(await navPage.locator('.tab[data-scene="read"]').isVisible());assert(await navPage.locator('.tab[data-scene="mech"]').isHidden(),"Practice offers the question sets, not the views of the model");
 await navPage.locator('.tab[data-scene="read"]').click();
 assert(await navPage.locator("#read-panel").isVisible());assert(await navPage.locator(".stage").isHidden());
 assert.match(await navPage.locator("#read-canvas").getAttribute("aria-label"),/0\.8 seconds apart/);
 await navPage.locator("#tasks .opt",{hasText:"A rise in pressure in the atria"}).click();await navPage.locator('#tasks button[data-act="check"]').click();
 assert.match(await navPage.locator("#tasks .fb.bad").innerText(),/electrical activity, not pressure/);
 assert(await navPage.locator('#tasks .rt-row button[data-act="teach"]').isVisible(),"Reteach is offered from the start");
 await navPage.locator("#tasks .opt",{hasText:"Depolarisation of the atria"}).click();await navPage.locator('#tasks button[data-act="check"]').click();
 assert(await navPage.locator("#tasks .fb.good").isVisible());
 await navPage.locator('#tasks button[data-area="further"]').click();
 assert(await navPage.locator("#read-hr").isVisible());await navPage.locator("#read-hr").press("Home");
 assert.match(await navPage.locator("#read-canvas").getAttribute("aria-label"),/1\.5 seconds apart/);
 await navPage.locator('#tasks button[data-area="core"]').click();
 await navPage.evaluate(()=>localStorage.removeItem("nj-cardiac-ecg-v1"));
 await navPage.locator('button[data-sim-mode="explore"]').click();assert(await navPage.locator("#read-panel").isHidden());
 assert(await navPage.locator(".stage").isVisible()&&await navPage.locator('.tab[data-scene="mech"]').isVisible(),"Explore goes back to the model");
 await navPage.goto(base+"/teaching/simulations/cardiac-cycle/");await navPage.locator("body:not(.booting)").waitFor();
 assert(await navPage.locator('.tab[data-scene="read"]').isHidden(),"The AQA version has no ECG-reading tab");
 await navPage.locator('button[data-sim-mode="practice"]').click();
 assert(await navPage.locator('.tab[data-scene="read"]').isHidden()&&await navPage.locator("#tasks").isVisible(),"AQA Practice is one set of questions, with no ECG-reading tab");
 await navPage.locator('button[data-sim-mode="explore"]').click();
 assert(await navPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 await navPage.goto(base+"/human-biology/#challenge/f170/build");
 await navPage.getByRole("heading",{name:"Build understanding",exact:true}).waitFor();
 assert.equal(await navPage.locator("[href^='#challenge/f170/p-']").count(),29);
 assert.equal(await navPage.locator(".k-progression-area").count(),4);
 const labelledLink=navPage.locator("[href^='#challenge/f170/p-']").first();
 assert((await labelledLink.locator(".sr-only").boundingBox()).width<=1,"Accessible label must not repeat visibly in the button");
 const secondGroup=navPage.locator(".k-progression-area").nth(1);
 assert(await secondGroup.locator(".k-skill-card").first().isHidden());
 await secondGroup.locator("summary").click();assert(await secondGroup.locator(".k-skill-card").first().isVisible());
 await navPage.evaluate(()=>scrollTo(0,0));
 await screen(navPage,"human-progressive-menu");
 const route="/human-biology/#challenge/f170/p-cell-stage-metaphase";
 await navPage.goto(base+route);
 let chosenCore;
 // Answer the first two, then move to the final challenge question; the set can hold up to 15.
 for(let i=0;i<3;i++){
  await navPage.locator(".k-question-view").waitFor();
  let state=await navPage.evaluate(()=>JSON.parse(localStorage.getItem("narajos-human-challenge-v2-session")));
  if(i===2){
   assert(state.queue.length<=15,"Revise sets stay at 15 questions or fewer");
   state=await navPage.evaluate(()=>{const s=JSON.parse(localStorage.getItem("narajos-human-challenge-v2-session"));s.index=s.queue.length-1;s.phase="ask";localStorage.setItem("narajos-human-challenge-v2-session",JSON.stringify(s));return s;});
   await navPage.reload();await navPage.locator(".k-question-view").waitFor();
  }
  if(i===0){chosenCore=state.queue[2];assert((await navPage.locator(".k-sequence-note").innerText()).includes("1 ·"));}
  const task=await navPage.evaluate(id=>window.KeystoneHumanChallenges.questions.find(q=>q.id===id),state.queue[state.index]);
  if(task.type==="written"){
   await navPage.locator("#k-written").fill("Sister chromatids separate to opposite poles. Each pole receives one copy of each of the 46 chromosomes, so each daughter cell receives 46.");
   await navPage.locator('[data-k-action="reveal"]').click();
   await navPage.locator('[data-k-action="finish-review"]').click();
   await navPage.locator('[data-k-action="next"]').click();
  }else{
   await navPage.locator('input[name="kchoice"][value="'+task.correct+'"]').focus();await navPage.keyboard.press("Space");
   if(await navPage.locator('[data-k-action="check"]').count())await navPage.locator('[data-k-action="check"]').click();
   await navPage.locator(".k-feedback.correct").waitFor();
   if(i===1){await navPage.reload();await navPage.locator(".k-feedback.correct").waitFor();}
   await navPage.locator('[data-k-action="next"]').click();
  }
 }
 await navPage.getByRole("heading",{name:"Sequence complete",exact:true}).waitFor();
 await navPage.getByRole("button",{name:"Repeat this idea"}).click();
 assert.notEqual(await navPage.evaluate(()=>JSON.parse(localStorage.getItem("narajos-human-challenge-v2-session")).queue[2]),chosenCore);
 await navPage.getByRole("link",{name:"← Leave this set"}).click();
 await navPage.setViewportSize({width:390,height:844});
 await navPage.goto(base+"/human-biology/#challenge/f171/build");
 await navPage.getByRole("heading",{name:"Build understanding",exact:true}).waitFor();
 assert.equal(await navPage.locator("[href^='#challenge/f171/p-']").count(),21);
 assert((await navPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"Progression menu overflows phone width");
 await screen(navPage,"human-progressive-mobile");
 // Start from the new student entry points at phone width.
 await navPage.goto(base+"/gcse/");
 const tier=navPage.locator("#gcse-tier-summary");
 await navPage.locator("#gear > summary").click();
 await navPage.getByRole("radio",{name:"Foundation only",exact:true}).check();
 const query=navPage.getByRole("searchbox",{name:"Topic or keyword"});
 await query.fill("osmosis");
 const exactOsmosis=navPage.getByRole("link",{name:"Revise: Osmosis (part 1)",exact:true});
 await exactOsmosis.click();
 await navPage.waitForURL("**/#lesson-b1-osmosis");
 await navPage.locator(".ltop").waitFor();
 await navPage.goto(base+"/gcse/");
 await query.fill("amylase");
 const biologyResult=navPage.getByRole("link",{name:"Browse topic: Organisation",exact:true});
 await biologyResult.click();
 await navPage.getByRole("heading",{name:/Organisation/,level:1}).waitFor();
 await navPage.goto(base+"/gcse/");
 assert.equal(await tier.innerText(),"Foundation","GCSE tier choice did not persist");
 await query.fill("this topic does not exist");
 await navPage.getByRole("status").filter({hasText:"No matching topics"}).waitFor();
 await navPage.goto(base+"/alevel/");
 const advancedSearch=navPage.getByRole("searchbox",{name:"Topic or keyword"});
 await advancedSearch.fill("osmosis");
 const advancedOsmosis=navPage.locator('[data-topic-finder] a[href="#theory-a2-osmosis"]');
 await advancedOsmosis.click();
 await navPage.getByRole("heading",{name:/^Osmosis and water potential/,level:1}).waitFor();
 await navPage.goto(base+"/human-biology/");
 await navPage.getByRole("searchbox",{name:"Topic or keyword"}).fill("casts");
 await navPage.locator('[data-finder-chips] [data-group="f171"]').click();
 const castQuestion=navPage.getByRole("link",{name:/Challenge: Compare plaster/});
 await castQuestion.click();
 await navPage.getByRole("heading",{name:/What does a cast do/}).waitFor();
 await navPage.getByRole("link",{name:"← Leave this set"}).click();
 await navPage.getByRole("link",{name:/6- and 9-mark questions/}).click();
 await navPage.getByRole("link",{name:/Follow-up after screening/}).click();
 await navPage.locator("#k-written").fill("Only 45 of the 60 people with a positive screen attended follow-up.");
 await navPage.locator('[data-k-action="reveal"]').click();
 await navPage.getByText("Key points to look for").waitFor();
 const originalClinical="Only 45 of the 60 people with a positive screen attended follow-up.";
 const revisedClinical=originalClinical+" Those who did not attend may have differed from those who did.";
 assert.equal(await navPage.locator(".k-review-draft").textContent(),originalClinical);
 assert.equal(await navPage.locator("[data-feedback-heading]").evaluate(el=>document.activeElement===el),true);
 const reviewCriterion=navPage.locator("[data-review-criterion]").first();
 await reviewCriterion.selectOption("work");
 await navPage.locator("#k-revised").fill(revisedClinical);
 await navPage.reload();
 assert.equal(await reviewCriterion.inputValue(),"work");
 assert.equal(await navPage.locator("#k-revised").inputValue(),revisedClinical);
 assert.equal(await navPage.locator(".k-review-draft").textContent(),originalClinical);
 assert.equal(await navPage.evaluate(()=>JSON.parse(localStorage.getItem("narajos-human-challenge-v2-session")).selfReviewed||0),0);
 await navPage.locator('[data-k-action="finish-review"]').click();
 await navPage.reload();
 await navPage.getByText("Self-reviewed · further practice useful").waitFor();
 assert.equal(await navPage.locator("#k-revised").inputValue(),revisedClinical);
 assert.equal(await navPage.evaluate(()=>JSON.parse(localStorage.getItem("narajos-human-challenge-v2-session")).selfReviewed),1);
 await navPage.locator('[data-k-action="next"]').click();
 await navPage.getByRole("heading",{name:"Practice complete"}).waitFor();
 await navPage.goto(base+"/human-biology/#flashcards/f171");
 await navPage.getByText("More ways to practise",{exact:true}).click();
 await navPage.getByRole("button",{name:/Flip it/}).click();
 await navPage.locator('a[href="#cards/f171-4.2.2"]').click();
 await navPage.getByRole("button",{name:"Reveal answer"}).click();
 await navPage.getByText("Expected answer",{exact:true}).waitFor();
 await navPage.getByRole("link",{name:"✕ Leave flashcards",exact:true}).click();
 await navPage.getByRole("heading",{name:"F171 flashcards",exact:true}).waitFor();
 await navPage.goto(base+"/");
 const phoneTeacherMenu=navPage.locator(".site-nav .teacher-menu");
 await phoneTeacherMenu.locator("summary").click();
 assert((await navPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"Teacher Tools dropdown overflows the phone viewport");
 assert(await phoneTeacherMenu.getByRole("link",{name:"Retrieval questions",exact:true}).isVisible());
 await phoneTeacherMenu.getByRole("link",{name:"Science writing practice",exact:true}).click();
 const yearIntroLinks = await navPage.locator('.spo-year-links a').evaluateAll(links=>links.map(link=>link.href));
 assert.equal(yearIntroLinks.length,7);
 for(const path of yearIntroLinks){
   await navPage.goto(path);
   await navPage.getByRole("heading",{name:"Introduction to the SPO",exact:true}).waitFor();
   const year=new URL(path).searchParams.get("year");
   assert.equal(await navPage.locator('.spo-year-links [aria-current="page"]').textContent(),"Year "+year);
   assert((await navPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"SPO introduction overflows");
 }
 await navPage.goto(base+"/teaching/focused-writing/");
 await navPage.getByRole("link",{name:/KS3 · Explain a change/}).click();
 await navPage.getByRole("heading",{name:"KS3 · Explain a change",exact:true}).waitFor();
 await navPage.waitForLoadState("load");
 const ks3Sentence=navPage.locator('[data-writing-exercise="dye"][data-writing-kind="short"]');
 await ks3Sentence.getByRole("button",{name:"Use sentence starter",exact:true}).press("Enter");
 const dyeDraft=ks3Sentence.locator("textarea");
 assert((await dyeDraft.inputValue()).endsWith("because "));
 await dyeDraft.fill("The dye spread further in the warm water because there were more particles.");
 await ks3Sentence.getByRole("button",{name:"Check my sentence",exact:true}).click();
 await ks3Sentence.getByRole("status").filter({hasText:"Compare your reasoning with the model."}).waitFor();
 assert(await ks3Sentence.locator('[data-review-state="revise"]').getByText("Check for a possible conflict",{exact:false}).isVisible());
 assert.equal(await ks3Sentence.locator('[data-review-state="matched"]').count(),0);
 await dyeDraft.fill("The dye spread further in the warm water because its particles moved faster.");
 await ks3Sentence.getByRole("button",{name:"Check my sentence",exact:true}).click();
 await ks3Sentence.getByRole("status").filter({hasText:"Possible reasoning link found."}).waitFor();
 await ks3Sentence.getByText("Compare sentence versions",{exact:true}).click();
 assert((await ks3Sentence.locator("[data-first-sentence]").innerText()).includes("more particles"));

 const outline=navPage.getByLabel("Supporting note 1",{exact:true});
 await navPage.getByText("Plan your paragraph",{exact:true}).click();
 await outline.fill("warmer → faster random movement → quicker spread");
 await navPage.getByRole("button",{name:"Use a partly filled plan",exact:true}).click();
 assert.equal(await outline.inputValue(),"warmer → faster random movement → quicker spread","A scaffold must preserve a pupil’s existing notes");
 assert((await navPage.getByLabel("Topic sentence:",{exact:true}).inputValue()).includes("Food colouring"));

 await navPage.reload();
 if(!await outline.isVisible())await navPage.getByText("Plan your paragraph",{exact:true}).click();
 assert.equal(await outline.inputValue(),"warmer → faster random movement → quicker spread");
 await navPage.getByText("See a worked example",{exact:true}).click();
 assert.equal(await navPage.locator(".writing-example-plan dt").count(),3);
 assert(await navPage.locator(".writing-card .writing-model .model").isHidden(),"The full KS3 paragraph should be available on request");
 await navPage.getByText("Read the full paragraph",{exact:true}).click();
 assert(await navPage.locator(".writing-card .writing-model .model").isVisible());
 for(const [level,visual] of [["ks3","dye-spread"],["gcse","osmosis-results"],["alevel","glucose-cotransport"]]){
  await navPage.goto(base+"/teaching/focused-writing/"+level+"/");
  assert.equal(await navPage.locator("main .writing-card").count(),1,"Share links should show one writing activity");
  const image=navPage.locator('img[src$="/'+visual+'.png"]');
  assert(await image.evaluate(img=>img.complete&&img.naturalWidth>0&&img.alt.length>20),"Writing prompt image or alternative text missing");
  assert((await navPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"Writing activity overflows at phone width");
  await screen(navPage,"focused-writing-"+level+"-mobile");
 }
 await navPage.goto(base+"/teaching/focused-writing/gcse/");
 const potatoSentence=navPage.locator('[data-writing-exercise="potato"][data-writing-kind="short"]');
 const potatoEvidence=potatoSentence.locator("textarea");
 await potatoEvidence.fill("Dilute: −9% and concentrated: +7%.");
 await potatoSentence.getByRole("button",{name:"Check my sentence",exact:true}).click();
 await potatoSentence.getByRole("status").filter({hasText:"0 of 2 data results matched."}).waitFor();
 assert.equal(await potatoSentence.locator('[data-review-state="revise"]').count(),2);
 await potatoEvidence.fill("The potato gained 7% in dilute solution and lost 9% in concentrated solution.");
 await potatoSentence.getByRole("button",{name:"Check my sentence",exact:true}).press("Enter");
 await potatoSentence.getByRole("status").filter({hasText:"2 of 2 data results matched."}).waitFor();
 await navPage.getByText("Explain one result",{exact:true}).click();
 const potatoReason=navPage.locator('[data-writing-exercise="potato"][data-writing-kind="reason"]');
 await potatoReason.locator("textarea").fill("The sample gained mass because water moved into the potato cells.");
 await potatoReason.getByRole("button",{name:"Check my sentence",exact:true}).click();
 await potatoReason.getByRole("status").filter({hasText:"Possible reasoning link found."}).waitFor();
 assert.equal(await potatoReason.locator('[data-review-state="detected"]').count(),1);
 assert.equal(await potatoReason.locator('[data-review-state="matched"]').count(),0);
 assert(await potatoReason.locator("[data-sentence-model]").isVisible());
 await navPage.getByText("Try a new pair of results",{exact:true}).click();
 const potatoTransfer=navPage.locator('[data-writing-exercise="potato"][data-writing-kind="transfer"]');
 await potatoTransfer.locator("textarea").fill("Dilute solution: +5%, concentrated solution: −6%.");
 await potatoTransfer.getByRole("button",{name:"Check my sentence",exact:true}).click();
 await potatoTransfer.getByRole("status").filter({hasText:"2 of 2 data results matched."}).waitFor();
 await checkReadingSpacing(navPage,"Science writing practice short answers");
 await navPage.getByText("Plan your paragraph",{exact:true}).click();
 const outlineCheck=navPage.getByRole("button",{name:"Check my outline",exact:true});
 const outlineReview=navPage.locator(".writing-outline-review");
 await outlineCheck.click();
 await outlineReview.getByRole("status").filter({hasText:"Still to add: topic sentence, supporting notes."}).waitFor();
 const opening=navPage.getByLabel("Topic sentence:",{exact:true});
 const supports=navPage.getByLabel("Supporting note 1",{exact:true});
 const concluding=navPage.getByLabel("Concluding sentence (if useful):",{exact:true});
 await opening.fill("The potato mass changed.");
 await supports.fill("The potato gained 17%.");
 await concluding.fill("The potato mass changed!");
 await outlineCheck.click();
 await outlineReview.getByRole("status").filter({hasText:"Your opening and ending repeat each other."}).waitFor();
 assert(await outlineReview.getByText("Look for 7% and 9%",{exact:false}).isVisible());
 await supports.fill("+7% in dilute and -9% in concentrated");
 assert(await outlineReview.locator(".writing-report").isHidden(),"Outline feedback should reset when the learner revises");
 await concluding.fill("Test more sugar concentrations between the starting values.");
 await outlineCheck.click();
 assert(await outlineReview.getByText("Both figures appear",{exact:false}).isVisible());
 await outlineReview.getByText("See a possible outline",{exact:true}).click();
 assert(await outlineReview.getByText("I would test intermediate sugar concentrations",{exact:false}).isVisible());
 const notesHelp=navPage.locator('summary[aria-label="Help with supporting notes"]');
 await notesHelp.focus();
 await navPage.keyboard.press("Enter");
 await navPage.getByText(/Evidence is what you measured or observed/).waitFor();
 await navPage.getByText("Write your paragraph",{exact:true}).click();
 await navPage.locator('summary[aria-label="Help with your paragraph"]').click();
 await navPage.getByText(/Write it all as one paragraph/).waitFor();
 const draft=navPage.getByLabel("Your paragraph:",{exact:true});
 const checkDraft=navPage.getByRole("button",{name:"Check my paragraph",exact:true});
 await checkDraft.click();
 await navPage.getByRole("status").filter({hasText:"Write a draft before checking it."}).waitFor();
 assert(await draft.evaluate(element=>element===document.activeElement));
 await navPage.getByRole("button",{name:"Use my practice sentences",exact:true}).click();
 const choices=navPage.locator("[data-sentence-selection]");
 for(const choice of await choices.getByRole("checkbox").all())await choice.check();
 await choices.getByRole("button",{name:"Add selected sentences"}).click();
 assert((await draft.inputValue()).includes("The potato gained 7%") &&
  (await draft.inputValue()).includes("water moved into the potato cells"),"Checked sentences should be available to build a paragraph");

 await draft.fill("The potato lost 7% in dilute solution. In concentrated solution it gained 9%. There was no osmosis.");
 await checkDraft.click();
 const report=navPage.locator("[data-writing-report]");
 assert.equal(await report.locator('[data-review-state="matched"]').count(),0,"Swapped results must not match the data");
 await report.getByText("Words and figures found",{exact:true}).click();
 await report.getByText(/Found in your draft: “7%”, “9%”/).waitFor();
 assert((await report.innerText()).includes("gained 7% in dilute solution and lost 9% in concentrated solution"));
 assert((await report.innerText()).includes("The checker looks for words or values in your draft."));
 await draft.fill("My observations.\n\n- 7% increase");
 assert(await report.isHidden(),"Editing a checked draft should clear stale feedback");
 await checkDraft.click();
 await navPage.getByRole("status").filter({hasText:"There are separate blocks or list points."}).waitFor();
 await navPage.context().grantPermissions(["clipboard-read","clipboard-write"]);
 await navPage.getByRole("button",{name:"Copy for teacher",exact:true}).click();
 await navPage.getByRole("status").filter({hasText:"Copied."}).waitFor();
 const copied=await navPage.evaluate(()=>navigator.clipboard.readText());
 assert(copied.includes("Report both changes in mass.") && copied.includes("First checked: Dilute: −9%") &&
  copied.includes("Latest sentence: The potato gained 7%") && copied.includes("Supporting note 1:") &&
  copied.includes("Paragraph\nMy observations."),"The teacher copy must include the prompt, revision, outline and paragraph");

 await navPage.getByText("Compare with the key ideas",{exact:true}).click();
 assert.equal(await navPage.locator(".writing-key li").count(),4);
 await navPage.getByRole("link",{name:"More GCSE writing tasks",exact:true}).click();
 const writingTasks=navPage.locator("#gcse-tasks a");
 assert.equal(await writingTasks.count(),6);
 const taskPaths=await writingTasks.evaluateAll(links=>links.map(link=>link.href));
 for(const path of taskPaths){
  await navPage.goto(path);
  assert.equal(await navPage.locator("main .writing-card").count(),1);
  assert(await navPage.locator(".writing-data, diagram-practice[topic=trolley]").isVisible());
  await navPage.getByText("Write your paragraph",{exact:true}).click();
  assert.equal(await navPage.getByLabel("Your paragraph:",{exact:true}).inputValue(),"");
  assert((await navPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"GCSE writing task overflows at phone width");
 }
 await desktop.goto(base+"/ks3/lesson/?topic=fair-tests");
 await desktop.getByRole("heading",{name:"Roll a toy down a ramp"}).waitFor();
 const rampOnDesktop=desktop.locator("toy-ramp");
 await rampOnDesktop.getByText("Explore other settings",{exact:true}).click();
 await rampOnDesktop.locator(".tr-apparatus svg").scrollIntoViewIfNeeded();
 const bike=await rampOnDesktop.getByRole("button",{name:"Bicycle",exact:true}).boundingBox();
 const rampSvg=await rampOnDesktop.locator(".tr-apparatus svg").boundingBox();
 await desktop.mouse.move(bike.x+bike.width/2,bike.y+bike.height/2);
 await desktop.mouse.down();
 await desktop.mouse.move(rampSvg.x+rampSvg.width*.18,rampSvg.y+rampSvg.height*.5,{steps:12});
 await desktop.mouse.up();
 assert.equal(await rampOnDesktop.getByRole("button",{name:"Bicycle",exact:true}).getAttribute("aria-pressed"),"true");
 assert.equal(await rampOnDesktop.getByLabel("Release point").inputValue(),"middle");
 await rampOnDesktop.getByRole("button",{name:"Roll toy"}).click();
 await rampOnDesktop.getByRole("status").filter({hasText:/Distance from the ramp: \d+ cm/}).waitFor();
 await navPage.goto(base+"/teaching/focused-writing/order/");
 const ramp=navPage.locator("toy-ramp");
 assert(await ramp.isHidden());
 await navPage.getByText("Try the ramp model",{exact:true}).click();
 const reading=ramp.locator("[data-runs] dd strong").first();
 async function rollAndRead(){
  await ramp.getByRole("button",{name:"Roll toy"}).press("Enter");
  await ramp.getByRole("status").filter({hasText:/Distance from the ramp: \d+ cm/}).waitFor();
  return parseInt(await reading.textContent(),10);
 }
 await navPage.emulateMedia({reducedMotion:"reduce"});
 const original=await rollAndRead();
 await ramp.getByText("Change the toy’s paint or load",{exact:true}).click();
 await ramp.getByLabel("Paint colour").selectOption("blue");
 assert.equal(await rollAndRead(),original,"Repainting the same toy changed its result");
 assert.equal(await ramp.locator("[data-runs] dt").count(),2);
 await ramp.getByLabel("Ramp angle").selectOption("30");
 assert(await rollAndRead()>original,"The same toy should roll further from the steeper ramp");
 await ramp.getByLabel("Ramp angle").selectOption("20");
 await ramp.getByLabel("Ramp surface").selectOption("felt");
 assert(await rollAndRead()<original,"The felt should shorten the run in this model");
 await ramp.getByLabel("Ramp surface").selectOption("plastic");
 await ramp.getByLabel("Release point").selectOption("bottom");
 assert(await rollAndRead()<original,"A lower release point should shorten the run");
 await ramp.getByLabel("Release point").selectOption("top");
 await ramp.getByLabel("Add a small load").check();
 assert(await rollAndRead()>original,"The test load should affect this toy's model distance");
 await checkReadingSpacing(navPage,"Toy ramp investigation");
 await navPage.emulateMedia({reducedMotion:"no-preference"});
 const oneParagraph=navPage.locator('[data-writing-order="ramp"]');
 const checkOrder=activity=>activity.getByRole("button",{name:"Check order",exact:true});
 const bankCard=(activity,start)=>activity.locator(".writing-order-options").getByRole("button",{name:new RegExp("^"+start)});
 const slot=(activity,index)=>activity.locator('[data-order-position="'+index+'"]');
 const placeCard=async(activity,start,index)=>{
  await bankCard(activity,start).click();
  await slot(activity,index).locator("[data-order-place]").click();
 };
 const chooseSentence=async(activity,start,index)=>{
  await bankCard(activity,start).press("Enter");
  assert.match(await slot(activity,index).innerText(), new RegExp(start));
 };
 const rampModel=navPage.locator("[data-ramp-model]");
 await rampModel.getByText("Reveal the topic sentence",{exact:true}).press("Enter");
 assert(await rampModel.getByText(/It answers the question by showing/).isVisible());
 await navPage.getByText("Practise with the ramp",{exact:true}).press("Enter");
 assert(await checkOrder(oneParagraph).isDisabled());
 for(const [i,start] of ["Different cars","Using the same car each time helps","These differences","Using the same car keeps","This makes the comparison"].entries()){
  await chooseSentence(oneParagraph,start,i);
 }
 assert.equal(await oneParagraph.locator("[data-result]").count(),0,"Placing the last card must not mark the answer");
 await checkOrder(oneParagraph).click();
 const rampReview=oneParagraph.locator("[data-order-review]");
 assert.match(await rampReview.getByRole("status").textContent(),/^Not quite. Review the topic sentence/);
 assert(await rampReview.getByRole("button").evaluate(el=>el===document.activeElement));
 await slot(oneParagraph,0).getByRole("button").press("Enter");
 await slot(oneParagraph,1).getByRole("button").press("Enter");
 await checkOrder(oneParagraph).click();
 await oneParagraph.getByRole("status").filter({hasText:"You corrected your mistake!"}).waitFor();
 await oneParagraph.getByText("Read the completed paragraph",{exact:true}).click();
 assert(await oneParagraph.locator(".model").isVisible());
 const spoRamp=navPage.locator("[data-ramp-practice]");
 await spoRamp.getByText("We do · Practise the decisions",{exact:true}).press("Enter");
 await spoRamp.getByRole("button",{name:"To test ramp height fairly, use the same car each time.",exact:true}).press("Enter");
 await spoRamp.getByText(/This tells the pupil what to do/).waitFor();
 await spoRamp.getByText("Plan your paragraph",{exact:true}).press("Enter");
 const supportingNotes=["different wheels and friction","different friction changes distance"];
 await spoRamp.getByLabel("Topic sentence:",{exact:true}).fill("Using the same car helps isolate the effect of ramp height.");
 for(const [index,note] of supportingNotes.entries()){
   await spoRamp.getByLabel("Supporting note "+(index+1),{exact:true}).fill(note);
 }
 await spoRamp.getByLabel("Concluding sentence:",{exact:true}).fill("The distances can then be compared more fairly.");
 await spoRamp.getByText("Develop your supporting sentences",{exact:true}).press("Enter");
 await spoRamp.getByLabel("Supporting sentence 1",{exact:true}).fill("Different cars can have different wheels and friction.");
 await spoRamp.getByRole("button",{name:"Develop note 2",exact:true}).press("Enter");
 assert(await spoRamp.getByText(supportingNotes[1],{exact:true}).isVisible());
 await spoRamp.getByLabel("Supporting sentence 2",{exact:true}).fill("Friction can change how far the car rolls.");
 await spoRamp.getByText("Write your paragraph",{exact:true}).press("Enter");
 const assembled=spoRamp.getByLabel("Your paragraph:",{exact:true});
 await spoRamp.getByRole("button",{name:"Assemble my paragraph",exact:true}).press("Enter");
 const beforeRevision=await assembled.inputValue();
 assert.match(beforeRevision,/height\. Different cars.*Friction can change.*more fairly\./);
 await assembled.fill(beforeRevision.replace("more fairly","with fewer confounding factors"));
 const afterRevision=await assembled.inputValue();
 await spoRamp.getByRole("button",{name:"Assemble my paragraph",exact:true}).press("Enter");
 assert.equal(await assembled.inputValue(),afterRevision,"Reassembling must preserve an edited paragraph");
 await spoRamp.getByText("Compare first and current versions",{exact:true}).press("Enter");
 assert(await spoRamp.getByText("with fewer confounding factors",{exact:false}).isVisible());
 await navPage.reload();
 await navPage.getByText("Practise with the ramp",{exact:true}).press("Enter");
 await spoRamp.getByText("Write your paragraph",{exact:true}).press("Enter");
 assert.equal(await assembled.inputValue(),afterRevision);
 const sand=navPage.locator('[data-writing-order="sandstone"]');
 const igneous=navPage.locator('[data-writing-order="granite"]');
 const advance=navPage.getByRole("button",{name:"Continue to granite",exact:true});
 assert(await igneous.isHidden());
 assert(await advance.isHidden());
 await slot(sand,0).getByRole("button").press("Enter");
 await sand.getByText("Hint",{exact:true}).press("Enter");
 assert(await sand.getByText(/Which sentence gives the overall explanation/).isVisible());
 for(const [i,start] of ["This sandstone","Sand grains","The weight","Minerals deposited","Deposition"].entries()){
  await chooseSentence(sand,start,i);
 }
 await checkOrder(sand).press("Enter");
 await advance.press("Enter");
 assert(await sand.isHidden());
 await slot(igneous,0).getByRole("button").press("Enter");
 assert(await igneous.getByText("Hint",{exact:true}).isVisible());
 assert(await igneous.getByText(/Introduce what the granite formed from/).isHidden());
 for(const [i,start] of ["This granite","As the temperature","The molten rock","The crystals had","Slow cooling"].entries()){
  await chooseSentence(igneous,start,i);
 }
 await checkOrder(igneous).press("Enter");
 assert.match(await igneous.locator("[data-order-review]").innerText(),/Review supporting sentence 1/);
 await slot(igneous,1).getByRole("button").press("Enter");
 await slot(igneous,2).getByRole("button").press("Enter");
 await checkOrder(igneous).press("Enter");
 await navPage.getByRole("button",{name:"Compare both paragraphs",exact:true}).press("Enter");
 const comparison=navPage.locator("#rock-review");
 assert(await comparison.isVisible());
 assert.equal(await comparison.locator(".model").count(),2);
 await navPage.reload();
 assert(await comparison.isVisible(),"The checked stage should survive a refresh");
 await navPage.getByRole("button",{name:"Back to granite",exact:true}).press("Enter");
 await igneous.getByText("Start paragraph again",{exact:true}).press("Enter");
 await igneous.getByRole("button",{name:"Start again",exact:true}).press("Enter");
 await navPage.getByRole("button",{name:"Back to sandstone",exact:true}).press("Enter");
 assert(await advance.isVisible(),"Restarting granite must preserve the checked sandstone paragraph");
 assert((await navPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"Sentence ordering overflows at phone width");
 await screen(navPage,"writing-sentence-order-mobile");
 await navPage.goto(base+"/ks3/");
 const ks3Menu7=navPage.locator("#year-7");
 const ks3Menu8=navPage.locator("#year-8");
 await ks3Menu7.locator("summary").click();
 assert.equal(await ks3Menu7.getByRole("link").count(),12);
 assert(!(await ks3Menu8.locator("ul").isVisible()),"Year 8 topics should stay collapsed when choosing Year 7");
 const year7Paths=await ks3Menu7.getByRole("link").evaluateAll(links=>links.map(link=>link.href));
 await ks3Menu8.locator("summary").click();
 assert.equal(await ks3Menu8.getByRole("link").count(),13);
 assert(!(await ks3Menu7.locator("ul").isVisible()),"Only one year list should open at a time");
 const year8Paths=await ks3Menu8.getByRole("link").evaluateAll(links=>links.map(link=>link.href));
 for(const path of [...year7Paths,...year8Paths]){
  const lessonURL=new URL(path);
  assert.equal(lessonURL.searchParams.get("guided"),"1","KS3 year links should open guided activities");
  // The checks below exercise the complete lesson, including content outside the guided flow.
  lessonURL.searchParams.delete("guided");
  await navPage.goto(lessonURL.href);
  await navPage.getByRole("heading",{name:"Check your understanding",exact:true}).waitFor();
  const originalChecks=navPage.locator("[data-catchup-check]");
  const firstCheck=originalChecks.first();
  const topicId=new URL(path).searchParams.get("topic");
  // Forces and Types of Reaction each have one extra check for their Big Picture Question.
  const pilotCount={"fair-tests":4,"states-of-matter":3,"health-and-lifestyle":4,"periodic-table":3,"forces":3,"chemical-reactions":3,"light-and-sound":4};
  const expectedChecks=pilotCount[topicId] ?? (/\/ks3\/cells\//.test(path) ? 5 : /\/ks3\/particles\//.test(path) ? 3 : topicId === "earth-structure" ? 3 : 2);
  assert.equal(await originalChecks.count(),expectedChecks);
  await navPage.locator(".ks3-lesson figure,.ks3-lesson table").first().waitFor({state:"visible"});
  assert(await navPage.locator(".ks3-lesson .ks3-connection").first().isVisible(),"KS3 lesson is missing a recall cue");
  assert(await navPage.locator(".ks3-lesson .ks3-term").first().isVisible(),"KS3 lesson is missing vocabulary help");
  await navPage.locator(".ks3-lesson button:visible:not(.ks3-term)").first().waitFor({state:"visible"});
  const pictures=navPage.locator(".ks3-illustration img");
  for(const picture of await pictures.all()){
   await picture.evaluate(img=>img.decode());
   assert(await picture.evaluate(img=>img.naturalWidth>0&&img.alt.length>20));
  }
  const atHome=navPage.locator(".ks3-home-activity");
  assert.equal(await atHome.count(),1);
  assert.equal(await atHome.evaluate(el=>el.open),false);
  await atHome.getByText("Try at home (optional)",{exact:true}).click();
  assert(await atHome.getByText("Think about it.",{exact:true}).isVisible());
  await atHome.getByText("Check your idea",{exact:true}).click();
  assert(await atHome.locator("details p").isVisible());
  const firstOption=firstCheck.locator("button[data-feedback]").first();
  await firstOption.focus();
  await navPage.keyboard.press("Enter");
  const stateAttribute=await firstOption.getAttribute("role")==="radio" ? "aria-checked" : "aria-pressed";
  assert.equal(await firstOption.getAttribute(stateAttribute),"true");
  assert.equal((await firstCheck.locator(".ks3-feedback").innerText()).trim(), "", "Selecting an answer must not check it");
  await firstCheck.getByRole("button", {name:"Check", exact:true}).press("Enter");
  await firstCheck.locator(".ks3-feedback").filter({hasText:/\S/}).waitFor();
  assert((await navPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"KS3 catch-up lesson overflows at phone width");
 }
 await navPage.goto(base+"/ks3/lesson/?topic=fair-tests");
 const independent=navPage.locator("#catchup-evidence").getByRole("button",{name:"independent variable",exact:true}).first();
 await independent.press("Enter");
 assert.equal(await independent.getAttribute("aria-expanded"),"true");
 await navPage.locator("dialog.vocabulary-panel[open] .vocabulary-meaning").filter({hasText:"The factor you deliberately change"}).waitFor();
 await navPage.keyboard.press("Escape");
 assert.equal(await independent.getAttribute("aria-expanded"),"false");
 assert(await independent.evaluate(button=>button===document.activeElement));
 assert.match(await navPage.locator(".ks3-fair-aim").innerText(),/How does ramp angle affect the distance/);
 assert(await navPage.getByRole("table",{name:"Example results from the ramp model"}).isVisible());
 await navPage.getByText("More practice",{exact:true}).click();
 const surfaceTest=navPage.locator("#fair-test-surface");
 const checkControls=surfaceTest.getByRole("button",{name:"Check my controls"});
 const controlsFeedback=surfaceTest.getByRole("status");
 await checkControls.press("Enter");
 await controlsFeedback.filter({hasText:/Choose four factors/}).waitFor();
 await surfaceTest.getByRole("checkbox",{name:"Ramp angle",exact:true}).check();
 await surfaceTest.getByRole("checkbox",{name:"Ramp surface",exact:true}).check();
 await checkControls.press("Enter");
 await controlsFeedback.filter({hasText:"1 of the 4 controls selected. Change the ramp surface."}).waitFor();
 await surfaceTest.getByRole("checkbox",{name:"Ramp surface",exact:true}).uncheck();
 await surfaceTest.getByRole("checkbox",{name:"Paint colour of the same toy",exact:true}).check();
 await checkControls.press("Enter");
 await controlsFeedback.filter({hasText:"Repainting the same toy makes no difference in this model."}).waitFor();
 await surfaceTest.getByRole("checkbox",{name:"Paint colour of the same toy",exact:true}).uncheck();
 for(const name of ["Toy used","Added load","Release point"]){
   await surfaceTest.getByRole("checkbox",{name,exact:true}).press("Space");
 }
 await checkControls.press("Enter");
 await controlsFeedback.filter({hasText:"It is a control variable in this one."}).waitFor();
 const releasePlan=navPage.locator("#release-point-plan");
 await releasePlan.fill("Keep the ramp surface and ramp angle the same.");
 await navPage.getByText("Use a sentence starter",{exact:true}).press("Enter");
 assert(await navPage.getByText("I would change … and measure … .",{exact:false}).isVisible());
 await navPage.getByText("Compare with an example plan",{exact:true}).press("Enter");
 assert(await navPage.getByText(/Other valid controls include/).isVisible());
 assert.equal(await releasePlan.inputValue(),"Keep the ramp surface and ramp angle the same.");
 await navPage.goto(base+"/ks3/lesson/?topic=fair-tests&route=challenge");
 await navPage.locator("#sugar-investigation-plan").fill("Keep the mass of sugar and volume of water the same.");
 await navPage.setViewportSize({width:320,height:800});
 await checkReadingSpacing(navPage,"KS3 fair-test variables");
 await navPage.setViewportSize({width:390,height:844});
 await navPage.goto(base+"/ks3/lesson/?topic=states-of-matter");
 const stateModel=navPage.locator("ks3-states-model");
 const particleStatus=stateModel.getByRole("status");
 await particleStatus.filter({hasText:/Cool solid/}).waitFor();
 await stateModel.getByRole("button",{name:"Play motion"}).press("Enter");
 await stateModel.getByRole("button",{name:"Pause motion"}).waitFor();
 const heatParticles=stateModel.getByRole("button",{name:"Heat",exact:true});
 const coolParticles=stateModel.getByRole("button",{name:"Cool",exact:true});
 for(const caption of [
  /Warmer solid.*vibrate faster/,
  /Melting.*Temperature stays steady/,
  /Liquid.*hard to compress/,
  /Warmer liquid.*still close together/,
  /Boiling.*Temperature stays steady/,
  /^Gas.*walls/,
  /^Warmer gas.*move faster/
 ]){
  await heatParticles.press("Enter");
  await particleStatus.filter({hasText:caption}).waitFor();
 }
 assert.equal(await heatParticles.getAttribute("aria-disabled"),"true");
 for(const caption of [
  /^Gas/,
  /Condensing.*Temperature stays steady/,
  /^Warmer liquid/,
  /^Liquid.*hard to compress/,
  /Freezing.*Temperature stays steady/,
  /^Warmer solid/,
  /^Cool solid/
 ]){
  await coolParticles.press("Enter");
  await particleStatus.filter({hasText:caption}).waitFor();
 }
 assert.equal(await coolParticles.getAttribute("aria-disabled"),"true");
 await stateModel.getByRole("checkbox",{name:"Follow a particle in this snapshot"}).check();
 await stateModel.getByRole("button",{name:"Pause motion"}).press("Enter");
 await navPage.setViewportSize({width:320,height:800});
 await checkReadingSpacing(navPage,"KS3 states of matter");
 await navPage.setViewportSize({width:390,height:844});
 await navPage.goto(base+"/ks3/lesson/?topic=atoms-and-compounds");
 const particleSamples=navPage.locator("#catchup-evidence .ks3-explore");
 await particleSamples.getByRole("button",{name:"Add a different pair to A"}).press("Enter");
 await particleSamples.getByRole("status").filter({hasText:/A now contains two different substances/}).waitFor();
 await particleSamples.getByRole("button",{name:"Original samples"}).press("Enter");
 assert(await particleSamples.getByText("Three samples shown as particles",{exact:true}).isVisible());
 await navPage.goto(base+"/ks3/lesson/?topic=reproduction");
 await navPage.getByText("Follow a pollen grain",{exact:true}).click();
 const pollen=navPage.locator('science-sequence[kind="pollen"]');
 await pollen.getByRole("button",{name:"Next step"}).press("Enter");
 await pollen.getByRole("status").filter({hasText:"The tube starts growing"}).waitFor();
 assert.equal(await pollen.locator("svg g:not([hidden])").count(),1);
 assert((await pollen.locator("svg").boundingBox()).width<=390);
 await navPage.goto(base+"/ks3/cells/");
 const cellDiagrams=await navPage.locator(".ks3-cell-diagrams img").all();
 assert.equal(cellDiagrams.length,2);
 for(const img of cellDiagrams) {
  await img.evaluate(el=>el.decode());
  assert.match(await img.getAttribute("alt"),/mitochondria.*ribosome.*DNA/i);
 }
 assert(await navPage.getByText("Look through a microscope",{exact:true}).isVisible());
 const cellPhotos=await navPage.locator(".micrograph-grid img").all();
 assert.equal(cellPhotos.length,2);
 for(const img of cellPhotos) await img.evaluate(el=>el.decode());
 assert.equal(await cellPhotos[0].getAttribute("src"),"/assets/micrographs/elodea-leaf.webp");
 assert.match(await cellPhotos[0].getAttribute("alt"),/small green oval bodies/);
 assert(await navPage.locator(".micrograph-grid").getByRole("link",{name:"Juan Carlos Fonseca Mata"}).isVisible());
 await navPage.getByText("Zoom in on a cheek cell",{exact:true}).press("Enter");
 const closeups=navPage.locator(".catchup-closeups");
 assert.equal(await closeups.locator("svg").count(),1,"only the independently reviewed cheek-cell marker is shown");
 assert.match(await closeups.locator("svg").getAttribute("aria-label"),/cheek.*nucleus/i);
 assert.equal(await closeups.locator('image[href="/assets/micrographs/elodea-leaf.webp"]').count(),0,"the uncertain Elodea overlay must not return");
 await navPage.getByText("Check what you spotted",{exact:true}).press("Enter");
 assert(await navPage.getByText("Sample A is plant tissue.",{exact:true}).isVisible());
 assert(await navPage.getByText(/small green bodies inside the cells are chloroplasts/).isVisible());
 const microscopeCheck=navPage.locator('[aria-labelledby="catchup-q3"]');
 await microscopeCheck.getByRole("radio",{name:/edges are straight/}).press("Enter");
 await microscopeCheck.getByRole("button",{name:"Check",exact:true}).press("Enter");
 await microscopeCheck.locator(".ks3-feedback").filter({hasText:/Some animal cells/}).waitFor();
 await microscopeCheck.getByRole("radio",{name:"There is too little evidence to decide."}).press("Enter");
 await microscopeCheck.getByRole("button",{name:"Check",exact:true}).press("Enter");
 const microscopeResult=microscopeCheck.locator(".ks3-feedback");
 await microscopeResult.locator('[data-learning-feedback="correct"]').waitFor();
 assert.match(await microscopeResult.innerText(), /Both types can have nuclei/);
 await checkReadingSpacing(navPage,"Year 7 cell diagrams");
 await navPage.goto(base+"/ks3/adaptation/");
 await navPage.getByText("Compare rock pocket mouse populations",{exact:true}).click();
 assert((await navPage.getByRole("link",{name:/Open the HHMI pictures/}).getAttribute("href")).endsWith("MouseColorVar-Illustrations-act.pdf"));
 await navPage.goto(base+"/ks3/lesson/?topic=space");
 const earthOpening=navPage.locator("#catchup-evidence > figure.ks3-diagram");
 const rotateEarth=earthOpening.getByRole("button",{name:"Turn Earth a quarter turn"});
 await rotateEarth.click();
 await earthOpening.getByRole("status").filter({hasText:"Daytime. The location faces the Sun."}).waitFor();
 await navPage.goto(base+"/ks3/lesson/?topic=electricity");
 const circuitOpening=navPage.locator("#catchup-evidence > figure.ks3-diagram");
 await circuitOpening.getByRole("button",{name:"Close switch in circuit A"}).click();
 await circuitOpening.getByRole("status").filter({hasText:"The lamp lights."}).waitFor();
 await navPage.getByText("Explore with PhET (optional)",{exact:true}).click();
 assert(await navPage.getByRole("link",{name:/Open Circuit Construction Kit/}).isVisible());
 await navPage.goto(base+"/ks3/lesson/?topic=balanced-moments");
 const momentsOpening=navPage.locator("#catchup-evidence > figure.ks3-diagram");
 await momentsOpening.getByRole("button",{name:"3 m",exact:true}).click();
 await momentsOpening.getByRole("status").filter({hasText:"The right end drops."}).waitFor();
 await navPage.goto(base+"/ks3/lesson/?topic=metals");
 await navPage.getByRole("link",{name:"Choose another Year 8 topic"}).click();
 await navPage.waitForURL(base+"/science-catch-up/?year=8");
 await navPage.getByRole("heading",{name:"Year 8 Science",exact:true}).waitFor();
 await navPage.addInitScript(()=>{
  window.collisionClicks=0;
  window.AudioContext=class {
   state="suspended";
   sampleRate=8000;
   createBuffer(channels, samples) {return {getChannelData:()=>new Float32Array(samples)};}
   createGain() {return {gain:{},connect(){}};}
   createBufferSource() {return {connect(){},start(){window.collisionClicks++;}};}
   async resume() {this.state="running";}
  };
 });
 await navPage.goto(base+"/ks3/particles/");
 const gasModel=navPage.locator(".ks3-lesson");
 assert(await gasModel.getByRole("radio",{name:"Warmer gas"}).isHidden());
 await gasModel.getByRole("button",{name:"Start motion"}).click();
 await gasModel.getByRole("button",{name:"Next observation"}).click();
 await gasModel.getByText(/Predict what happens to pressure when the same gas/).waitFor();
 await gasModel.getByRole("button",{name:"Make the box smaller"}).click();
 await gasModel.getByRole("status").filter({hasText:"The same particles move at the same speeds"}).waitFor();
 await gasModel.getByRole("button",{name:"Pause motion"}).click();
 await gasModel.getByText("Explore the model further",{exact:true}).click();
 const collisions=gasModel.getByRole("button",{name:"Listen to collisions"});
 assert.equal(await collisions.getAttribute("aria-pressed"),"false");
 await collisions.click();
 assert.equal(await navPage.evaluate(()=>window.collisionClicks),0,"Paused gas should make no sound");
 await gasModel.getByRole("button",{name:"Start motion"}).click();
 await navPage.waitForFunction(()=>window.collisionClicks>1);
 await collisions.click();
 assert.equal(await collisions.getAttribute("aria-pressed"),"false");
 const lastClick=await navPage.evaluate(()=>window.collisionClicks);
 assert.equal(await navPage.evaluate(()=>window.collisionClicks),lastClick,"Muting should stop wall clicks while animation continues");
 await gasModel.getByRole("button",{name:"Pause motion"}).click();
 await gasModel.getByRole("button",{name:"Explore freely"}).click();
 await gasModel.getByRole("radio",{name:"Warmer gas"}).check();
 await gasModel.getByRole("status").filter({hasText:"The same particles move faster."}).waitFor();
 await gasModel.getByRole("radio",{name:"Starting box"}).check();
 await gasModel.getByText("Compare collision counts",{exact:true}).press("Enter");
 await gasModel.getByRole("button",{name:"Start motion"}).click();
 const startingCount=gasModel.locator('[data-gas-total="start"]');
 await startingCount.filter({hasText:/[0-9]+/}).waitFor({timeout:12000});
 assert(Number(await startingCount.textContent())>0);
 await gasModel.getByRole("radio",{name:"Warmer gas"}).check();
 const warmCount=gasModel.locator('[data-gas-total="warm"]');
 assert.equal(await warmCount.textContent(),"—","A new setting must receive a full timed sample");
 await warmCount.filter({hasText:/[0-9]+/}).waitFor({timeout:12000});
 assert(Number(await warmCount.textContent())>0);
 assert(Number(await startingCount.textContent())>0,"Previous settings should remain available for comparison");
 assert.equal(await navPage.evaluate(()=>window.collisionClicks),lastClick,"Visual counts should work with audio muted");
 const particleSelect=gasModel.getByLabel("Number of gas particles");
 await particleSelect.selectOption("28");
 assert.equal(await gasModel.locator("[data-gas-particles]").textContent(),"28");
 assert.equal(await warmCount.textContent(),"—","Changing the particle number must clear earlier samples");
 await gasModel.getByRole("radio",{name:"Starting box"}).check();
 assert.equal(await gasModel.locator("[data-gas-pressure-value]").textContent(),"2.0×");
 await gasModel.getByRole("radio",{name:"Smaller box"}).check();
 assert.equal(await gasModel.locator("[data-gas-volume]").textContent(),"50%");
 assert.equal(await gasModel.locator("[data-gas-pressure-value]").textContent(),"4.0×");
 await gasModel.getByRole("button",{name:"Pause motion"}).click();
 await collisions.click();
 const beforeComparison=await navPage.evaluate(()=>window.collisionClicks);
 const compareBoxSizes=gasModel.getByRole("button",{name:"Compare box sizes"});
 await compareBoxSizes.press("Enter");
 await gasModel.locator("[data-gas-compare-status]").filter({hasText:/Counting hits on the right wall/}).waitFor();
 assert(await particleSelect.isDisabled(),"Particle count stays fixed during the volume comparison");
 await compareBoxSizes.waitFor({timeout:20000});
 const startHits=Number(await gasModel.locator('[data-gas-compare-count="start"]').textContent());
 const smallHits=Number(await gasModel.locator('[data-gas-compare-count="small"]').textContent());
 assert(startHits>0 && smallHits>startHits,"The smaller box must produce more hits on the right wall");
 assert.equal((await navPage.evaluate(()=>window.collisionClicks))-beforeComparison,startHits+smallHits,"The comparison should play one click per counted hit");
 assert.equal(await particleSelect.inputValue(),"28","The comparison should preserve the selected particle number");
 await collisions.click();
 await gasModel.getByRole("button",{name:"Follow the observations"}).click();
 await gasModel.getByRole("button",{name:"Start motion"}).waitFor();
 assert.equal(await gasModel.locator("[data-gas-particles]").textContent(),"14");
 await navPage.setViewportSize({width:320,height:800});
 await checkReadingSpacing(navPage,"Gas pressure guide");
 await navPage.setViewportSize({width:390,height:844});
 await screen(navPage,"ks3-gas-pressure-mobile");
 await navPage.goto(base+"/science-practice/#gcse-writing");
 await navPage.waitForURL(base+"/teaching/focused-writing/gcse/");
 await navPage.goto(base+"/science-practice/#ks3-cells");
 await navPage.waitForURL(base+"/ks3/cells/");
 await navPage.getByRole("heading",{name:"Cells and microscopes",exact:true}).waitFor();
 const cellCheck=navPage.locator('[aria-labelledby="catchup-q1"]');
 await cellCheck.getByRole("radio",{name:"Cell membrane",exact:true}).click();
 await cellCheck.getByRole("button",{name:"Check",exact:true}).click();
 await cellCheck.locator(".ks3-feedback").filter({hasText:"firm layer outside it is the cell wall"}).waitFor();
 await cellCheck.getByRole("radio",{name:"Cell wall",exact:true}).click();
 await cellCheck.getByRole("button",{name:"Check",exact:true}).click();
 const cellFeedback=cellCheck.locator(".ks3-feedback").filter({hasText:"The cell wall gives the cell support"});
 await cellFeedback.locator('[data-learning-feedback="correct"]').waitFor();
 await navPage.goto(base+"/ks3/cells/?route=challenge");
 await navPage.getByText("Compare your explanation",{exact:true}).click();
 assert(await navPage.getByText(/The cell wall supports the plant cell/).isVisible());

 await navPage.goto(base+"/teaching/simulations/enzyme-kinetics/");
 assert(await navPage.locator("#btn-std").isHidden());
 assert(await navPage.locator("#s-temp").isHidden());
 await navPage.getByRole("button",{name:/Investigate/}).click();
 await navPage.getByRole("button",{name:/Analyse/}).click();
 await navPage.locator("details.notes summary").click();
 assert.match(await navPage.locator("details.notes").innerText(),/whether it recovers depends on the enzyme and conditions/);
 const standardConditions=navPage.locator("#btn-std");
 assert((await standardConditions.boundingBox()).height<65,"Standard conditions button is oversized");
 await navPage.goto(base+"/teaching/simulations/enzyme-kinetics/?activity=gcse");
 await navPage.getByRole("heading",{name:"Compare temperatures",exact:true}).waitFor();
 const instructionButton=navPage.getByRole("button",{name:"Instructions",exact:true});
 await instructionButton.press("Enter");
 const enzymeInstructions=navPage.getByRole("dialog",{name:"Compare temperatures"});
 await enzymeInstructions.getByText(/Predict which temperature/).waitFor();
 await navPage.keyboard.press("Escape");
 assert(!(await enzymeInstructions.isVisible()));
 assert(await instructionButton.evaluate(button=>button===document.activeElement));
 const runControls=navPage.getByRole("group",{name:"Simulation controls"});
 for(const [id,pH,enzyme] of [["starch","7","amylase"],["protein","2","protease"],["lipid","8","lipase"]]){
  const substrate=navPage.locator('.stab[data-sub="'+id+'"]');
  await substrate.click();
  await navPage.locator("#s-temp").press("Home");
  await runControls.getByRole("button",{name:"Start",exact:true}).press("Enter");
  await standardConditions.click();
  assert.equal(await substrate.getAttribute("aria-pressed"),"true");
  assert.equal(await navPage.locator("#s-temp").inputValue(),"37");
  assert.equal(await navPage.locator("#s-ph").inputValue(),pH);
  assert.equal(await navPage.locator("#s-sub").inputValue(),"20");
  assert.equal(await navPage.locator('.mixrow[data-k="'+enzyme+'"] .ct').textContent(),"4");
  assert.equal(await navPage.locator(".mixrow .ct").allTextContents().then(values=>values.map(Number).reduce((sum,number)=>sum+number,0)),4);
  await runControls.getByRole("button",{name:"Start",exact:true}).press("Enter");
  await runControls.getByRole("button",{name:"Pause",exact:true}).press("Enter");
  await runControls.getByRole("button",{name:"Reset",exact:true}).press("Enter");
  assert.equal(await substrate.getAttribute("aria-pressed"),"true");
 }
 for(const width of [320,768,1366]){
  await navPage.setViewportSize({width,height:720});
  await navPage.locator("#graph-readout").scrollIntoViewIfNeeded();
  const box=await runControls.boundingBox();
  assert(box.y>=0&&box.y+box.height<=720,"Run controls scrolled off screen at "+width);
  assert((await runControls.getByRole("button",{name:"Start",exact:true}).boundingBox()).height>=44);
 }
 await navPage.setViewportSize({width:390,height:844});
 await navPage.locator('.stab[data-sub="starch"]').click();
 await standardConditions.click();
 await navPage.locator("#btn-run").click();
 await navPage.locator("#graph-readout summary").click();
 await navPage.waitForFunction(()=>document.querySelector("#rate-rows td")?.textContent==="1");
 // Force only the final step of accumulated stress, then observe the real model feedback.
 await navPage.evaluate(()=>{
  S.running=false;
  S.ph=2;
  S.temp=37;
  resetRun();
  const affected=S.enzymes.find(e=>e.type===SUBS.starch.enzyme);
  affected.stress=.999;
  step();
 });
 await navPage.waitForFunction(()=>document.querySelector("#coach-text").textContent.includes("Some enzymes have denatured by extreme pH"));
 await navPage.evaluate(()=>{S.ph=7;});
 assert(!(await navPage.locator("#coach-text").innerText()).includes("cooling"));
 for(const [temperature,pH,expected] of [[65,7,"by heat"],[65,2,"by heat and extreme pH"]]){
  await navPage.evaluate(([t,p])=>{
   S.temp=t;S.ph=p;
   resetRun();
   S.enzymes.forEach(e=>{e.stress=.999;});
   step();
  },[temperature,pH]);
  await navPage.waitForFunction(suffix=>document.querySelector("#coach-text").textContent.includes("All enzymes have denatured "+suffix+"."),expected);
 }
 await navPage.getByRole("link",{name:"Return to the follow-up question"}).click();
 await navPage.waitForURL(base+"/teaching/enzyme-investigations/gcse/#follow-up");
 assert(await navPage.locator("#follow-up").isVisible());
 await navPage.getByRole("heading",{name:"GCSE · Compare two temperatures"}).waitFor();
 await navPage.goto(base+"/teaching/enzyme-investigations/ks3/");
 await navPage.getByRole("heading",{name:/Can the same enzyme break down starch and protein/}).waitFor();
 const compareButton=navPage.getByRole("button",{name:"Test the pair",exact:true});
 for(const [enzyme,substrate,reacts] of [["amylase","starch",true],["amylase","protein",false],["protease","starch",false],["protease","protein",true]]){
  await navPage.getByLabel("Enzyme",{exact:true}).selectOption(enzyme);
  await navPage.getByLabel("Substrate",{exact:true}).selectOption(substrate);
  await compareButton.press("Enter");
  assert((await navPage.locator("[data-enzyme-result]").textContent()).includes(reacts?"fits the active site":"No product is made"));
 }
 const explanation=navPage.locator("[data-enzyme-explain]");
 const modelExplanation=explanation.locator("[data-explanation-model]");
 for(const failure of ["","i","15","asdfasdf qwer","qwertyuiop","aaaaaa aaaaaa","fits fits fits"]){
  await explanation.locator("textarea").fill(failure);
  await explanation.getByRole("button",{name:"Check your explanation",exact:true}).press("Enter");
  assert(await modelExplanation.isHidden());
 }
 for(const attempt of ["I thnk amylase works on protien as well.","Starch matches the shape of the pocket.","fits","Protien fits"]){
  await navPage.reload();
  await explanation.locator("textarea").fill(attempt);
  await explanation.getByRole("button",{name:"Check your explanation",exact:true}).press("Enter");
  assert(await modelExplanation.isVisible(),"A plausible attempt should unlock model feedback: "+attempt);
 }
 await navPage.reload();
 await explanation.getByText("Help with explanation",{exact:true}).click();
 await explanation.getByRole("button",{name:"I explained it aloud"}).press("Enter");
 assert(await modelExplanation.isVisible());
 for(const width of [320,768,1366]){
  await navPage.setViewportSize({width,height:800});
  assert((await navPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"Guided enzyme investigation overflows at "+width);
 }
 await navPage.setViewportSize({width:390,height:844});
 await navPage.goto(base+"/diagram-practice/#filtration");
 await navPage.waitForURL(/\/ks3\/lesson\/\?topic=separating-techniques/);
 const desktopSequence=desktop.locator("[data-separation-order]");
 await desktop.goto(base+"/ks3/lesson/?topic=separating-techniques");
 await desktop.getByText("More practice (optional)",{exact:true}).click();
 await desktopSequence.locator(".writing-order-board").evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
 const firstGrip=bankCard(desktopSequence,"Pour the mixture").locator(".writing-order-grip");
 const firstSlot=slot(desktopSequence,0);
 const gripBox=await firstGrip.boundingBox(), slotBox=await firstSlot.boundingBox();
 await desktop.mouse.move(gripBox.x+gripBox.width/2,gripBox.y+gripBox.height/2);
 await desktop.mouse.down();
 await desktop.mouse.move(slotBox.x+slotBox.width/2,slotBox.y+slotBox.height/2,{steps:10});
 await desktop.mouse.up();
 assert.match(await firstSlot.innerText(),/Pour the mixture/);
 for(const [i,start] of ["Collect the salt","Gently heat","Let the concentrated"].entries()){
  await placeCard(desktopSequence,start,i+1);
 }
 await checkOrder(desktopSequence).click();
 await desktopSequence.locator(".writing-order-feedback").filter({hasText:"Correct!"}).waitFor();
 const visualLab=navPage.locator('diagram-practice[topic="filtration"]');
 const labels=visualLab.locator(".dp-question").first();
 await labels.locator("summary").click();
 await labels.getByRole("button",{name:"Filter paper",exact:true}).press("Enter");
 await labels.getByRole("button",{name:/^A\./}).press("Enter");
 assert.match(await labels.locator(".dp-placements").innerText(),/A · Filter paper/);
 await labels.getByRole("button",{name:"Residue",exact:true}).click();
 await labels.getByRole("button",{name:/^B\./}).click();
 await labels.getByRole("button",{name:"Filtrate",exact:true}).click();
 await labels.getByRole("button",{name:/^C\./}).click();
 await labels.getByRole("button",{name:"Check answer",exact:true}).click();
 await labels.getByRole("status").filter({hasText:"Correct!"}).waitFor();
 const point=visualLab.locator(".dp-question").nth(1);
 await point.locator("summary").click();
 await point.getByRole("button",{name:/^C\./}).click();
 await point.getByRole("button",{name:"Check answer",exact:true}).click();
 await point.getByRole("status").filter({hasText:"Correct!"}).waitFor();
 assert((await navPage.evaluate(()=>document.documentElement.scrollWidth-innerWidth))<=3,"Diagram practice overflows on mobile");
 await screen(navPage,"diagram-practice-mobile");

 await desktop.goto(base+"/diagram-practice/#iv-circuit");
 await desktop.waitForURL(/\/science-catch-up\/lesson\/\?topic=current-potential-difference&from=gcse#activity-iv-circuit/);
 const circuit=desktop.locator('diagram-practice[topic="iv-circuit"] .dp-question').first();
 await circuit.locator("summary").click();
 const chip=circuit.getByRole("button",{name:"Ammeter",exact:true});
 const target=circuit.getByRole("button",{name:/^1\./});
 await desktop.evaluate(()=>document.fonts.ready);
 await chip.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
 const ch=await chip.boundingBox(), to=await target.boundingBox();
 assert(to.y>=0 && to.y+to.height<=desktop.viewportSize().height,"Drag target must be visible");
 await desktop.mouse.move(ch.x+ch.width/2,ch.y+ch.height/2);
 await desktop.mouse.down();
 await desktop.mouse.move(to.x+to.width/2,to.y+to.height/2,{steps:8});
 await desktop.mouse.up();
 assert.match(await circuit.locator(".dp-placements").innerText(),/1 · Ammeter/);

 const touch=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await touch.goto(base+"/diagram-practice/#electrolysis");
 await touch.waitForURL(/\/science-catch-up\/lesson\/\?topic=salt-electrolysis&from=gcse#activity-electrolysis/);
 const touchLabels=touch.locator('diagram-practice[topic="electrolysis"] .dp-question').first();
 await touchLabels.locator("summary").tap();
 const tch=touchLabels.getByRole("button",{name:"Cathode",exact:true});
 const dst=touchLabels.getByRole("button",{name:/^A\./});
 await touch.evaluate(()=>document.fonts.ready);
 // The page can still be moving at this point. Measured on CI on 22 December 2026: it shifted 34 px after the
 // chip had been measured, the touch landed on the diagram, and the browser scrolled the page and cancelled
 // the drag (109 of 120 drags lost; 0 of 120 once the page was still). So measure only after the scroll
 // position and page height have held for 15 frames, and confirm the chip is under the touch point.
 const still=()=>touch.evaluate(()=>new Promise(done=>{let last="",same=0;const end=performance.now()+5000;const tick=()=>{const now=[scrollY,document.documentElement.scrollHeight].join();same=now===last?same+1:0;last=now;if(same>=15||performance.now()>end)done();else requestAnimationFrame(tick);};requestAnimationFrame(tick);}));
 await still();
 await tch.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
 await still();
 const t1=await tch.boundingBox(),t2=await dst.boundingBox();
 assert(t2.y>=0 && t2.y+t2.height<=touch.viewportSize().height,"Touch drag target must be visible");
 const device=await touch.context().newCDPSession(touch);
 const center=rect=>({x:rect.x+rect.width/2,y:rect.y+rect.height/2});
 assert(await touch.evaluate(({x,y})=>!!document.elementFromPoint(x,y)?.closest(".dp-chip"),center(t1)),"Touch drag must start on the label chip");
 await device.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[center(t1)]});
 await device.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[center(t2)]});
 await device.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
 assert.match(await touchLabels.locator(".dp-placements").innerText(),/A · Cathode/);
 await desktop.goto(base+"/teaching/focused-writing/order/");
 const desktopOrder=desktop.locator('[data-writing-order="sandstone"]');
 const firstSandSentence=desktopOrder.locator(".paragraph-bank .paragraph-drag-card").filter({hasText:"This sandstone formed"});
 await firstSandSentence.dragTo(slot(desktopOrder,0));
 assert.match(await slot(desktopOrder,0).innerText(),/This sandstone formed/);
 await touch.close();

 await navPage.goto(base+"/diagram-practice/#breathing");
 await navPage.waitForURL(/#catchup\/f170\/2\.2\.2/);
 const breath=navPage.locator('diagram-practice[topic="breathing"]');
 await breath.getByRole("button",{name:"Breathing out",exact:true}).click();
 await breath.getByRole("status").filter({hasText:"the muscles relax"}).waitFor();
 await breath.getByRole("button",{name:"Breathing in",exact:true}).click();
 assert.equal(await breath.getByRole("button",{name:"Breathing in",exact:true}).getAttribute("aria-pressed"),"true");

 await navPage.goto(base+"/science-catch-up/lesson/?topic=inheritance-cross&from=gcse");
 await navPage.locator('diagram-practice[topic="inheritance"]').waitFor();
 const grid=navPage.locator('diagram-practice[topic="inheritance"]');
 await grid.getByText("Match each description to its homozygous outcome.",{exact:true}).click();
 const gridQuestion=grid.locator(".dp-question[open]");
 await gridQuestion.getByRole("button",{name:"Homozygous dominant",exact:true}).press("Enter");
 await gridQuestion.getByRole("button",{name:/^A\./}).press("Enter");
 await gridQuestion.getByRole("button",{name:"Homozygous recessive",exact:true}).press("Enter");
 await gridQuestion.getByRole("button",{name:/^D\./}).press("Enter");
 await gridQuestion.getByRole("button",{name:"Check answer",exact:true}).click();
 await gridQuestion.getByRole("status").filter({hasText:"Correct!"}).waitFor();
 await navPage.goto(base+"/teaching/focused-writing/gcse/compare-insulation/");
 const cooling=navPage.locator('[data-writing-exercise="insulation"]');
 await cooling.getByRole("textbox").fill("The bare can cooled by 7 °C while the felt-wrapped can cooled by 13 °C.");
 await cooling.getByRole("button",{name:"Check my sentence"}).click();
 await cooling.getByRole("status").filter({hasText:"0 of 2 data results matched."}).waitFor();
 await cooling.getByRole("textbox").fill("The bare can cooled by 13 °C while the felt-wrapped can cooled by 7 °C.");
 await cooling.getByRole("button",{name:"Check my sentence"}).click();
 await cooling.getByRole("status").filter({hasText:"2 of 2 data results matched."}).waitFor();
 await navPage.close();
 await mobile.close();
 await desktop.close();
 assert.deepEqual(errors,[],"Uncaught page errors: "+errors.join("; "));
 console.log("Browser smoke checks passed: dropdown dismissal and keyboard focus, course entrances, AQA label, simulation card links, accessible diagrams, curated simulation cross-links, A-level/Human Biology catch-up, F170 transplant activities and mobile layout.");
}finally{
 await browser.close();await new Promise(done=>server.close(done));
}
