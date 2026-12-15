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
  console.log('Diagram clarity checks passed.');
} finally { await browser.close(); server.close(); }
