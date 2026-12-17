import assert from "node:assert/strict";
import {mkdtemp,writeFile,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {chromium} from "playwright";
import {checkStudentJourney} from "./check-shared-interactions.mjs";

// Chromium's tab zoom changes the layout viewport. Pinch zoom and a CSS
// transform don't exercise this behaviour. This extension exists only in CI.
export async function checkBrowserZoom(base) {
  const extension=await mkdtemp(join(tmpdir(),"narajos-zoom-"));
  let context;
  try{
    await writeFile(join(extension,"manifest.json"),JSON.stringify({name:"Local zoom regression",version:"1.0",manifest_version:3,permissions:["tabs"],background:{service_worker:"worker.js"}}));
    await writeFile(join(extension,"worker.js"),"chrome.runtime.onInstalled.addListener(() => {});");
    context=await chromium.launchPersistentContext("",{channel:"chromium",viewport:null,args:["--window-size=1280,900","--disable-extensions-except="+extension,"--load-extension="+extension]});
    // Zoom assertions concern local resources, not availability of remote fonts.
    await context.route("**/*",route=>{
      const url=route.request().url();
      return url.startsWith(base+"/") || !/^https?:/.test(url)
        ? route.continue() : route.abort();
    });
    const page=await context.newPage();
    await page.goto(base+"/teaching/focused-writing/order/");
    const before=await page.evaluate(()=>({width:innerWidth,ratio:devicePixelRatio}));
    const worker=context.serviceWorkers()[0] || await context.waitForEvent("serviceworker");
    const factor=await worker.evaluate(async base=>{
      const tabs=await chrome.tabs.query({});
      const tab=tabs.find(tab=>tab.url?.startsWith(base+"/"));
      await chrome.tabs.setZoom(tab.id,2);
      return chrome.tabs.getZoom(tab.id);
    },base);
    assert.equal(factor,2);
    await page.waitForFunction(old=>innerWidth<=old.width*.52 && devicePixelRatio>=old.ratio*1.95,before);
    await checkStudentJourney(page,base);
    await page.goto(base+"/alevel/#exam-drawings");
    const worked=page.locator(".al-drawing-worked");
    await worked.getByRole("button",{name:"Show the worked drawing",exact:true}).press("Enter");
    const inspect=worked.getByRole("button",{name:"Enlarge worked drawing",exact:true});
    await inspect.press("Enter");
    const dialog=page.getByRole("dialog");
    await dialog.getByRole("region").focus();
    await page.keyboard.press("ArrowRight");
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3));
    assert(await dialog.evaluate(el=>el.getBoundingClientRect().width<=innerWidth+1));
    await page.keyboard.press("Escape");
    assert(await inspect.evaluate(el=>el===document.activeElement));

    await page.goto(base+"/teaching-for-lasting-learning/");
    await page.evaluate(()=>Promise.all([...document.images].map(img=>img.decode())));
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),"Teaching article overflows at 200% zoom");
    for(const image of await page.locator(".article-figure img").all())assert(await image.evaluate(img=>img.getBoundingClientRect().width<=innerWidth),"Figure exceeds the zoomed viewport");
    // The scenarios are ordinary sections within one keyboard-opened disclosure.
    const diagnostic=page.locator("#diagnostic");
    const diagnosticSummary=diagnostic.locator(":scope > summary");
    await diagnosticSummary.focus();
    assert(await diagnosticSummary.evaluate(el=>el===document.activeElement),"Diagnostic section summary could not receive focus at 200% zoom");
    await page.keyboard.press("Enter");
    assert(await diagnostic.evaluate(el=>el.open),"Diagnostic section did not open with keyboard at 200% zoom");
    assert(await diagnostic.locator(".diagnostic-scenario").first().isVisible(),"Diagnostic scenario not visible at 200% zoom");

    assert(await page.evaluate(old=>devicePixelRatio>=old*1.95,before.ratio));
    // Check the pages flagged by the CSS-zoom stress test at actual tab zoom.
    // At 400% a 1280px window has a 320 CSS-pixel layout viewport.
    for (const zoom of [2,4]) {
      await worker.evaluate(async ({base,zoom})=>{
        const tab=(await chrome.tabs.query({})).find(tab=>tab.url?.startsWith(base+'/'));
        await chrome.tabs.setZoom(tab.id,zoom);
      },{base,zoom});
      await page.waitForFunction(({width,zoom})=>innerWidth<=width/zoom+3,{width:before.width,zoom});
      for (const [path,selector] of [
        ['/ks3/cells/','[data-catchup-check]'],
        ['/alevel/water-potential/','#journey'],
        ['/human-biology/#challenge/f171/4.2.1','.k-question-view']
      ]) {
        await page.goto(base+path);
        await page.locator(selector).first().waitFor({state:'visible'});
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),path+' overflows at '+(zoom*100)+'% browser zoom');
      }
    }
  }finally{
    await context?.close();
    await rm(extension,{recursive:true,force:true});
  }
}
