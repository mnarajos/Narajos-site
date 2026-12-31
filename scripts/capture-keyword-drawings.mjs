// Retakes the drawings and crops in public/assets/keyword-pictures/ from where they came from, listed in
// docs/keyword-pictures-sources.json. Run it after a lesson drawing is corrected, so that its keyword picture matches.
//   node scripts/capture-keyword-drawings.mjs --check          list drawings whose lesson original has changed or gone
//   node scripts/capture-keyword-drawings.mjs action-potential  retake the named pictures
// After retaking a crop of a file, put the file's new sha1 (first 12 characters) in keyword-pictures-sources.json.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const sources = JSON.parse(readFileSync(new URL('../docs/keyword-pictures-sources.json', import.meta.url)));
const check = process.argv.includes('--check'), wanted = process.argv.slice(2).filter(name => !name.startsWith('--'));
const names = check ? Object.keys(sources) : wanted;
if (!names.length || names.some(name => !sources[name])) { console.error('Name one or more pictures from docs/keyword-pictures-sources.json, or use --check.'); process.exit(2); }

const browser = await chromium.launch();
const { server, base } = await servePublic();
const lost = [];
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 }, deviceScaleFactor: 2.6 });
  let open = '';
  for (const name of names) {
    const { page: lesson, label, file, crop = [0, 0, 1, 1], pad = 0 } = sources[name];
    if (check && file) {
      const original = new URL('../public' + file, import.meta.url);
      if (!existsSync(original) || createHash('sha1').update(readFileSync(original)).digest('hex').slice(0, 12) !== sources[name].sha1) lost.push(`${name}: ${file} has changed`);
      continue;
    }
    let image = base + file;
    if (lesson) {
      if (open !== lesson) { await page.goto('about:blank'); await page.goto(base + lesson); await page.waitForTimeout(800); open = lesson; }
      const index = await page.evaluate(text => {
        document.querySelectorAll('main details').forEach(details => { details.open = true; });
        return [...document.querySelectorAll('main svg')].findIndex(svg => (svg.getAttribute('aria-label') || svg.querySelector('desc')?.textContent || svg.querySelector('title')?.textContent) === text);
      }, label);
      if (index < 0) { lost.push(`${name}: ${lesson} no longer has this drawing`); continue; }
      if (check) continue;
      await page.addStyleTag({ content: '*{animation:none!important;transition:none!important}header,.vocabulary-toolbar,[class*=toolbar]{position:static!important}main svg{border:0!important;border-radius:0!important;box-shadow:none!important}' });
      image = 'data:image/png;base64,' + (await page.locator('main svg').nth(index).screenshot()).toString('base64');
    }
    const canvasPage = await browser.newPage(); await canvasPage.goto(base + '/favicon.svg');
    const data = await canvasPage.evaluate(async ({ image, crop, trim, pad }) => {
      const source = new Image(); source.src = image; await source.decode();
      const scale = source.naturalWidth < 1000 && !trim ? 1000 / source.naturalWidth : 1;
      const width = source.naturalWidth * scale - trim * 2, height = source.naturalHeight * scale - trim * 2;
      const cut = { x: crop[0] * width, y: crop[1] * height, w: (crop[2] - crop[0]) * width, h: (crop[3] - crop[1]) * height };
      const shrink = Math.min(1, 860 / cut.w / (1 + pad)), canvas = document.createElementNS('http://www.w3.org/1999/xhtml', 'canvas');
      canvas.width = Math.round(cut.w * shrink * (1 + pad)); canvas.height = Math.round(cut.h * shrink);
      const draw = canvas.getContext('2d'); draw.fillStyle = '#fff'; draw.fillRect(0, 0, canvas.width, canvas.height);
      draw.beginPath(); draw.rect(0, 0, Math.round(cut.w * shrink), canvas.height); draw.clip(); // pad: white space added at the right
      draw.drawImage(source, -(cut.x + trim) * shrink, -(cut.y + trim) * shrink, (width + trim * 2) * shrink, (height + trim * 2) * shrink);
      return { url: canvas.toDataURL('image/webp', .95), width: canvas.width, height: canvas.height };
    }, { image, crop, trim: lesson ? 4 : 0, pad });
    await canvasPage.close();
    writeFileSync(new URL(`../public/assets/keyword-pictures/${name}.webp`, import.meta.url), Buffer.from(data.url.split(',')[1], 'base64'));
    console.log(`${name}: ${data.width} x ${data.height}. Update the size in public/assets/keyword-pictures.js if it has changed.`);
  }
} finally { await browser.close(); server.close(); }
if (lost.length) { console.error('Look at these, and retake any that need it:\n' + lost.join('\n')); process.exit(1); }
if (check) console.log(`All ${names.length} originals still match.`);
