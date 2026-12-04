import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
const systemChromium=!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
const browser=await chromium.launch(systemChromium ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [320,768,1280]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(base+'/alevel/#exam-causal');
    await page.getByRole('button',{name:'See worked example'}).first().click();
    for (let step=0;step<7;step++) {
      const lines=page.locator('.al-model-visual .al-causal-line');
      for(let i=0;i<await lines.count();i++) {
        const state=await lines.nth(i).evaluate(line=>({
          display:getComputedStyle(line).display,
          children:[...line.children].map(e=>({text:e.textContent,rect:e.getBoundingClientRect().toJSON(),hidden:e.getAttribute('aria-hidden')})),
          right:line.getBoundingClientRect().right
        }));
        if(state.children.length===4) {
          assert.equal(state.display,width===320?'grid':'flex');
          assert.equal(state.children[1].hidden,'true');
          assert.ok(['promotes','inhibits'].includes(state.children[2].text));
          if(width===320) {
            assert.ok(state.children[0].rect.bottom<=state.children[1].rect.top+1);
            assert.ok(state.children[1].rect.bottom<=state.children[3].rect.top+1);
          }
          assert.ok(state.children.every(c=>c.rect.right<=state.right+1));
        } else assert.equal(state.display,'flex');
      }
      if(step<6)await page.getByRole('button',{name:'Next step',exact:true}).click();
    }
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('A-level causal pathways: single relationships stay ordered and double chains retain their layout.');
} finally {await browser.close();await new Promise(r=>server.close(r));}
