import {readFileSync, existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';

const base = process.argv[2] || process.env.TWIN_BASE;
if (!base) { console.error('Pass the pull request base commit as the first argument.'); process.exit(2); }
const manifestPath = 'docs/ocr-biology-a/cell-twins.json';
const read = (path, rev) => {
  if (!rev) return existsSync(path) ? readFileSync(path, 'utf8') : null;
  try { return execFileSync('git', ['show', `${rev}:${path}`], {encoding:'utf8', stdio:['ignore','pipe','ignore'], maxBuffer:16*1024*1024}); }
  catch { return null; }
};
const parse = (text, label) => { try { return JSON.parse(text); } catch { throw new Error(`Invalid ${label} manifest`); } };
const current = parse(read(manifestPath), 'current');
const originalText = read(manifestPath, base);
const original = originalText ? parse(originalText, 'base') : {pairs:[],exceptions:[]};
const hash = value => createHash('sha256').update(value).digest('hex');
function sourceFile(path, rev) {
  if (!rev) { if (!existsSync(path)) throw new Error(`Missing ${path}`); return readFileSync(path).toString('base64'); }
  try { return execFileSync('git',['show',`${rev}:${path}`],{stdio:['ignore','pipe','ignore'],maxBuffer:16*1024*1024}).toString('base64'); }
  catch { throw new Error(`Missing ${path} in ${rev}`); }
}
function fragment(path, start, end, rev) {
  const source = read(path, rev);
  if (source === null) throw new Error(`Missing ${path} in ${rev || 'working tree'}`);
  const startAt = source.indexOf(start);
  if (startAt < 0 || source.indexOf(start, startAt + start.length) >= 0) throw new Error(`Missing or ambiguous twin marker ${start} in ${path}`);
  const endAt = source.indexOf(end, startAt + start.length);
  if (endAt < 0) throw new Error(`Missing end marker for ${start} in ${path}`);
  return source.slice(startAt, endAt + end.length);
}
function state(pair, rev) {
  const topic = pair.aqaTopic || 'a2';
  if (!/^a[1-8]$/.test(topic) && !(pair.aqaCourse==='gcse' && topic==='b1')) throw new Error(`Invalid source topic ${topic}`);
  const aqa = pair.aqaCourse==='gcse' ? [fragment('public/gcse/index.html', ` {id:"${pair.aqaConcept}",`, '\n  ]},', rev), fragment('public/assets/gcse-learn-text-b1.js', ` "b1-${pair.aqaConcept}": {`, '\n },', rev), fragment('public/assets/gcse-learn-questions-b1.js', ` "b1-${pair.aqaConcept}": {`, '\n },', rev), ...(pair.sources || []).map(path => `${path}\n${sourceFile(path,rev)}`)].join('\n') : [fragment('public/alevel/index.html', pair.aqaStart || ` {id:"${pair.aqaConcept}",title:`, '\n  qs:[]},', rev),
    ...(pair.aqaFamily ? [fragment('public/alevel/teaching-data.js', `  ${pair.aqaFamily}: {`, '\n  },', rev)] : [sourceFile(pair.aqaPilot || pair.aqaLearnSource, rev)]),
    fragment(`public/alevel/questions/${topic}.js`, ` ${pair.aqaConcept}:[`, '\n ],', rev),
    ...(pair.vocabularyGroup ? [fragment('public/alevel/vocabulary-topics-1-4.js', `  group(${topic.slice(1)}, "${pair.vocabularyGroup}",`, '\n  ]);', rev)] : []),
    ...(pair.generator ? [fragment('public/alevel/index.html', `GEN.${pair.generator}=function(h){`, '\n};', rev)] : []),
    ...(pair.figure ? [fragment('public/alevel/index.html', `FIGS.${pair.figure}=function(){`, '\nFIGS.', rev)] : []),
    ...(pair.photoFigure ? [fragment('public/alevel/photo-questions.js', ` "${pair.photoFigure}":{`, '\n', rev), fragment('public/alevel/photo-questions.js', ` ["${topic}-${pair.aqaConcept}",{`, '\n', rev)] : []),
    ...(pair.sources || []).map(path => `${path}\n${sourceFile(path,rev)}`)].join('\n');
  const paths = [`${pair.ocr}index.html`, pair.lessonFile || `${pair.ocr}lesson.js`, ...(pair.snapshot ? [pair.snapshot] : []), ...(pair.challengeFile ? [pair.challengeFile] : []), ...(pair.examTipsFile ? [pair.examTipsFile] : []), ...(pair.reviseReviewFile ? [pair.reviseReviewFile] : []), ...(pair.reviseFiles || []), 'public/ocr-biology-a/cells/trial.js', 'public/ocr-biology-a/cells/trial-config.js', 'public/ocr-biology-a/cells/trial.css'];
  const ocr = paths.map(path => {const value=read(path, rev); if (value === null) { if (rev && path.endsWith('/trial-config.js')) return null; throw new Error(`Missing ${path}`); } return `${path}\n${value}`;}).filter(Boolean).join('\n');
  return {aqa:hash(aqa), ocr:hash(ocr)};
}
try {
  if (!Array.isArray(current.pairs) || !Array.isArray(current.exceptions)) throw new Error('Invalid twin manifest arrays');
  const ids=new Set();
  for (const pair of current.pairs) {
    if (!pair.id || ids.has(pair.id)) throw new Error('Duplicate or missing twin ID');
    ids.add(pair.id);
    const now = state(pair);
    const beforePair = original.pairs.find(p => p.id === pair.id);
    if (!beforePair) continue;
    if (['id','aqaConcept','aqaFamily','aqaPilot','aqaLearnSource','aqaTopic','lessonFile','ocr'].some(key => pair[key] !== beforePair[key])) throw new Error(`${pair.id}: mapping changed; preserve the established twin`);
    if (['snapshot','challengeFile','examTipsFile','reviseReviewFile','generator','figure','photoFigure','vocabularyGroup'].some(key => beforePair[key] && pair[key] !== beforePair[key])) throw new Error(`${pair.id}: established copy file removed or changed`);
    if ((beforePair.reviseFiles || []).some(path => !(pair.reviseFiles || []).includes(path))) throw new Error(`${pair.id}: established Revise file removed`);
    if ((beforePair.sources || []).some(path => !(pair.sources || []).includes(path))) throw new Error(`${pair.id}: source dependency removed`);
    const before=state(beforePair, base);
    const aqaChanged=before.aqa!==now.aqa, ocrChanged=before.ocr!==now.ocr;
    if (aqaChanged === ocrChanged) continue;
    const exception=current.exceptions.find(e => e.id===pair.id && e.aqa===now.aqa && e.ocr===now.ocr && typeof e.reason==='string' && e.reason.trim().length>=12 && !original.exceptions.some(old => JSON.stringify(old)===JSON.stringify(e)));
    if (!exception) throw new Error(`${pair.id}: one twin changed. Update the other or add a new not-needed exception with reason and current hashes: ${JSON.stringify({id:pair.id,...now,reason:'explain why the other change is not needed'})}`);
  }
  for (const pair of original.pairs) if (!ids.has(pair.id)) throw new Error(`${pair.id}: established twin removed`);
  console.log(`Twin check passed for ${current.pairs.length} pairs.`);
} catch (error) {console.error(error.message); process.exit(1);}
