import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';
import { findQuestion } from './alevel-pairs-route-checks.mjs';

const { server, base } = await servePublic();
const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
const browser = await chromium.launch({headless:true,...(systemChromium ? {executablePath:'/usr/bin/chromium'} : {})});
const errors = [];
async function audit(page, scope, label) {
  await page.addScriptTag({content:axe.source});
  const issues = await page.evaluate(async target => (await window.axe.run(target, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(({id,nodes})=>[id,nodes.map(({target})=>target)]),scope);
  assert.deepEqual(issues, [], `${label} accessibility`);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2), `${label} page width`);
}
try {
  for (const width of [1280,320]) {
    const page = await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
    page.on('pageerror',e=>errors.push(e.message));
    await page.clock.install();
    const pilot = page.locator('#probe-screening-pilot');
    try {
      await page.goto(base+'/alevel/#topic-a8');
      const card=page.locator('.concept').filter({has:page.locator('h3 a[href="#theory-a8-probes?route=learn"]')});
      assert.equal(await card.count(),1,'topic has the new Learn entry');
      assert.equal(await card.getByRole('link',{name:/^Revise/}).getAttribute('href'),'#lesson-a8-probes');
      assert.equal(await card.getByRole('link',{name:/^Challenge/}).getAttribute('href'),'#theory-a8-probes?route=challenge');
      assert.equal(await card.getByRole('link',{name:/^Independent Practice/}).getAttribute('href'),'/alevel/independent-practice/probe-screening/');
      await card.locator('a.lesson-row-title').press('Enter');
      await pilot.getByRole('heading',{name:'How does a probe find DNA?'}).waitFor();
      assert(await pilot.getByRole('img',{name:/labelled single-stranded DNA probe binds/i}).isVisible(),'existing teaching figure is reused');
      assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(),'Learn');
      await audit(page,'#probe-screening-pilot',`Learn ${width}`);
      await page.screenshot({path:`/tmp/probe-integrated-learn-${width}.png`,fullPage:true});
      await pilot.locator('.osm-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'A missing signal'}).waitFor();
      assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(),'Challenge');
      await pilot.getByRole('radio',{name:/Sample L, because every absence/}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/Not quite/i);
      assert.equal(await pilot.getByText('Reteach',{exact:true}).count(),1);
      await pilot.getByRole('button',{name:'Try again'}).press('Enter');
      assert(await pilot.getByRole('radio',{name:/Sample L, because every absence/}).isChecked());
      await pilot.getByRole('radio',{name:/Sample M, because its common-DNA control failed/}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/common-DNA signal/i);
      await audit(page,'#probe-screening-pilot',`Challenge ${width}`);
      await page.screenshot({path:`/tmp/probe-integrated-challenge-${width}.png`,fullPage:true});
      await pilot.getByRole('link',{name:/Continue: Investigate an unexpected result/}).press('Enter');
      await pilot.getByRole('link',{name:/Back: A missing signal/}).press('Enter');
      assert(await pilot.getByRole('radio',{name:/Sample M, because its common-DNA control failed/}).isChecked());
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');

      // An existing Revise question must survive teaching, task changes, route
      // switches and the older recap with both checked and unchecked work.
      for (const checked of [false,true]) {
        await page.goto(base+'/alevel/#lesson-a8-probes');
        const start=page.getByRole('button',{name:'Start questions',exact:true});
        if(await start.isVisible())await start.press('Enter');
        const answer=page.locator('#qf').getByRole('radio',{name:/^G(?:\s|$)/});
        await answer.check();
        if(checked){try{await page.locator('#qf').getByRole('button',{name:'Check',exact:true}).press('Enter',{timeout:15000});}catch(e){console.error('DIAG probe Check button missing:',JSON.stringify({url:page.url(),qf:(await page.locator('#qf').innerText()).slice(0,400),buttons:await page.locator('#qf').getByRole('button').allInnerTexts(),checked:await answer.isChecked(),iteration:checked}));throw e;}}
        const feedback=checked ? await page.locator('#fb').innerText() : null;
        const question=await page.locator('#qf').innerText();
        await page.locator('.learning-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');
        await pilot.getByRole('heading',{name:'How does a probe find DNA?'}).waitFor();
        await pilot.getByRole('radio',{name:'3′–TCAG–5′'}).check();
        await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
        await pilot.getByRole('link',{name:/Continue: From binding to a signal/}).press('Enter');
        await pilot.getByRole('heading',{name:'From binding to a signal'}).waitFor();
        await pilot.locator('.osm-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
        await pilot.getByRole('heading',{name:'A missing signal'}).waitFor();
        await page.getByRole('link',{name:'Review key ideas',exact:true}).press('Enter');
        await page.waitForURL('**/#catchup-a8-probes');
        await pilot.waitFor({state:'detached'});
        assert.match(await page.locator('main').textContent(),/DNA hybridisation/i,'old recap content remains');
        await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
        assert(await answer.isChecked(),`question selection restored (checked=${checked})`);
        if(checked) assert.equal(await page.locator('#fb').innerText(),feedback,'checked feedback restored');
        else assert.match(await page.locator('#qf').innerText(),/In DNA, which base pairs with C\?/,'unchecked draft question restored');
        assert(question.includes('In DNA, which base pairs with C?'));
      }

      await page.locator('.learning-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'A missing signal'}).waitFor();
      await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
      assert(await page.locator('#qf').getByRole('radio',{name:/^G(?:\s|$)/}).isChecked(),'direct Challenge returns to checked question');
      assert(await page.locator('#fb').isVisible(),'direct Challenge returns checked feedback');
      await page.goto(base+'/alevel/#catchup-a8-probes-2');
      assert.match(await page.locator('main').textContent(),/DNA hybridisation/i,'numbered legacy recap works');
      await page.goto(base+'/alevel/#challenge-a8-probes');
      await pilot.getByRole('heading',{name:'A missing signal'}).waitFor();
      await page.goto(base+'/alevel/#theory-a8-probes?route=challenge&task=challenge-rate');
      await pilot.getByRole('heading',{name:'Choose the denominator'}).waitFor();
      assert.match(await pilot.innerText(),/simulated validation set/i);
      await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');
      assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);
      await page.clock.fastForward(10001);
      await pilot.getByRole('button',{name:/Show answer/}).press('Enter');
      assert.match(await pilot.locator('.osm-hints').innerText(),/90%/);
      assert.equal(await pilot.getByText('Reteach',{exact:true}).count(),1,'Help leaves one Reteach access');

      await page.goto(base+'/alevel/independent-practice/probe-screening/');
      assert.match(await page.locator('main').innerText(),/25–45 minutes/);
      assert.equal(await page.locator('.homework details.answer').count(),10);
      const cdp=await page.context().newCDPSession(page);
      await cdp.send('Accessibility.enable');
      const reviews=(await cdp.send('Accessibility.getFullAXTree')).nodes.filter(node=>node.role?.value==='DisclosureTriangle'&&/^Review answer \d+$/.test(node.name?.value||''));
      assert.deepEqual(reviews.map(node=>node.name.value).sort(),Array.from({length:10},(_,i)=>`Review answer ${i+1}`).sort(),'distinct accessible review names');
      assert(reviews.every(node=>node.properties?.find(property=>property.name==='expanded')?.value.value===false));
      await page.getByLabel('Review answer 7').press('Enter');
      assert.match(await page.locator('details.answer[open]').innerText(),/20%/);
      assert.equal(await page.getByLabel('Review answer 8').locator('..').evaluate(el=>el.open),false);
      await audit(page,'main',`Independent Practice ${width}`);
      await page.screenshot({path:`/tmp/probe-integrated-practice-${width}.png`,fullPage:true});
      await cdp.detach();
    } finally {await page.close();}
  }

  // Verify the preserved Revise questions, answer keys and corrected feedback
  // in the real lesson rather than only inspecting their source strings.
  for (const kind of ['match','order','cloze']) {
    const page=await browser.newPage({viewport:{width:1280,height:850},reducedMotion:'reduce'});
    try {
      const names={match:'Match each term to its role.',order:'Put these in order to screen for a mutant allele.',cloze:'Complete the sentences about probes.'};
      await findQuestion(page,base+'/alevel/#lesson-a8-probes',page.locator('#qf legend').filter({hasText:names[kind]}));
      if(kind==='match') {
        await page.getByLabel('DNA probe',{exact:true}).selectOption({label:'Binds to a specific allele so it can be detected'});
        await page.getByLabel('Primer',{exact:true}).selectOption({label:'Gives DNA polymerase a starting point in PCR'});
        await page.getByLabel('Marker gene',{exact:true}).selectOption({label:'Shows which cells have taken up a plasmid'});
      } else if(kind==='cloze') {
        await page.getByLabel('Gap 1 of 3').selectOption('single-stranded');
        await page.getByLabel('Gap 2 of 3').selectOption('fluorescent');
        await page.getByLabel('Gap 3 of 3').selectOption('hybridisation');
      } else {
        const expected=['Extract DNA and cut it into fragments','Separate the DNA strands by heating','Add the labelled DNA probe','The probe binds to the complementary allele by hybridisation','Detect the label to check for the allele'];
        for(let i=0;i<expected.length;i++){
          const item=page.locator('#ord .oitem').filter({hasText:expected[i]});
          for(let pos=await item.evaluate(el=>Array.from(el.parentElement.children).indexOf(el));pos>i;pos--)await item.getByRole('button',{name:`Move up: ${expected[i]}`}).press('Enter');
        }
        assert.deepEqual(await page.locator('#ord .otext').allInnerTexts(),expected);
      }
      await page.locator('#act').press('Enter');
      const feedback=await page.locator('#fb').innerText();
      assert.match(feedback,/correct/i,`${kind} accepts its intended answers`);
      if(kind==='match') {
        assert.match(feedback,/a primer gives DNA polymerase a starting point/i);
        assert.doesNotMatch(feedback,/47%/);
      } else assert.match(feedback,/controls help interpret the result/i);
    } finally {await page.close();}
  }

  // Real app layout at 320px with both production-font fixtures and fallback.
  const fontCSS=[600,700].map(weight=>`@font-face{font-family:Poppins;src:url(data:font/woff2;base64,${readFileSync(`scripts/fixtures/poppins/Poppins-${weight}-latin.woff2`).toString('base64')}) format('woff2');font-weight:${weight}}`).join('\n');
  for (const mode of ['fallback','poppins']) for (const path of ['/alevel/#theory-a8-probes?route=learn&task=learn-control','/alevel/#theory-a8-probes?route=challenge&task=challenge-controls','/alevel/independent-practice/probe-screening/']) {
    const page=await browser.newPage({viewport:{width:320,height:850},reducedMotion:'reduce'});
    try {
      await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
      await page.goto(base+path);
      if(mode==='poppins')await page.addStyleTag({content:fontCSS});
      await page.evaluate(()=>document.fonts.ready);
      if(mode==='poppins')assert(await page.evaluate(()=>[...document.fonts].some(f=>/Source Sans 3/.test(f.family)&&f.weight==='700'&&f.status==='loaded')),'Poppins fixture loaded');
      const cells=await page.locator('.probe-table th,.probe-table td,.data th,.data td').evaluateAll(elements=>elements.map(el=>{
        const bounds=el.getBoundingClientRect(),walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),words=[];let node;
        while((node=walker.nextNode()))for(const match of node.data.matchAll(/[A-Za-z]{2,}/g)){const r=document.createRange();r.setStart(node,match.index);r.setEnd(node,match.index+match[0].length);words.push({text:match[0],lines:r.getClientRects().length});}
        return {text:el.innerText,clipped:el.scrollWidth>el.clientWidth+2,size:parseFloat(getComputedStyle(el).fontSize),left:bounds.left,right:bounds.right,words};
      }));
      assert(cells.length>0&&cells.every(c=>!c.clipped&&c.size>=16&&c.left>=0&&c.right<=320&&c.words.every(w=>w.lines===1)),`${mode} table cells fit without splitting words: ${JSON.stringify(cells)}`);
      const nav=page.locator('#probe-screening-pilot .osm-routes');
      if(await nav.count()) {
        const links=await nav.locator('a').evaluateAll(elements=>elements.map(el=>{const range=document.createRange();range.selectNodeContents(el);const b=el.getBoundingClientRect();return {name:el.textContent.trim(),lines:range.getClientRects().length,width:b.width,height:b.height,size:parseFloat(getComputedStyle(el).fontSize),clipped:el.scrollWidth>el.clientWidth+1};}));
        assert.deepEqual(links.map(l=>l.name),['Learn','Revise','Challenge']);
        assert(links.every(l=>l.lines===1&&l.height>=44&&l.size>=14&&!l.clipped),`${mode} route labels fit: ${JSON.stringify(links)}`);
        assert(Math.max(...links.map(l=>l.width))-Math.min(...links.map(l=>l.width))<2,`${mode} route controls are equal`);
        await nav.getByRole('link',{name:'Challenge',exact:true}).focus();
        assert(await nav.getByRole('link',{name:'Challenge',exact:true}).evaluate(el=>el.matches(':focus-visible')&&parseFloat(getComputedStyle(el).outlineWidth)>=3));
      }
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
      await page.screenshot({path:`/tmp/probe-integrated-${mode}-${path.includes('independent-practice')?'practice':path.includes('challenge')?'challenge':'learn'}-320.png`,fullPage:true});
    } finally {await page.close();}
  }

  const unavailable=await browser.newPage({viewport:{width:320,height:850}});
  try {
    await unavailable.addInitScript(()=>{Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('Unavailable','SecurityError');}})});
    await unavailable.goto(base+'/alevel/#theory-a8-probes?route=learn');
    assert.match(await unavailable.locator('#probe-screening-pilot .osm-storage').innerText(),/kept on this page only/i);
    assert.equal(await unavailable.locator('#probe-screening-pilot .osm-teaching summary').innerText(),'Reteach');
  } finally {await unavailable.close();}
  assert.deepEqual(errors,[],'no browser errors');
  console.log('Probe routes: desktop/320, Poppins/fallback, existing-question returns, legacy links, support, self-review, accessibility and unavailable storage passed.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
