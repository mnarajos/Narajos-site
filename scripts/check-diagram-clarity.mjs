import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [300, 320, 390, 1280]) {
    const page = await browser.newPage({viewport:{width,height:850}});
    await page.goto(base + '/alevel/#catchup-a6-sliding2');
    const activity = page.locator('diagram-practice[topic="sarcomere"]');
    await activity.locator('.dp-model').waitFor();
    assert(await activity.locator('.dp-model .dp-stage').isVisible());
    const question = activity.locator('.dp-question').filter({hasText:'Which dimension remains constant'});
    await question.locator('summary').click();
    assert(await activity.locator('.dp-model .dp-stage').isVisible());
    const group = question.getByRole('radiogroup', {name:/Which dimension remains constant/});
    const wrong = group.getByRole('radio', {name:'Distance between Z lines'});
    const correct = group.getByRole('radio', {name:'Width of the A band'});
    await wrong.check();
    await question.getByRole('button', {name:'Check answer'}).click();
    assert.match(await question.getByRole('status').innerText(), /Recheck/);
    await correct.check();
    assert(await correct.isChecked());
    assert(!await wrong.isChecked());
    const semantics = await group.ariaSnapshot();
    assert.match(semantics, /radiogroup "Which dimension remains constant/);
    assert.match(semantics, /radio "Width of the A band" \[checked\]/);
    await question.getByRole('button', {name:'Check answer'}).click();
    assert.match(await question.getByRole('status').innerText(), /correct/i);
    await page.addScriptTag({content:axe.source});
    const violations = await page.evaluate(async () => (await axe.run('diagram-practice[topic="sarcomere"]', {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v => v.id));
    assert.deepEqual(violations, [], 'diagram activity accessibility violations');
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `overflow at ${width}px`);
    await correct.focus();
    await page.keyboard.press('ArrowUp');
    assert(await wrong.isChecked(), 'radio choices work with the keyboard');
    await page.evaluate(() => { document.body.style.zoom = '2'; });
    const zoomLayout = await page.evaluate(() => ({width: innerWidth, scroll: document.documentElement.scrollWidth, offenders: [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 2).slice(0, 8).map(e => ({tag: e.tagName, class: String(e.className).slice(0, 80), text: e.textContent.trim().slice(0, 60), right: Math.round(e.getBoundingClientRect().right)}))}));
    assert(zoomLayout.scroll <= zoomLayout.width + 2, `zoom overflow at ${width}px: ${JSON.stringify(zoomLayout)}`);
    await page.close();
  }
  // Shared renderer in representative KS3, GCSE and Human Biology activities.
  const page = await browser.newPage({viewport:{width:390,height:850}});
  await page.goto(base + '/');
  await page.addStyleTag({url:base + '/assets/diagram-practice.css'});
  await page.evaluate(async () => {
    await import('/assets/diagram-practice.js');
    for (const topic of ['filtration', 'electrolysis', 'airway']) {
      const activity = document.createElement('diagram-practice');
      activity.setAttribute('topic', topic);
      document.querySelector('main').append(activity);
    }
  });
  for (const topic of ['filtration', 'electrolysis', 'airway']) {
    const activity = page.locator(`diagram-practice[topic="${topic}"]`);
    assert(await activity.locator('.dp-model .dp-stage').isVisible());
    const question = activity.locator('.dp-question').filter({has:page.locator('.dp-answers')}).first();
    await question.locator('summary').click();
    const group = question.getByRole('radiogroup');
    assert(await group.getAttribute('aria-labelledby'));
    await group.getByRole('radio').first().check();
    await question.getByRole('button',{name:'Check answer'}).click();
    assert((await question.getByRole('status').innerText()).length > 0);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), topic + ' overflows');
  }
  await page.close();
  const inheritance = await browser.newPage({viewport:{width:390,height:850}});
  await inheritance.goto(base + '/science-catch-up/lesson/?topic=inheritance-cross&from=gcse');
  await inheritance.locator('diagram-practice[topic="inheritance"]').waitFor();
  const grid = inheritance.locator('diagram-practice[topic="inheritance"]');
  await grid.getByText('Match each description to its homozygous outcome.',{exact:true}).click();
  const match = grid.locator('.dp-question[open]');
  for (const [description, letter] of [['Homozygous dominant','A'], ['Homozygous recessive','D']]) {
    await match.getByRole('button',{name:description,exact:true}).press('Enter');
    await match.getByRole('button',{name:new RegExp('^' + letter + '\\.')}).press('Enter');
  }
  await match.getByRole('button',{name:'Check answer'}).click();
  assert.match(await match.getByRole('status').innerText(), /Correct!/);
  await inheritance.close();
  // The stoma and gas-entry path must remain visible behind a 44px target.
  for (const width of [320,1280]) for (const colorScheme of ['light','dark']) {
    for (const url of ['/diagram-practice/#leaf','/ks3/lesson/?topic=photosynthesis']) {
      const leafPage=await browser.newPage({viewport:{width,height:1000},colorScheme,reducedMotion:'reduce'});
      await leafPage.goto(base+url);
      const activity=leafPage.locator('diagram-practice[topic="leaf"]');
      await activity.waitFor({state:'attached'});
      for (const details of await activity.locator('xpath=ancestor::details').all()) {
        if (!await details.evaluate(e=>e.open)) await details.locator(':scope > summary').press('Enter');
      }
      const labels=activity.locator('.dp-question').first();
      await labels.locator('summary').press('Enter');
      const leafImage=labels.locator('.dp-stage img');
      // Hidden details can leave their lazy image without a selected source until it enters view.
      await leafImage.scrollIntoViewIfNeeded();
      await leafPage.waitForFunction(img=>img.complete&&img.naturalWidth>0,await leafImage.elementHandle());
      await leafImage.evaluate(e=>e.decode());
      const clear=await labels.evaluate(async section=>{
        const image=section.querySelector('.dp-stage img'),r=image.getBoundingClientRect();
        const stage=section.querySelector('.dp-stage').getBoundingClientRect();
        const target=section.querySelector('[data-target="C"]').getBoundingClientRect();
        const {topics}=await import('/assets/diagram-practice-data.js');
        const c=topics.leaf.parts.C,scale=r.width/section.querySelector('.dp-leaders').viewBox.baseVal.width;
        const pore={left:r.left+(c.x-14)*scale,right:r.left+(c.x+14)*scale,
          top:r.top+(c.y-16)*scale,bottom:r.top+(c.y+16)*scale};
        const overlay=section.querySelector('.dp-leaders');
        if (getComputedStyle(overlay).backgroundColor!=='rgba(0, 0, 0, 0)') return false;
        // The line to C can be straight (a line element) or bent (a path). It must end on the pore.
        const endOf=mark=>mark.getPointAtLength(mark.getTotalLength()).matrixTransform(mark.getScreenCTM());
        const leader=[...overlay.querySelectorAll('path,line')].find(mark=>Math.hypot(endOf(mark).x-(r.left+c.x*scale),endOf(mark).y-(r.top+c.y*scale))<2);
        if (!leader) return false;
        const end=endOf(leader);
        return target.width>=44&&target.height>=44&&target.left>=stage.left&&target.right<=stage.right
          &&target.top>=stage.top&&target.bottom<=stage.bottom
          &&!(target.left<pore.right&&target.right>pore.left&&target.top<pore.bottom&&target.bottom>pore.top)
          &&Math.abs(end.x-(r.left+c.x*scale))<2&&Math.abs(end.y-(r.top+c.y*scale))<2
          &&(leader.tagName==='line'||getComputedStyle(leader).fill==='none')&&getComputedStyle(leader).stroke==='rgb(0, 0, 0)';
      });
      assert.ok(clear,`Leaf pore and callout frame, ${url} ${width}px ${colorScheme}`);
      const point=activity.locator('.dp-question').nth(1);
      await point.locator('summary').press('Enter');
      await point.getByRole('button',{name:/^C\./}).press('Enter');
      await point.getByRole('button',{name:'Check answer',exact:true}).press('Enter');
      assert.match(await point.getByRole('status').innerText(),/Correct/i);
      assert.ok(await leafPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
      await leafPage.close();
    }
  }
  console.log('Diagram clarity checks passed.');
} finally { await browser.close(); server.close(); }
