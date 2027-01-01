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
aliases.update({"SCI-1469": ["hydrogen ion", "H+", "H⁺"], "SCI-1470": ["iron ion", "Fe2+", "Fe²⁺"], "SCI-1471": ["sodium ion", "Na+", "Na⁺"], "SCI-1472": ["phosphate ion", "phosphate", "PO4", "PO₄³⁻"], "SCI-1473": ["calcium ion", "Ca2+", "Ca²⁺"], "SCI-1474": ["ammonium ion", "ammonium", "NH4+", "NH₄⁺"], "SCI-1475": ["nitrate ion", "nitrate", "NO3-", "NO₃⁻"]})
aliases.update({"SCI-1058": ["GPP"], "SCI-1061": ["NPP"], "SCI-1442": ["NPP"], "SCI-1443": ["GPP"]})
for key, values in {"SCI-0023": ["Antidiuretic hormone", "Vasopressin"], "SCI-0382": ["Fungi"], "SCI-0563": ["Motor neuron"], "SCI-0676": ["Blood plasma"], "SCI-0826": ["Sensory neuron"], "SCI-1182": ["Mitochondria"], "SCI-1332": ["RER"], "SCI-1333": ["Golgi body"], "SCI-1345": ["Alveoli"], "SCI-1375": ["SA node", "SAN", "Sino-atrial node"], "SCI-1401": ["Nodes of Ranvier", "Node of Ranvier"], "SCI-1404": ["Murein"], "SCI-1431": ["Synthesis phase"], "SCI-1460": ["Glycoproteins"], "SCI-1482": ["80 S"], "SCI-1487": ["Physiology"], "SCI-1495": ["Dual-energy X-ray absorptiometry", "DXA"], "SCI-1499": ["Blood circulatory system"], "SCI-1503": ["Hematopoiesis", "Haemopoiesis", "Hemopoiesis"], "SCI-1506": ["Peak flow"], "SCI-1507": ["EPO"], "SCI-1510": ["Type 1 diabetes mellitus"], "SCI-1513": ["CSF"], "SCI-1514": ["Fallopian tube"], "SCI-1517": ["LH"], "SCI-1518": ["FSH"], "SCI-1521": ["Prostate"], "SCI-1522": ["HRT", "Menopausal hormone therapy"], "SCI-1523": ["70 S"], "SCI-1524": ["Gram negative"], "SCI-1526": ["Hyphae"], "SCI-1533": ["Mucosa"], "SCI-1535": ["Log phase"], "SCI-1537": ["Phage"], "SCI-1539": ["Colonization resistance"], "SCI-1541": ["atria", "the atria"]}.items():
    aliases[key] = list(dict.fromkeys([*aliases.get(key, []), *values]))
aliases.update({"SCI-1543": ["H2", "H₂"], "SCI-1544": ["O2", "O₂"], "SCI-1545": ["CO2", "CO₂"], "SCI-1546": ["SO2", "SO₂"]})
for key, values in {"SCI-0078": ["Bacteria"], "SCI-0160": ["Chromosomes"], "SCI-0368": ["Fossils"], "SCI-0711": ["Producers"], "SCI-0758": ["Red blood cells"], "SCI-0805": ["Root hair cells"], "SCI-1161": ["Decomposers"], "SCI-1191": ["Chloroplasts"], "SCI-1214": ["Chromosomes"], "SCI-1238": ["Noble gases"], "SCI-1537": ["Bacteriophages"], "SCI-1547": ["telophase of mitosis"], "SCI-1549": ["microvilli"], "SCI-1550": ["guard cells"], "SCI-1551": ["gills"], "SCI-1552": ["positive phototropic response"], "SCI-1553": ["tracheoles"], "SCI-1558": ["nerve cell", "neuron"], "SCI-1559": ["sickle cell anaemia", "sickle cell anemia"], "SCI-1562": ["mammograms"], "SCI-1563": ["villi"], "SCI-1569": ["oral contraceptive pill"], "SCI-1570": ["halogens"]}.items():
    aliases[key] = list(dict.fromkeys([*aliases.get(key, []), *values]))
