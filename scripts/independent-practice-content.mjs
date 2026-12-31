// The older Independent Practice content checks read each page's tables, reviews and model
// answers. They do so in the page's no-JavaScript view, where every question and its
// "Review answer" is available, by leaving out the shared component. The component itself
// (start panel, one question at a time, tick boxes, print) is tested on every page by
// check-independent-practice.mjs. Only visits that go straight to a practice page are
// changed; every other page loads as usual.
const COMPONENT = '**/assets/independent-practice.js', leaveOut = route => route.abort();
function readContent(page) {
  const goto = page.goto.bind(page);
  let out = false;
  page.goto = async (url, options) => {
    const practice = /\/alevel\/independent-practice\//.test(url);
    if (practice && !out) { await page.route(COMPONENT, leaveOut); out = true; }
    if (!practice && out) { await page.unroute(COMPONENT, leaveOut); out = false; }
    return goto(url, options);
  };
  return page;
}
export function readPracticeContent(browser) {
  const newPage = browser.newPage.bind(browser), newContext = browser.newContext.bind(browser);
  browser.newPage = async options => readContent(await newPage(options));
  browser.newContext = async options => {
    const context = await newContext(options), open = context.newPage.bind(context);
    context.newPage = async () => readContent(await open());
    return context;
  };
  return browser;
}
