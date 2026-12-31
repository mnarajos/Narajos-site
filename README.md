# Narajos website

## Editing the website

Before changing files or opening a pull request, read the [editing guide](docs/editing-guide.md)
and [task checklist](docs/editing-checklist.md), then the relevant source standards.
Codex uses [AGENTS.md](AGENTS.md); Claude Code imports it through [CLAUDE.md](CLAUDE.md).
Use the PR template to record applicable rules, concrete decisions and actual verification.
A guidance check verifies that record's structure, not the truth of a claim that it was read.


Source files for [narajos.com](https://narajos.com/).

## Structure

- `public/index.html` — main homepage
- `public/teaching/index.html` — Keystone tool overview
- `public/gcse/index.html` — GCSE Combined Science revision, including flashcard navigation
- `public/gcse/cards-*.js` — curated Biology, Chemistry and Physics recall-card banks (241 starter cards, 24 topics)
- `public/gcse/flashcards-app.js` — GCSE topic, paper, mixed, weak and due-card review modes
- `public/alevel/index.html` — A-level Biology revision, plus an optional stepwise catch-up companion using the already-authored AQA concept notes (existing question progression and post-error reteach preserved)
- `public/assets/flashcard-runner.js` — shared flashcard review screens (Type it, Flip it, hints, end screen); A-level Biology uses it for its spaced-review dashboard
- `public/human-biology/key-terms.js`, `key-terms-app.js` — one-clue, one-word key-term decks (603 cards over 46 decks, one for every F170 section and F171 subtopic heading) with Untimed, Timed (five levels, adaptive difficulty), Reverse and Quick 2 minutes rounds; check with `node scripts/check-human-key-terms.mjs`
- `public/human-biology/` — Cambridge OCR AAQ revision app: paper-first F170/F171 navigation, original diagram, calculation and application challenges, and separate recall cards. F170 has 28 learning sections, 112 flashcards and 28 explanation-only prompts; exam-question bank currently has 156 F170 and 130 F171 challenges. The independent F172–F177 pathway has 78 introductory knowledge checks (13 per unit), including original diagram questions. Across the eight units the app supports ten answer formats. Every F170 and F171 specification subtopic heading now has at least one varied-format question, but the banks remain starters: coverage of each individual content statement, examination skill and misconception is not complete.
- `public/human-biology/companion.js` — optional short catch-up recaps for F170–F177, including dedicated F171 immune dysfunction and vaccine explanations, without accounts or assessed coursework support
- `public/human-biology/reproduction-simulation.js` and `.css` — optional original F175 knowledge-only interactive model of pituitary FSH-supported follicle growth, LH-triggered ovulation, oocyte/sperm transport and possible fertilisation; a teaching schematic, not a live coursework task or a physiological timing model.
- `public/human-biology/challenge-extension.js` — additional original examined-unit questions, including all previously missing F170/F171 subtopic headings
- `public/human-biology/question-families.js` — 170 original alternatives across 85 rotating three-version families, with same-objective feedback checks and authored conceptual hints.
- `docs/HUMAN_BIOLOGY_EXAM_EVIDENCE.md` — source-reviewed exam structure, depth/breadth findings, sample QP/MS evidence and limits of publicly accessible ER evidence.
- `public/human-biology/skills.js` — 14 F170/F171 skills with seeded numerical variants, accessible graphs and rotating practical/evidence contexts. Uses the existing challenge checker and feedback. Ten-question adaptive sets, repeat sets, reload/resume and aggregate local skill history stay separate from fixed-question coverage.
- `docs/QUESTION_BANK_AUDIT_AND_SKILLS.md` — source inventory, skills/knowledge distinction, expansion priorities and limits of the audit.
- `docs/HUMAN_BIOLOGY_REVISION_RESEARCH.md` — OCR specification / sample-material research, high-yield priority rationale, content-quality checklist and coverage gaps.
- `docs/HUMAN_BIOLOGY_QUESTION_WRITING_STANDARD.md` — accessible, misconception-focused question and diagram standard with strict limits on coursework-unit support.
- `docs/ORACLE_KEYSTONE_PEDAGOGY.md` — pedagogical and privacy standard for all Keystone apps: explicit sequencing, retrieval, scaffold fading, diagnostic reteach, transferable application and strictly local progress (no AI marking or learner telemetry).
- `public/teacher/index.html` — Retrieval questions for teachers
- `public/teaching/simulations/` — simulation catalogue and five interactive models
- `sim-src/bacteria-antibiotics/` and `scripts/build-bacteria-sim.mjs` — shared source and build for the antibiotics-on-agar simulation, which produces `public/alevel/antimicrobial-agar/index.html` (AQA RP6) and `public/human-biology/bacteria-antibiotics/index.html` (Cambridge OCR AAQ Human Biology). Edit the source and rebuild; `node scripts/build-bacteria-sim.mjs --check` fails if a committed page is out of date. Review: `docs/reviews/bacteria-antibiotics-integration.md`
- `public/assets/site.css` — shared main-site styles
- `public/assets/simulation-shell.css` — shared simulation navigation styles
- `public/assets/lesson-animation.js`, `.css` and `public/assets/animations/` — KS3/KS4 lesson animations (MP4 shown as a still until the picture is tapped, then looping; tap again to pause); placements and audit in `docs/ks3-ks4-animation-audit.md`
- `public/assets/spaced-review.js` — shared local spaced-review scheduler and exact-answer matcher
- `public/assets/spaced-review.css` — shared flashcard styling
- `public/privacy/index.html` — privacy information

The website does not require accounts or have donation or payment features. Fonts are loaded from Google Fonts, with local system-font fallbacks. Pages piloting the refined visual direction (see `docs/visual-refinement/refine-v2-pilot.md`) use Source Sans 3 served from `public/assets/fonts/`. Flashcard progress is recorded only in browser localStorage, separately for Trilogy, A-level Biology and Human Biology. A correct response is first due the following day, then at progressively longer intervals; incorrect cards return within the active session. Self-assessment remains available because valid biological/scientific answers cannot always be graded by exact text matching.

## Publishing

The `public/` folder is intended for the existing Cloudflare Worker or Pages deployment. Changes on `main` can be deployed through the existing GitHub/Cloudflare integration if configured. **Do not create a new domain mapping or change DNS.**

After each merge to `main`, the **Live site** workflow (`.github/live-site/check.mjs`)
waits until https://narajos.com serves the merged files, which normally takes a minute
or two. If the site still serves older files after 40 minutes, the check fails and
opens one issue, "narajos.com is not publishing merges", that mentions the owner. The
issue closes itself after the next merge that reaches the site. These checks take
turns: a cancelled one was replaced by a newer merge's. A site that cannot be read
gives a warning, not an issue. Do not call a change live until its check, or a newer
one, has passed.

The root-level ZIP is a historic one-time import and is **not** used for ongoing updates. Its automatic import workflow has been retired so it cannot overwrite edits to `public/`.

## Checks

Run `node scripts/check-site.mjs`, `node scripts/check-flashcards.mjs`, `node scripts/check-human-biology.mjs`, `node scripts/check-human-challenges.mjs` and `node scripts/check-human-skills.mjs` from the repository root. GitHub Actions runs these scripts on relevant changes. Checks include:

- The existence of major site pages and simulations
- HTML titles, language attributes and viewport metadata
- Syntax of inline JavaScript, without executing it
- Links to internal files and routes
- Navigation, draft recovery, print functionality and key revision-app safeguards
- GCSE card bank coverage across all 24 Trilogy topics, per-card structure and tier metadata
- Spaced-review scheduling, missed-card retry logic, explicit answer aliases and both review-app interfaces

The Human Biology app has ten answer formats, a confidence-first Quick Mix, progressive topic practice, 10-second graduated hints, first-tap checking of correct four-choice answers, calculator cues, visual-answer feedback and a knowledge-only F172–F177 starter pathway. F170/F171 remain the examined units; coursework assistance is excluded. It is **not yet a complete statement-by-statement specification resource**. It includes no NEA assignment writing or marking. Sample-paper alignment indicates question *style*, not reliable predictions of future examination frequency. Source: Cambridge OCR Human Biology specification version 8 (October 2026).

These checks are not a replacement for browser testing.

`node scripts/check-dark-mode.mjs` runs browser contrast checks with a dark device preference across the site's pages, representative learning routes and interactive states. It also checks phone and desktop views and explicit theme overrides. It requires the same Playwright and axe-core dependencies as the other browser checks.

### CI scope and browser environment

The 21 December 2026 CI commission keeps the existing browser tests for code
changes. Prose/docs-only PRs keep their fast path: the scope job skips the browser
jobs and the **Browser checks gate** job passes within about a minute.
For PRs that touch `public/` or `scripts/`, a cheap scope check can also approve
**new, unreferenced bank assets** plus documentation. This is limited to newly
added numbered WebP photos and inert SVGs in the two bank directories. Modifying,
deleting or renaming an asset, changing runtime data/code/tests/workflows, finding
a runtime bank-directory reference, or failing to establish non-use keeps the full browser suite.
Main-branch and manual runs still use full coverage. Editorial/scientific review
of a bank asset remains necessary; passing CI does not place or approve it for a
lesson.

The scope decision and the final Chromium result check fail closed. A failed or
missing scope result, missing suite, unexpected skip, cancellation or test failure
cannot be treated as an approved skip.

**Browser checks gate** is the check the main-branch rule requires. Since
22 December 2026 (owner decision) it is the last job of `browser-smoke.yml` itself:
it needs every other job in that workflow and passes only if each one passed, or was
skipped for a reason `scripts/browser-job-results.mjs` approves (`docs`,
`unused-bank`, or `not-covered` when nothing under `public/` or `scripts/` changed).
The workflow therefore starts on every pull request. Before that date a separate
workflow polled for the result for up to 90 minutes on a machine of its own, which
held one of the account's machines for every pull request with checks in flight.
Re-running the failed jobs of a browser run now re-runs the gate with them. A job
added to `browser-smoke.yml` must be added to the gate's `needs` list;
`scripts/check-browser-change-scope.mjs` fails if one is missing. The main-protection
rule itself is unchanged and still names **Browser checks gate**.

Runs of the browser workflow on `main` take turns (owner decision, 22 December 2026).
One run on `main` is in progress at a time. A merge that arrives meanwhile waits, and
if another merge arrives before its turn, the older waiting run is cancelled and the
newer one takes its place. A cancelled run on `main` that never started is therefore
normal and needs no action: the next run on `main` is the full suite on a commit that
contains the same change. A run on `main` that has started is never cancelled. The
cost is that a failure on `main` points to the merges since the last finished run,
not to one merge; each pull request has still passed the full suite before merging.

A browser check step that fails is run once more (owner decision, 22 December 2026).
The browser jobs use `node scripts/run-check.mjs --step {0}` as their default shell, so
every `run:` step in them is covered and a new step needs nothing extra. A real fault
fails twice and fails the job as before. A step that passes only on its second attempt
raises a warning on the run that names the check and its first error;
`node scripts/list-second-attempts.mjs` tallies those warnings over recent runs, and a
check that appears there repeatedly should be fixed properly. A first attempt longer
than eight minutes is not repeated. The scope job and the final result check are not
wrapped. `scripts/check-run-check-test.mjs` tests the wrapper.

Browser jobs use the official Playwright 1.57.0 Ubuntu Noble image pinned by digest,
Node 22, Playwright 1.57.0 and axe-core 4.10.3. The image contains full Chromium
(including the binary used by real browser zoom), headless Chromium, Firefox,
WebKit and their system dependencies. Jobs check readiness before long tests.
The image is large and needs pulling on a fresh runner; it trades repeated APT
installs and variable system packages for a reproducible environment. Keep the
image digest, JavaScript package version and readiness check aligned when upgrading.
`--ipc=host` supplies enough shared memory for Chromium on the isolated CI runner.
The CI container uses UID/GID 1001 to match the runner-owned checkout and home
folder; running Firefox as root against a runner-owned home fails its startup check.

Local policy checks need Node 22 and Python 3 (for the SVG fast-path eligibility
check):

```sh
node scripts/check-browser-change-scope.mjs
```

For a full, isolated local browser run with the same installed binaries, Docker
can copy the checkout into a disposable container; it leaves host dependencies
and generated files alone:

```sh
docker run --rm --ipc=host --mount "type=bind,src=$PWD,dst=/source,readonly" \
  mcr.microsoft.com/playwright:v1.57.0-noble@sha256:3bed4b1a12f2338642f3d8cba28e291deef3c66bd4a964bbeb3e57bbff511dbd \
  bash -lc 'mkdir /work; tar -C /source --exclude=.git --exclude=node_modules -cf - . | tar -C /work -xf -
    cd /work
    npm install --no-save playwright@1.57.0 axe-core@4.10.3
    node scripts/check-browser-environment.mjs chromium
    node scripts/check-browser.mjs'
```

Use an isolated worktree per chat. Refresh an older PR when shared code or CI fixes
it depends on have changed, when it conflicts, and once after this CI rollout to
pick up the new workflow. Age alone is not a reason for repeated rebases. Prefer
merging current main into the owned branch; do not rewrite or force-push another
chat's commits. Recheck the final head and overlap with current main before merging.

A failing test should have its log inspected before a retry. Stale navigation
selectors should follow the maintained accessible control. A virtual-clock timeout
is not evidence that student timing should change. Retire a test only when its
behaviour is obsolete or another reliable test demonstrably covers the same risk;
keep the real zoom/keyboard and dedicated Hint timing checks. This first CI change
removes no browser tests and introduces no automatic retry-to-green policy.

### Manual release checks

1. On mobile and desktop, navigate between the homepage, the revision applications, Retrieval questions and the simulation catalogue.
2. Start an unfinished GCSE lesson and A-level lesson/flashcard session; try the logo, an internal link, Back, refresh and browser navigation. Confirm that cancelling the leave dialog preserves the current activity.
3. In Retrieval questions, change the year and topic, swap a question, refresh, verify the current set returns, and print the question and answer sheets.
4. Check that all five simulations keep their primary controls visible and scrollable in portrait mobile and desktop views.
5. Open GCSE Flashcards: test paper and topic decks, missed-card repetition, typed answers, Foundation filtering, interruption and session recovery.
6. Open A-level Spaced Review: complete an untimed/timed/reverse deck and check its results contribute to review history.
7. In Human Biology, test F170–F177 pathways, all ten question formats (including ordering, matching, diagram, numeric and manual 6/9-mark rubric), wrong-answer repeats, F170 flashcards, session recovery and leave confirmation; verify no coursework task features.
8. Check that the A-level DNA-replication flashcard accepts `S`, `S phase` and `synthesis phase` as appropriate.

**Content status:** The GCSE flashcard decks are an initial curated recall selection, not a complete card-by-card representation of every specification statement. Further expansion and examiner-report review are recommended before describing them as comprehensive.

A separate GitHub Actions **Browser smoke tests** workflow launches headless Chromium against the actual static site on desktop and a 390px mobile viewport. It checks A-level/Human Biology catch-up navigation, live question loading, leaving an active activity, return-home navigation, uncaught page errors and horizontal overflow; screenshots are retained as short-lived workflow artifacts. This is broader than the Node-only checks, but **does not substitute for a human teacher checking every question, diagram, answer and screen reader behaviour**.

The website's presentation is deliberately restrained. Keep the main navigation and visual conventions coherent, while allowing subject-specific simulation colours.

### Companion use: revision · catch-up · reteach

In both A-level Biology and Human Biology, **questions remain the default**. The optional **Catch up** route provides small, sequenced chunks of already authored key knowledge, then links back to the existing question modes. **Reteach** means a timely, short explanation after a mistake, not a separate full teaching course: A-level retains its existing targeted correction and quick-check logic; Human Biology links from uncertain/error feedback to relevant brief concept or topic notes. Students are not forced to read before practising. Neither catch-up pathway collects new learner data, uses AI marking, or substitutes for teacher-led practical lessons. In Human Biology, the F172–F177 notes are general scientific knowledge and must never become coursework assessment coaching.

