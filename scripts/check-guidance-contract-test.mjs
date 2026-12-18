import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {validateGuidanceBody,knownRuleIds,isSafeguardFile} from './check-guidance-contract.mjs';
const sha='a'.repeat(40),context={headSha:sha,changedFiles:['docs/example.md']};
const body=`## Scope
Change types: documentation
Courses: Shared repository guidance
Routes: Not applicable — documentation only.
## Standards applied
DOC-01 — Compared current main and preserved the authorised scope.
## Verification
QA-01 — Checked the actual changed documents and their targets.
Head reviewed: ${sha}
Current checks: Document-link and whitespace checks passed.
Earlier checks: None; no earlier result is claimed for this head.
Not run: Browser tests — no learner-facing change.
## Exceptions and limits
Scientific content and physical-device behaviour are unchanged.`;
const check=(text,ctx=context)=>validateGuidanceBody(text,knownRuleIds(),ctx);
assert.deepEqual(check(body),[],'a proportionate docs-only record should pass');
assert(check('').length>0);
assert(check('<!-- '+body+' -->').length>0,'hidden declarations must not pass');
assert(check('```markdown\n'+body+'\n```').length>0,'a quoted example must not count as evidence');
assert.deepEqual(check(body+'\n```markdown\n## Verification\nExample only\n```'),[],'quoted examples must not create duplicate sections');
assert(check(body.replace('DOC-01','FAKE-99')).some(x=>x.includes('Unknown rule ID')));
assert(check(body.replace('QA-01','')).some(x=>x.includes('must include QA-01')));
assert(check(body.replace('documentation','made-up')).some(x=>x.includes('Unknown change type')));
assert(check(body.replace(`Head reviewed: ${sha}`,`Head reviewed: ${'b'.repeat(40)}`)).some(x=>x.includes('stale')));
assert(check(body.replace(`Head reviewed: ${sha}`,'Head reviewed: abc123')).some(x=>x.includes('full current')));
assert(check(body.replace('Current checks: Document-link and whitespace checks passed.','')).some(x=>x.includes('Current checks')));
assert(check(body,{headSha:sha,changedFiles:['public/alevel/index.html']}).some(x=>x.includes('Learner-resource files changed')));
assert(check(body,{headSha:sha,changedFiles:['sim-src/example/model.js']}).some(x=>x.includes('Learner-resource files changed')));
assert(check(body+'\n## Verification\nQA-01 overwritten').some(x=>x.includes('Duplicate section')));
const nav=body.replace('documentation\n','navigation\n').replace('DOC-01 —','NAV-01 — Preserved Foundation context.\nDOC-01 —')+`
## Preservation
Journeys: Foundation topic → Learn → topic checked at 320 and 1280 CSS pixels.
State: Draft and checked-feedback return passed; no old progress migration required.`;
assert.deepEqual(check(nav,{headSha:sha,changedFiles:['public/gcse/index.html']}),[]);
assert(check(nav.replace('Journeys: Foundation topic → Learn → topic checked at 320 and 1280 CSS pixels.','')).some(x=>x.includes('Journeys')));
assert(check(nav.replace('navigation\n','shared-controls\n')).some(x=>x.includes('UI-01')));
const content=body.replace('documentation\n','content, assessment\n').replace('Courses:','Learning objective: Correct the existing signed water-potential calculation.\nReuse and gap: Preserve all items; fix the incorrect sign only.\nCourses:').replace('DOC-01 —','SCI-01 — Recalculated the result and checked the assumptions.\nLRN-01 — Retained existing objective and transfer task.\nASM-01 — Validated accepted signed equivalents and wrong-answer feedback.\nDOC-01 —')+`
## Completion claims
Navigation: Unchanged.
Learning content: One correction authored; course completion is not claimed.
Scientific review: Author checked calculation and source; no independent review.
Journey verification: Focused response test passed; broader suite not rerun.`;
assert.deepEqual(check(content,{headSha:sha,changedFiles:['public/alevel/example.js']}),[]);
assert(check(content.replace('Scientific review: Author checked calculation and source; no independent review.','')).some(x=>x.includes('Scientific review')));
assert(check(content.replace('Reuse and gap: Preserve all items; fix the incorrect sign only.','')).some(x=>x.includes('Reuse and gap')));
const external=body.replace('documentation\n','external-resource\n');
assert(check(external).some(x=>x.includes('EXT-01')));
assert(check(body.replace('documentation\n','visual\n')).some(x=>x.includes('VIS-01')));
assert(check(body.replace('documentation\n','layout\n')).some(x=>x.includes('UI-01')));
const protectedContext={headSha:sha,changedFiles:['.github/workflows/browser-smoke.yml','scripts/check-site.mjs']};
assert(check(body,protectedContext).some(x=>x.includes('Safeguard files changed')));
const safeguards=body+`
## Safeguard changes
Impact: stronger
Reason: Add a final-head record and conditional preservation evidence; remove no checks.
Authorisation: User explicitly commissioned these contract extensions.`;
assert.deepEqual(check(safeguards,protectedContext),[]);
assert(check(safeguards.replace('Authorisation: User explicitly commissioned these contract extensions.',''),protectedContext).some(x=>x.includes('Authorisation')));
assert(isSafeguardFile('docs/HUMAN_BIOLOGY_QUESTION_WRITING_STANDARD.md'));
assert(isSafeguardFile('AGENTS.md'));assert(isSafeguardFile('docs/course-skin-standard.md'));
assert(!isSafeguardFile('public/alevel/index.html'));
assert(check(fs.readFileSync('.github/pull_request_template.md','utf8')).length>0,'unfilled template must fail');
assert(knownRuleIds().has('EXT-01'));
// Exercise the exact CLI contract used by Actions, not only the parser.
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'guidance-contract-'));
try{
 const eventPath=path.join(temp,'event.json'),filesPath=path.join(temp,'files.json');
 const run=(withFiles=true)=>{const result=spawnSync(process.execPath,['scripts/check-guidance-contract.mjs',eventPath,...(withFiles?[filesPath]:[])],{encoding:'utf8',env:{...process.env,GUIDANCE_FILES_PATH:''}});if(result.error)throw result.error;return result;};
 fs.writeFileSync(eventPath,JSON.stringify({pull_request:{body:safeguards,head:{sha}}}));
 fs.writeFileSync(filesPath,JSON.stringify(protectedContext.changedFiles));
 assert.equal(run().status,0,'Actions-style event and changed files should pass');
 const missingFiles=run(false);assert.equal(missingFiles.status,1);assert.match(missingFiles.stderr,/changed-file JSON/);
 fs.writeFileSync(eventPath,JSON.stringify({pull_request:{body:safeguards,head:{sha:'b'.repeat(40)}}}));
 const stale=run();assert.equal(stale.status,1);assert.match(stale.stderr,/stale/);
 fs.writeFileSync(filesPath,JSON.stringify({filename:'not-an-array'}));
 const invalid=run();assert.equal(invalid.status,1);assert.match(invalid.stderr,/array of paths/);
}finally{fs.rmSync(temp,{recursive:true,force:true});}
console.log('Guidance regressions passed: scope/rules, stale heads, current/earlier evidence, preserved state, honest completion, safeguard changes and unfilled/hidden declarations.');
