// Lists the checks that passed only on a second attempt (see scripts/run-check.mjs), so the ones
// that keep needing it can be found and fixed properly.
//
// Usage: node scripts/list-second-attempts.mjs [--runs 40] [--workflow browser-smoke.yml] [--branch main]
// Needs the GitHub CLI (gh), signed in. Reads only; it changes nothing.
import { spawnSync } from "node:child_process";

const option = (name, fallback) => { const at = process.argv.indexOf("--" + name); return at > 0 ? process.argv[at + 1] : fallback; };
const repo = option("repo", process.env.GITHUB_REPOSITORY || "mnarajos/Narajos-site");
const workflow = option("workflow", "browser-smoke.yml");
const wanted = Math.max(1, Number(option("runs", "40")));
const branch = option("branch", "");
const TITLE = "Passed only on a second attempt"; // keep in step with scripts/run-check.mjs

function api(path) {
  const result = spawnSync("gh", ["api", path], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  if (result.status !== 0) throw new Error(`gh api ${path} failed: ${(result.stderr || "").trim().slice(0, 300)}`);
  return JSON.parse(result.stdout);
}

const runs = [];
for (let page = 1; runs.length < wanted && page <= 10; page++) {
  const batch = api(`repos/${repo}/actions/workflows/${workflow}/runs?per_page=100&page=${page}&status=completed${branch ? "&branch=" + encodeURIComponent(branch) : ""}`).workflow_runs;
  if (!batch.length) break;
  runs.push(...batch);
}
runs.length = Math.min(runs.length, wanted);

const tally = new Map();
let runsWithOne = 0;
for (const run of runs) {
  // One call lists the run's jobs with how many annotations each has; only those are opened.
  const jobs = api(`repos/${repo}/check-suites/${run.check_suite_id}/check-runs?per_page=100&filter=all`).check_runs;
  let found = false;
  for (const job of jobs) {
    if (!job.output || !job.output.annotations_count) continue;
    let annotations;
    try { annotations = api(`repos/${repo}/check-runs/${job.id}/annotations?per_page=100`); } catch { continue; }
    for (const note of annotations) {
      if (note.title !== TITLE) continue;
      const script = (note.message.match(/^(\S+) failed once/) || [, "unknown"])[1];
      const error = (note.message.match(/First error: (.*)$/s) || [, ""])[1].slice(0, 140);
      const entry = tally.get(script) || { count: 0, jobs: new Set(), errors: new Map(), last: "" };
      entry.count++; entry.jobs.add(job.name); entry.errors.set(error, (entry.errors.get(error) || 0) + 1);
      if (run.created_at > entry.last) entry.last = run.created_at;
      tally.set(script, entry); found = true;
    }
  }
  if (found) runsWithOne++;
}

const oldest = runs.length ? runs[runs.length - 1].created_at.slice(0, 16).replace("T", " ") : "none";
console.log(`${runs.length} completed runs of ${workflow}${branch ? " on " + branch : ""} since ${oldest} UTC. ${runsWithOne} needed a second attempt somewhere.`);
if (!tally.size) console.log("No check passed only on a second attempt.");
for (const [script, entry] of [...tally].sort((a, b) => b[1].count - a[1].count)) {
  console.log(`\n${entry.count} × ${script}  (job: ${[...entry.jobs].join(", ")}; last ${entry.last.slice(0, 16).replace("T", " ")} UTC)`);
  for (const [error, times] of [...entry.errors].sort((a, b) => b[1] - a[1]).slice(0, 3)) console.log(`    ${times} × ${error}`);
}
