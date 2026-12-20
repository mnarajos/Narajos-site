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
- **Diagram/photo/graph:** DOC-01, SCI-01, VIS-01, QA-01; ASM-01 for assessment use, EXT for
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

Use the repository PR template even when creating a PR through an API or CLI.
Include these three sections with substantive content outside HTML comments:

```markdown
## Standards applied
DOC-01 — Reviewed current main and relevant guidance; no conflicting active edit.
NAV-01 — Retained the selected Foundation tier on the Learn return URL.

## Verification
QA-01 — Focused tier-return check passed at 320/1280 px, including question filtering.
No physical-phone test; the change does not alter scientific question content.

## Exceptions and limits
None for the tier mapping. Wider course accessibility is not claimed by this check.
```

Replace the example with the facts of the change. The automated **Guidance contract**
check verifies entry points and this evidence structure; it cannot prove reading,
truthfulness, scientific quality or educational effectiveness. Existing tests and
review remain necessary. The check blocks merging only where repository rules
make it required; do not claim that protection is configured without verifying it.
