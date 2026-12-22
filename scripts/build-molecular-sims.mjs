#!/usr/bin/env node
// Builds two simulation pages from one shared source, so the engine and drawing code are fixed once for both.
//   node scripts/build-molecular-sims.mjs           write the pages into public/
//   node scripts/build-molecular-sims.mjs --check   fail if a committed page differs from a fresh build
//
// Source: sim-src/molecular-biology/page.html. Where the pages differ, each variant sits in its own marked region:
//   //@@ mol     (or <!--@@ mol --> in HTML)   lines used only by Molecular biology (Topics 1 and 4)
//   //@@ gx      lines used only by the Topic 8 page (control of gene expression)
//   //@@ end
// A region may have one variant only. Regions do not nest. Edit the source, never the built pages.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'sim-src/molecular-biology/page.html');
export const PAGES = {
  mol: 'public/teaching/simulations/molecular-biology/index.html',
  gx: 'public/teaching/simulations/gene-expression-mutation/index.html',
};
const DIRECTIVE = /^\s*(?:\/\/|<!--)@@ (mol|gx|end)(?: -->)?\s*$/;

export function build(page) {
  const out = [];
  let region = null;
  for (const line of readFileSync(source, 'utf8').split(/(?<=\n)/)) {
    const m = DIRECTIVE.exec(line.replace(/\r?\n$/, ''));
    if (m) {
      if (m[1] === 'end' && !region) throw new Error('"@@ end" without a region');
      region = m[1] === 'end' ? null : m[1];
      continue;
    }
    if (region === null || region === page) out.push(line);
  }
  if (region) throw new Error(`region "${region}" is not closed`);
  return out.join('');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check');
  let stale = 0;
  for (const [page, rel] of Object.entries(PAGES)) {
    const file = path.join(root, rel), fresh = build(page);
    if (check) {
      let current = '';
      try { current = readFileSync(file, 'utf8'); } catch {}
      if (current !== fresh) { console.error(`${rel} is out of date: run node scripts/build-molecular-sims.mjs`); stale++; }
    } else {
      mkdirSync(path.dirname(file), {recursive: true});
      writeFileSync(file, fresh);
      console.log(`${rel} (${Math.round(fresh.length / 1024)} KB)`);
    }
  }
  if (check && !stale) console.log('Committed molecular simulation pages match the shared source.');
  process.exit(stale ? 1 : 0);
}
