// Runs a check and, on CI, runs it once more if it fails, recording the first failure.
//
// Why (owner decision, 22 December 2026): a few browser checks fail now and then on unchanged code,
// each rarely, and a whole job had to be re-run by hand each time. A real fault still fails twice and
// fails the job. A check that passes only on its second attempt is not hidden: it raises a warning on
// the run, naming the check and its first error, and `node scripts/list-second-attempts.mjs` tallies
// those warnings so the checks that need a proper fix can be found.
//
// Two ways to use it:
//   node scripts/run-check.mjs scripts/check-name.mjs [arguments]   one check script
//   node scripts/run-check.mjs --step FILE                          a workflow step's own commands
// The browser jobs in .github/workflows/browser-smoke.yml use the second form as their default shell
// (`shell: node scripts/run-check.mjs --step {0}`), so every `run:` step in those jobs is covered and a
// new step needs nothing extra. FILE is run with `sh -e`, as the jobs' default shell does.
//
// Away from CI (no CI variable) there is one attempt, so a failure shows at once.
// CHECK_SECOND_ATTEMPT=0 turns the second attempt off; =1 turns it on away from CI.
// A first attempt longer than CHECK_SECOND_ATTEMPT_LIMIT_MS (default 8 minutes) is not repeated,
// so a job cannot be pushed past its time limit by repeating a long check.
import { spawn } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";

const given = process.argv.slice(2);
const stepMode = given[0] === "--step";
const [target, ...args] = stepMode ? given.slice(1) : given;
if (!target) {
  console.error("Usage: node scripts/run-check.mjs scripts/check-name.mjs [arguments]\n   or: node scripts/run-check.mjs --step FILE");
  process.exit(2);
}
// What to call this in the record: the script itself, or the check scripts a step's commands name.
let script = target;
if (stepMode) {
  let text = "";
  try { text = readFileSync(target, "utf8"); } catch { /* Reported when the step is run. */ }
  const named = [...new Set(text.match(/scripts\/[A-Za-z0-9._-]+\.(?:mjs|js|sh)/g) || [])].filter(name => name !== "scripts/run-check.mjs");
  script = named.length ? named.join(" ") : "workflow step";
}
const command = stepMode ? ["sh", ["-e", target, ...args]] : [process.execPath, [target, ...args]];

const setting = process.env.CHECK_SECOND_ATTEMPT;
const allowed = setting === "0" ? false : setting === "1" ? true : Boolean(process.env.CI);
const limitMs = Number(process.env.CHECK_SECOND_ATTEMPT_LIMIT_MS || 8 * 60 * 1000);
const TAIL_CHARS = 20000;

function attempt() {
  const started = Date.now();
  return new Promise(resolve => {
    let tail = "";
    const child = spawn(command[0], command[1], { stdio: ["inherit", "pipe", "pipe"] });
    const pass = (stream, out) => stream.on("data", chunk => {
      out.write(chunk);
      tail = (tail + chunk.toString()).slice(-TAIL_CHARS);
    });
    pass(child.stdout, process.stdout);
    pass(child.stderr, process.stderr);
    child.on("error", error => resolve({ code: 1, ms: Date.now() - started, tail: String(error) }));
    child.on("close", (code, signal) => resolve({ code: code ?? 1, signal, ms: Date.now() - started, tail }));
  });
}

// The first line that names the error, without the terminal colour codes.
function firstError(tail) {
  const lines = tail.replace(/\u001b\[[0-9;]*m/g, "").split("\n").map(line => line.trim()).filter(Boolean);
  const named = lines.find(line => /^(?:[A-Za-z]*Error\b|[a-zA-Z.]+: Timeout \d+ms exceeded)/.test(line));
  return (named || lines[lines.length - 1] || "no output").slice(0, 300);
}

// GitHub reads these characters in a workflow command, so they are escaped.
const escapeData = text => text.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
const escapeProperty = text => escapeData(text).replace(/:/g, "%3A").replace(/,/g, "%2C");

function record(kind, title, message) {
  if (process.env.GITHUB_ACTIONS) console.log(`::${kind} title=${escapeProperty(title)}::${escapeData(message)}`);
  if (process.env.GITHUB_STEP_SUMMARY) {
    try { appendFileSync(process.env.GITHUB_STEP_SUMMARY, `- **${title}:** \`${script}\`: ${message.replace(/`/g, "'")}\n`); } catch { /* The summary is a convenience only. */ }
  }
}

const first = await attempt();
if (first.code === 0) process.exit(0);

const error = firstError(first.tail);
if (!allowed) process.exit(first.code);
if (first.ms > limitMs) {
  console.log(`\nNot repeated: the first attempt of ${script} took ${Math.round(first.ms / 1000)} s, over the ${Math.round(limitMs / 1000)} s limit for a second attempt.`);
  process.exit(first.code);
}

console.log(`\n===== ${script} failed after ${Math.round(first.ms / 1000)} s (${error}). Running it once more. =====\n`);
const second = await attempt();
if (second.code === 0) {
  // Keep this title in step with scripts/list-second-attempts.mjs.
  record("warning", "Passed only on a second attempt", `${script} failed once and then passed. First error: ${error}`);
  process.exit(0);
}
record("error", "Failed twice", `${script} failed on both attempts. First error: ${error}. Second error: ${firstError(second.tail)}`);
process.exit(second.code);
