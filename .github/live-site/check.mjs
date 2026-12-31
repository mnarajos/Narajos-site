// After a merge to main: wait until narajos.com serves the merged files. If it still serves the old ones after
// 40 minutes, publishing has stopped, so open one GitHub issue that mentions the owner, and fail this check.
// When a later merge does arrive, the issue is closed again.
// Why: on 23 December 2026 the link between GitHub and Cloudflare vanished and merges silently stopped going live.
// Why 40 minutes: publishing takes about a minute, and the slowest of 1,156 merges since 23 November took 34, apart
// from the three caught by that stoppage.
//
// It only says "stopped" when the site is seen serving an EARLIER version of a merged file (or does not have a new file
// at all). A site that cannot be read, or a page Cloudflare has added something to, is reported as not checked.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";

const SITE = (process.env.LIVE_SITE || "https://narajos.com").replace(/\/$/, "");
const WAIT = Number(process.env.LIVE_WAIT_SECONDS || 40 * 60) * 1000, EVERY = Number(process.env.LIVE_EVERY_SECONDS || 30) * 1000;
const API = process.env.GITHUB_API_URL || "https://api.github.com", REPO = process.env.GITHUB_REPOSITORY, TOKEN = process.env.GITHUB_TOKEN;
const TITLE = "narajos.com is not publishing merges", MISSING = "0".repeat(40);
const git = (...args) => execFileSync("git", ["--literal-pathspecs", ...args], { maxBuffer: 1 << 28 }).toString();
const pause = ms => new Promise(done => setTimeout(done, ms));

// Up to five files from the latest merge that added or changed something on the site, pages last.
function changedFiles() {
  const from = git("merge-base", "HEAD", "origin/main").trim(); // on main this is the merge itself
  for (const commit of git("log", "--first-parent", "-m", "-30", "--format=%H", from, "--", "public").split("\n").filter(Boolean)) {
    const files = git("diff-tree", "--root", "--no-commit-id", "-r", "-m", "--first-parent", "--no-renames", "--name-only", "--diff-filter=AM", "-z", commit, "--", "public").split("\0")
      .filter(file => file && !/\/(_[^/]*|\.[^/]*|404\.html)$/.test(file)); // instructions to Cloudflare, and the page for a missing address
    if (files.length) return { commit, files: files.sort((a, b) => /\.html$/.test(a) - /\.html$/.test(b)).slice(0, 5) };
  }
  return null;
}
// Which versions of a file mean "this merge, or a newer one, is live", and which mean "the site is still behind".
function versions(file, commit) {
  const good = new Set, past = new Set;
  let when = "newer"; // the newest change is listed first
  for (const line of git("log", "--first-parent", "-m", "--format=%H", "--raw", "--no-abbrev", "--no-renames", "origin/main", "--", file).split("\n")) {
    if (/^[0-9a-f]{40}$/.test(line)) when = line === commit ? "this" : when === "newer" ? "newer" : "older";
    if (line[0] !== ":") continue;
    const [before, after] = line.split(" ").slice(2, 4);
    if (when !== "older") good.add(after);
    if (when !== "newer") past.add(before);
  }
  return when === "newer" ? { good: new Set, past: new Set } : { good, past };
}
function catchUp() { // a newer merge may have landed meanwhile
  try { git("fetch", "-q", "origin", "+refs/heads/main:refs/remotes/origin/main"); } catch { console.log("Could not read main from GitHub this time."); }
}
async function served(file) { // the version the site has, named the way git names it
  try {
    const answer = await fetch(SITE + "/" + file.replace(/^public\//, "").split("/").map(encodeURIComponent).join("/").replace(/index\.html$/, "") + "?live-check=" + Date.now(), { signal: AbortSignal.timeout(20000) });
    const body = Buffer.from(await answer.arrayBuffer());
    if (answer.status === 404) return MISSING;
    return answer.ok ? createHash("sha1").update("blob " + body.length + "\0").update(body).digest("hex") : "";
  } catch { return ""; }
}
async function state({ commit, files }) {
  catchUp();
  let live = false, old = false;
  for (const file of files) {
    const id = await served(file), { good, past } = versions(file, commit);
    if (good.has(id)) live = true; else if (past.has(id)) old = true;
  }
  return old ? "old" : live ? "live" : "unknown";
}
async function github(method, path, body) {
  const answer = await fetch(API + "/repos/" + REPO + path, { method, headers: { authorization: "Bearer " + TOKEN, accept: "application/vnd.github+json", "content-type": "application/json" }, body: body && JSON.stringify(body) });
  if (!answer.ok) throw new Error("GitHub answered " + answer.status + " to " + method + " " + path);
  return answer.json();
}
async function openIssue() {
  for (let page = 1; page <= 5; page++) {
    const list = await github("GET", "/issues?state=open&per_page=100&page=" + page), found = list.find(issue => !issue.pull_request && issue.title === TITLE);
    if (found || list.length < 100) return found;
  }
}

catchUp();
const target = changedFiles();
if (!target) { console.log("No recent change to the site to look for."); process.exit(0); }
const about = target.commit.slice(0, 8) + " (" + target.files.join(", ") + ")", end = Date.now() + WAIT;
let now = await state(target), extra = 5;
while (now !== "live" && (Date.now() < end || (now === "unknown" && extra-- > 0))) { await pause(EVERY); now = await state(target); }

if (now === "live") {
  console.log("Live on " + SITE + ": " + about);
  const issue = TOKEN && REPO ? await openIssue() : null;
  if (issue) {
    await github("POST", "/issues/" + issue.number + "/comments", { body: "Publishing works again: " + target.commit.slice(0, 8) + " is on the site." });
    await github("PATCH", "/issues/" + issue.number, { state: "closed" });
    console.log("Closed issue #" + issue.number);
  }
} else if (now === "unknown") {
  console.log("::warning title=Live site not checked::" + SITE + " could not be compared, so this check cannot say whether " + target.commit.slice(0, 8) + " is live.");
} else {
  const minutes = Math.round(WAIT / 60000);
  console.log("::error title=" + TITLE + "::" + about + " was not on " + SITE + " after " + minutes + " minutes.");
  if (TOKEN && REPO && !(await openIssue())) {
    const issue = await github("POST", "/issues", { title: TITLE, body: [
      "@" + REPO.split("/")[0] + " A change merged to main has not reached the site after " + minutes + " minutes. The site is still up, but it shows an older version, and anything merged since is probably waiting too.",
      "",
      "**What to do:** ask any Claude or Codex chat to look at this issue. You do not need to do anything else yet.",
      "",
      "**For the chat:** the change is " + about + ". Merging is still safe, but do not call a change live. Read the project note `claude/site-deployments-stopped-23-dec-2026.md`. Check that the Worker still has its build connection (repository `mnarajos/Narajos-site`, branch `main`, deploy command `npx wrangler deploy`, root folder `/`). Reconnecting needs the owner's agreement, and does not publish what was missed: start a build of main afterwards.",
      "",
      "This issue closes itself after the next merge that reaches the site." ].join("\n") });
    console.log("Opened issue #" + issue.number);
  }
  process.exitCode = 1;
}
