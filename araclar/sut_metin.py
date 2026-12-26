"""Konsolide SUT metninden (düz metin) kartlarda gösterilen madde metinlerini üretir.
Kullanım: python3 -I sut_metin.py sut.txt ek4f.txt > ../kaynak/veri/sut-metin.js
Her madde (dosya, başlangıç ifadesi, bitiş ifadesi) ile bulunur; ifade bulunamazsa betik durur."""
import json, re, sys
C, F = (open(p, encoding='utf-8').read().split('\n') for p in sys.argv[1:3])
def ara(L, bas, son, i0=0):
    i = next((n for n in range(i0, len(L)) if re.match(r'\W*' + bas, L[n])), None)
    if i is None: sys.exit('Madde bulunamadı: ' + bas)
    j = next((n for n in range(i + 1, len(L)) if re.match(r'\W*' + son, L[n])), None) if son else i + 1
    if j is None: sys.exit('Madde sonu bulunamadı: ' + bas)
    return L[i:j]
def duz(l):
    t = '\n'.join(re.sub(r'\s+', ' ', x).strip() for x in l if x.strip())
    return re.sub(r'\n\(\d+\)$', '', re.sub(r'\n(?=[a-zçğıöşü]\w{2,})', ' ', t))
def fikra(l, a, b):  # maddenin (a) fıkrasından (b) fıkrasına kadar
    i = next(n for n, x in enumerate(l) if x.strip().startswith(f'({a})'))
    j = next((n for n in range(i + 1, len(l)) if l[n].strip().startswith(f'({b})')), len(l))
    return l[i:j]
e = re.escape
M = {'3.3.2': (r'3\.3\.2 -', r'3\.3\.3|3\.4'), '4.2.1.A': (r'4\.2\.1\.A -', r'4\.2\.1\.B'), '4.2.2': (r'4\.2\.2 -', r'4\.2\.3'), '4.2.7': (r'4\.2\.7 -', r'4\.2\.8'), '4.2.11': (r'4\.2\.11 -', r'4\.2\.12'),
 '4.2.15.A': (r'4\.2\.15\.A', r'4\.2\.15\.B'), '4.2.15.B': (r'4\.2\.15\.B', r'4\.2\.15\.C'), '4.2.15.C': (r'4\.2\.15\.C', r'4\.2\.15\.Ç'), '4.2.15.D-1': (r'4\.2\.15\.D-1', r'4\.2\.15\.D-2'), '4.2.15.D-2': (r'4\.2\.15\.D-2', r'4\.2\.15\.E'),
 '4.2.17.A': (r'4\.2\.17\.A', r'4\.2\.17\.B'), '4.2.24.A': (r'4\.2\.24\.A', r'4\.2\.24\.B'), '4.2.24.B': (r'4\.2\.24\.B', r'4\.2\.24\.C|4\.2\.25'), '4.2.25': (r'4\.2\.25', r'4\.2\.26'), '4.2.28.A-1': (r'4\.2\.28\.A-1', r'4\.2\.28\.A-2'), '4.2.28.B': (r'4\.2\.28\.B', r'4\.2\.28\.C'), '4.2.28.C': (r'4\.2\.28\.C', r'4\.2\.28\.Ç|4\.2\.28\.D'), '4.2.28.D': (r'4\.2\.28\.D', r'4\.2\.29|4\.2\.28\.E'),
 '4.2.29': (r'4\.2\.29', r'4\.2\.30'), '4.2.35.A': (r'4\.2\.35\.A', r'4\.2\.35\.B|4\.2\.36'), '4.2.36': (r'4\.2\.36', r'4\.2\.37'), '4.2.38': (r'4\.2\.38', r'4\.2\.39'), '4.2.41': (r'4\.2\.41', r'4\.2\.42'), '4.2.52': (r'4\.2\.52', r'4\.2\.53|\(2\)'), '4.2.58': (r'4\.2\.58', r'4\.2\.59'), '4.2.74': (r'4\.2\.74', r'4\.2\.75|4\.3')}
FK = {'4.1.1 (8)': (r'4\.1\.1 -', r'4\.1\.2 -', 8, 9), '4.1.4 (3)': (r'4\.1\.4 -', r'4\.1\.5|4\.2 ', 3, 4), '4.2.16 (6)': (r'4\.2\.16', r'4\.2\.17', 6, 7)}
EF = {'EK-4/F 1': 1, 'EK-4/F 7': 7, 'EK-4/F 22': 22, 'EK-4/F 44': 44, 'EK-4/F 45': 45, 'EK-4/F 51': 51}
o = {k: duz(ara(C, *v)) for k, v in M.items()}
o.update({k: duz(fikra(ara(C, a, b), x, y)) for k, (a, b, x, y) in FK.items()})
o.update({k: duz(ara(F, rf'{n}\.\s', rf'{n+1}\.\s' if n != 51 else r'5[23]\.\s')) for k, n in EF.items()})
print('/* SUT madde metinleri: konsolide tebliğden birebir. Elle düzenlenmez; araclar/sut_metin.py üretir. */\nconst SUTM = ' + json.dumps(dict(sorted(o.items())), ensure_ascii=False, indent=0) + ';')
