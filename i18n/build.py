#!/usr/bin/env python3
"""Genera los diccionarios a partir de las frases (es | en | eu | ca | gl):
  strings.txt -> ../i18n.js      (app: diccionario + runtime.js)
  web.txt     -> ../i18n-web.js  (presentación y privacidad: solo diccionario)
                 ../i18n-core.js (runtime.js solo, para las páginas web)"""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
LANGS = ['en', 'eu', 'ca', 'gl']

def read(name):
    D = {l: {} for l in LANGS}
    for n, line in enumerate(open(os.path.join(H, name), encoding='utf-8'), 1):
        line = line.rstrip('\n')
        if not line.strip() or (line.startswith('#') and ' | ' not in line):
            continue
        c = [x.strip() for x in line.split(' | ')]
        assert len(c) == 5, f'{name} línea {n}: {len(c)} columnas: {line[:80]}'
        for l, v in zip(LANGS, c[1:]):
            if v:
                D[l][c[0]] = v
    return D

def js(D):
    return json.dumps(D, ensure_ascii=False, separators=(',', ':'))

HEAD = '/* generado por i18n/build.py: no editar a mano */\n'
rt = open(os.path.join(H, 'runtime.js'), encoding='utf-8').read()
app, web = read('strings.txt'), read('web.txt')
def w(name, txt):
    open(os.path.join(H, '..', name), 'w', encoding='utf-8').write(HEAD + txt)
    print(name, len(txt) // 1024, 'KB')
w('i18n.js', 'window.I18N_DICT=' + js(app) + ';\n' + rt)
w('i18n-web.js', '(function(D){if(window.I18N&&I18N.add)I18N.add(D);else window.I18N_DICT=D})(' + js(web) + ');\n')
w('i18n-core.js', rt)
print({l: (len(app[l]), len(web[l])) for l in LANGS})
