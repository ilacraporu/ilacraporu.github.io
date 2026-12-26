"""Kaynakları tek dosyalık index.html'e birleştirir. Kullanım: python3 yap.py  →  index.html (site), cikti/artefakt.html (önizleme)"""
import base64, hashlib, json, pathlib, re, subprocess, sys
KOK = pathlib.Path(__file__).parent; K = KOK / 'kaynak'
oku = lambda p: (K / p).read_text(encoding='utf-8')
sira = json.loads(oku('sira.json'))
FONT = [('Inter-latin-ext.woff2', 'U+0100-017F,U+2080-2089'), ('Inter-latin.woff2', 'U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215')]
font = ''.join(f"@font-face{{font-family:Metin;font-weight:400 800;font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((K/'fontlar'/f).read_bytes()).decode()}) format('woff2');unicode-range:{r}}}\n" for f, r in FONT)
stil = re.sub(r'\n\s*', '', re.sub(r'/\*.*?\*/', '', oku('stil.css'), flags=re.S))
kod = '\n'.join(re.sub(r'(?m)^\s*/\*.*?\*/\s*$', '', oku(f)) for f in sira['motor'] + sira['arayuz'])
kod = re.sub(r'\n[ \t]*(?=\n)', '', kod)
assert '</script' not in kod.lower()
d = subprocess.run(['node', '--check', '-'], input='{' + kod + '}', text=True, capture_output=True)
if d.returncode: sys.exit('Sözdizimi hatası, index.html değiştirilmedi:\n' + d.stderr[-600:])
SITE = """<meta name="robots" content="noindex"><link rel="canonical" href="https://ilacraporu.github.io/">
<meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline';script-src 'unsafe-inline';img-src 'self' data:;manifest-src 'self';worker-src 'self';font-src data:;base-uri 'none';form-action 'none'">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='5' fill='%2314304f'/%3E%3Cpath d='M9 8h14M9 14h14M9 20h9' stroke='%23fff' stroke-width='3'/%3E%3C/svg%3E">
<link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="manifest" href="manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="İlaç Raporu"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">"""
def yaz(site):
    h = oku('sablon.html')
    for a, b in (('<!--SITE-->', site), ('/*STIL*/', font + stil), ('/*KOD*/', kod)):
        assert h.count(a) == 1, a
        h = h.replace(a, b)
    return h
ara = lambda f: (KOK / 'araclar' / f).read_text(encoding='utf-8')
sutt = re.search(r"SUTT = '([^']+)'", kod)[1]
ozet = hashlib.sha256((yaz(SITE) + ara('cevrimdisi.js') + ara('sw.js')).encode()).hexdigest()[:12]
ek = re.sub(r'(?m)^/\*.*?\*/\n', '', ara('cevrimdisi.js')).replace('@@SUTT@@', sutt).replace('@@SURUM@@', ozet)
(KOK / 'index.html').write_text(yaz(SITE + '\n<script>' + ek + '</script>'), encoding='utf-8')
(KOK / 'sw.js').write_text(ara('sw.js').replace('@@SURUM@@', ozet), encoding='utf-8')
(KOK / 'cikti').mkdir(exist_ok=True); (KOK / 'cikti' / 'artefakt.html').write_text(yaz(''), encoding='utf-8')
print('index.html', (KOK / 'index.html').stat().st_size, 'bayt')
