import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
const topics=[['carbon-dioxide-transport','Carbon dioxide transport'],['cardiac-coordination','Cardiac coordination'],['haemoglobin-and-bohr','Haemoglobin and oxygen'],['plant-adaptations','Plant adaptations'],['plant-transport','Plant transport']];
const {server,base}=await servePublic();let browser;
try{
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  for(const width of [390,1280]) for(const [id,label] of topics){
    const context=await browser.newContext({viewport:{width,height:844}}),page=await context.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>localStorage.setItem('narajos-alevel-spaced-active-v1','sentinel'));
    await page.goto(base+'/ocr-biology-a/flashcards/');
    await page.getByText('Module 3: Exchange and transport',{exact:true}).click();
    await page.getByLabel(label,{exact:true}).check();
    await page.getByRole('link',{name:'Learn new cards',exact:true}).click();
    await page.locator('.kr-review-card').waitFor();
    const clue=await page.locator('.kr-question').innerText();
    const answer=await page.evaluate(([id,clue])=>window.OcrFlashcards.cards[id].find(row=>row[0]===clue)?.[1],[id,clue]);
    assert(answer,`${id}: card must come from the chosen deck`);
    await page.locator('#kr-input').fill(answer);
    await page.getByRole('button',{name:'Check',exact:true}).click();
    assert.match(await page.locator('.kr-result').innerText(),/correct|right/i);
    assert.equal(await page.evaluate(()=>localStorage.getItem('narajos-alevel-spaced-active-v1')),'sentinel');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    await page.addScriptTag({content:axe.source});
    assert.deepEqual(await page.evaluate(async()=>(await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);
    assert.deepEqual(errors,[]);await context.close();
    console.log(`${label}: chosen topic and correct answer passed at ${width}px.`);
  }
  {
    const page=await browser.newPage({viewport:{width:390,height:844}});
    await page.route('**/ocr-biology-a/flashcards/cards.js',async route=>{const response=await route.fetch(),body=await response.text();await route.fulfill({response,body:body+"\nwindow.OcrFlashcards.cards['plant-adaptations']=window.OcrFlashcards.cards['plant-adaptations'].filter(card=>card[1]==='stoma');"});});
    await page.goto(base+'/ocr-biology-a/flashcards/');
    await page.getByText('Module 3: Exchange and transport',{exact:true}).click();
    await page.getByLabel('Plant adaptations',{exact:true}).check();
    await page.getByRole('link',{name:'Learn new cards',exact:true}).click();
    await page.locator('#kr-input').fill('stomata');await page.getByRole('button',{name:'Check',exact:true}).click();
    assert.match(await page.locator('.kr-result').innerText(),/correct|right/i);
    console.log('The plural stomata is accepted for the stoma card.');await page.close();
  }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
