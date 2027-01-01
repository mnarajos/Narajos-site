import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||(existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),headless:true,args:['--no-sandbox']});
try{
 const page=await browser.newPage({viewport:{width:375,height:812}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/teacher/');
 // A first visit asks only for the year group; revision sets come after the taught lessons.
 assert(await page.locator('#first-hint').isVisible());assert(await page.locator('#lesson-step').isHidden());
 await page.getByRole('button',{name:'Year 11',exact:true}).click();assert(await page.locator('#first-hint').isHidden());
 assert.equal(await page.locator('#lesson').inputValue(),'o1');await page.selectOption('#lesson','fq-bond');
 // One set-up for both activities: Year and Topic stay in view; other topics sit behind Add topics.
 assert(await page.locator('#year-step').isVisible());assert(await page.locator('#lesson-step').isVisible());
 assert.equal(await page.locator('#courses').count(),0);
 await page.locator('#quiz-sources summary').click();
 assert(await page.locator('#source-list input[value="fq-bond"]').isChecked());
 assert((await page.evaluate(()=>sugg.map(q=>q.l))).every(k=>k==='fq-bond'));
 const original=await page.locator('#qlist .txt').allTextContents();
 await page.click('#quiz-count [data-v="10"]');
 const extended=await page.locator('#qlist .txt').allTextContents();assert(original.every(q=>extended.includes(q)));
 await page.locator('#qlist input').first().uncheck();await page.click('#quiz-count [data-v="15"]');assert(!(await page.locator('#qlist input').first().isChecked()));
 await page.locator('#qlist input').first().check();await page.click('#quiz-count [data-v="10"]');
 await page.check('#include-related');
 assert((await page.evaluate(()=>sugg.map(q=>q.l))).includes('c1'));
 assert.match(await page.locator('#related-help').textContent(),/Atomic structure/);
 await page.uncheck('#include-related');
 assert((await page.evaluate(()=>sugg.map(q=>q.l))).every(k=>k==='fq-bond'));
 await page.locator('#source-list input[value="c1"]').check();
 assert.deepEqual([...new Set(await page.evaluate(()=>sugg.map(q=>q.l)))].sort(),['c1','fq-bond']);
 await page.reload();await page.locator('#quiz-sources summary').click();assert(await page.locator('#source-list input[value="c1"]').isChecked());
 await page.locator('#saved-sets summary').click();await page.fill('#set-name','Mixed quiz');await page.click('#save-set');
 const saved=await page.locator('#saved-set').inputValue();assert(saved);
 await page.getByRole('button',{name:'Year 7',exact:true}).click();
 await page.selectOption('#saved-set',saved);await page.click('#load-set');assert(await page.locator('#source-list input[value="c1"]').isChecked());
 await page.click('#start');assert.equal(await page.evaluate(()=>R.timer),null);await page.click('#close');

 await page.getByRole('button',{name:'Year 12',exact:true}).click();
 assert(await page.locator('#source-list input[value="fq-a1"]').count());assert(await page.locator('#source-list input[value="fq-a8"]').count());
 await page.locator('#source-list input[value="fq-a8"]').check();
 await page.reload();await page.locator('#quiz-sources summary').click();assert(await page.locator('#source-list input[value="fq-a8"]').isChecked());
 await page.getByRole('button',{name:'Year 7',exact:true}).click();assert(await page.locator('#source-list input').count()>0);
 await page.getByRole('button',{name:'Do Now',exact:true}).click();assert(await page.locator('#year-step').isVisible());

 // Each year group reopens on its own last topic.
 await page.getByRole('button',{name:'Year 10',exact:true}).click();await page.selectOption('#lesson','r6');
 await page.getByRole('button',{name:'Year 8',exact:true}).click();await page.getByRole('button',{name:'Year 10',exact:true}).click();
 assert.equal(await page.locator('#lesson').inputValue(),'r6');
 // Folded options show their state and can be reset.
 await page.getByRole('button',{name:'Remember only',exact:true}).click();assert((await page.evaluate(()=>sugg.filter(q=>!q.gen).map(q=>q.ty))).every(t=>t==='R'));
 await page.locator('#options summary').click();await page.click('#know [data-v="older"]');assert.match(await page.locator('#options-count').textContent(),/1 changed/);
 await page.click('#reset-options');assert.equal(await page.locator('#options-count').textContent(),'');assert.equal(await page.evaluate(()=>S.types.length),4);
 // On the board a clicker (Page Down) moves one step on, once.
 await page.click('#start');await page.keyboard.press('PageDown');
 assert.match(await page.locator('#where').textContent(),/answers|Question 1/);await page.keyboard.press('Escape');assert(!(await page.locator('#stage').evaluate(e=>e.classList.contains('open'))));
 // The lessons added on 21 December exist, with a reteach card for every question.
 assert.equal(await page.evaluate(()=>QS.filter(q=>/^(f7[1-4]|sp[1-6]|pe\d+|wv\d)$/.test(q.l)&&!reteachFor(q)).length),0);
 assert(await page.evaluate(()=>['f71','sp1','pe1','wv9'].every(k=>Object.values(TODAY).flat().includes(k))));
 // Teacher view lists answers; a board link opens on the board without showing the answer page; a settings link restores the choice.
 await page.click('#teacherview');assert.match(await page.locator('#where').textContent(),/Teacher view/);assert(await page.locator('.tv .tv-a').count()>0);await page.keyboard.press('Escape');
 // An A-level Do Now uses biology only; a Do Now link reopens with the same questions ticked.
 await page.getByRole('button',{name:'Year 12',exact:true}).click();assert(await page.evaluate(()=>sugg.every(q=>lessonOf(q.l).sci==='Biology')));
 await page.getByRole('button',{name:'Year 10',exact:true}).click();await page.selectOption('#lesson','el2');
 const ticked=await page.evaluate(()=>chosen().filter(q=>!q.gen).map(q=>q.q));const dn=await page.evaluate(()=>settingsLink(false));
 await page.goto(dn);assert.deepEqual(await page.evaluate(()=>chosen().filter(q=>!q.gen).map(q=>q.q)),ticked);
 const link=await page.evaluate(()=>{S.year=11;S.lesson='wv5';S.mode='quiz';S.count=10;S.sources=null;return settingsLink(true);});
 await page.goto(link);assert(await page.locator('#stage').evaluate(e=>e.classList.contains('open')));assert.match(await page.locator('#where').textContent(),/MWB quiz/);
 assert.equal(await page.evaluate(()=>location.search),'');assert.deepEqual(await page.evaluate(()=>[S.year,S.lesson,S.mode,S.count]),[11,'wv5','quiz',10]);
 await page.keyboard.press('Escape');
 // Step by step: one authored sequence, with a first step, the wrong answer to look for, and each step's own second question.
 await page.goto(base+'/teacher/?y=11&t=o1&a=donow');
 await page.getByRole('button',{name:'Step by step',exact:true}).click();
 assert.equal(await page.locator('#lesson').inputValue(),'fs-ions');assert(await page.locator('#quiz-settings').isHidden());
 assert.deepEqual(await page.evaluate(()=>[sugg.length,sugg.every((q,i)=>q.id==='fs-ions-step-'+i),sugg.every(q=>q.first&&q.w&&q.say&&q.again)]),[17,true,true]);
 assert.deepEqual(await page.locator('#lesson option').evaluateAll(o=>o.map(x=>x.value)),['fs-ions','fs-bond','fs-react','fs-acid','fs-elec','fs-g1','fs-moles','fs-calc','fs-units','fs-osm','fs-plant','fs-photo','fs-mains','fs-half']);
 assert(await page.evaluate(()=>Object.keys(FQ_SEQUENCES).filter(k=>k.startsWith('fs-')).every(k=>FQ_SEQUENCES[k].length>=10&&FQ_SEQUENCES[k].every(q=>q.first&&q.w&&q.say&&q.again&&q.again[0]!==q.q&&q.first!==q.a&&howFor(q)))));
 // No two steps in a set share their wording: the set would silently lose one of them.
 assert.deepEqual(await page.evaluate(()=>Object.keys(FQ_SEQUENCES).filter(k=>new Set(FQ_SEQUENCES[k].map(q=>q.q.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim())).size!==FQ_SEQUENCES[k].length)),[]);
 // An answer with several points goes up one point at a time as a numbered list, then pupils show a score.
 await page.selectOption('#lesson','fs-calc');
 await page.evaluate(()=>{sugg=sugg.filter(q=>q.step===6);render();});
 await page.click('#start');
 // The board says how to give the answer, and an equation with a division is a stacked fraction.
 assert.match(await page.locator('#sbody').innerText(),/WRITE THREE LINES\. KEEP IT HIDDEN\./i);
 assert.deepEqual(await page.locator('#sbody .bigq .frac span').allInnerTexts(),['distance','time']);
 await page.keyboard.press('PageDown');
 await page.getByRole('button',{name:'Reveal answer',exact:true}).click({timeout:8000});
 assert.equal(await page.locator('#sbody ol.parts li').count(),3);
 assert.equal(await page.locator('#sbody ol.parts li.wait').count(),2);
 assert(!(await page.getByRole('button',{name:'Secure'}).count()));
 await page.getByRole('button',{name:'Next point',exact:true}).click();
 await page.keyboard.press('PageDown');
 assert.equal(await page.locator('#sbody ol.parts li.wait').count(),0);
 assert.match(await page.locator('#sbody').innerText(),/SHOW HOW MANY YOU TICKED: OUT OF 3/i);
 assert(await page.getByRole('button',{name:'Secure'}).count());
 await page.getByRole('button',{name:'Add what was missing',exact:true}).click();
 assert.match(await page.locator('#sbody').innerText(),/ADD EACH POINT YOU MISSED/i);
 await page.keyboard.press('Escape');
 // "Any two" answers are a bulleted choice with no score out of the whole list.
 await page.selectOption('#lesson','fs-g1');
 await page.evaluate(()=>{sugg=sugg.filter(q=>q.step===6);render();});
 await page.click('#start');await page.keyboard.press('PageDown');
 await page.getByRole('button',{name:'Reveal answer',exact:true}).click({timeout:8000});
 assert.equal(await page.locator('#sbody ul.parts li').count(),4);assert.match(await page.locator('#sbody .anyof').innerText(),/ANY TWO OF THESE/i);
 await page.keyboard.press('Escape');await page.selectOption('#lesson','fs-ions');
 await page.click('#start');await page.getByRole('button',{name:'First step',exact:true}).click();
 assert.equal(await page.locator('#sbody .firststep').textContent(),'Protons are positive. What about electrons?');assert.equal(await page.locator('#sbody .bigans').count(),0);
 await page.keyboard.press('PageDown');await page.getByRole('button',{name:'Reveal answer',exact:true}).click();
 await page.getByRole('button',{name:'Ask again',exact:true}).click();assert.match(await page.locator('#sbody').textContent(),/What is the charge on a proton\?/);
 await page.keyboard.press('Escape');await page.reload();
 assert.deepEqual(await page.evaluate(()=>[S.step,S.lesson,sugg.length]),[true,'fs-ions',17]);
 // Every year has Step by step sets: four KS3 foundations for Years 7 and 8, two A-level sets for Year 12 and three for Year 13.
 await page.getByRole('button',{name:'Year 7',exact:true}).click();assert(await page.getByRole('button',{name:'Step by step',exact:true}).isEnabled());
 assert.deepEqual(await page.evaluate(()=>[7,8,12,13].map(y=>{S.year=y;return stepKeys().join(',');})),['fs-k-part,fs-k-cell,fs-k-force,fs-k-energy','fs-k-part,fs-k-cell,fs-k-force,fs-k-energy','fs-a-wp,fs-a-hb','fs-a-ap,fs-a-bg,fs-a-essay-grad']);
 // Essay preparation (A-level Paper 3). The sequence is a Year 13 Step by step set; an Essay Do Now is one title's three questions, in order, in a Do Now and in an MWB quiz, and is never mixed into another set.
 await page.getByRole('button',{name:'Year 13',exact:true}).click();
 assert.equal(await page.evaluate(()=>{S.year=13;return stepKeys().join(',');}),'fs-a-ap,fs-a-bg,fs-a-essay-grad');
 assert.equal(await page.evaluate(()=>FQ_SEQUENCES['fs-a-essay-grad'].length),17);
 await page.getByRole('button',{name:'Do Now',exact:true}).click();await page.selectOption('#lesson','fq-essay-prot');
 assert.deepEqual(await page.evaluate(()=>sugg.filter(q=>q.on).map(q=>q.id)),['fq-essay-prot-0','fq-essay-prot-1','fq-essay-prot-2']);
 // Copy buttons are icons with their names kept for screen readers; a card tagged triple shows the site's "Triple" chip; tags are the icon and topic alone.
 assert.equal(await page.getByRole('button',{name:'Copy questions',exact:true}).innerText(),'');assert.equal(await page.getByRole('button',{name:'Copy mark scheme',exact:true}).innerText(),'');
 assert.equal(await page.evaluate(()=>{sugg[0].triple=true;render();const c=document.querySelector('#qlist .chip.triple');const t=c&&c.textContent+' '+getComputedStyle(c).backgroundColor;delete sugg[0].triple;render();return t;}),'Triple rgb(253, 231, 207)');
 assert.equal(await page.evaluate(()=>shortReason('Recent: Year 10 Energy changes')+'|'+shortReason('Skill: Beta decay')),'Energy changes|Beta decay');
 // The course shows beside "Year"; a long answer on a card is points on separate lines; Answers hides and shows every answer and is remembered.
 assert.equal(await page.locator('#coursepick [aria-pressed=true]').innerText(),'A-level Biology');assert(await page.locator('#course').isHidden());
 assert.equal(await page.locator('#qlist .q').first().locator('.ans .points li').count(),9);
 await page.click('#showans');assert.equal(await page.locator('#qlist .ans:visible').count(),0);
 await page.reload();assert.equal(await page.locator('#showans').getAttribute('aria-pressed'),'false');assert.equal(await page.locator('#qlist .ans:visible').count(),0);
 await page.click('#showans');assert(await page.locator('#qlist .ans:visible').count()>0);
 await page.click('#start');assert.match(await page.locator('#sbody').innerText(),/The importance of proteins in organisms/);
 await page.getByRole('button',{name:'Go to answers',exact:true}).click();await page.getByRole('button',{name:'3, 2, 1, show me',exact:true}).click();
 await page.getByRole('button',{name:'Reveal answer',exact:true}).click({timeout:8000});
 assert.equal(await page.locator('#sbody ul.parts li').count(),9);assert.equal(await page.locator('#sbody ul.parts li.wait').count(),8);
 await page.keyboard.press('Escape');
 await page.getByRole('button',{name:'MWB quiz',exact:true}).click();
 assert.deepEqual(await page.evaluate(()=>sugg.map(q=>q.id)),['fq-essay-prot-0','fq-essay-prot-1','fq-essay-prot-2']);
 await page.getByRole('button',{name:'Do Now',exact:true}).click();await page.selectOption('#lesson','fq-a8');
 assert(await page.evaluate(()=>[...Array(20)].every(()=>{regen();return !sugg.some(q=>/^fq-essay/.test(q.l));})));
 // A-level Biology: sixteen questions a topic, enough for a Do Now that does not repeat.
 assert.deepEqual(await page.evaluate(()=>[1,2,3,4,5,6,7,8].map(n=>QS.filter(q=>q.l==='fq-a'+n).length)),[16,16,16,16,16,16,16,16]);
 assert.equal(await page.evaluate(()=>new Set(QS.map(q=>q.id)).size===QS.length),true);
 await page.getByRole('button',{name:'Year 11',exact:true}).click();await page.getByRole('button',{name:'Do Now',exact:true}).click();
 assert(await page.evaluate(()=>sugg.every(q=>!String(q.id).startsWith('fs-'))));
 // Human Biology shares Years 12 and 13: every F170 and F171 lesson fills a Do Now and a quiz from Human Biology alone.
 await page.getByRole('button',{name:'Year 12',exact:true}).click();await page.locator('#coursepick [data-v=hb]').click();
 assert.equal(await page.locator('#lesson option').count(),46);
 assert.deepEqual(await page.evaluate(()=>TODAY.hb.filter(k=>['donow','quiz'].some(mode=>{S.lesson=k;S.mode=mode;S.seq=mode==='quiz'?'build':'ind';const on=generate().filter(q=>q.on);return on.length<5||on.some(q=>!q.l.startsWith('hb-'+lessonOf(k).paper));}))),[]);
 await page.getByRole('button',{name:'Do Now',exact:true}).click();await page.selectOption('#lesson','hb-f171-2.1');
 await page.reload();assert.deepEqual(await page.evaluate(()=>[S.year,S.hb,S.lesson,heading().startsWith('Do Now – Year 12')]),[12,true,'hb-f171-2.1',true]);
 await page.getByRole('button',{name:'Year 11',exact:true}).click();assert(await page.locator('#coursepick').isHidden());
 assert(await page.evaluate(()=>sugg.every(q=>!q.l.startsWith('hb-'))));
 // Board on a second screen: the board window follows this one and never shows the answer before Reveal; notes stay here.
 // Every icon and short tag says what it means: on a phone by tapping it, or by holding an icon button without pressing it; with a mouse by hovering.
 const phone=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true}),ph=await phone.newPage();ph.on('pageerror',e=>errors.push(e.message));
 await ph.goto(base+'/teacher/?y=13&t=fq-essay-prot&a=donow');
 const tip=ph.locator('#tip');await ph.tap('#showans');await tip.waitFor({state:'visible'});assert.equal(await tip.textContent(),'Answers hidden');
 await ph.tap('#coursepick [data-v=al]');await ph.waitForFunction(()=>document.querySelector('#tip').textContent==='AQA A-level Biology');
 const spot=await ph.locator('#showans').boundingBox(),touch=await phone.newCDPSession(ph);
 await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:spot.x+spot.width/2,y:spot.y+spot.height/2}]});await ph.waitForTimeout(700);
 await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await ph.waitForTimeout(150);
 assert.equal(await tip.textContent(),'Show answers');assert.equal(await ph.locator('#showans').getAttribute('aria-pressed'),'false');
 const box=await tip.boundingBox();assert(box.x>=0&&box.x+box.width<=390);
 await ph.tap('#showans');await ph.waitForFunction(()=>document.querySelector('#showans').getAttribute('aria-pressed')==='true');
 // On a phone, an equation written in words stays on the screen, and the board is headed with the activity.
 await ph.goto(base+'/teacher/');await ph.getByRole('button',{name:'Year 11',exact:true}).click();
 await ph.getByRole('button',{name:'Step by step',exact:true}).click();await ph.selectOption('#lesson','fs-calc');
 await ph.evaluate(()=>{sugg=sugg.filter(q=>q.q.startsWith('Efficiency'));render();});await ph.click('#start');
 assert.match(await ph.locator('#where').textContent(),/^Step by step · Question 1 of 1$/);
 assert(await ph.evaluate(()=>[...document.querySelectorAll('#sbody .frac')].every(e=>e.getBoundingClientRect().right<=innerWidth)));
 // The equation has its own line, with no full stop after it, and the words follow underneath.
 assert(await ph.evaluate(()=>{const e=document.querySelector('#sbody .bigq .eqline');return !!e&&!e.textContent.trim().endsWith('.')&&getComputedStyle(e).display==='block'&&document.querySelector('#sbody .bigq').textContent.includes('A motor');}));
 // Foundation (Years 9 to 11) leaves out every Higher question and Higher-only topic, and travels with a copied link.
 await ph.goto(base+'/teacher/?y=11&t=fs-moles&a=quiz&st=1');assert(await ph.evaluate(()=>S.step&&sugg.some(q=>q.t==='HT')));
 await ph.tap('#tierpick [data-v=F]');
 assert(await ph.evaluate(()=>sugg.length>0&&sugg.every(q=>q.t!=='HT')&&![...document.querySelectorAll('#lesson option')].some(o=>o.value==='fc18')));
 assert.deepEqual(await ph.evaluate(()=>[9,10,11].flatMap(y=>{S.year=y;S.step=false;return topicKeys().flatMap(k=>['donow','quiz'].flatMap(mode=>{S.lesson=k;S.mode=mode;S.seq=mode==='quiz'?'build':'ind';S.count=20;const l=generate();
  return [...l,...l.map(similar),...l.map(followUp),extQ].filter(q=>q&&q.t==='HT').map(q=>q.id).concat(l.length?[]:['empty '+k]);}));})),[]);
 await ph.goto(base+'/teacher/?y=11&t=fc10&a=donow&tier=f');
 assert(await ph.evaluate(()=>S.tier==='F'&&sugg.every(q=>q.t!=='HT')&&settingsLink(false).includes('tier=f')));
 await ph.tap('#tierpick [data-v=H]');await ph.getByRole('button',{name:'Year 12',exact:true}).click();assert(await ph.locator('#tierpick').isHidden());
 // Triple adds its own Biology, Chemistry and Physics topics. Combined never lists or uses them; Foundation still leaves out Higher questions; the choice travels with a link.
 await ph.goto(base+'/teacher/?y=11&t=fc10&a=donow');
 assert.deepEqual(await ph.evaluate(()=>[9,10,11].flatMap(y=>{S.year=y;return [...topicKeys(),...sourceOptions()].filter(k=>lessonOf(k).triple).concat(topicKeys().flatMap(k=>['donow','quiz'].flatMap(mode=>{S.lesson=k;S.mode=mode;S.count=20;return generate().filter(q=>lessonOf(q.l).triple).map(q=>q.id);})));})),[]);
 await ph.goto(base+'/teacher/?y=11&t=fc10&a=donow');await ph.tap('#sciencepick [data-v=T]');
 assert.equal(await ph.evaluate(()=>[...document.querySelectorAll('#lesson option')].filter(o=>lessonOf(o.value).triple).length),76);
 assert.deepEqual(await ph.evaluate(()=>['H','F'].flatMap(t=>[9,10,11].flatMap(y=>{S.tier=t;S.year=y;return topicKeys().filter(k=>lessonOf(k).triple).flatMap(k=>['donow','quiz'].flatMap(mode=>{S.lesson=k;S.mode=mode;S.sources=null;S.seq=mode==='quiz'?'build':'ind';S.count=5;const l=generate();
  return [...l,...l.map(similar),...l.map(followUp),extQ].filter(q=>q&&(t==='F'&&q.t==='HT'||lessonOf(q.l).sci!==lessonOf(k).sci)).map(q=>q.id).concat(l.length<5?['short '+k]:[]);}));}))),[]);
 await ph.goto(base+'/teacher/?y=11&t=tb-kidfail&a=quiz&sci=triple');
 assert(await ph.evaluate(()=>S.triple&&S.lesson==='tb-kidfail'&&settingsLink(false).includes('sci=triple')&&!!document.querySelector('.chip.triple')&&document.documentElement.scrollWidth<=innerWidth));
 await ph.reload();assert(await ph.evaluate(()=>S.triple&&S.lesson==='tb-kidfail'));
 await ph.tap('#sciencepick [data-v=C]');assert(await ph.evaluate(()=>!lessonOf(S.lesson).triple&&sugg.length>0&&sugg.every(q=>!lessonOf(q.l).triple)));
 await phone.close();
 await page.hover('#copyms');assert.equal(await page.locator('#tip').textContent(),'Copy mark scheme');
 const shared=await browser.newContext({viewport:{width:1280,height:800}}),desk=await shared.newPage();desk.on('pageerror',e=>errors.push(e.message));
 await desk.goto(base+'/teacher/?y=10&t=el2&a=quiz');
 const board=await shared.newPage();board.on('pageerror',e=>errors.push(e.message));await board.goto(base+'/teacher/?mirror=1');
 await board.getByText('Board window',{exact:true}).waitFor();await desk.waitForFunction(()=>hasMirror);
 await desk.click('#start');const first=await desk.evaluate(()=>R.list[0]);
 await board.locator('#sbody .bigq').filter({hasText:first.q.slice(0,30)}).waitFor();
 assert(await desk.locator('#notes').isVisible());assert.match(await desk.locator('#notes').textContent(),/not on the board/);
 assert(!(await board.locator('#sbody').textContent()).includes('Watch for'));assert(await board.locator('#ctrl').isHidden());assert.equal(await board.locator('.bigans').count(),0);
 await board.keyboard.press('PageDown');await desk.locator('#count.open').waitFor();await desk.getByRole('button',{name:'Reveal answer',exact:true}).click();
 await board.locator('.bigans').waitFor();await board.close();await desk.keyboard.press('Escape');await shared.close();
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
 console.log('Topic selection, related questions, courses, recovery and mobile checks passed.');
}finally{await browser.close();server.close();}
