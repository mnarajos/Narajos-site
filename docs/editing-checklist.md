# Editing checklist: apply the guidance to this change

Use with the [editing guide](editing-guide.md). This is a compact application
checklist, not a replacement for the linked standards. DOC-01 and QA-01 apply to
every PR; select other IDs relevant to the actual change. Read their source
sections before editing. Record decisions and evidence, not just “standards read”.

| ID | Before submitting | Source |
| --- | --- | --- |
| DOC-01 | Check current main, active overlaps, task authorisation and the status/scope of relevant decisions. Do not promote a draft or pilot. | [Guide: sources/status](editing-guide.md#1-what-to-read-and-what-takes-precedence) |
| SCI-01 | Check eligible scientific content, causal claims, examples, calculations and limitations against the course's authoritative sources. Record material assumptions and references. | [Teaching content](teaching-content-standards.md#scientific-explanations) and course plan/specification |
| LRN-01 | State the objective, intended learning purpose, existing provision retained and the verified gap. Check meaningful progression and independent application; no arbitrary resource quota. Review the relevant course example and the independent learner journey, including supplied notes and active recall where applicable. | [Independent lesson design](teaching-content-standards.md#independent-lesson-page-and-task-design), [sufficient provision](teaching-content-standards.md#sufficient-provision-decide-by-objective-not-resource-count) |
| ASM-01 | Check answers, accepted alternatives, distractors, units/precision and task-specific feedback. Do not automatically mark unrestricted prose or leak answers through support. Written self-review uses mark-scheme-style marking points and a set-out model answer. | [Checking/feedback](learning-and-ui-standards.md#teaching-and-questions) |
| VIS-01 | Identify the visual's learning job; check scientific/spatial accuracy, readable labels/arrows, valid scales and equivalent accessible information without answer cues. | [Diagram standard](diagram-standard.md) |
| EXT-01 | Review the actual external item/segment for course fit, accuracy, rights, accessibility, access and fallback. Record reception evidence/date where applicable; popularity cannot override suitability. | [External resources](teaching-content-standards.md#selecting-and-maintaining-external-resources) |
| NAV-01 | Exercise affected direct links, selected course/topic/paper/tier context, returns, drafts, checked feedback and resume. Preserve maintained resources/IDs; describe any real storage limitation. | [Navigation](learning-and-ui-standards.md#orientation-navigation-and-adoption) and [progress](learning-and-ui-standards.md#progress-simulations-and-accessibility) |
| UI-01 | Reuse the applicable shared controls, route states, skins and components. Read the current control table for route/response-specific timing and reveals; do not copy a rule from an old summary. | [Controls](learning-and-ui-standards.md#teaching-and-questions), [visuals](visual-conventions.md), [skins](course-skin-standard.md) |
| QA-01 | Run relevant checks, diagnose failures, review the final diff and state actual results/limits. For learner-visible changes inspect desktop/narrow and keyboard journeys; do not call viewport emulation a physical-phone test. Docs-only changes need document/link verification, not an invented browser claim. | [Efficient editing/release](editing-guide.md#6-efficient-editing-and-handover) |

## Choose the task, then the checks

- **New or extended lesson:** DOC-01, SCI-01, LRN-01, ASM-01, QA-01; add VIS-01, UI-01, NAV-01 or EXT-01
  where affected. Check the explanation-to-supported-to-independent journey.
- **Question/feedback correction:** DOC-01, SCI-01, ASM-01, QA-01; add other IDs only where
  affected. Verify relevant incorrect and correct responses and alternatives.
- **Layout/navigation/shared controls:** DOC-01, UI-01, NAV-01, QA-01; add VIS-01 for altered
  figures and SCI-01/ASM-01 when the representation or assessed demand changes.
- **Diagram/photo/graph:** DOC-01, SCI-01, VIS-01, QA-01; ASM-01 for assessment use, EXT-01 for
  external sourcing, UI-01/NAV-01 for affected interaction or return behaviour.
- **External video/simulation:** DOC-01, SCI-01, EXT-01, QA-01; LRN-01/UI-01/NAV-01 as affected.
- **Documentation only:** DOC-01 and QA-01, plus the policy areas being changed. State
  whether a statement is an agreed decision, recommendation, pilot or unresolved.

These are routing aids, not permission to omit relevant checks. Do not expand a
small correction into an unrelated full-course audit to fill every row.

## Concrete examples

| Avoid | Do instead |
| --- | --- |
| “This lesson needs 20 questions.” | Identify missing objectives/formats or fresh transfer; reuse an existing assignment if it covers them. |
| “Challenge is for A/A* pupils.” | State the unfamiliar reasoning demand; retain direct entry and support for everyone. |
| “The answer is in an open worked example above the question.” | Model the method with a different case/value; keep that question's own answer/working in its controlled reveal. |
| “It has the most views, so it is the best video.” | Review scientific/course fit and the relevant segment first; use reception to distinguish suitable candidates. |
| “The diagram has too many parts, so remove labels.” | Decide which relationships are needed; group or stage them while retaining required science and accessible labels. |
| “All mobile/accessibility tests passed.” | Name widths, controls/journeys and tools actually checked; state that no physical-device/screen-reader test was performed if that is the case. |
| “I followed all standards.” | Name applicable IDs, the concrete decisions they affected, test results and remaining limits. |

## PR evidence format

Use the repository template even through an API/CLI. Four sections are always
required: **Scope**, **Standards applied**, **Verification**, and **Exceptions
and limits**. Declarations must be outside HTML comments and fenced examples.

Scope names affected courses/routes and the change types below (comma-separated).
The gate requires these minimum IDs; add other IDs where the actual change needs
those checks. Classification is an author claim, not semantic analysis of the code.

| Change type | Minimum extra IDs beyond DOC-01 and QA-01 |
| --- | --- |
| documentation, tooling | No automatic extra ID; apply the policy areas actually affected. |
| content | SCI-01, LRN-01 |
| assessment | SCI-01, ASM-01 |
| visual (scientific diagram/photo/graph) | SCI-01, VIS-01 |
| layout (styling/spacing) | UI-01 |
| navigation | NAV-01 |
| shared-controls | UI-01, NAV-01 |
| external-resource | SCI-01, EXT-01 |

Do not declare documentation/tooling only if `public/` or `sim-src/` files change. Small
copy corrections can identify their bounded purpose and unchanged scientific
scope; they do not require a new lesson or full-course audit.

Verification names the **full current PR head** in `Head reviewed:`. This is the
commit whose diff has been reviewed, not a claim every test was repeated there.
`Current checks:`, `Earlier checks:` and `Not run:` distinguish actual results.
For earlier checks give the commit and why they remain applicable. A pure docs
commit does not automatically justify rerunning an unrelated browser suite.
Refresh the reviewed head/evidence record after a push; CI checks the event head.

```markdown
## Scope
Change types: navigation
Courses: GCSE Combined Science — Biology
Routes: /gcse/?tier=foundation#topic-b1 and its Cell structures Learn return

## Standards applied
DOC-01 — Reviewed current main and overlapping PRs; no conflicting edit.
NAV-01 — Preserved the explicit Foundation tier in the Learn return.

## Verification
QA-01 — Reviewed the diff and the resulting learner journey.
Head reviewed: <replace with the full current 40-character PR head SHA>
Current checks: Focused tier-return check passed at 320/1280 px, including filtering.
Earlier checks: None; no older result is claimed for this change.
Not run: Physical-phone and screen-reader testing; viewport emulation only.

## Preservation
Journeys: Foundation topic → Learn → topic; direct shared URL also exercised.
State: Draft/feedback return and saved tier verified by the focused check.

## Exceptions and limits
Wider course accessibility is not claimed by this check.
```

**Content/assessment:** add `Learning objective:` and `Reuse and gap:` to Scope.
Add **Completion claims**, with `Navigation:`, `Learning content:`,
`Scientific review:` and `Journey verification:`. State what is authored,
reviewed, actually exercised, unchanged, partial or not done. Name the bounded
objective rather than claiming the whole course is finished. A working route or
holding page cannot count as completed learning content; an author review must
not be described as an independent subject review.

**Navigation/shared controls:** add **Preservation**, with `Journeys:` and `State:`.
Describe the relevant direct links and return/context, response/feedback and
progress evidence or specific limits. Existing regression checks are still needed;
the metadata gate does not perform the journey itself.

**Safeguards:** changes to root agent instructions, canonical standards, `.github/`
files or `scripts/check-*.mjs` require **Safeguard changes**, with `Impact:`,
`Reason:` and `Authorisation:`. Impact is `unchanged`, `clarification`, `stronger`,
`weaker` or `mixed`. State assertion/policy/coverage changes and the authorised
reason. An observed test failure needs diagnosis, not deletion of its assertion
just to get green CI. Adding a test can state unchanged policy and added coverage;
ordinary authorised maintenance does not acquire an extra approval loop.

The workflow reads both current and previous filenames, including renames, as
JSON data. It uses read-only repository/PR permissions, not privileged PR code
execution. The gate flags safeguard edits for review; it is not tamper-proof
protection against someone authorised to rewrite the workflow itself.

The automated **Guidance contract** verifies entry points, actual PR head,
changed-file classification and this evidence structure. It cannot prove reading,
truthfulness, scientific quality or educational effectiveness. Existing tests and
review remain necessary. Main's active ruleset was verified on 16 December 2026
to require this check and PR-based merging; recheck settings if enforcement changes.
