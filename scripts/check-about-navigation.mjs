import assert from "node:assert/strict";

// Exercise the shared menu with keyboard, pointer and touch at constrained viewports.
export async function checkAboutNavigation(browser, base) {
 for(const [width,height,touch] of [[320,568,true],[390,844,true],[640,360,true],[1024,600,false],[1280,800,false]]) {
  const page=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
  await page.goto(base+"/");
  const nav=page.getByRole("navigation",{name:"Main navigation"});
  const menus=nav.locator("details");
  assert.deepEqual(await nav.locator("summary").allTextContents(),["Learning Tools","Teaching Tools"]);
  assert(await nav.getByText("Learning Tools",{exact:true}).isVisible());
  assert(await nav.getByText("Teaching Tools",{exact:true}).isVisible());
  assert.equal(await menus.count(),2,"Only the learning and teacher menus should be top-level");
  const learning=menus.first(), summary=learning.locator("summary"), dropdown=learning.locator(".site-dropdown");
  if(touch) await summary.tap(); else await summary.click();
  await page.waitForFunction(()=>document.querySelector(".site-nav details[open] .site-dropdown")?.style.getPropertyValue("--dropdown-available"));
  const groups=learning.getByRole("group");
  assert.deepEqual(await groups.evaluateAll(nodes=>nodes.map(n=>n.getAttribute("aria-labelledby"))),["nav-courses","nav-years"]);
  const courses=learning.getByRole("group",{name:"Courses"});
  assert.deepEqual(await courses.getByRole("link").allTextContents(),["KS3 Science","GCSE Science","A-level Biology","Human Biology"]);
  assert.deepEqual(await courses.getByRole("link").evaluateAll(links=>links.map(a=>a.getAttribute("href"))),["/ks3/","/gcse/","/alevel/","/human-biology/"]);
  const models=learning.getByRole("link",{name:"Models and simulations",exact:true});
  assert.equal(await models.getAttribute("href"),"/teaching/simulations/");
  const dictionary=learning.getByRole("link",{name:"Science Dictionary",exact:true});
  assert.equal(await dictionary.getAttribute("href"),"/dictionary/");
  const years=learning.getByRole("group",{name:"Browse by year"});
  assert.deepEqual(await years.getByRole("link").allTextContents(),["Year 7","Year 8","Year 9","Year 10","Year 11"]);
  const last=years.getByRole("link",{name:"Year 11",exact:true});
  const box=await dropdown.boundingBox();
  assert(box.x>=0 && box.x+box.width<=width+1 && box.y>=0 && box.y+box.height<=height+1,`Menu must fit ${width}x${height}: ${JSON.stringify(box)}`);
  await last.focus();
  await page.waitForFunction(()=>{
   const dropdown=document.querySelector(".site-nav details[open] .site-dropdown");
   const focused=document.activeElement.getBoundingClientRect(), bounds=dropdown.getBoundingClientRect();
   return focused.top>=bounds.top-1 && focused.bottom<=bounds.bottom+1;
  },null,{timeout:3000});
  await page.keyboard.press("Escape");
  assert(!(await learning.evaluate(el=>el.open)) && await summary.evaluate(el=>el===document.activeElement),"Escape must close the menu and restore focus");
  if(!touch){
   await summary.press("Enter");
   const expectedLinks=[
    ["KS3 Science","/ks3/"],["GCSE Science","/gcse/"],["A-level Biology","/alevel/"],
    ["Human Biology","/human-biology/"],["Models and simulations","/teaching/simulations/"],
    ["Science Dictionary","/dictionary/"],["Year 7","/science-catch-up/?year=7"],
    ["Year 8","/science-catch-up/?year=8"],["Year 9","/science-catch-up/?year=9"],
    ["Year 10","/science-catch-up/?year=10"],["Year 11","/science-catch-up/?year=11"]
   ];
   for(const [name,href] of expectedLinks){
    await page.keyboard.press("Tab");
    const link=learning.getByRole("link",{name,exact:true});
    assert(await link.evaluate(el=>el===document.activeElement),`Tab should focus ${name} in order`);
    assert.equal(await link.getAttribute("href"),href);
   }
   await page.keyboard.press("Shift+Tab");
   assert(await years.getByRole("link",{name:"Year 10",exact:true}).evaluate(el=>el===document.activeElement),"Shift+Tab should return to the preceding link");
   await page.keyboard.press("Escape");
  }
  if(width===390){
   await summary.tap();
   await page.screenshot({path:"/tmp/narajos-about-menu-mobile.png"});
   await models.tap();
   await page.waitForURL(base+"/teaching/simulations/");
   assert.equal(await page.locator(".site-nav [aria-current=page]").getAttribute("href"),"/teaching/simulations/");
  }
  await page.close();
 }
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 // Course highlighting follows the course entrance, including a Year 9 lesson
 // that is opened from GCSE.
 // Key Stage 3 and Science by year pages carry a course bar like the GCSE, A-level and Human
 // Biology apps: the keystone logo and course name lead to the course front, then the Narajos
 // home link. The Learning Tools and Teaching Tools menus stay on the site's own pages.
 for(const [width,height] of [[1280,800],[320,568]]){
  await page.setViewportSize({width,height});
  for(const [route,course,front,dictionary] of [
   ["/ks3/","KS3 Science","/ks3/",true],["/ks3/lesson/?topic=states-of-matter&guided=1","KS3 Science","/ks3/",true],["/ks3/cells/","KS3 Science","/ks3/",true],
   ["/science-catch-up/lesson/?topic=osmosis&from=gcse","GCSE Science","/gcse/",false],["/science-catch-up/?year=9","GCSE Science","/gcse/",false],
   ["/science-catch-up/?year=8","KS3 Science","/ks3/",false],["/science-catch-up/","Science by year","/science-catch-up/",false],
   ["/alevel/independent-practice/hiv-evidence/","AQA A-level Biology","/alevel/",false],["/alevel/haemoglobin-evidence/","AQA A-level Biology","/alevel/",false],["/gcse/practicals/","GCSE Science","/gcse/",false]]){
   const where=route+" at "+width+" px";
   await page.goto(base+route);
   const bar=page.getByRole("banner");
   const brand=bar.locator("a.course-brand");
   await brand.locator("[data-course-name]").filter({hasText:course}).waitFor();
   assert.equal((await brand.innerText()).replace(/\s+/g," ").trim().toLowerCase(),("Narajos Keystone "+course).toLowerCase(),where);
   assert.equal(await brand.getAttribute("href"),front,where);
   assert(await brand.locator("svg").isVisible(),where+": keystone logo");
   assert.equal(await page.locator(".site-nav").count(),0,where+" has no site menus");
   assert.equal(await bar.getByText(/Learning Tools|Teaching Tools/).count(),0,where);
   assert.equal(await bar.locator("a.narajos-course").count(),0,where+": one course name only");
   const home=bar.getByRole("link",{name:"Narajos homepage",exact:true});
   assert.equal(await home.getAttribute("href"),"/",where);
   assert.equal(await bar.getByRole("link",{name:"Science Dictionary",exact:true}).count(),dictionary?1:0,where);
   for(const link of await bar.getByRole("link").all()){const box=await link.boundingBox();assert(box.height>=44&&box.width>=44,where+": a bar link is too small to touch");}
   assert((await bar.boundingBox()).height<=80,where+": the course bar is one row");
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),where+" scrolls sideways");
  }
 }
 await page.setViewportSize({width:1280,height:800});
 await page.goto(base+"/ks3/");
 await page.getByRole("banner").locator("a.course-brand").click();
 await page.waitForURL(base+"/ks3/");
 await page.goto(base+"/science-catch-up/lesson/?topic=osmosis&from=gcse");
 await page.getByRole("banner").locator("a.course-brand").click();
 await page.waitForURL(base+"/gcse/");
 await page.goto(base+"/about/");
 assert.deepEqual(await page.locator("main h2").allTextContents(),["About the resources","Where the course colours come from","About me","Educational philosophy","Influences","Support the development of these resources","Feedback and suggestions"]);
 assert.match(await page.locator("main").innerText(),/not produced or endorsed by AQA or Cambridge OCR/);
 for(const [route,code] of [["/gcse/","8464"],["/alevel/","7401.*7402"],["/human-biology/","H049.*H149"]]) {
  assert.match(await page.locator(`main a[href="${route}"]`).innerText(),new RegExp(code));
 }
 const support=page.getByRole("complementary",{name:"Support the development of these resources"});
 assert(await support.isVisible());
 assert.match(await support.innerText(),/cost money to produce.*educator.*optional contribution.*neither requested nor accepted from students/s);
 assert.equal(await support.getByRole("link",{name:"Support on Ko-fi"}).getAttribute("href"),"/support/");
 {const headings=await page.locator("main h2").allTextContents();assert(headings.indexOf("Support the development of these resources")>headings.indexOf("Influences")&&headings.indexOf("Support the development of these resources")<headings.indexOf("Feedback and suggestions"));}
 assert.equal(await page.getByRole("link",{name:"Feedback is not a gift"}).getAttribute("href"),"https://my.chartered.college/impact_article/feedback-is-not-a-gift/");
 assert.equal(await page.getByRole("link",{name:"Solving the Problem of Feedback"}).getAttribute("href"),"https://www.sagepub.com/shop/buy-a-book/teaching-hacks-fixing-everyday-classroom-issues-with-metacognition-1-285877");
 await page.screenshot({path:"/tmp/narajos-about-desktop.png",fullPage:true});
 await page.setViewportSize({width:390,height:844});
 await page.screenshot({path:"/tmp/narajos-about-mobile.png",fullPage:true});
 await page.setViewportSize({width:1280,height:800});
 for(const path of ["/","/about/","/privacy/","/science-catch-up/","/gcse/","/alevel/","/human-biology/","/teacher/","/alevel/respiration/"]) {
  await page.goto(base+path);
  const footer=page.locator("footer");
  assert.doesNotMatch(await footer.innerText(),/unofficial revision tool|not (?:produced or )?endorsed/i,path);
  assert.equal(await footer.getByRole("link",{name:"About",exact:true}).getAttribute("href"),"/about/",path);
  assert.equal(await footer.getByRole("link",{name:"Feedback",exact:true}).getAttribute("href"),"/about/#feedback",path);
 }
 await page.goto(base+"/teaching/simulations/");
 assert.equal(await page.locator(".site-nav [aria-current=page]").textContent(),"Models and simulations");
 assert(await page.locator(".site-nav details").first().evaluate(el=>el.classList.contains("site-section-current")));
 await page.close();
}
