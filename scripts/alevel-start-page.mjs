// The A-level front page is written into public/alevel/index.html, so students see it before the scripts load.
// Run "node scripts/alevel-start-page.mjs" after changing the front page or a topic name; "--check" fails if it is out of date.
import {readFileSync,writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const file='public/alevel/index.html',open='<!-- start-home: written by scripts/alevel-start-page.mjs -->\n',close='\n<!-- /start-home -->';
const site=await servePublic(),browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 await page.goto(site.base+'/alevel/#practicals');await page.locator('main h1').first().waitFor();
 await page.evaluate(()=>{location.hash='';});await page.locator('main .cf-front ul.topics').waitFor();
 // The page as the app writes it, without what other scripts add later: the filled-in countdown, search chips and layout marks.
 const html=await page.evaluate(()=>{
  const front=document.querySelector('main .cf-front').cloneNode(true);
  front.querySelector('.cf-greet').textContent='';
  front.querySelectorAll('.cf-photo').forEach(e=>e.remove());
  front.querySelectorAll('exam-countdown').forEach(e=>{const c=document.createElement('exam-countdown');for(const n of ['data-course','data-layout'])if(e.hasAttribute(n))c.setAttribute(n,e.getAttribute(n));c.hidden=true;e.replaceWith(c);});
  const finder=front.querySelector('[data-topic-finder]');
  const box=document.createElement('div');box.innerHTML=window.NarajosTopicFinder.markup;finder.replaceWith(...box.childNodes);
  front.querySelectorAll('h1[tabindex]').forEach(h=>h.removeAttribute('tabindex'));
  return front.outerHTML;
 });
 const source=readFileSync(file,'utf8'),from=source.indexOf(open)+open.length,to=source.indexOf(close);
 if(from<open.length||to<0)throw Error('The start-home marks are missing from '+file);
 if(process.argv.includes('--check')){
  if(source.slice(from,to).trim()!==html.trim())throw Error('The front page in '+file+' is out of date: run node scripts/alevel-start-page.mjs');
  console.log('A-level start page up to date.');
 }else{writeFileSync(file,source.slice(0,from)+html+source.slice(to));console.log('Wrote the A-level start page.');}
}finally{await browser.close();site.server.close();}
