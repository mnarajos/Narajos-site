#!/usr/bin/env node
// Builds the two course pages of the bacteria-and-antibiotics simulation from one shared source.
//   node scripts/build-bacteria-sim.mjs            write the pages into public/
//   node scripts/build-bacteria-sim.mjs --check    fail if the committed pages differ from a fresh build
//   node scripts/build-bacteria-sim.mjs --raw DIR  write unwrapped pages (used to compare with earlier builds)
//
// Source: sim-src/bacteria-antibiotics/. A file in shared/ holds the code both courses use once. Where the courses
// differ, each variant sits in its own marked region:
//   //@@ alevel   (or /*@@ alevel */ in CSS, <!--@@ alevel --> in HTML)
//   ...lines used only by the A-level page...
//   //@@ human
//   ...lines used only by the Human Biology page...
//   //@@ end
// A region may have one variant only. Regions do not nest. Files only one course uses sit in alevel/ or human/.
import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'sim-src/bacteria-antibiotics');
const config = JSON.parse(readFileSync(path.join(src, 'build-config.json'), 'utf8'));
const DIRECTIVE = /^\s*(?:\/\/|\/\*|<!--)@@ (alevel|human|end)(?: \*\/| -->)?\s*$/;

export function filterCourse(text, course, name) {
  const out = [];
  let region = null;
  for (const line of text.split(/(?<=\n)/)) {
    const m = DIRECTIVE.exec(line.replace(/\r?\n$/, ''));
    if (m) {
      if (m[1] === 'end') {
        if (!region) throw new Error(`${name}: "@@ end" without a region`);
        region = null;
      } else if (m[1] === 'alevel' || m[1] === 'human') {
        // a second variant directly follows the first; "end" closes both
        region = m[1];
      }
      continue;
    }
    if (region === null || region === course) out.push(line);
  }
  return out.join('');
}

function read(course, file) {
  for (const dir of [course, 'shared']) {
    const p = path.join(src, dir, file);
    if (existsSync(p)) return filterCourse(readFileSync(p, 'utf8'), course, `${dir}/${file}`);
  }
  throw new Error(`Source file not found for ${course}: ${file}`);
}

export function assemble(course) {
  const c = config[course];
  return {
    css: c.css.map(f => read(course, f)).join(''),
    js: c.js.map(f => read(course, f)).join(''),
    body: read(course, c.body),
    config: c,
  };
}

export function rawPage(course) {
  const {css, js, body, config: c} = assemble(course);
  return '<!DOCTYPE html>\n<html lang="en-GB">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'
    + c.rawTitle + '</title>\n<style>' + css + '</style>\n<script src="/assets/option-order.js"></script>\n</head>\n' + body + '\n<script>\n' + js + '\n</script>\n</body>\n</html>\n';
}

const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The page as it is published: site head (canonical, social tags, shared stylesheet) around the assembled page.
export function sitePage(course) {
  const {css, js, body, config: c} = assemble(course);
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<link rel="canonical" href="${c.canonical}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Narajos"><meta property="og:title" content="${esc(c.ogTitle)}"><meta property="og:description" content="${esc(c.description)}"><meta property="og:url" content="${c.canonical}"><meta property="og:image" content="${c.ogImage}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/png"><meta property="og:image:alt" content="${esc(c.ogImageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(c.ogTitle)}"><meta name="twitter:description" content="${esc(c.description)}"><meta name="twitter:image" content="${c.ogImage}"><meta name="twitter:image:alt" content="${esc(c.ogImageAlt)}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"><link rel="stylesheet" href="/assets/home-link.css"><script defer src="/assets/units-together.js"></script>
<script src="/assets/fractions.js"></script>
<script src="/assets/option-order.js"></script>
<style>${css}</style>
<link rel="stylesheet" href="/assets/site-footer.css">
<link rel="stylesheet" href="/assets/coloured-overlay.css">
<script defer src="/assets/coloured-overlay.js"></script>
</head>
${body}
<script>
${js}
</script>
</body>
</html>
`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args[0] === '--raw') {
    const dir = path.resolve(args[1] || '/tmp/bacteria-raw');
    mkdirSync(dir, {recursive: true});
    for (const course of Object.keys(config)) {
      writeFileSync(path.join(dir, `${course}.html`), rawPage(course));
      console.log(`${course}: raw page written`);
    }
  } else {
    const check = args[0] === '--check';
    let stale = 0;
    for (const [course, c] of Object.entries(config)) {
      const file = path.join(root, c.out), page = sitePage(course);
      if (check) {
        if (!existsSync(file) || readFileSync(file, 'utf8') !== page) { console.error(`${c.out} is out of date: run node scripts/build-bacteria-sim.mjs`); stale++; }
      } else {
        mkdirSync(path.dirname(file), {recursive: true});
        writeFileSync(file, page);
        console.log(`${c.out} (${(page.length / 1024).toFixed(0)} KB)`);
      }
    }
    if (stale) process.exit(1);
    if (check) console.log('Committed simulation pages match the shared source.');
  }
}
