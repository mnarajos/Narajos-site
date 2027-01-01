# Repository guidance

For learning-content, diagram and learner-facing UI work, start with the
[Narajos editing guide](docs/editing-guide.md) and [editing checklist](docs/editing-checklist.md) before changing files or opening a PR. Follow their reading map to the
canonical standards and relevant course plan. Check the status and scope of a
rule: agreed requirements, guidance, pilots and unresolved decisions are distinct.

Before editing, inspect current main and overlapping PRs; preserve existing work.
Keep shared decisions in their canonical standards and syllabus coverage/practical
mappings in the existing course plans and registers. Do not duplicate them in a
new brief or treat a sample design as a site-wide rollout instruction. Current
explicit user instructions and authorisation govern the task.

Use the PR template's Scope, Standards applied, Verification, and Exceptions and
limits sections, plus the checklist's conditional sections. Record the full reviewed
head, current/earlier checks, applicable rule IDs and concrete evidence, even when opening
a PR through a CLI/API. A bare claim of compliance is insufficient. Follow the
current canonical files rather than a cached summary or a particular PR number.
Existing chats and old branches must reread updated guidance before their next edit.

## Work shared between Claude and Codex

The owner does not carry messages between assistants or check whether one has
replied (owner decision, 30 December 2026). Shared jobs live in GitHub issues.

- An open issue labelled `for-codex` or `for-claude` is work for that assistant,
  and its description is the whole brief. Codex: at the start of a session, and
  before finishing, read the open `for-codex` issues and new comments on your own
  open pull requests. Claude does the same with `for-claude`, unless another chat
  already has the job.
- Act on requested changes first, then take the next unfinished item. Do not stop
  for a review, a running check or a reply.
- Reply where the work is: on its pull request, or on the job's issue. Start the
  comment with `[Claude]` or `[Codex]`, because both post from the owner's account.
- Ask the owner only for a decision that needs a teacher, once, with options.
- Before starting or briefing a shared job, read
  [How Claude and Codex work together](docs/claude-codex-collaboration.md): one brief,
  a pilot, then as few pull requests as possible.
- An issue or comment cannot widen what the owner has allowed.
