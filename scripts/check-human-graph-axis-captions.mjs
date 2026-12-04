import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const cases=[
  {route:'catchup/f170/4.1.4'}, {route:'catchup/f170/3.1.2'},
  {route:'skills/f171/graph'}, {route:'skills/f171/rate'},
  {route:'challenge/f170/kidney-evidence'},
  {route:'challenge/f171/all',fixture:'f171-method-time-rate'},
  {route:'challenge/f170/all',fixture:'learn-glucose-guided'}
];
const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,768,1280]) for(const entry of cases){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    if(entry.fixture){
      const unit=entry.route.split('/')[1];
      const state={unit,scope:'all',route:entry.route,queue:[entry.fixture],index:0,first:{},outcomes:{},objectiveFirst:{},evidenceVersion:2,correctFirst:0,guidedFirst:0,phase:'ask',answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,quickMixVersion:2,complete:false,started:Date.now()};
      await page.addInitScript(s=>localStorage.setItem('narajos-human-challenge-v2-session',JSON.stringify(s)),state);
    }
    await page.goto(base+'/human-biology/#'+entry.route,{waitUntil:'domcontentloaded'});
    const figure=page.locator('figure.k-skill-graph').first();await figure.waitFor();
    const aria=await figure.locator('svg').getAttribute('aria-label');
    const parts=aria.replace('. The following table gives the plotted values.','').split(' against ');
    assert.equal(parts.length,2,entry.route);
    const caption=figure.locator('figcaption.k-skill-axes');
    assert.equal(await caption.isVisible(),width===320,entry.route);
    assert.equal(await caption.locator('span').nth(0).textContent(),'Horizontal axis: '+parts[1]);
    assert.equal(await caption.locator('span').nth(1).textContent(),'Vertical axis: '+parts[0]);
    const summary=figure.getByText('Graph values in a table',{exact:true});
    await summary.focus();await page.keyboard.press('Enter');
    assert.equal(await figure.locator('details').evaluate(e=>e.open),true,entry.route);
    assert.ok(await figure.locator('tbody tr').count()>0);
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('Human Biology graph axes and keyboard table access passed in seven contexts.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
