/* Arama sorgusunu çözümleme ve doz doğrulama. DOM kullanmaz. */
const norm = s => s.toLocaleLowerCase('tr').replace(/[ıİ]/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[âî]/g, m => m == 'â' ? 'a' : 'i').replace(/ph/g, 'f').replace(/th/g, 't').replace(/c/g, 'k').replace(/x/g, 'ks').replace(/w/g, 'v');
const slug = e => norm(e).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const _s = '\\d+(?:[.,]\\d+)?', _b = 'mg|mkg|µg|μg|ug|gr|g', _f = 'film kapli tablet|film tablet|ftb|tablet|tab|tb|kapsul|kaps|kap|sase|adet|ampul|flakon|kalem|kartus|kutu|doz';
const FORM = new RegExp(`(^|\\s)(${_f}|film|kapli|mg|mkg|ml|iu|surup|damla|krem|merhem|inhaler|sprei|sprey|\\.)(?=\\s|$)`, 'g');
const ESAD = { forksiga: 'forziga' };
/* → h: ham, s: ilaç adı, d: doz (mg), kb: birleşik güç "5/160", br: birim, adet, hacim (ml, IU, %) */
const sorgu = q => {
  const h = norm(q).replace(/\s+/g, ' ').trim(), o = { h, d: null }, say = x => +x.replace(',', '.');
  let s = ' ' + h + ' ', m;
  const al = (re, f) => { m = s.match(re); if (m) { f(m); s = s.replace(m[0], ' '); } };
  al(new RegExp(`\\s(\\d+)\\s*(?:${_f})(?=\\s)`), m => { o.adet = +m[1]; });
  al(new RegExp(`\\s(?:%\\s*(${_s})|(${_s})\\s*%)(?=\\s)`), m => { o.hacim = '%' + (m[1] || m[2]); });
  al(new RegExp(`\\s(${_s})\\s*(ml|iu|unite|u)(?=\\s)`), m => { o.hacim = m[1] + ' ' + m[2]; });
  al(new RegExp(`\\s(${_s})(?:\\s*(?:${_b}))?((?:\\s*[/+]\\s*${_s}(?:\\s*(?:${_b}))?)+)(?=\\s)`), m => { o.kb = [m[1], ...m[2].match(new RegExp(_s, 'g'))].map(say).join('/'); o.br = (m[0].match(new RegExp(`(${_b})\\s*$`)) || [])[1]; });
  if (!o.kb) { const dz = m => { o.d = say(m[1]); o.br = m[2] && ({ 'µg': 'µg', 'μg': 'µg', ug: 'µg', mkg: 'µg', g: 'g', gr: 'g' }[m[2]] || 'mg'); }; al(new RegExp(`\\s(${_s})\\s*(${_b})(?=\\s)`), dz); if (o.d == null) al(new RegExp(`\\s(${_s})()(?=\\s)`), dz); if (o.br == 'g') { o.d *= 1000; o.br = 'mg'; } }
  o.s = s.replace(FORM, ' ').replace(/\s+/g, ' ').trim();
  for (const a in ESAD) o.s = o.s.replace(a, ESAD[a]);
  if (!o.s) { o.s = h; o.d = null; o.kb = undefined; }
  o.dvar = o.d != null || !!o.kb;
  return o;
};
/* Güç doğrulaması yalnız tablet ve kapsülde anlamlıdır. */
const SIVI = /insülin|inhaler|formoterol|salmeterol|vilanterol|indakaterol|glikopironyum|tiotropium|umeklidinyum|salbutamol|enoksaparin|tinzaparin|bemiparin|nadroparin|merhem|parenteral|latanoprost|timolol|denosumab|zoledron|liraglutid|eksenatid|estradiol|estriol|progesteron|glukagon|göz/i;
const MKGR = /levotiroksin|kalsitriol|kalsidol/i;
const etkenGuc = {};
ON.forEach(([e, , , m]) => { etkenGuc[e] = SIVI.test(e) ? null : [...new Set((m || '').split(',').flatMap(x => (GUC[x] || '').split('|')).filter(Boolean))].sort((a, b) => parseFloat(a) - parseFloat(b) || parseFloat(a.split('/')[1]) - parseFloat(b.split('/')[1])); });
const gucler = o => { if (!o.e || SIVI.test(o.e)) return null; const l = o.t == 0 && GUC[o.g] ? GUC[o.g].split('|') : etkenGuc[o.e]; return l && l.length ? l : null; };
/* true: listede var, false: yok, null: denetlenemez */
const dozVar = (o, Q) => {
  const l = gucler(o); if (!Q.dvar || !l) return null;
  const mk = MKGR.test(o.e);
  let d = Q.d; if (d != null && mk && Q.br == 'mg') d *= 1000; if (d != null && !mk && Q.br == 'µg') return false;
  const esit = (a, b) => Math.abs(a - b) < 1e-6, par = x => x.split('/').map(y => +y.replace(',', '.'));
  if (Q.kb) { const a = par(Q.kb).sort((x, y) => x - y); return l.some(x => { const b = par(x).sort((x, y) => x - y); return a.length == b.length && a.every((z, i) => esit(z, b[i])); }); }
  return l.some(x => { const p = par(x); return p.some(y => esit(y, d)); });
};
const dozYaz = Q => Q.kb ? Q.kb.replaceAll('.', ',') + ' mg' : Q.d != null ? String(Q.d).replace('.', ',') + ' ' + (Q.br || 'mg') : '';
/* ICD-10 */
const icdKod = q => { const m = q.trim().toUpperCase().replace('İ', 'I').match(/^([A-Z])(\d\d)(?:[.,]?(\d{1,2}))?$/); return m && { h: m[1], n: +m[2], a: m[3] || '' }; };
const ICDX = { hipertansiyon: 'I10-I13, I15', koroner: 'I20-I25, I44-I45, I47-I50, Z95', 'yuksek-statin': 'E78', 'demans-norolojik': 'F00-F03, G30, G40, G20, G63.2', antidepresan: 'F31-F34, F40-F43', colyak: 'K90.0', inflamatuar: 'K50-K52, M05, M06, M32', katilimli: 'K21, K25-K27, H81', dmah: 'I26, I80, I82', klopidogrel: 'I20-I21, I25.1, I63, I70.2, Z95.5', 'gut-fmf': 'E85.0, M10-M11', strip: 'E10-E14, O24, E16', diyabet: 'E10-E14', 'diger-sevk': 'H40, N32, N39.4, E61, D50', prolaktin: 'E22.1', osteoporoz: 'M80-M82' };
const icdUy = (k, c) => [...(ICDX[k.id] || k.icd).matchAll(/([A-Z])(\d\d)(?:\.(\d+))?(?:[–-](?:[A-Z])?(\d\d))?/g)].some(m => m[1] == c.h && c.n >= +m[2] && c.n <= +(m[4] || m[2]) && (!m[3] || !c.a || c.a[0] == m[3][0]));
const icdM = k => /[A-Z]\d/.test(k.icd) ? k.icd : ICDX[k.id];
const ICDT = { N40: 'bf' };
/* Kısaltma ve sınıf adları → kartlar */
const KISA = {}; Object.entries({ ht: 'hipertansiyon', dm: 'diyabet dpp4-sglt2 analog-insulin strip', 't2dm tip2dm': 'diyabet dpp4-sglt2 analog-insulin strip', koah: 'koah', af: 'yoak', ky: 'sglt2-ky-kbh koroner', kbh: 'sglt2-ky-kbh', 'dvt pe pte vte': 'dmah yoak', 'sglt2 sglt2i sglt-2': 'dpp4-sglt2 sglt2-ky-kbh', 'dpp4 dpp4i dpp-4': 'dpp4-sglt2', 'arb acei ace kkb': 'hipertansiyon', 'yoak noak doak': 'yoak', dmah: 'dmah', kah: 'koroner klopidogrel', aks: 'klopidogrel koroner', fmf: 'gut-fmf', 'ra ibh': 'inflamatuar', kmy: 'osteoporoz', hl: 'statin yuksek-statin ezetimib-fibrat', statin: 'statin yuksek-statin', 'ssri snri': 'antidepresan', 'laba lama iks': 'koah astim', hrt: 'hrt', bifosfonat: 'osteoporoz' }).forEach(([a, k]) => a.split(' ').forEach(x => { KISA[norm(x)] = k.split(' '); }));
