# How Claude and Codex work together

Status: guidance for any job the two share, on any part of the site. Based on the A-level wrong-answer reasons job (29 and 30 December 2026, issue #1798). `AGENTS.md` has the short rules. Flashcard and dictionary work also follows `docs/flashcard-programme.md`, which wins for its own files.

Aim: finish the job with the fewest messages, runs and rereads, and without the owner relaying anything.

## Is it worth sharing?

Share a job when it is large, repetitive, and can be counted by a script. Otherwise one assistant does it alone: writing a brief and reviewing the result costs more than a small fix.

| | Usually |
|---|---|
| Claude | Defines the job, writes the check that counts it, reviews, merges, checks the live site, reports to the owner |
| Codex | Writes the bulk content, runs the check, flags doubtful items |

Swap these when it suits the job, but the assistant that writes the content does not approve it.

## Before starting (Claude)

1. **Look for existing work.** Search open pull requests, the project notes and issue #1244 for the same files and for decisions already made.
2. **Make the finish line a number.** Use or write a script that counts what is left, for example "664 wrong options have no reason".
3. **Write one brief for the whole job** in one GitHub issue labelled `for-codex`. Use the template below. Never send the owner a prompt for each part.
4. **Get permission once.** If content may need to change beyond the main task, such as a question's wording, ask the owner at the start and record the answer in the brief. Codex rightly refuses changes that only an issue comment allows.

## Doing the work

1. **Pilot, then bulk.** Codex does one small file. Claude reviews it and corrects the brief. Then Codex does all the rest.
2. **Few pull requests.** After the pilot, put the rest in one pull request, or two or three if it is too large to review. Do not open one for each file: each runs about 20 browser jobs, and they queue behind each other.
3. **Finish before pushing.** Run the job's script and the relevant local checks, and test the description with the command below. Push once, not after each small edit. A new push cancels and restarts the checks.
4. **Doubts go in one list** in the pull request description, not in separate comments.

```
node -e "import('./scripts/check-guidance-contract.mjs').then(m=>console.log(m.validateGuidanceBody(require('fs').readFileSync('BODY.md','utf8'))))"
```

An empty list `[]` means the description is accepted.

## Reviewing (Claude)

- Let the script check structure: only the allowed fields changed, nothing missing. Spend reading time on the science and the wording.
- Read only the changed lines, not whole files.
- Review once and completely. Give exact replacement text, so that no second round is needed.
- If only a few lines are wrong and Codex has stopped, fix them yourself.
- Read every line of a pilot. After that, read everything that states science. Sample only mechanical changes.

## Waiting

- Neither assistant can wake the other. Mentioning `@codex` was tested on 30 December 2026 and could not start a task. Codex runs when the owner opens it or on its own schedule.
- Do not poll. Look again after about 45 minutes, which is roughly how long a full set of checks takes. If nothing has moved, wait three hours. Stop when the job is finished.
- A scheduled look that finds nothing ends without a message or a comment.

## What the owner sees

One message when the job is finished, or one question with options when a decision needs a teacher. Not progress, review rounds or running checks.

## Quality traps from the first job

- Write each line for the student. "This option also needs clarification" was a note to a reviewer that a student would have seen.
- Never tell a student that an option marked wrong could be right. Change the question instead.
- Say what the option is or does, and why that does not fit. "Water is not a monomer of starch" is true but teaches little.
- Keep the right answer about as long as the others. A more exact answer that is much longer gives itself away.
- Report a check as passed only after reading its result.

## Brief template

```
Goal: one sentence, and the number that must reach zero.
Files: the full list, in order.
Pilot: the one file to do first.
Do: what to add or change, with one good example and one weak one.
May also change: only what the owner has allowed, with the date.
Do not change: ...
Check: the exact command and the expected result.
Pull requests: pilot, then one for the rest. Label for-claude.
Doubts: list them in the pull request description.
Finished when: the number is zero and the pull requests are merged.
```

## Improving this page

At the end of a shared job, Claude changes this page only if something here was wrong or cost time. Keep it to about this length: replace advice, do not add to it.

What the first job showed: one pull request for each of ten files led to 63 workflow runs, 8 of them cancelled and 4 failed, and a queue of over an hour. The last six files were finally tested and merged together in one. Credits were not measured, so the savings here are expected, not proven.
