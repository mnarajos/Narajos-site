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
aliases.update({"SCI-1333": ["Golgi", "Golgi body"], "SCI-1343": ["counter-current flow"], "SCI-1345": ["alveoli"], "SCI-1347": ["micelles"], "SCI-1349": ["Interstitial fluid"], "SCI-1351": ["Histone"], "SCI-1352": ["RNA splicing"], "SCI-1353": ["nondisjunction"], "SCI-1357": ["RuBP"], "SCI-1358": ["GP"], "SCI-1364": ["Mycorrhiza"], "SCI-1366": ["Saprobiont"], "SCI-1368": ["IAA"], "SCI-1375": ["SAN", "SA node"], "SCI-1376": ["AVN", "AV node"], "SCI-1382": ["Sex linkage", "sex linked"], "SCI-1384": ["Chi-squared test", "chi squared"], "SCI-1390": ["Frameshift"], "SCI-1392": ["Induced pluripotent stem cell", "iPS cells", "iPS"], "SCI-1393": ["Small interfering RNA"], "SCI-1395": ["Transformation (genetics)"], "SCI-1397": ["DNA hybridisation"], "SCI-1398": ["Variable number tandem repeat", "VNTR", "variable number tandem repeats"], "SCI-1399": ["Threshold potential"], "SCI-1401": ["nodes of Ranvier"], "SCI-1402": ["powerstroke"], "SCI-1403": ["Aquaporin"], "SCI-1405": ["Palindromic DNA sequence"], "SCI-1406": ["I-band"], "SCI-1407": ["H-zone"], "SCI-1417": ["Gill lamella", "gill lamellae", "lamella"], "SCI-1419": ["proximal tubule"], "SCI-1420": ["collecting ducts"], "SCI-1422": ["posterior pituitary gland"], "SCI-1424": ["Root nodule"], "SCI-1427": ["Sympathetic nervous system"], "SCI-1428": ["Parasympathetic nervous system"]})
aliases.update({"SCI-1131": ["linked", "linked genes"], "SCI-1431": ["Synthesis phase"], "SCI-1433": ["cotransport"], "SCI-1435": ["chylomicrons"], "SCI-1437": ["coronary artery"], "SCI-1441": ["chiasmata"], "SCI-1447": ["ADH"], "SCI-1448": ["codominance"], "SCI-1450": ["protooncogene"], "SCI-1452": ["Schwann cells"], "SCI-1453": ["Taq"], "SCI-1456": ["ribosomal translocation"], "SCI-1458": ["capsomeres"], "SCI-1462": ["PVR"], "SCI-1463": ["tracheae"], "SCI-1464": ["estrogen"], "SCI-1468": ["windpipe"]})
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
# Terms that only Triple students need carry a "Triple only" tag in the GCSE dictionary.
triple_list = root / 'data/science-dictionary/triple-only.json'
triple = json.loads(triple_list.read_text()) if triple_list.exists() else []
by_id = {entry['id']: entry for entry in entries}
for ident in triple:
    if 'gcse' not in by_id.get(ident, {}).get('courses', []): sys.exit(f'Triple-only ID must be an approved GCSE entry: {ident}')
    by_id[ident]['triple'] = True
unknown = set(approved) - seen
if unknown: sys.exit(f'Unknown approved IDs: {sorted(unknown)}')
out.write_text(json.dumps({'version': 1, 'entries': entries}, ensure_ascii=False, indent=2) + '\n')
print(f'{len(seen)} source entries; {len(entries)} approved; {len(issues)} entries without course flags')
for issue in issues: print(issue)
