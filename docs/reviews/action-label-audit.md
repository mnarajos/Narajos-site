# Action-label audit

Reviewed 2026-12-02 against the shared learning and UI standards. Surveyed the site's HTML and JavaScript for longer buttons, links and disclosure summaries, including generated markup and text assigned in scripts. An initial source extraction yielded 333 candidates of five or more words; the RP1 and RP2 simulations merged during the audit were checked separately. Length was a starting point, not a rule for changing labels. Sources also include composed labels, so this is not a count of every runtime state.

- **Practice and simulations:** shortened repeated practical links to “Independent Practice” and guided enzyme links to “Open simulation”. Shortened the shared prediction and setup controls while retaining their meaning. Kept topic-specific practice titles and new-tab notices.
- **Topic-page follow-up:** inheritance and co-transport links now show “Independent Practice” in their relevant lesson context. Their accessible names retain the specific assignment, and new-tab notices remain visible. Topic-level skills practice is an initially closed disclosure.
- **Graphs and writing:** shortened shared graph-table disclosures, explanation help and sentence-version comparisons. Table content, self-review and support remain unchanged.
- **Course navigation:** shortened the Human Biology return to an unfinished question set and the GCSE practicals index link. Their destinations and existing context remain unchanged.
- **Other activities:** shortened the optional full-simulation disclosure, an optional short-explanation disclosure and the full-size chromatography photo link while retaining the new-tab notice.
- **Retained:** question-answer options, names of lessons and sources, safety and reset consequences, figure descriptions, feedback, new-tab notices, and labels identifying distinct destinations. Longer wording is useful in these cases.
- **Coordination:** the RP3 label changes are separate from the CSS change in open PR #207; recheck the combined result when both are integrated.

Verification: site check; practical navigation for all 12 practicals; RP1/RP2, RP3, RP7, RP9, RP12 and muscle simulation checks; Human Biology F170 tissue return links; GCSE and KS3 learning navigation; focused Chromium navigation and disclosure checks at 1280 px and 320 px using keyboard. The first exploratory graph check could not access a function scoped inside the course app; it was not counted as a browser verification. Full CI provides the broader regression check.
