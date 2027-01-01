import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
const topics=[['animal-circulation','Circulation in animals'],['blood-vessels-and-tissue-fluid','Blood vessels and tissue fluid'],['heart-and-cardiac-cycle','Heart and cardiac cycle'],['cardiac-coordination','Cardiac coordination'],['haemoglobin-and-bohr','Haemoglobin and oxygen'],['carbon-dioxide-transport','Carbon dioxide transport']];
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
    await page.route('**/ocr-biology-a/flashcards/cards.js',async route=>{const response=await route.fetch(),body=await response.text();await route.fulfill({response,body:body+"\nwindow.OcrFlashcards.cards['cardiac-coordination']=window.OcrFlashcards.cards['cardiac-coordination'].filter(card=>card[1]==='atrial fibrillation');"});});
    await page.goto(base+'/ocr-biology-a/flashcards/');await page.getByText('Module 3: Exchange and transport',{exact:true}).click();
    await page.getByLabel('Cardiac coordination',{exact:true}).check();await page.getByRole('link',{name:'Learn new cards',exact:true}).click();
    await page.locator('#kr-input').fill('fibrillation');await page.getByRole('button',{name:'Check',exact:true}).click();
    assert.match(await page.locator('.kr-result').innerText(),/correct|right/i);console.log('OCR-credited fibrillation answer accepted.');await page.close();
  }
  {
    const page=await browser.newPage({viewport:{width:390,height:844}});
    await page.route('**/ocr-biology-a/flashcards/cards.js',async route=>{const response=await route.fetch(),body=await response.text();await route.fulfill({response,body:body+"\nwindow.OcrFlashcards.cards['cardiac-coordination']=window.OcrFlashcards.cards['cardiac-coordination'].filter(card=>card[1]==='bradycardia');"});});
    await page.goto(base+'/ocr-biology-a/flashcards/');await page.getByText('Module 3: Exchange and transport',{exact:true}).click();
    await page.getByLabel('Cardiac coordination',{exact:true}).check();await page.getByRole('link',{name:'Learn new cards',exact:true}).click();
    await page.locator('#kr-input').fill('brachycardia');await page.getByRole('button',{name:'Check',exact:true}).click();
    assert.match(await page.locator('.kr-result').innerText(),/OCR does not credit.*brachycardia/i);
    assert.equal(await page.getByRole('button',{name:/my answer was right too/i}).count(),0);
    console.log('OCR-rejected brachycardia is not accepted.');await page.close();
  }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
