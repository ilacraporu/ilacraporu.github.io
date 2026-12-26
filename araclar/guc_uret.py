"""EK-4/A'dan (tsv) marka başına tablet/kapsül gücü listesini üretir. Kullanım: python3 -I guc_uret.py ek4a.tsv ilaclar.js > guc.js"""
import re,sys,json
tsv,ilac=sys.argv[1:3]
on=json.loads(re.search(r'const ON\s*=\s*(\[\[.*?\]\]);',open(ilac,encoding='utf8').read(),re.S).group(1))
tr=lambda s:s.upper().replace('İ','I').replace('Ş','S').replace('Ğ','G').replace('Ü','U').replace('Ö','O').replace('Ç','C')
mar=sorted({m for o in on for m in o[3].split(',') if m},key=len,reverse=True)
g={}
for l in open(tsv,encoding='utf8'):
    c=l.rstrip('\n').split('\t')
    if len(c)<9 or not re.match(r'^[A-ZÇĞİÖŞÜ]',c[2] or '') : continue
    pasif=c[8].strip()
    ad=tr(re.sub(r'\s+',' ',c[2]))
    m=next((m for m in mar if ad.startswith(tr(m)) and re.match(r'[\s\d]',ad[len(tr(m)):] or ' ')),None)
    if not m or pasif: continue
    k=ad[len(tr(m)):]
    q=re.search(r'(\d+(?:[.,]\d+)?(?:\s*(?:MG|MCG|µG|UG))?(?:\s*[/+]\s*\d+(?:[.,]\d+)?(?:\s*(?:MG|MCG))?)*)',k)
    if not q: continue
    s='/'.join(re.sub(r'[.,]0+$','',x.replace(',','.')) for x in re.findall(r'\d+(?:[.,]\d+)?',q.group(1)))
    g.setdefault(m,set()).add(s)
key=lambda s:[float(x) for x in s.split('/')]
o={m:'|'.join(sorted(v,key=key)) for m,v in sorted(g.items())}
print('/* Marka başına ödeme listesindeki güçler (mg). Kaynak: EK-4/A, 14.12.2026. araclar/guc_uret.py ile üretilir. */')
print('const GUC = {\n'+',\n'.join(f'  {json.dumps(m,ensure_ascii=False)}: {json.dumps(v)}' for m,v in o.items())+'\n};')
sys.stderr.write(f'{len(o)}/{len(mar)} marka; eksik: '+', '.join(m for m in mar if m not in o)+'\n')
