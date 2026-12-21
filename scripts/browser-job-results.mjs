import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

export const chromiumJobs=['chromium-checks-1','chromium-checks-2','chromium-checks-3','chromium-checks-4','chromium-interactions','alevel-hint-interactions','chromium-lesson-support'];
export function validateBrowserResults(needs){
  if(needs.scope?.result!=='success')throw Error('Browser scope determination did not succeed.');
  const required=needs.scope.outputs?.browser_required;
  if(!['true','false'].includes(required))throw Error('Missing browser scope result.');
  if(required==='false'&&!['docs','unused-bank'].includes(needs.scope.outputs?.scope))throw Error('Unapproved skip scope.');
  const expected=required==='true'?'success':'skipped';
  for(const job of chromiumJobs)if(needs[job]?.result!==expected)throw Error(`${job}: expected ${expected}, got ${needs[job]?.result||'missing'}`);
  return required==='true'?'All Chromium suites passed.':'Approved docs/unused-bank scope: browser suites were intentionally skipped.';
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))console.log(validateBrowserResults(JSON.parse(process.env.BROWSER_JOB_RESULTS)));
