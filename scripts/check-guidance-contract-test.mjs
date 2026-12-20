import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validateGuidanceBody,knownRuleIds} from './check-guidance-contract.mjs';
const body=`## Standards applied
DOC-01 — Compared current main and preserved the authorised scope.
NAV-01 — Kept Foundation on the Learn and return URLs.
## Verification
QA-01 — Tier-return browser check passed at 320 and 1280 pixels, including filtering.
## Exceptions and limits
No physical-phone test; viewport emulation only.`;
assert.deepEqual(validateGuidanceBody(body),[]);
assert.deepEqual(validateGuidanceBody(body.replace('NAV-01','VIS-01')),[]);
assert(validateGuidanceBody('').length>0);
assert(validateGuidanceBody('<!-- '+body+' -->').length>0,'hidden declarations must not pass');
assert(validateGuidanceBody(body.replace('NAV-01','FAKE-99')).some(x=>x.includes('Unknown rule ID')));
assert(validateGuidanceBody(body.replace('QA-01','')).some(x=>x.includes('must include QA-01')));
assert(validateGuidanceBody('## Standards applied\nDOC-01\n## Verification\nQA-01\n## Exceptions and limits\nNone').some(x=>x.includes('concrete explanation')));
assert(validateGuidanceBody(fs.readFileSync('.github/pull_request_template.md','utf8')).length>0,'unfilled template must fail');
assert(knownRuleIds().has('EXT-01'));
console.log('Guidance gate regressions passed: substantive body, missing/hidden declarations, unknown IDs, bare checklist and unfilled template.');
