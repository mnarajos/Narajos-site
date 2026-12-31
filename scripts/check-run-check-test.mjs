// Tests scripts/run-check.mjs, for one script and for a workflow step: one attempt when a check passes, a second attempt and a recorded
// warning when it fails once, a failure when it fails twice, and no second attempt away from CI,
// when switched off, or when the first attempt was too long.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "run-check-test-"));
const counter = join(dir, "count.txt");
const summary = join(dir, "summary.md");
const write = (name, body) => { const path = join(dir, name); writeFileSync(path, body); return path; };
const count = `import {readFileSync,writeFileSync,existsSync} from "node:fs";const f=${JSON.stringify(counter)};const n=(existsSync(f)?Number(readFileSync(f,"utf8")):0)+1;writeFileSync(f,String(n));`;

const passes = write("passes.mjs", count + `console.log("fine", process.argv.slice(2).join(" "));`);
const failsOnce = write("fails-once.mjs", count + `if(n===1){console.error("AssertionError [ERR_ASSERTION]: first: 50%, a, b\\n    at somewhere");process.exit(1);}console.log("fine on attempt",n);`);
const failsTwice = write("fails-twice.mjs", count + `console.error("TimeoutError: attempt "+n+" timed out");process.exit(3);`);
const slowFail = write("slow-fail.mjs", count + `await new Promise(done=>setTimeout(done,400));console.error("Error: slow");process.exit(1);`);

function run(script, env = {}, args = []) {
  rmSync(counter, { force: true });
  rmSync(summary, { force: true });
  const clean = { ...process.env };
  for (const name of ["CI", "GITHUB_ACTIONS", "GITHUB_STEP_SUMMARY", "CHECK_SECOND_ATTEMPT", "CHECK_SECOND_ATTEMPT_LIMIT_MS"]) delete clean[name];
  const result = spawnSync(process.execPath, ["scripts/run-check.mjs", script, ...args], { encoding: "utf8", env: { ...clean, ...env } });
  return {
    code: result.status,
    out: result.stdout + result.stderr,
    attempts: existsSync(counter) ? Number(readFileSync(counter, "utf8")) : 0,
    summary: existsSync(summary) ? readFileSync(summary, "utf8") : ""
  };
}
const ci = { CI: "true", GITHUB_ACTIONS: "true", GITHUB_STEP_SUMMARY: summary };

try {
  let r = run(passes, ci, ["chromium"]);
  assert.equal(r.code, 0); assert.equal(r.attempts, 1, "a passing check runs once");
  assert.match(r.out, /fine chromium/, "arguments reach the check");
  assert.doesNotMatch(r.out, /::warning|::error/); assert.equal(r.summary, "");

  r = run(failsOnce, ci);
  assert.equal(r.code, 0, "a check that passes on its second attempt passes the step");
  assert.equal(r.attempts, 2);
  assert.match(r.out, /^::warning title=Passed only on a second attempt::.*fails-once\.mjs failed once and then passed\. First error: AssertionError \[ERR_ASSERTION\]: first: 50%25, a, b$/m,
    "the warning names the script and the first error, with % escaped");
  assert.match(r.summary, /Passed only on a second attempt/, "the run summary records it");

  r = run(failsTwice, ci);
  assert.equal(r.code, 3, "a check that fails twice fails with its own exit code");
  assert.equal(r.attempts, 2);
  assert.match(r.out, /^::error title=Failed twice::.*First error: TimeoutError: attempt 1 timed out\. Second error: TimeoutError: attempt 2 timed out$/m);

  r = run(failsOnce);
  assert.equal(r.code, 1, "away from CI a failure shows at once"); assert.equal(r.attempts, 1);

  r = run(failsOnce, { CHECK_SECOND_ATTEMPT: "1" });
  assert.equal(r.code, 0, "the second attempt can be switched on away from CI"); assert.equal(r.attempts, 2);
  assert.doesNotMatch(r.out, /^::warning/m, "no workflow command away from GitHub Actions");

  r = run(failsOnce, { ...ci, CHECK_SECOND_ATTEMPT: "0" });
  assert.equal(r.code, 1, "the second attempt can be switched off"); assert.equal(r.attempts, 1);

  r = run(slowFail, { ...ci, CHECK_SECOND_ATTEMPT_LIMIT_MS: "100" });
  assert.equal(r.code, 1, "a long first attempt is not repeated"); assert.equal(r.attempts, 1);
  assert.match(r.out, /Not repeated/);

  // A workflow step's own commands, as the browser jobs' default shell passes them.
  const node = JSON.stringify(process.execPath);
  const step = write("step.sh", `echo before\n${node} ${JSON.stringify(failsOnce)}\n${node} scripts/check-something-else.mjs --version >/dev/null 2>&1 || true\necho after\n`);
  r = run("--step", ci, [step]);
  assert.equal(r.code, 0, "a step whose check passes on the second attempt passes"); assert.equal(r.attempts, 2);
  assert.match(r.out, /^::warning title=Passed only on a second attempt::scripts\/check-something-else\.mjs failed once and then passed\./m,
    "a step is recorded under the check scripts its commands name");
  assert.match(r.out, /before[\s\S]*before[\s\S]*after/, "the whole step is run again, and runs to its end");
  const failingStep = write("failing-step.sh", `${node} ${JSON.stringify(failsTwice)}\necho unreachable\n`);
  r = run("--step", ci, [failingStep]);
  assert.equal(r.code, 3, "a step stops at its first failing command, as sh -e does, and fails after two attempts");
  assert.doesNotMatch(r.out, /unreachable/);

  r = spawnSync(process.execPath, ["scripts/run-check.mjs"], { encoding: "utf8" });
  assert.equal(r.status, 2, "a missing script name is a usage error");

  console.log("run-check: one attempt on success, a recorded second attempt on one failure, failure on two, and the off switches all behave.");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
