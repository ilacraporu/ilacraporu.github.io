/* Girdiden hasta nesnesi. gec: olanaksız/okunamayan değer (kararı kilitler). sup: olağandışı değer (doğrulama ister). */
const PR = [['ht', 'Hipertansiyon'], ['dm', 'Tip 2 diyabet'], ['ldl', 'Hiperlipidemi'], ['tir', 'Hipotiroidi'], ['kb', 'KBH, proteinüri'], ['ky', 'Kalp yetersizliği'], ['af', 'AF'], ['ost', 'Osteoporoz'], ['ast', 'Astım']];
const PAD = Object.fromEntries(PR);
const I = (ad, doz, m, not = '') => ({ ad, doz, m: MK[m] || m, not });
const YT = (i, t) => i && ({ ...i, t });
const sut = (id, v) => { const o = S.v; S.v = v; try { return A[id].r(); } finally { S.v = o; } };
const rp = (c, v) => ({ c, v });
const MUAF = 'Raporu AHU düzenler.';
function hasta() {
  const gec = [], sup = [];
  const n = k => {
    const h = S.v[k]; if (h == null || String(h).trim() === '') return;
    const [ad, a, b, oa, ob] = ALAN[k], x = sayiOku(h);
    if (x == null) { gec.push([k, `${ad}: “${String(h).slice(0, 12)}” sayı olarak okunamadı`]); return; }
    if (k == 'hT') return Math.abs(x) <= 9 ? (B('hTp') ? Math.abs(x) : -Math.abs(x)) : void gec.push([k, `T skoru ${tr(x)} olanaksız`]);
    if (x < a || x > b) { gec.push([k, `${ad} ${tr(x)} olanaksız (beklenen ${tr(a)}–${tr(b)})${k == 'hcr' && x > 20 && x <= 1800 ? `; değer µmol/L ise ${tr(Math.round(umolMgdl(x) * 100) / 100)} mg/dL yaz` : ''}`]); return; }
    if (x < oa || x > ob) sup.push(`${ad} ${tr(x)} olağandışı: ölçümü ve birimi doğrula.`);
    return x;
  };
  const p = { gec, sup, ya: n('hya'), kg: n('hkg'), boy: n('hby'), cr: n('hcr'), K: n('hk'), sk: n('hsk'), dk: n('hdk'), nb: n('hnb'), ef: n('hef'), LD: n('hl1'), l2: n('hl2'), a1: n('ha1'), aks: n('hak'), ts: n('hts'), lt: n('hlt'), ac: n('hac'), T: n('hT'), tk: n('htk'), hd: n('hhd'), tg: n('htg'), sure: n('hdy'), iu: n('hiu'), ck: n('hck'), al: n('hat'), cins: S.v.hci || '', ge: S.v.hge || '' };
  if (!p.cins && 'gpe'.includes(p.ge || '-')) p.cins = 'k';
  if (p.cins == 'e') p.ge = '';
  p.gebe = p.ge == 'g'; p.plan = p.ge == 'p'; p.emz = p.ge == 'e'; p.kv = B('hkv') || B('hin'); p.sg = B('hsg'); p.ke = S.v.hke || '';
  for (const [k] of PR) p[k] = B('hp_' + k);
  /* ESC 2026: HFrEF EF <50, HFpEF EF ≥50. EF bilinmiyorsa düşük EF kuralları geçerlidir. */
  p.kyd = p.ky && !(p.ef >= 50); p.kyk = p.ky && p.ef >= 50;
  if (p.sk != null && p.dk != null && p.dk >= p.sk) { gec.push(['hdk', `Diyastolik (${p.dk}) sistolikten (${p.sk}) düşük olmalı`]); p.sk = p.dk = undefined; }
  if (p.sk != null && p.dk != null && p.sk - p.dk < 15) sup.push(`Kan basıncı ${tr(p.sk)}/${tr(p.dk)}: nabız basıncı çok dar, yeniden ölç.`);
  if (p.hd != null && p.tk != null && p.hd >= p.tk) { gec.push(['hhd', 'HDL, total kolesterolden düşük olmalı']); p.hd = p.tk = undefined; }
  if ((p.gebe || p.emz || p.plan) && p.ya > 55) gec.push(['hge', `Yaş ${tr(p.ya)} ile gebelik/emzirme bilgisi uyumsuz`]);
  if (p.ya != null && p.sure > p.ya) { gec.push(['hdy', 'Diyabet süresi yaştan uzun olamaz']); p.sure = undefined; }
  if (p.cr && p.ya && p.cins) { const o = bobrek(p.ya, p.kg, p.cr, p.cins == 'k', p.boy); p.gf = o.gf; p.cl = o.cl; p.cd = o.cd; }
  /* CrCl ve eGFR birbirinin yerine geçmez. b: ikisi de varken düşük olan (temkinli sınır); pc: yalnız CrCl. */
  if (p.cl != null) { p.b = Math.min(p.cl, p.gf); p.bt = p.b === p.cl ? 'CrCl' : 'eGFR'; p.pc = p.cl; } p.pt = 'CrCl';
  if (p.boy && p.kg) p.bmi = bki(p.kg, p.boy);
  p.st = p.ldl && (S.v.t_st || '0') != '0';
  if (p.LD == null && p.tk && p.hd && p.tg && !gec.some(x => x[0] == 'hl1')) { const x = friedewald(p.tk, p.hd, p.tg); if (x > 0) { p.LD = x; p.fr = true; } }
  if (p.tk && p.hd) p.nh = p.tk - p.hd;
  const E = []; if (!p.sk) E.push('sistolik'); if (!p.tk) E.push('total kolesterol'); if (!p.hd) E.push('HDL'); if (!p.ya) E.push('yaş'); if (!p.cins) E.push('cinsiyet');
  if (p.dm && p.ya < 70) { if (!p.a1) E.push('HbA1c'); if (!p.gf) E.push('kreatinin'); if (p.sure == null) E.push('diyabet süresi'); }
  p.sE = E; p.yok = p.kv ? 'ASKVH var, SCORE2 gerekmez' : p.st ? 'Statin altında SCORE2 kullanılmaz' : p.ya < 40 ? '40 yaş altında SCORE2 yok' : p.ya > 89 ? '89 yaş üstünde SCORE2-OP yok' : '';
  if (!E.length && !p.yok) { p.sy = skorHesap({ ya: p.ya, kad: p.cins == 'k', sg: p.sg, sk: p.sk, tk: p.tk / 38.67, hd: p.hd / 38.67, dm: p.dm, tani: p.dm ? p.ya - (p.sure || 0) : 0, a1: p.dm && p.a1 ? (p.a1 - 2.15) * 10.929 : 0, gf: p.gf || 90 }); p.sa = p.ya >= 70 ? 'SCORE2-OP' : p.dm ? 'SCORE2-Diabetes' : 'SCORE2'; }
  return p;
}
