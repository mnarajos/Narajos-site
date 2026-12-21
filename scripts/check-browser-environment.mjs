// Fail early with an installation diagnosis, instead of halfway through a long suite.
import {readFileSync,existsSync} from 'node:fs';
import {createRequire} from 'node:module';
import {chromium,firefox,webkit} from 'playwright';

const require=createRequire(import.meta.url);
const version=JSON.parse(readFileSync(require.resolve('playwright/package.json'),'utf8')).version;
if(version!=='1.56.1')throw Error(`Expected Playwright 1.56.1, got ${version}; keep the runner and browser image aligned.`);
const engine=process.argv[2]||'chromium';
if(!['chromium','firefox','webkit'].includes(engine))throw Error('Unknown browser engine');
if(Number(process.versions.node.split('.')[0])<22)throw Error('Browser checks require Node 22 or newer.');
const browserType={chromium,firefox,webkit}[engine];
if(!existsSync(browserType.executablePath()))throw Error(`Missing ${engine} binary (including the full Chromium used by zoom). Run: npx playwright install ${engine}, or use the pinned CI image.`);
const browser=await browserType.launch({headless:true,timeout:15000});
try {console.log(`Browser environment ready: Node ${process.versions.node}, Playwright ${version}, ${engine} ${browser.version()}`);}
finally {await browser.close();}
