// Tests check.mjs against a stand-in site, a stand-in GitHub and a small repository of its own.
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./check.mjs", import.meta.url)), box = mkdtempSync(join(tmpdir(), "live-site-")), author = join(box, "author"), main = join(box, "main.git"), work = join(box, "work");
const git = (cwd, ...args) => execFileSync("git", ["-c", "user.name=test", "-c", "user.email=test@example.com", "-c", "init.defaultBranch=main", ...args], { cwd, stdio: "pipe" }).toString();
function merge(files, message) { // null removes a file
  for (const [name, text] of Object.entries(files)) { mkdirSync(dirname(join(author, name)), { recursive: true }); if (text === null) rmSync(join(author, name)); else writeFileSync(join(author, name), text); }
  git(author, "add", "-A"); git(author, "commit", "-q", "-m", message); git(author, "push", "-q", "origin", "main");
}
// What GitHub gives a workflow: the merge that started it, with only a little of the history.
function checkout() { rmSync(work, { recursive: true, force: true }); git(box, "clone", "-q", "--depth", "4", "file://" + main, "work"); }
git(box, "init", "-q", "--bare", "main.git"); git(box, "init", "-q", "author"); git(author, "remote", "add", "origin", main);
merge({ "public/index.html": "home", "public/assets/a.js": "one" }, "first");
merge({ "public/assets/a.js": "two" }, "second"); merge({ "docs/x.md": "x" }, "not on the site"); merge({ "public/old.txt": "old" }, "third");
merge({ "public/assets/a.js": "three", "public/gcse/index.html": "<p>gcse</p>", "public/_headers": "x" }, "the change to look for"); merge({ "docs/note.md": "x" }, "a later change that is not on the site");

let site = {}, issues = [], calls = [], status = 200;
const web = createServer((request, answer) => { const path = new URL(request.url, "http://x").pathname; if (status !== 200) { answer.writeHead(status); return answer.end("blocked"); } if (!(path in site)) { answer.writeHead(404); return answer.end("not here"); } answer.end(site[path]); });
const api = createServer(async (request, answer) => {
  let text = ""; for await (const part of request) text += part;
  const body = text ? JSON.parse(text) : null, path = new URL(request.url, "http://x").pathname; calls.push(request.method + " " + path);
  answer.setHeader("content-type", "application/json");
  if (request.method === "GET") return answer.end(JSON.stringify(issues.filter(issue => issue.state === "open")));
  if (request.method === "POST" && /\/issues$/.test(path)) { const issue = { number: 90 + issues.length, state: "open", ...body }; issues.push(issue); return answer.end(JSON.stringify(issue)); }
  if (request.method === "PATCH") Object.assign(issues.find(issue => path.endsWith("/" + issue.number)), body);
  answer.end("{}");
});
await Promise.all([web, api].map(server => new Promise(ready => server.listen(0, "127.0.0.1", ready))));
const at = server => "http://127.0.0.1:" + server.address().port;
const run = (wait = 1) => new Promise(done => {
  calls = [];
  const child = spawn(process.execPath, [script], { cwd: work, env: { ...process.env, LIVE_SITE: at(web), GITHUB_API_URL: at(api), GITHUB_REPOSITORY: "owner/site", GITHUB_TOKEN: "t", LIVE_WAIT_SECONDS: String(wait), LIVE_EVERY_SECONDS: "0.1" } });
  let out = ""; child.stdout.on("data", part => out += part); child.stderr.on("data", part => out += part);
  child.on("close", code => done({ code, out, wrote: calls.filter(call => !call.startsWith("GET")) }));
});
const live = { "/": "home", "/assets/a.js": "three", "/gcse/": "<p>gcse</p>", "/old.txt": "old" }, behind = { "/": "home", "/assets/a.js": "two", "/old.txt": "old" };
try {
  checkout();
  site = live; let r = await run();
  assert.equal(r.code, 0, r.out); assert.match(r.out, /^Live on .*\(public\/assets\/a\.js, public\/gcse\/index\.html\)/m, "looks at the last merge that changed the site, and not at _headers"); assert.deepEqual(r.wrote, [], "nothing is written when all is well");

  site = behind; setTimeout(() => { site = live; }, 700); r = await run(20);
  assert.equal(r.code, 0, "a change that takes a moment is fine: " + r.out); assert.deepEqual(r.wrote, []);

  site = { ...live, "/gcse/": "<p>gcse</p><script>added by Cloudflare</script>" }; r = await run();
  assert.equal(r.code, 0); assert.match(r.out, /^Live on/m, "an altered page does not hide that the rest is live");
  site = { ...live, "/assets/a.js": "neither old nor new", "/gcse/": "<p>altered</p>" }; r = await run();
  assert.equal(r.code, 0, "something unrecognised is not called stopped"); assert.match(r.out, /::warning/); assert.deepEqual(r.wrote, []);
  status = 403; site = live; r = await run();
  assert.equal(r.code, 0, "a site that cannot be read is not called stopped"); assert.match(r.out, /::warning/); assert.deepEqual(r.wrote, []); status = 200;

  site = { ...live }; delete site["/gcse/"]; r = await run();
  assert.equal(r.code, 1, "a new page that is missing counts as not published: " + r.out); assert.deepEqual(r.wrote, ["POST /repos/owner/site/issues"]);
  assert.equal(issues[0].title, "narajos.com is not publishing merges"); assert.match(issues[0].body, /^@owner .*\n\n\*\*What to do:\*\* .*You do not need to do anything else yet\./);
  site = behind; r = await run(); assert.equal(r.code, 1, "one merge behind"); assert.deepEqual(r.wrote, [], "one issue, never two");

  // A newer merge changes one file and removes the other while this check is still waiting; the site goes straight to the newer version.
  site = behind; setTimeout(() => { merge({ "public/assets/a.js": "four", "public/gcse/index.html": null }, "newer"); site = { "/": "home", "/assets/a.js": "four", "/old.txt": "old" }; }, 500); r = await run(20);
  assert.equal(r.code, 0, "a newer version is as good as this one: " + r.out);
  assert.deepEqual(r.wrote, ["POST /repos/owner/site/issues/90/comments", "PATCH /repos/owner/site/issues/90"], "the issue closes itself"); assert.equal(issues[0].state, "closed");
  checkout(); r = await run(); assert.equal(r.code, 0, r.out); assert.match(r.out, /^Live on .*\(public\/assets\/a\.js\)/m); assert.deepEqual(r.wrote, []);
  site = { ...site, "/assets/a.js": "two" }; r = await run();
  assert.equal(r.code, 1, "two merges behind: " + r.out); assert.deepEqual(r.wrote, ["POST /repos/owner/site/issues"], "a new stoppage opens a new issue");
  console.log("Live site check: live, late, altered pages, an unreadable site, a missing page, one and two merges behind (one issue), a newer merge and recovery all behave.");
} finally { web.close(); api.close(); rmSync(box, { recursive: true, force: true }); }
