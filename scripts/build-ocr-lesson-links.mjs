// The icons under each Module 2 lesson on the OCR A module page. They are read from the "More:" links that each
// lesson shows, so the two can never disagree. Run again after changing a lesson's links; --verify checks.
import {readFileSync,writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const file='public/ocr-biology-a/lesson-links.js',{server,base}=await servePublic();let browser;
const ORDER=['video','practice','practical','simulation','maths','exam','challenge'];
const LABELS={video:'Video',practice:'Independent practice',practical:'Practical',simulation:'Simulation',maths:'Maths skill',exam:'Exam skill',challenge:'Challenge'};
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 const page=await browser.newPage(),links={},html=readFileSync('public/ocr-biology-a/index.html','utf8');
 const module2=html.slice(html.indexOf('id="module-2"'),html.indexOf('id="module-3"'));
 for(const path of new Set([...module2.matchAll(/<li><a href="([^"]+)"/g)].map(m=>m[1]))){
  await page.goto(base+path);await page.waitForLoadState('load');
  const found=await page.evaluate(()=>[...document.querySelectorAll('.ocr-more a[data-kind]')].map(a=>[a.dataset.kind,a.origin===location.origin?a.pathname+a.search+a.hash:a.href,[...a.childNodes].filter(n=>n.nodeType===3).map(n=>n.data).join('').replace(/^Video: /,'').trim()]));
  if(await page.locator('nav.ocr-routes [data-route="challenge"]').count())found.push(['challenge',path+'#challenge','']);
  // One icon for each kind of thing. A lesson's own Challenge comes before an extra one.
  links[path]=ORDER.flatMap(kind=>{const own=found.filter(link=>link[0]===kind),pick=kind==='challenge'?own.at(-1):own[0];if(!pick)return [];
   return [[kind,kind==='video'?path:pick[1],['maths','exam'].includes(kind)?LABELS[kind]+': '+pick[2]:kind==='video'?'Video in this lesson':LABELS[kind]]];});
 }
 const text='/* Built by scripts/build-ocr-lesson-links.mjs from the links on each lesson. Do not edit by hand. */\nwindow.OcrLessonLinks = {\n'+Object.entries(links).map(([path,list])=>'  '+JSON.stringify(path)+': '+JSON.stringify(list)).join(',\n')+'\n};\n';
 if(process.argv.includes('--verify')){if(readFileSync(file,'utf8')!==text)throw Error(file+' is stale; run node scripts/build-ocr-lesson-links.mjs');console.log('OCR module page icons match the lessons.');}
 else{writeFileSync(file,text);console.log(text);}
}finally{await browser?.close();await new Promise(done=>server.close(done));}
