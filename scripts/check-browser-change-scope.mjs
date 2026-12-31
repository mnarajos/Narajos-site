import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync,readFileSync,symlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {classifyChanges,parseChanges,mergeDiffRange,coveredByBrowserTests} from './browser-change-scope.mjs';
import {validateBrowserResults,validateGateResults,chromiumJobs} from './browser-job-results.mjs';

const root=mkdtempSync(join(tmpdir(),'narajos-ci-scope-'));
const put=(path,content)=>{const absolute=join(root,path);mkdirSync(join(absolute,'..'),{recursive:true});writeFileSync(absolute,content);};
const image='public/assets/own-photos/bank/own-999.webp';
const diagram='public/assets/diagram-bank/new-diagram.svg';
const webp=Buffer.alloc(32);webp.write('RIFF');webp.write('WEBP',8);
const doc={status:'M',path:'docs/own-photo-bank.md'};
let assertions=0;
const scope=(changes,expected)=>{assert.equal(classifyChanges(changes,root).scope,expected);assertions++;};
try{
  mkdirSync(join(root,'public'),{recursive:true});put(image,webp);put(diagram,'<svg xmlns="http://www.w3.org/2000/svg"><title>Unplaced figure</title><path d="M0 0L1 1"/></svg>');
  scope([doc],'docs');scope([{status:'D',path:'docs/old.md'}],'docs');scope([{status:'A',path:'README.md'}],'docs');scope([{status:'A',path:'docs/review.png'}],'docs');
  scope([{status:'M',path:'docs/resource-data/videos.json'}],'full');
  scope([{status:'M',path:'public/readme.md'}],'full');
  scope([{status:'M',path:'.github/workflows/browser-smoke.yml'}],'full');
  scope([{status:'A',path:'scripts/actions/browser-test-environment/action.yml'}],'full');
  scope([{status:'A',path:'unfamiliar-config.yml'}],'full');scope([],'full');
  scope([{status:'A',path:image},doc],'unused-bank');scope([{status:'A',path:diagram},doc],'unused-bank');
  scope([{status:'M',path:image},doc],'full');scope([{status:'D',path:image},doc],'full');
  scope([{status:'R100',oldPath:image,path:'public/assets/own-photos/bank/own-998.webp'}],'full');
  scope([{status:'A',path:image},{status:'M',path:'public/gcse/index.html'}],'full');
  scope([{status:'A',path:'public/assets/own-photos/bank/missing.webp'}],'full');
  put('public/index.html','<img src="/assets/own-photos/bank/own-999.webp">');scope([{status:'A',path:image}],'full');
  put('public/index.html','<img src="/assets/own-photos/bank/own-998.webp">');scope([{status:'A',path:image}],'full');
  put('public/index.html','<script>const prefix="/assets/own-photos/bank/";</script>');scope([{status:'A',path:image}],'full');
  put('public/index.html','<script>const dir="own-photos/bank";</script>');scope([{status:'A',path:image}],'full');
  put('public/index.html','<img src="/assets/diagram-bank/new-diagram.svg">');scope([{status:'A',path:diagram}],'full');
  put('public/index.html','<script>const dirs=["own-photos","bank"]; dirs.join("/");</script>');scope([{status:'A',path:image}],'full');
  put('public/index.html','<ul class="bank" aria-label="Word bank"></ul>');scope([{status:'A',path:image}],'unused-bank');
  put('public/index.html','<h1>Unrelated page</h1>');
  put('public/data.csv','picture,own-999.webp');scope([{status:'A',path:image}],'full');rmSync(join(root,'public/data.csv'));
  for(const svg of ['not XML','<svg><script>alert(1)</script></svg>','<svg onload="run()"/>','<svg><set attributeName="onload" to="run()"/></svg>','<svg><image href="https://example.org/x.png"/></svg>']){
    put(diagram,svg);scope([{status:'A',path:diagram}],'full');
  }
  put(image,'not a webp');scope([{status:'A',path:image}],'full');put(image,webp);
  symlinkSync(join(root,'public/index.html'),join(root,'public/shortcut'));scope([{status:'A',path:image}],'full');

  assert.deepEqual(parseChanges('A\0docs/new\nnotes.md\0M\0public/app.js\0'),[{status:'A',path:'docs/new\nnotes.md'},{status:'M',path:'public/app.js'}]);
  assert.deepEqual(parseChanges('R100\0old.svg\0new.svg\0'),[{status:'R100',oldPath:'old.svg',path:'new.svg'}]);
  assert.throws(()=>parseChanges('R100\0old.svg\0'));assert.throws(()=>parseChanges('unknown\0file\0'));
  const base='a'.repeat(40),head='b'.repeat(40),merge='c'.repeat(40),pr={base:{sha:base},head:{sha:head}};
  assert.deepEqual(mergeDiffRange(pr,merge,[base,head]),[base,merge]);
  assert.equal(mergeDiffRange(pr,head,[base]),null);
  assert.equal(mergeDiffRange(pr,merge,[head,base]),null);
  assert.equal(mergeDiffRange(pr,merge,['d'.repeat(40),head]),null);
  assert.equal(mergeDiffRange(pr,merge,[base,'d'.repeat(40)]),null);
  assert.equal(mergeDiffRange({},merge,[base,head]),null);

  // Exercise Actions' real shallow-merge layout. Upstream code changes must not
  // be mistaken for this PR's docs change, nor require full repository history.
  const history=join(root,'history'),shallow=join(root,'shallow');mkdirSync(history);
  const git=(...args)=>execFileSync('git',['-c','core.hooksPath=/dev/null','-c','commit.gpgsign=false',...args],{cwd:history,encoding:'utf8',stdio:['ignore','pipe','pipe'],timeout:5000}).trim();
  git('init','-q','-b','main');git('config','user.name','CI fixture');git('config','user.email','ci@example.invalid');
  mkdirSync(join(history,'public'));writeFileSync(join(history,'public/index.html'),'<h1>Baseline</h1>');git('add','.');git('commit','-qm','Baseline');
  git('checkout','-qb','docs-change');mkdirSync(join(history,'docs'));writeFileSync(join(history,'docs/new.md'),'Documentation');git('add','.');git('commit','-qm','Docs change');const fixtureHead=git('rev-parse','HEAD');
  git('checkout','-q','main');writeFileSync(join(history,'public/upstream.js'),'// Another chat\n');git('add','.');git('commit','-qm','Concurrent upstream change');const fixtureBase=git('rev-parse','HEAD');
  git('merge','--no-ff','-qm','Synthetic PR merge','docs-change');
  git('clone','-q','--depth','2',pathToFileURL(history).href,shallow);
  const eventPath=join(root,'event.json'),outputPath=join(root,'outputs');
  const fixtureEvent={pull_request:{base:{sha:fixtureBase},head:{sha:fixtureHead}}};writeFileSync(eventPath,JSON.stringify(fixtureEvent));
  const cli=()=>JSON.parse(execFileSync(process.execPath,[fileURLToPath(new URL('./browser-change-scope.mjs',import.meta.url))],{cwd:shallow,encoding:'utf8',timeout:5000,env:{...process.env,GITHUB_EVENT_PATH:eventPath,GITHUB_OUTPUT:outputPath,GITHUB_STEP_SUMMARY:join(root,'summary')}}));
  assert.equal(cli().scope,'docs');assert.match(readFileSync(outputPath,'utf8'),/browser_required=false/);
  fixtureEvent.pull_request.base.sha='d'.repeat(40);writeFileSync(eventPath,JSON.stringify(fixtureEvent));assert.equal(cli().browserRequired,true);

  // A pull request that touches nothing under public/ or scripts/ is skipped, as the workflow's old path filter did.
  const covered=paths=>coveredByBrowserTests(paths.map(path=>({status:'M',path})));
  assert.equal(covered(['sim-src/model.js','unfamiliar-config.yml','.github/workflows/site-checks.yml']),false);
  assert.equal(covered(['docs/notes.md','public/gcse/index.html']),true);
  assert.equal(covered(['scripts/check-browser.mjs']),true);
  assert.equal(covered(['.github/workflows/browser-smoke.yml']),true);
  assert.equal(covered(['publicity/readme.txt','scriptsx/a.mjs']),false,'only the public/ and scripts/ directories themselves count');
  assert.equal(coveredByBrowserTests([{status:'R100',oldPath:'public/a.svg',path:'archive/a.svg'}]),true,'a file moved out of public/ is still covered');
  assert.equal(coveredByBrowserTests([]),false);
  const baseBefore=git('rev-parse','HEAD');
  git('checkout','-qb','config-change');writeFileSync(join(history,'unfamiliar-config.yml'),'setting: 1\n');git('add','.');git('commit','-qm','Config change');const configHead=git('rev-parse','HEAD');
  git('checkout','-q','main');git('merge','--no-ff','-qm','Synthetic PR merge 2','config-change');
  const shallow2=join(root,'shallow2');git('clone','-q','--depth','2',pathToFileURL(history).href,shallow2);
  writeFileSync(eventPath,JSON.stringify({pull_request:{base:{sha:baseBefore},head:{sha:configHead}}}));
  const cli2=JSON.parse(execFileSync(process.execPath,[fileURLToPath(new URL('./browser-change-scope.mjs',import.meta.url))],{cwd:shallow2,encoding:'utf8',timeout:5000,env:{...process.env,GITHUB_EVENT_PATH:eventPath,GITHUB_OUTPUT:outputPath,GITHUB_STEP_SUMMARY:join(root,'summary')}}));
  assert.equal(cli2.scope,'not-covered');assert.equal(cli2.browserRequired,false);
  const results=(required,status)=>({scope:{result:'success',outputs:{browser_required:String(required),scope:required?'full':'unused-bank'}},...Object.fromEntries(chromiumJobs.map(name=>[name,{result:status}]))});
  assert.match(validateBrowserResults(results(true,'success')),/passed/);
  assert.match(validateBrowserResults(results(false,'skipped')),/intentionally skipped/);
  for(const state of ['failure','cancelled','skipped',undefined]){
    const needs=results(true,'success');needs['chromium-checks-1']={result:state};assert.throws(()=>validateBrowserResults(needs));
  }
  for(const state of ['failure','cancelled','success',undefined]){
    const needs=results(false,'skipped');needs['chromium-checks-1']={result:state};assert.throws(()=>validateBrowserResults(needs));
  }
  for(const state of ['failure','cancelled','skipped',undefined]){
    const needs=results(false,'skipped');needs.scope.result=state;assert.throws(()=>validateBrowserResults(needs));
  }
  const unapproved=results(false,'skipped');unapproved.scope.outputs.scope='unknown';assert.throws(()=>validateBrowserResults(unapproved));
  const missing=results(false,'skipped');delete missing.scope.outputs.browser_required;assert.throws(()=>validateBrowserResults(missing));

  // The gate job: every job passed, or an approved skip.
  const others=['human-biology-skin','course-skins','additional-browser-smoke','visual-audit'];
  const all=(required,scopeName,event='pull_request')=>({
    scope:{result:'success',outputs:{browser_required:String(required),scope:scopeName}},
    ...Object.fromEntries([...chromiumJobs,...others].map(name=>[name,{result:required?'success':'skipped'}])),
    'chromium-smoke':{result:'success'},
    'performance-sample':{result:required&&event==='pull_request'?'success':'skipped'}});
  assert.match(validateGateResults(all(true,'full'),'pull_request'),/Every browser job passed/);
  assert.match(validateGateResults(all(true,'full','push'),'push'),/Every browser job passed/,'the performance sample only runs on pull requests');
  for(const skip of ['docs','unused-bank','not-covered'])assert.match(validateGateResults(all(false,skip),'pull_request'),/Approved skip/);
  for(const job of [...chromiumJobs,...others,'chromium-smoke','performance-sample'])for(const state of ['failure','cancelled',undefined]){
    const needs=all(true,'full');needs[job]={result:state};assert.throws(()=>validateGateResults(needs,'pull_request'),`${job} ${state} must fail the gate`);
  }
  for(const job of [...others,'performance-sample']){
    const needs=all(true,'full');needs[job]={result:'skipped'};assert.throws(()=>validateGateResults(needs,'pull_request'),`${job} may not be skipped when browser checks are required`);
    const quiet=all(false,'docs');quiet[job]={result:'success'};assert.throws(()=>validateGateResults(quiet,'pull_request'));
  }
  {const needs=all(true,'full','push');needs['performance-sample']={result:'skipped'};assert.throws(()=>validateGateResults(needs,'pull_request'),'on a pull request the performance sample must run');}
  {const needs=all(false,'docs');needs.scope.outputs.scope='unknown';assert.throws(()=>validateGateResults(needs,'pull_request'));}
  {const needs=all(false,'docs');needs.scope.result='failure';assert.throws(()=>validateGateResults(needs,'pull_request'));}

  // Ensure a future browser job cannot accidentally omit the shared scope or environment.
  const workflow=readFileSync('.github/workflows/browser-smoke.yml','utf8').split('jobs:\n')[1];
  const jobs=[...workflow.matchAll(/^  ([a-z][a-z0-9-]+):\n/gm)];
  for(let i=0;i<jobs.length;i++){
    const name=jobs[i][1],block=workflow.slice(jobs[i].index,jobs[i+1]?.index);
    if(name==='gate'){
      // The required check: it must always run, carry the required name and wait for every other job.
      assert.match(block,/    name: Browser checks gate\n/);assert.match(block,/    if: \$\{\{ always\(\) \}\}\n/);
      const needed=(block.match(/    needs: \[([^\]]+)\]/)||[,''])[1].split(',').map(item=>item.trim());
      const everyOther=jobs.map(job=>job[1]).filter(other=>other!=='gate');
      assert.deepEqual([...needed].sort(),[...everyOther].sort(),'the gate must need every other job in the workflow');
      assert.match(block,/run: node scripts\/browser-job-results\.mjs --all\n/);
      continue;
    }
    if(['scope','chromium-smoke'].includes(name))continue;
    assert.match(block,/needs: scope/);assert.match(block,/needs.scope.outputs.browser_required == 'true'/);
    assert.match(block,/options: --ipc=host --user 1001:1001/);
    assert.match(block,/image: mcr\.microsoft\.com\/playwright:v1\.57\.0-noble@sha256:/);
    assert.match(block,/uses: \.\/scripts\/actions\/browser-test-environment/);
    assert(!block.includes('playwright install --with-deps'));
    // Every browser job repeats a failed step once and records it (scripts/run-check.mjs).
    assert.match(block,/    defaults:\n      run:\n        shell: node scripts\/run-check\.mjs --step \{0\}\n/,`${name}: browser jobs use the second-attempt shell`);
    assert(!/^\s+shell: (?!node scripts\/run-check\.mjs --step \{0\})/m.test(block),`${name}: no step may set its own shell`);
  }
  assert(jobs.some(job=>job[1]==='gate'),'the workflow must contain the gate job');
  const triggers=readFileSync('.github/workflows/browser-smoke.yml','utf8').split('jobs:\n')[0];
  assert.match(triggers,/\n  pull_request:\n  workflow_dispatch:\n/,'the workflow must start on every pull request, or the required gate would never report on some');
  // Runs on main take turns: pushes share one group, a started run is never cancelled, and a waiting run gives way to a newer one.
  const turns=(triggers.match(/\nconcurrency:\n((?:  .*\n)+)/)||[,''])[1];
  assert(turns.includes("  group: ${{ github.workflow }}-${{ github.event.pull_request.number || (github.event_name == 'push' && github.ref) || github.sha }}\n"),'pull requests are grouped by number and pushes by branch, so runs on main take turns');
  assert(turns.includes("  cancel-in-progress: ${{ github.event_name == 'pull_request' }}\n"),'only a pull request run may be cancelled once it has started');
  assert(!/^\s*queue:/m.test(turns),'no queue setting: a run on main that is waiting must give way to a newer one');
  // A run on main must stay the full suite, or a replaced run could lose coverage.
  assert.match(readFileSync('scripts/browser-change-scope.mjs','utf8'),/let result=\{browserRequired:true,scope:'full',reason:'Main\/manual runs retain full coverage\.'\};\n  if\(event\.pull_request\)\{/,'runs on main must keep the full suite');
  console.log(`Browser scope passed ${assertions} change cases, shallow merge integration, NUL/rename parsing, failure/skip gates and browser environment wiring.`);
}finally{rmSync(root,{recursive:true,force:true});}
