import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server, base} = await servePublic();
let browser;
try {
  const useSystemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
  browser = await chromium.launch(useSystemChromium ? {executablePath: '/usr/bin/chromium'} : {});
  for (const width of [320, 768, 1280]) {
    const page = await browser.newPage({viewport: {width, height: 900}, reducedMotion: 'reduce'});
    await page.goto(base + '/alevel/glucose-calibration/?activity=practice#full-lab');
    await page.locator('#nav [data-area=apply]').press('Enter');

    for (const id of ['a1', 'a2', 'a3']) {
      const panel = page.locator('#p-task');
      const svg = panel.locator('.pfig > svg');
      const transmission = id === 'a3';
      assert.match(await svg.getAttribute('aria-label'), transmission
        ? /Sample W has 50% transmission/ : /Sample S has absorbance 0\.42/);
      const geometry = await svg.evaluate(graph => {
        const frame = graph.getBoundingClientRect();
        const labels = [...graph.querySelectorAll('text')].map(label => label.getBoundingClientRect());
        return {
          inside: labels.every(r => r.left >= frame.left - 0.5 && r.right <= frame.right + 0.5
            && r.top >= frame.top - 0.5 && r.bottom <= frame.bottom + 0.5),
          overlap: labels.some((a, i) => labels.slice(i + 1).some(b =>
            a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top))
        };
      });
      assert.ok(geometry.inside, 'all labels fit inside the graph');
      assert.equal(geometry.overlap, false, 'labels are separated');

      const zoom = panel.getByRole('button', {name: /^Magnify diagram/});
      await zoom.press('Enter');
      await page.locator('#zoom-dialog[open]').waitFor();
      await page.locator('#zoom-close').press('Enter');
      assert.ok(await zoom.evaluate(button => document.activeElement === button));

      await panel.locator('summary').press('Enter');
      const table = panel.getByRole('table', {name: 'Glucose calibration standards'});
      await table.waitFor();
      assert.deepEqual(await table.getByRole('rowheader').allTextContents(), ['0','2','4','6','8','10']);
      assert.deepEqual(await table.getByRole('cell').allTextContents(), transmission
        ? ['15.8','21.9','30.2','41.7','56.2','77.6'] : ['0.81','0.66','0.53','0.37','0.25','0.10']);
      assert.match(await panel.locator('details p').innerText(), transmission
        ? /Sample W: 50\.0% transmission/ : /Sample S: 0\.42 absorbance/);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));

      const card = page.locator('#task-' + id);
      if (id === 'a2') {
        await card.getByRole('radio', {name: 'To remove precipitate that would scatter the light'}).press('Space');
      } else {
        await page.locator('#in-' + id).fill(transmission ? '7.2' : '5.5');
      }
      await card.getByRole('button', {name: 'Check', exact: true}).press('Enter');
      await card.locator('.fb.good').waitFor();
      if (id !== 'a3') await card.locator('[data-act=adv]').press('Enter');
    }
    await page.close();
  }
  console.log('RP11 Apply graphs, plotted values, enlargement, feedback and progression passed.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
