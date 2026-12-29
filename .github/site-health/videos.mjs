// Asks YouTube whether every video linked from the site is still available. It does not play them.
import {readFileSync, readdirSync} from 'node:fs';
import {report} from './report.mjs';

const patterns = [
  /(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/|i\.ytimg\.com\/vi\/)([\w-]{11})(?![\w-])/g,
  /(?:["']?\bid["']?\s*:\s*)["'](?=[\w-]*[A-Z0-9_])([\w-]{11})["']/g, // {id:"…"} video records
  /["']a\d\/[\w-]+["']\s*:\s*\[\s*["']([\w-]{11})["']/g, // A-level lesson -> [video, title]
];
const videos = new Map();
for (const name of readdirSync('public', {recursive: true})) {
  if (!/\.(js|mjs|html|json)$/.test(name)) continue;
  const source = readFileSync(`public/${name}`, 'utf8');
  if (!/youtu|video/i.test(source)) continue;
  for (const pattern of patterns) for (const [, id] of source.matchAll(pattern)) {
    if (!videos.has(id)) videos.set(id, new Set());
    videos.get(id).add(name);
  }
}

const sleep = ms => new Promise(done => setTimeout(done, ms));
async function status(id) {
  const url = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`;
  let last;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      last = (await fetch(url, {signal: AbortSignal.timeout(20000)})).status;
      if (last !== 429 && last < 500) return last;
    } catch (error) { last = error.name; }
    await sleep(5000 * (attempt + 1));
  }
  return last;
}

const gone = [], unsure = [];
const queue = [...videos.keys()].sort();
if (process.argv.includes('--list')) { console.log(queue.join('\n')); console.log(queue.length); process.exit(); }
await Promise.all(Array.from({length: 4}, async () => {
  for (let id; (id = queue.shift());) {
    const code = await status(id);
    if (code === 200) continue;
    const line = `- https://www.youtube.com/watch?v=${id} (answer ${code}) in ${[...videos.get(id)].join(', ')}`;
    ([400, 401, 403, 404].includes(code) ? gone : unsure).push(line);
  }
}));
// A sharp drop means the links have moved to a form this script no longer reads.
const short = videos.size < 200;
const failed = short || gone.length > 0 || unsure.length > 0;
await report('Linked videos need attention', [
  `${videos.size} videos checked: ${gone.length} unavailable, ${unsure.length} could not be checked.`,
  ...(short ? ['Fewer than 200 links were found, so this script may be missing some.'] : []),
  ...gone.sort(), ...unsure.sort(),
], failed);
// On a pull request this run only proves that the check works, so what it finds in the site does not fail it.
process.exitCode = (process.env.GITHUB_EVENT_NAME === 'pull_request' ? short : failed) ? 1 : 0;
