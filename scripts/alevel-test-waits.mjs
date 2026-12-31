// Shared waits for the A-level question tests. They wait for the thing the test
// means (hint box showing, correct feedback showing) and, if the wait times out,
// say what the page looked like, so a slow CI run is told apart from a real fault.
//
// A check that reads hint wording (not hint timing) should switch the 10 s Hint wait off before
// the page loads: page.addInitScript(() => window.__hintWaitOff = true), alongside window.name = 'kstest'.
// Jumping a fake clock past the wait and pressing Hint at once failed now and then on CI runners.
// Checks of the wait itself (for example check-alevel-mixed-memory-return.mjs) leave the wait on.
//
// Why the jumps fail (measured on CI, 22 December 2026): with page.clock.install() the clock keeps
// ticking in real time, and Playwright 1.56.1 can lose a fastForward or runFor that lands while one of
// those ticks is in flight. The page's Date.now() then falls back by the amount just added. A check of
// the wait itself should therefore use real time, as check-alevel-mixed-memory-return.mjs does.
// Playwright 1.57.0 fixed this (its clock no longer moves backwards), so the checks now run on 1.57.0.
// Do not pin the browser checks below 1.57.0.
export async function pageState(page) {
  return page.evaluate(() => {
    const q = s => document.querySelector(s);
    const text = e => e ? (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 160) : null;
    const hidden = e => e ? e.hidden : null;
    return {
      hash: location.hash, act: text(q('#act')), feedbackClass: q('#fb')?.className ?? null,
      feedbackHidden: hidden(q('#fb')), feedbackText: text(q('#fb')),
      part1Hidden: hidden(q('#p1')), part2Hidden: hidden(q('#p2')),
      hintButtonHidden: hidden(q('#hint')), hintButtonDisabled: q('#hint')?.disabled ?? null,
      hintBoxHidden: hidden(q('#hintbox')), message: text(q('#msg')), question: text(q('#qf'))
    };
  }).catch(error => ({ unreadable: String(error.message) }));
}

async function withState(page, label, wait) {
  try { return await wait(); } catch (error) {
    throw new Error(`${label} timed out; page state: ${JSON.stringify(await pageState(page))}`, { cause: error });
  }
}

// Correct-answer feedback is showing.
export function waitForGood(page, timeout = 10000) {
  return withState(page, 'Waiting for correct-answer feedback',
    () => page.locator('#fb.good').waitFor({ state: 'visible', timeout }));
}

// The hint box is showing (not only filled in) and has words in it. A hidden element
// reports its text without line breaks, so reading it earlier gave "HintText".
export function waitForHint(page, timeout = 10000) {
  return withState(page, 'Waiting for the hint box to show',
    () => page.waitForFunction(() => {
      const box = document.querySelector('#hintbox');
      return !!box && !box.hidden && box.offsetParent !== null && (box.innerText || '').trim().split(/\s+/).length > 1;
    }, null, { timeout }));
}

// Press Hint with the keyboard, but only once the button really has focus. If focus is
// elsewhere, Enter lands on the answer option and submits the question early.
export async function pressHint(page) {
  const hint = page.locator('#hint');
  // Callers install a virtual clock. A deadline jump can leave its 150ms
  // polling callback pending; run that tick before the readiness guard below.
  if (await hint.isDisabled()) await page.clock.runFor(150);
  // hintWait updates availability on a 150ms interval. Advancing the fake
  // clock beyond the deadline does not guarantee that interval has run yet.
  // Focusing a disabled button is a no-op, so wait for readiness first.
  await withState(page, 'Waiting for the Hint button to be available',
    () => page.waitForFunction(() => {
      const button = document.querySelector('#hint');
      return !!button && !button.disabled && !button.hidden;
    }, null, { timeout: 5000 }));
  await hint.focus();
  await withState(page, 'Waiting for the Hint button to take focus',
    () => page.waitForFunction(() => document.activeElement?.id === 'hint', null, { timeout: 5000 }));
  await page.keyboard.press('Enter');
}
