// Writes the Human Biology pages that show before the course has loaded: the front page (into index.html) and the unit and
// topic lists (into start-pages.js). Run "node scripts/human-start-pages.mjs" after adding, removing or renaming a lesson,
// or changing the front page. "--check" fails if they are out of date.
import {readFileSync,writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const index='public/human-biology/index.html',lists='public/human-biology/start-pages.js';
const open='<!-- start-home: written by scripts/human-start-pages.mjs -->\n',close='\n<!-- /start-home -->';
const site=await servePublic(),browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:390,height:844}}),app=site.base+'/human-biology/';
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 /* The page as the course draws it, without the student's own record and without what other scripts add later. */
 const read=async hash=>{
  await page.evaluate(h=>{location.hash=h;},hash);await page.waitForTimeout(60);
  return page.evaluate(()=>{
   const copy=document.querySelector('main').cloneNode(true);
   const greet=copy.querySelector('.cf-greet');if(greet)greet.textContent='';
   copy.querySelectorAll('.hb-continue,.kr-remind,.cf-photo').forEach(e=>e.remove());
   copy.querySelectorAll('.is-next').forEach(e=>e.classList.remove('is-next'));
   copy.querySelectorAll('.hb-topic-progress').forEach(e=>{e.textContent='0 of 00 lessons done';});
   copy.querySelectorAll('exam-countdown').forEach(e=>{const c=document.createElement('exam-countdown');for(const n of ['data-course','data-paper','data-layout'])if(e.hasAttribute(n))c.setAttribute(n,e.getAttribute(n));c.hidden=true;e.replaceWith(c);});
   copy.querySelectorAll('[data-topic-finder]').forEach(e=>{const box=document.createElement('div');box.innerHTML=window.NarajosTopicFinder.markup;e.replaceWith(...box.childNodes);});
   copy.querySelectorAll('.units-together-host').forEach(e=>e.replaceWith(...e.childNodes));
   copy.querySelectorAll('.units-together').forEach(e=>e.replaceWith(...e.childNodes));
   copy.querySelectorAll('[data-krtopic-add]').forEach(e=>{e.disabled=true;e.removeAttribute('data-krtopic-add');});
   copy.normalize();return copy.innerHTML.replace(/\n/g,' ').trim();
  });
 };
 await page.goto(app+'#practice');await page.waitForFunction(()=>window.KeystoneHumanApp);
 const pages={},home=await read('#home');
 for(const unit of ['f170','f171','f172','f173','f174','f175','f176','f177']){
  pages['challenge/'+unit]=await read('#challenge/'+unit);
  for(const [,topic] of pages['challenge/'+unit].matchAll(new RegExp('href="#(unit/'+unit+'/a[1-9])"','g')))pages[topic]=await read('#'+topic);
 }
 if(errors.length)throw Error(errors.join('\n'));
 if(Object.keys(pages).length<25)throw Error('Only '+Object.keys(pages).length+' unit and topic pages were found.');
 const js='/* Unit and topic lists for the quick start (start.js). Written by scripts/human-start-pages.mjs: do not edit by hand. */\nwindow.KeystoneHumanStartPages={\n'+Object.entries(pages).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v).replace(/<\//g,'<\\/')).join(',\n')+'\n};\n';
 const source=readFileSync(index,'utf8'),from=source.indexOf(open)+open.length,to=source.indexOf(close);
 if(from<open.length||to<0)throw Error('The start-home marks are missing from '+index);
 let old='';try{old=readFileSync(lists,'utf8');}catch{}
 if(process.argv.includes('--check')){
  const stale=[];if(source.slice(from,to)!==home)stale.push('the front page');
  const lines=new Set(old.split(/,?\n/));for(const line of js.split(/,?\n/))if(!lines.has(line))stale.push(line.slice(1,line.indexOf('"',1)));
  if(old!==js&&!stale.length)stale.push('the list of pages');
  if(stale.length)throw Error('Human Biology start pages are out of date ('+stale.join(', ')+'). Run: node scripts/human-start-pages.mjs');
  console.log(`Human Biology start pages up to date (${Object.keys(pages).length} lists).`);
 }else{
  writeFileSync(index,source.slice(0,from)+home+source.slice(to));writeFileSync(lists,js);
  console.log(`Wrote the Human Biology front page and ${Object.keys(pages).length} lists.`);
 }
}finally{await browser.close();site.server.close();}