aliases.update({'SCI-0604': ['nutrients'], 'SCI-1575': ['colonies', 'bacterial colonies']})
aliases.update({'SCI-1585': ['ciliary muscle'], 'SCI-1586': ['suspensory ligament'], 'SCI-1587': ['short sightedness', 'short-sightedness'], 'SCI-1588': ['long sightedness', 'long-sightedness', 'hypermetropia'], 'SCI-1589': ['concave lens'], 'SCI-1590': ['convex lens']})
aliases.update({'SCI-0923': ['transition metals', 'transition element', 'transition elements'], 'SCI-0127': ['catalysts']})
aliases.update({'SCI-1593': ['main sequence'], 'SCI-1597': ['red super giant'], 'SCI-1603': ['redshift', 'red shift'], 'SCI-1604': ['Big Bang'], 'SCI-1598': ['supernovae'], 'SCI-1605': ['natural satellites'], 'SCI-1606': ['artificial satellites']})
aliases.update({'SCI-1607': ['lymphocytes'], 'SCI-1646': ['womb'], 'SCI-1639': ['cuttings', 'plant cutting', 'plant cuttings'], 'SCI-1629': ['ethylene'], 'SCI-1662': ['tertiary consumers'], 'SCI-1660': ['primary consumers'], 'SCI-1628': ['gibberellins'], 'SCI-1652': ['carnivores'], 'SCI-1651': ['herbivores'], 'SCI-1661': ['secondary consumers'], 'SCI-1613': ['magnesium ions', 'Mg2+', 'Mg²⁺'], 'SCI-1631': ['pituitary'], 'SCI-1654': ['biomass pyramid'], 'SCI-1634': ['nerve impulses', 'nervous impulse', 'nervous impulses'], 'SCI-1633': ['NH3', 'NH₃'], 'SCI-1632': ['kidneys'], 'SCI-1647': ['embryos'], 'SCI-1635': ['nucleotides'], 'SCI-1022': ['monoclonal antibodies'], 'SCI-1618': ['temperature control centre'], 'SCI-1615': ['fluorescent label'], 'SCI-1627': ['auxins'], 'SCI-1626': ['geotropism'], 'SCI-1657': ['fishing quotas', 'catch quota'], 'SCI-1610': ['aphids', 'greenfly'], 'SCI-1644': ['phosphate groups'], 'SCI-1650': ['CH4', 'CH₄'], 'SCI-1614': ['nitrate', 'nitrate ion', 'NO3-', 'NO₃⁻'], 'SCI-1643': ['proteins'], 'SCI-1656': ['fish stocks'], 'SCI-1608': ['hybridoma cell', 'hybridoma cells'], 'SCI-1636': ['DNA bases', 'base (DNA)'], 'SCI-1640': ['embryo transplantation'], 'SCI-1612': ['TMV'], 'SCI-1653': ['apex predators'], 'SCI-1637': ['triplet of bases', 'DNA triplet'], 'SCI-1645': ['carrier molecules'], 'SCI-1642': ['amino acids']})
aliases.update({'SCI-1666': ['nanometres', 'nanometer', 'nanometers', 'nm'], 'SCI-1667': ['maximum theoretical yield'], 'SCI-1774': ['cross-link', 'cross-links', 'crosslink'], 'SCI-1665': ['coarse particles', 'PM10'], 'SCI-0569': ['nanoparticles'], 'SCI-1689': ['iodide'], 'SCI-1675': ['hydrogen fuel cell'], 'SCI-1692': ['flame spectroscopy'], 'SCI-1669': ['gas molar volume'], 'SCI-1668': ['concentration in mol/dm³'], 'SCI-1687': ['chloride'], 'SCI-1688': ['bromide'], 'SCI-1672': ['pipette'], 'SCI-1673': ['end point', 'endpoint'], 'SCI-1690': ['sulfate'], 'SCI-1664': ['fine particles', 'PM2.5'], 'SCI-0985': ['actual yield'], 'SCI-1769': ['concordant', 'concordant titres'], 'SCI-1691': ['carbonate']})
aliases.update({'SCI-1717': ['fulcrum'], 'SCI-1724': ['ultrasonic waves'], 'SCI-1727': ['S wave', 'secondary wave'], 'SCI-1722': ['air pressure'], 'SCI-1726': ['P wave', 'primary wave'], 'SCI-1737': ['perfect black body'], 'SCI-1716': ['moment', 'turning moment']})
aliases.update({'SCI-0680': ['platelets'], 'SCI-1259': ['stem cells'], 'SCI-1757': ['heart valves'], 'SCI-1334': ['lysosomes'], 'SCI-1756': ['cilia'], 'SCI-1766': ['Geiger-Muller tube', 'Geiger Muller tube'], 'SCI-1767': ['microwaves'], 'SCI-0983': ['X-rays']})
aliases.update({'SCI-1529': ['Saprophytic', 'saprophytic nutrition']})
links = {'SCI-0253':[{'label':'Learn about diffusion', 'href':'/gcse/#lesson-b1-diffusion', 'course':'gcse'}],
         'SCI-1177':[{'label':'Learn about osmosis', 'href':'/science-catch-up/lesson/?topic=osmosis', 'course':'gcse'}],
         'SCI-0323':[{'label':'Learn about enzymes', 'href':'/science-catch-up/lesson/?topic=enzymes', 'course':'gcse'}]}
rows = list(load_workbook(source, read_only=True, data_only=True)['SCIENCE DICTIONARY'].values)
expected = ['Word', 'Sense / context', 'Student-friendly definition', 'Discipline', 'KS3 Y7–9', 'GCSE Trilogy Y9–11', 'OCR A Physics KS5', 'AQA Chemistry KS5', 'AQA Biology KS5', 'AAQ Human Biology KS5', 'Usage / course note (if needed)', 'Specification / curriculum reference', 'Entry ID']
if list(rows[0]) != expected: sys.exit('Unexpected workbook columns; review before importing.')
approved = json.loads(approvals.read_text())
if not isinstance(approved, dict): sys.exit('Approvals must map IDs to reviewed row hashes.')
ocr_tags = json.loads((root / 'data/science-dictionary/ocr-biology-a.json').read_text())
if not isinstance(ocr_tags, dict) or ocr_tags.get('course') != 'ocr-biology-a-h420' or not isinstance(ocr_tags.get('entries'), list):
    sys.exit('Invalid OCR Biology A course tags.')
ocr_ids = ocr_tags['entries']
if any(not isinstance(ident, str) for ident in ocr_ids) or len(set(ocr_ids)) != len(ocr_ids):
    sys.exit('OCR Biology A course tags must be unique entry IDs.')
if set(ocr_ids) - set(approved): sys.exit('OCR Biology A course tags must refer to approved entries.')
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
    if ident in ocr_ids: courses.append(ocr_tags['course'])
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
