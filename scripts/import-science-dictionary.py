#!/usr/bin/env python3
"""Import explicitly approved workbook IDs. Requires openpyxl; never edits the workbook."""
import hashlib, json, sys
from pathlib import Path
from openpyxl import load_workbook
root = Path(__file__).resolve().parent.parent
source = root / 'data/science-dictionary/source.xlsx'
approvals = root / 'data/science-dictionary/approved.json'
out = root / 'public/dictionary/data.json'
columns = ['ks3', 'gcse', 'alevel-physics', 'alevel-chemistry', 'alevel-biology', 'aaq']
# Reviewed abbreviations and lesson destinations; additions require editorial review.
aliases = {'SCI-1167':['gene mutation'], 'SCI-0099':['BMI'], 'SCI-0186':['CT'], 'SCI-0291':['ECG'], 'SCI-0294':['EEG'], 'SCI-0299':['emf'], 'SCI-0449':['IVF'], 'SCI-0687':['PCR'], 'SCI-1146':['aqueous', '(aq)', 'aq']}
links = {'SCI-0253':[{'label':'Learn about diffusion', 'href':'/gcse/#lesson-b1-diffusion', 'course':'gcse'}],
         'SCI-1177':[{'label':'Learn about osmosis', 'href':'/science-catch-up/lesson/?topic=osmosis', 'course':'gcse'}],
         'SCI-0323':[{'label':'Learn about enzymes', 'href':'/science-catch-up/lesson/?topic=enzymes', 'course':'gcse'}]}
rows = list(load_workbook(source, read_only=True, data_only=True)['SCIENCE DICTIONARY'].values)
expected = ['Word', 'Sense / context', 'Student-friendly definition', 'Discipline', 'KS3 Y7–9', 'GCSE Trilogy Y9–11', 'OCR A Physics KS5', 'AQA Chemistry KS5', 'AQA Biology KS5', 'AAQ Human Biology KS5', 'Usage / course note (if needed)', 'Specification / curriculum reference', 'Entry ID']
if list(rows[0]) != expected: sys.exit('Unexpected workbook columns; review before importing.')
approved = json.loads(approvals.read_text())
if not isinstance(approved, dict): sys.exit('Approvals must map IDs to reviewed row hashes.')
seen = set(); entries = []; issues = []
for row in rows[1:]:
    term, sense, definition, subject, *rest = row
    flags, note, source_url, ident = rest[:6], rest[6], rest[7], rest[8]
    if not all(isinstance(x, str) and x.strip() for x in (term, sense, definition, subject, ident)) or ident in seen: sys.exit(f'Invalid or duplicate row ID: {ident}')
    seen.add(ident)
    digest = hashlib.sha256(json.dumps(list(row), ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()
    if '--hashes' in sys.argv: print(f'{ident} {digest}')
    if ident in approved and approved[ident] != digest: sys.exit(f'Approval hash does not match source row: {ident}')
    if any(flag not in (None, '', '✓', 'Y9') for flag in flags): sys.exit(f'Invalid course flag: {ident}')
    courses = [course for course, flag in zip(columns, flags) if flag in ('✓', 'Y9')]
    if not courses: issues.append(f'{ident}: no course')
    if ident in approved:
        if not courses: sys.exit(f'Approved entry has no course: {ident}')
        entries.append(dict(id=ident, term=term, sense=sense, definition=definition, subject=subject, courses=courses, note=note or '', source=source_url or '', aliases=aliases.get(ident, []), links=links.get(ident, [])))
unknown = set(approved) - seen
if unknown: sys.exit(f'Unknown approved IDs: {sorted(unknown)}')
out.write_text(json.dumps({'version': 1, 'entries': entries}, ensure_ascii=False, indent=2) + '\n')
print(f'{len(seen)} source entries; {len(entries)} approved; {len(issues)} entries without course flags')
for issue in issues: print(issue)
