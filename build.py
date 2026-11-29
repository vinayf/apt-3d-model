#!/usr/bin/env python3
"""Concatenate src/ into a single self-contained index.html."""
from pathlib import Path
s = Path(__file__).parent / 'src'
r = lambda n: (s / n).read_text()
out = (r('head.html') + r('A.js') + r('B.js') + r('helpers.js')
       + "\n/* ============================================================\n   FURNITURE LIBRARY  (local front = +z, centred on origin)\n   ============================================================ */\n"
       + r('lib.js') + r('main.js'))
(Path(__file__).parent / 'index.html').write_text(out)
print('built index.html', len(out), 'bytes')
