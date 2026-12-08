#!/usr/bin/env python3
"""Genera ../i18n.js a partir de strings.txt (es | en | eu | ca | gl) y runtime.js."""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
LANGS = ['en', 'eu', 'ca', 'gl']
D = {l: {} for l in LANGS}
for n, line in enumerate(open(os.path.join(H, 'strings.txt'), encoding='utf-8'), 1):
    line = line.rstrip('\n')
    if not line.strip() or (line.startswith('#') and ' | ' not in line):
        continue
    c = [x.strip() for x in line.split(' | ')]
    assert len(c) == 5, f'línea {n}: {len(c)} columnas: {line[:80]}'
    for l, v in zip(LANGS, c[1:]):
        if v:
            D[l][c[0]] = v
rt = open(os.path.join(H, 'runtime.js'), encoding='utf-8').read()
out = '/* generado por i18n/build.py: no editar a mano */\nwindow.I18N_DICT=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n' + rt
open(os.path.join(H, '..', 'i18n.js'), 'w', encoding='utf-8').write(out)
print({l: len(D[l]) for l in LANGS}, len(out) // 1024, 'KB')
