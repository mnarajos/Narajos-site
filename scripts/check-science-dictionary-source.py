#!/usr/bin/env python3
"""Verify approved workbook rows regenerate the published data without changing it."""
import subprocess
import sys
from pathlib import Path
from shutil import copy2
from tempfile import TemporaryDirectory

root = Path(__file__).resolve().parent.parent
with TemporaryDirectory(prefix='narajos-dictionary-check-') as tmp:
    scratch = Path(tmp)
    for path in ('scripts/import-science-dictionary.py', 'data/science-dictionary/source.xlsx',
                 'data/science-dictionary/approved.json', 'data/science-dictionary/triple-only.json',
                 'data/science-dictionary/ocr-biology-a.json'):
        destination = scratch / path
        destination.parent.mkdir(parents=True, exist_ok=True)
        copy2(root / path, destination)
    (scratch / 'public/dictionary').mkdir(parents=True)
    subprocess.run([sys.executable, str(scratch / 'scripts/import-science-dictionary.py')], check=True)
    if (scratch / 'public/dictionary/data.json').read_bytes() != (root / 'public/dictionary/data.json').read_bytes():
        sys.exit('Published dictionary does not match the approved workbook and importer.')
print('Approved workbook reproduces the published dictionary byte for byte.')
