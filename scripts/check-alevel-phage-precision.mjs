import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';
const src=alevelSource(),section=src.slice(src.indexOf('{id:"pass2b"'),src.indexOf('\n  ]},',src.indexOf('{id:"pass2b"')));
assert.match(section,/Some phages carry their own enzymes/);assert.match(section,/other host factors can also affect/);assert.match(section,/If the first course induced a response with memory cells/);assert.match(section,/"a":10000/);assert.match(section,/"a":98.8/);assert.doesNotMatch(section,/no ribosomes or enzymes of its own/);
const {server,base}=await servePublic(),browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try{for(const width of [320,1280]){const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});try{await findQuestion(page,`${base}/alevel/#lesson-a2-pass2b`,page.locator('#qf legend').filter({hasText:'why does a phage need a host cell'}));const input=page.locator('#qf').getByText('It has no ribosomes and depends on the host’s protein-synthesis machinery',{exact:true}).locator('..').locator('input');await input.check();await page.locator('#fb').waitFor({state:'visible'});assert.match(await page.locator('#fb').innerText(),/Some phages carry their own enzymes/);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));}finally{await page.close()}}console.log('Phage precision, keyed question, feedback and narrow/desktop layouts passed.')}finally{await browser.close();await new Promise(r=>server.close(r))}
