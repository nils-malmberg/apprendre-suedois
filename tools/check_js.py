#!/usr/bin/env python3
"""Vérifie l'équilibrage des parenthèses/accolades/crochets d'un fichier JS
(en ignorant commentaires et chaînes). Usage : python3 tools/check_js.py <fichier.js>
"""
import re
import sys

path = sys.argv[1]
src = open(path, encoding='utf-8').read()
s = re.sub(r'/\*.*?\*/', '', src, flags=re.S)
s = re.sub(r"'(?:[^'\\]|\\.)*'", "''", s)
s = re.sub(r'"(?:[^"\\]|\\.)*"', '""', s)
s = re.sub(r'`(?:[^`\\]|\\.)*`', '``', s, flags=re.S)

ok = True
for a, b in [('(', ')'), ('{', '}'), ('[', ']')]:
    ca, cb = s.count(a), s.count(b)
    status = 'OK' if ca == cb else 'DESEQUILIBRE'
    if ca != cb:
        ok = False
    print(f'{a}{b}: {ca}/{cb} {status}')

print('OK' if ok else 'ECHEC', path)
sys.exit(0 if ok else 1)
