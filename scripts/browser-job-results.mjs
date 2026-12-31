import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

export const chromiumJobs=['chromium-checks-1','chromium-checks-2','chromium-checks-3','chromium-checks-4','chromium-checks-5','chromium-interactions','alevel-hint-interactions','chromium-lesson-support'];
export const approvedSkips=['docs','unused-bank','not-covered'];
export function validateBrowserResults(needs){
  if(needs.scope?.result!=='success')throw Error('Browser scope determination did not succeed.');
  const required=needs.scope.outputs?.browser_required;
  if(!['true','false'].includes(required))throw Error('Missing browser scope result.');
  if(required==='false'&&!approvedSkips.includes(needs.scope.outputs?.scope))throw Error('Unapproved skip scope.');
  const expected=required==='true'?'success':'skipped';
  for(const job of chromiumJobs)if(needs[job]?.result!==expected)throw Error(`${job}: expected ${expected}, got ${needs[job]?.result||'missing'}`);
  return required==='true'?'All Chromium suites passed.':'Approved docs/unused-bank scope: browser suites were intentionally skipped.';
}

// The "Browser checks gate" job: the one check the main-branch rule requires. It needs every other
// job in the workflow, so it reports once they have all finished and no separate job has to wait.
// Every job must have passed, or have been skipped for a reason this file approves.
export function validateGateResults(needs,eventName){
  validateBrowserResults(needs);
  const required=needs.scope.outputs.browser_required==='true';
  for(const [job,value] of Object.entries(needs)){
    if(job==='scope'||chromiumJobs.includes(job))continue; // checked above
    let expected=required?'success':'skipped';
    if(job==='chromium-smoke')expected='success'; // it always runs and repeats the Chromium check
    else if(required&&job==='performance-sample'&&eventName!=='pull_request')expected='skipped'; // it compares a pull request with its base
    if(value?.result!==expected)throw Error(`${job}: expected ${expected}, got ${value?.result||'missing'}`);
  }
  return required?'Every browser job passed.':`Approved skip (${needs.scope.outputs.scope}): no browser job was needed.`;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const needs=JSON.parse(process.env.BROWSER_JOB_RESULTS);
  console.log(process.argv.includes('--all')?validateGateResults(needs,process.env.BROWSER_EVENT||''):validateBrowserResults(needs));
}
