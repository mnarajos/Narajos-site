# Science dictionary content

`source.xlsx` is the original QEMS Science Dictionary workbook supplied for PR #227. Its SHA-256 on initial check-in is `56adde945b5dc3fd2a902e929eae151ab85fce89ae7469d6d802cfdb7e177ee2`. Its five sheets contain the dictionary, sense index, course wording notes and sources; the original workbook still describes itself as a departmental draft. The site owner authorised treating its 1,094 definitions and course assignments as approved for the initial release. This is an assumption of approval, not evidence of a separate row-by-row scientific review.

## Verify the published data

Install Python 3 and `openpyxl` (CI uses `python -m pip install openpyxl==3.1.5`). From the repository root, run:

```sh
python scripts/check-science-dictionary-source.py
```

The check copies the workbook, approval hashes and importer to a temporary directory, verifies each approved row hash, and compares the regenerated output byte for byte with `public/dictionary/data.json`. It does not modify the checkout. CI runs it when these inputs change.

## Update approved content

1. Review any proposed changes to definitions, senses, discipline, course assignments, notes and sources, including possible duplicate meanings and course-specific models. Keep the approval record with the change.
2. Edit the workbook without renumbering existing entries. Never reuse a retired ID for a different sense: student flashcards reference these IDs. Review and explicitly handle any rename, split, merge or retirement before publishing it.
3. Run `python scripts/import-science-dictionary.py --hashes` to display source-row hashes. The importer stops at the first approved row whose hash has changed; after that specific change has been reviewed, update its hash in `approved.json` and repeat. Add an ID and its displayed hash only after approving that new row. Do not bulk-approve unreviewed edits.
4. Run `python scripts/import-science-dictionary.py`, inspect the workbook, approval and generated-data diffs, then run the verification command above. Commit these changes together. The importer will reject invalid flags, duplicate IDs, unknown approvals and mismatched hashes.

Curated abbreviations and Learn destinations are maintained explicitly in the importer; inline vocabulary mappings are in the vocabulary engine. They require separate review and are not inferred from spelling. Entries without an approved mapping do not change existing Word help.
