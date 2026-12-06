import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";
import {checkCatchupScaffolds} from "./check-catchup-scaffolds.mjs";
const {server, base} = await servePublic();
const browser = await chromium.launch({executablePath:"/usr/bin/chromium"});
try { await checkCatchupScaffolds(browser, base); console.log("scaffolds PASS"); }
catch (e) { console.log("scaffolds FAIL:", e.message); }
await browser.close(); server.close();
