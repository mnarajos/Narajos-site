# Control context audit

Reviewed 2026-12-02 against the shared learning and UI standards. This follows the wording changes in #206 and the separate label work in #209. The aim is to remove redundant choices while retaining useful navigation, support, accessible names and the existing Learn / Revise / Challenge routes.

## Inventory and limits

- Inspected the visible controls in the initial states of 54 standalone index pages at 1280 px; checked the two non-index HTML pages separately. A source and rendered-state inventory recorded 1,147 visible standalone controls before changes. Later activity states require separate inspection.
- Traversed 1,033 A-level, 973 GCSE and 181 Human Biology hash routes with a browser, collecting visible actions and duplicate destinations. A-level routes with the same task but differing `from` or `return` parameters were consolidated for the final pass; this is not an exhaustive test of return-state combinations. Page-level scans are an inventory, not a manual judgement of every control.
- A second pass extracted visible labels of five or more words on those 2,187 views: 980 distinct labels, including answer choices and descriptive activity cards. Kept content-specific wording, destinations and warnings; the repeated generic topic disclosures were shortened below.
- Programmatically expanded disclosures on the same 2,187 course views and inventoried 263 distinct labels of five or more words. This discovers controls inside disclosures; it does not verify each disclosure's operation or every state generated after an interaction.
- On those views, a further pass selected the first visible radio option and activated the first enabled Check control where both were available: 516 views reached a checked state without an automation error. The resulting visible labels were inventoried. This is one response per eligible view, not coverage of all question types, answers, retries or help states.
- Visually inspected the mobile A-level and GCSE question screens before and after an answer, Human Biology challenge before and after an answer, RP3 Learn, plant-transport Challenge and an A-level topic card. Inspected the changed plant-transport and rock-photo layouts at 320 px and 1280 px. Screen-reader software was not tested.
- The traversal did not activate every question, answer, hint, dialog, progress state or disclosure. Repeat the inventory when new activities are merged; these unvisited states must not be described as reviewed.

## Findings

- **Updated:** Plant transport repeated the same Topic 3 destination in a breadcrumb and again immediately above its route tabs. Retained the descriptive breadcrumb and removed the repeated heading link for this activity only. Other pilots retain their topic links; return-to-question links and direct routes are unchanged.
- **Updated:** Each rock-ordering photo and its adjacent “View larger photo” link opened the same file, producing two consecutive link stops. Retained the visible link, added a distinct accessible name identifying the rock, and kept image descriptions, credits and the comparison-stage copies. The image itself is no longer a link.
- **Updated:** Shortened “Other ways to revise this topic” to “More revision” on A-level and GCSE topic pages and “Exam Skills for this topic” to “Exam Skills” on A-level topic pages. The disclosures retain their existing contents and behaviour.
- **Retained:** The visible icon-only controls found on standalone pages had labels or titles; no text control was changed to an icon. Action-specific text, new-tab warnings and question choices communicate meaning that an icon alone would not reliably carry.
- **Retained:** Top and bottom returns on longer lessons, links to source/credit information, and context-specific task links serve different moments or meanings despite sometimes sharing a destination.
- **Deferred:** Many A-level topic cards have both a linked title and a separate Learn link to the same destination. A possible reduction is to use one entrance, but removing the title loses a large clickable target, while removing Learn would obscure the site's route convention. Test an accessible replacement with the course-navigation work before changing all cards.
- **Deferred:** In plant-transport Challenge, the contents list and context chooser can lead to the same first question. They support different granularity and the contents control is initially collapsed; redesigning the two navigation structures needs a separate task.

## Verification

`node scripts/check-site.mjs`, `scripts/check-plant-transport-pilot.mjs`, `scripts/check-alevel-pilot-transfer.mjs` and the GCSE B3, B6 and C2/P2 route checks passed. Focused Chromium checks at 1280 px and 320 px exercised plant-transport Learn, Revise and Challenge, keyboard navigation through the retained breadcrumb, the other pilot's unchanged topic link, and A-level topic disclosures. Focused checks also confirmed one labelled enlarged-photo link per rock, the review-stage copies, focus and no horizontal overflow at both widths. Desktop and mobile screenshots of the affected layouts were inspected. An initial rock test used an accessible-role locator on the hidden granite stage and timed out; the corrected test checked the hidden markup and the visible review copies.
