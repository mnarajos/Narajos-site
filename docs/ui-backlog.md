# UI backlog

Open visual and interface items found during the Human Biology consistency work (December 2026). Each item says what is wrong, why it matters and what a fix would involve. Remove an item when it is done.

## Diagrams need a white background in dark mode

- **Problem:** many diagrams are SVGs with pale fills and dark text that sits directly on the page. On a dark panel the text is nearly invisible. In a forced dark test of the Human Biology one-page lesson (1.1.1), the diagram captions "Haemoglobin" and "Thin centre · no nucleus" were dark on dark.
- **Decision:** diagrams always sit on a white background, in light and dark mode.
- **Fix:** put every diagram inside a white panel (figure wrapper) so its own colours stay correct. Check inline SVG text, captions and the "Enlarge diagram" view. Do not recolour individual SVGs.
- **Blocks:** turning on dark mode for Human Biology. The reading and question zone colours already have dark values ready (`[data-theme="dark"]` in `public/human-biology/human-biology.css`), but they are not switched on.

## Dark mode is inconsistent across the site

- Human Biology is light-only. The shared stylesheet fixes the light colour scheme.
- GCSE and A-level follow the device setting with a dark palette (`--bg:#131518`, `--ink:#eceef0`, accent `#5ccfc4`).
- Decide once, for the whole site, whether to support dark mode, and do it in one piece with the diagram fix above.

## Sticky site header is tall on phones

- The header (narajos logo, Overview, Units, Find a topic) is pinned to the top and measures 115px, about 14% of a phone screen, while students read a lesson.
- Options: reduce it to one slim row, or let it scroll away and return when scrolling up.
- Also check that links which jump to a heading, such as Reteach's "Go back to the teaching", do not land underneath the pinned header.

## Reading and question zones are only on one lesson

- The zones (a plain Read panel with a Read label, a tinted Question panel with a Question label, a filled Check button and outlined secondary buttons) are on the Human Biology 1.1.1 one-page lesson only.
- Roll out to the other one-page lessons as they are converted, and match the GCSE one-page lessons so the same cue means the same thing across courses.

## Human Biology lesson formats

- All F170 and F171 to F177 Learn lessons now use the one-page layout. The nine F170 lessons that were short Recap cards (1.2.2, 1.2.3, 2.1.1, 2.1.4, 2.2.1, 3.2.2, 3.3.3, 4.1.2, 4.1.3) were rewritten as teaching plus Level 3 questions. All new questions are drafts for teacher review.
- Several specification requirements in F170 section 1.1.1 still have no lesson (cell as a living unit, prokaryote and eukaryote comparison, endosymbiosis). See `docs/human-biology-curriculum/f170.md`.
