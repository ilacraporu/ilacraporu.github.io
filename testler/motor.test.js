const { M, t, bitir, gfr, cg, krGfr, krCg, vir, calis, ilac, yeni, adlar } = require('./ortak');
const HT = { hp_ht: 1, acl: 'y', hya: '55', hci: 'e', hkg: '80', hcr: '1', hk: '4,3', hko: 'y', hsk: '165', hdk: '95' };
const DM = { hp_dm: 1, acl: 'y', hya: '55', hci: 'e', hkg: '80', hcr: '1', ha1: '8,1' };
const LD = { hp_ldl: 1, acl: 'y', hya: '55', hci: 'e', hkg: '80', hcr: '1', hl1: '200', hkv: 1 };
const KB = { hp_kb: 1, acl: 'y', h3a: 1, hya: '55', hci: 'e', hkg: '80', hcr: '1,6', hk: '4,3', hac: '350', hko: 'y', hra: 1 };
const KY = { hp_ky: 1, acl: 'y', hya: '60', hci: 'e', hkg: '80', hcr: '1', hk: '4,3', hsk: '125', hnb: '75', hko: 'y', hny: 1, hef: '35' };
const AF = { hp_af: 1, acl: 'y', hya: '72', hci: 'e', hkg: '80', hcr: '1' };
const OS = { hp_ost: 1, acl: 'y', hya: '70', hci: 'k', hkg: '65', hcr: '0,8', hT: '3', hge: 'y' };
const TI = { hp_tir: 1, acl: 'y', hya: '45', hci: 'k', hkg: '65', hge: 'y', hts: '15', ht4: 1 };
const AS = { hp_ast: 1, acl: 'y', hya: '40', hci: 'k' };
const F = { HT, DM, LD, KB, KY, AF, OS, TI, AS }, K9 = { hci: 'k', hge: 'y', hya: '35' };
const dur = (o, sev) => o.seviye !== sev ? `seviye ${o.seviye}, beklenen ${sev}` : yeni(o).length ? 'yeni ilaç var: ' + adlar(yeni(o)) : o.recete ? 'ilaç listesi kopyalanabiliyor' : /Kontrol: \d/.test(o.vizit) ? 'kontrol tarihi verildi' : o.bol.some(b => b.r.kw) ? 'kontrol haftası kaldı' : '';
const serbest = (o, n = 1) => o.seviye ? `beklenmeyen ${o.seviye}` : o.kapali ? 'kilitli: ' + JSON.stringify(o.bol.map(b => [b.k, (b.r.kl || []).map(x => x[0]), b.r.engel])) : yeni(o).length < n ? 'yeni ilaç yok: ' + o.bol.map(b => b.r.v) : '';
const var_ = (o, re) => re.test(adlar(yeni(o))) ? '' : `${re} beklenirdi; çıkan: ${adlar(yeni(o)) || o.bol.map(b => b.r.v + (b.r.engel || '')).join('; ')}`;
const yok = (o, re) => re.test(adlar(yeni(o))) ? `${re} verilmemeliydi: ${adlar(yeni(o))}` : '';
/* aynı hasta, etken durum olmadan ilacı almalı; yoksa “verilmedi” testi anlamsızdır */
const karsi = (taban, degisik, re) => ve(!re.source.startsWith('^$') && var_(calis(taban), re) && 'karşı kanıt yok: ' + var_(calis(taban), re), yok(calis(degisik), re));
const ve = (...a) => a.find(Boolean) || '';

/* 1. Geri bildirimdeki iki vaka */
const V1 = { ...HT, ...DM, hya: '68', hsk: '210', hdk: '120' };
t('Vaka 1: hipertansif acil DM tedavisini de durdurur', () => { const o = calis({ ...V1, acl: 'v', a_go: 1 }); return ve(dur(o, 'acil'), /göğüs ağrısı/i.test(o.vizit) && /210\/120/.test(o.vizit) ? '' : 'vizit notunda gerekçe yok', /metformin/i.test(o.vizit) ? 'vizit notunda metformin' : ''); });
t('Vaka 1: bulgu kalkınca güncel girdiyle yeniden hesaplar', () => { const o = calis({ ...V1, acl: 'y' }); return ve(serbest(o, 2), var_(o, /metformin/i), /ACİLE/.test(o.vizit) ? 'eski acil karar kaldı' : ''); });
t('Vaka 2: metabolik acil HT tedavisini de durdurur', () => { const o = calis({ ...HT, ...DM, acl: 'v', a_me: 1 }); return ve(dur(o, 'acil'), /sartan|amlodipin/i.test(o.vizit) ? 'vizit notunda antihipertansif' : ''); });
t('Vaka 2: SGLT2i kullananda ketoasidoz uyarısı', () => /SGLT2i/.test(calis({ ...HT, ...DM, t_sgi: 1, acl: 'v', a_me: 1 }).vizit) ? '' : 'uyarı yok');
/* 2. Her acil bulgu, her tanıda */
Object.keys(F).forEach((f, i) => { const b = ['a_go', 'a_no', 'a_me', 'a_ka', 'a_as', 'a_an', 'a_kr', 'a_di'][i % 8]; t(`Acil bulgu ${b} + ${f}`, () => dur(calis({ ...F[f], acl: 'v', [b]: 1 }), 'acil')); });
t('Acil “Var” seçildi, bulgu seçilmedi: yine durur', () => dur(calis({ ...HT, acl: 'v' }), 'acil'));
t('Üç tanı + acil bulgu: hiçbiri ilaç vermez', () => dur(calis({ ...HT, ...DM, ...LD, acl: 'v', a_no: 1 }), 'acil'));
t('Acil, eksik veriyle de çalışır (yalnız tanı + bulgu)', () => dur(calis({ hp_ht: 1, acl: 'v', a_go: 1 }), 'acil'));
t('18 yaş altında acil yine öne geçer', () => dur(calis({ hp_dm: 1, hya: '12', acl: 'v', a_me: 1 }), 'acil'));
t('Acilde kronik ilaç kestirilmez', () => { const o = calis({ ...HT, ...DM, t_met: '2', t_ras: '2', acl: 'v', a_go: 1 }); return ilac(o).some(i => i.t == 'Kes') ? 'kes önerisi var' : ''; });
t('Yalnız TA ≥180/110, acil bulgu yok: acil sayılmaz', () => serbest(calis({ ...HT, hsk: '190', hdk: '112' })));
/* 3. Sayısal acil ve aynı gün eşikleri: alt / tam / üst */
const esik = (ad, taban, alan, liste) => liste.forEach(([x, s]) => t(`${ad} ${x} → ${s || 'durdurmaz'}`, () => { const o = calis({ ...taban, [alan]: String(x) }); return s ? dur(o, s) : o.seviye ? 'beklenmeyen ' + o.seviye : ''; }));
esik('Potasyum', HT, 'hk', [['5,9', ''], ['6', 'acil'], ['6,1', 'acil'], ['2,4', 'acil'], ['2,5', 'gun'], ['2,9', 'gun'], ['3', '']]);
esik('Gebede sistolik', { ...HT, ...K9, hge: 'g', hdk: '95' }, 'hsk', [['159', ''], ['160', 'acil']]);
esik('Gebede diyastolik', { ...HT, ...K9, hge: 'g', hsk: '150' }, 'hdk', [['109', ''], ['110', 'acil']]);
esik('Açlık glukozu', { ...DM, hke: 'n' }, 'hak', [['599', ''], ['600', 'acil'], ['53', 'gun'], ['54', '']]);
esik('Sistolik', { ...HT, hdk: '55' }, 'hsk', [['89', 'gun'], ['90', '']]);
esik('Nabız', KY, 'hnb', [['39', 'gun'], ['40', ''], ['129', ''], ['130', 'gun']]);
esik('CK katı', { ...LD, t_st: 'a20', t_ka: 1 }, 'hck', [['10', ''], ['10,1', 'gun']]);
[[14.9, 'onc'], [15.1, undefined]].forEach(([g, s]) => t(`eGFR ${g} → ${s || 'durdurmaz'}`, () => { const o = calis({ ...DM, hcr: krGfr(55, false, g) }); return o.seviye === s ? '' : 'seviye ' + o.seviye; }));
t('Keton pozitif → acil', () => dur(calis({ ...DM, ha1: '12', hke: 'p' }), 'acil'));
t('Akut böbrek hasarı şüphesi HT + DM’yi durdurur', () => dur(calis({ ...HT, ...DM, hak_i: 1 }), 'gun'));
t('KY dekompansasyonu eşlik eden DM tedavisini durdurur', () => dur(calis({ ...KY, ...DM, hde: 1 }), 'acil'));
t('Gizli alanda kalan acil bulgu sayılmaz', () => calis({ ...HT, acl: 'y', a_go: 1 }).seviye ? 'gizli alan hesaba katıldı' : '');
/* 4. Eksik veri kilidi: her zorunlu alan tek tek silinir */
const EK = { HT: ['acl', 'hya', 'hci', 'hsk', 'hdk', 'hcr', 'hk', 'hkg', 'hko'], DM: ['acl', 'hya', 'hci', 'hcr', 'ha1'], LD: ['acl', 'hya', 'hci', 'hcr', 'hl1'], KY: ['acl', 'hcr', 'hk', 'hnb', 'hsk', 'hef'], AF: ['acl', 'hya', 'hkg', 'hcr'], TI: ['acl', 'hts', 'hge'], OS: ['acl', 'hcr', 'hkg'] };
for (const f in EK) { t(`Taban hasta ${f} öneri alır`, () => f == 'AF' || f == 'OS' ? '' : serbest(calis(F[f]))); EK[f].forEach(a => t(`${f}: ${a} eksikse ilaç ve kopya yok`, () => { const v = { ...F[f] }; delete v[a]; const o = calis(v); return ve(yeni(o).length ? 'ilaç var: ' + adlar(yeni(o)) : '', o.recete ? 'kopya var' : '', a == 'hya' && o.bol[0].r.kl == null ? 'eksik listesi yok' : ''); })); }
t('55 yaş altı kadında gebelik sorulmadan HT ilacı yok', () => { const o = calis({ ...HT, hci: 'k', hya: '40' }); return yeni(o).length ? 'ilaç var' : ''; });
t('HbA1c ≥10’da keton bakılmadan ilaç yok', () => { const o = calis({ ...DM, ha1: '10,5' }); return ve(yeni(o).length ? adlar(yeni(o)) : '', JSON.stringify(o.bol[0].r.kl).includes('Keton') ? '' : 'keton istenmedi'); });
/* 4b. Kılavuz karşılaştırması: ESC KY 2026, KDIGO 2024, ADA/EASD 2022, ETA 2025, NOGG 2021 */
{ const met = o => JSON.stringify(o.bol.map(b => b.r)), kys = ef => calis({ ...KY, hef: ef }), a = o => adlar(yeni(o));
  ['20', '40', '41', '49'].forEach(ef => t(`KY EF %${ef}: dört grup`, () => ['pril|sartan', 'metoprolol', 'spironolakton', 'gliflozin'].find(x => !new RegExp(x, 'i').test(a(kys(ef)))) || ''));
  ['50', '65'].forEach(ef => t(`KY EF %${ef}: yalnız MRA ve SGLT2i`, () => ve(var_(kys(ef), /spironolakton/i), var_(kys(ef), /gliflozin/i), yok(kys(ef), /pril|sartan|metoprolol/i))));
  t('KY EF %50: nabız zorunlu değil', () => { const v = { ...KY, hef: '55' }; delete v.hnb; return serbest(calis(v)); });
  [['40', 0], ['41', 1], ['49', 1], ['60', 1]].forEach(([ef, x]) => t(`KY EF %${ef}: SUT ${x ? 'EF koşulu karşılanmıyor' : 'EF engeli yok'}`, () => /SUT EF ≤%40 arar/.test(met(kys(ef))) == !!x ? '' : met(kys(ef)).slice(0, 300)));
  t('KY EF %60 + HT: tansiyon tedavisi KY’ye ertelenmez, MRA tek satır', () => { const o = calis({ ...HT, ...KY, hsk: '165', hdk: '95', hef: '60' }); return ve(var_(o, /amlodipin/i), (a(o).match(/spironolakton/gi) || []).length == 1 ? '' : 'MRA sayısı: ' + a(o)); });
  t('KY EF tam %50 + HT: HFpEF sayılır, amlodipin verilir', () => var_(calis({ ...HT, ...KY, hsk: '165', hdk: '95', hef: '50' }), /amlodipin/i));
  t('KY EF %35 + HT: amlodipin eklenmez', () => yok(calis({ ...HT, ...KY, hsk: '165', hdk: '95' }), /amlodipin/i));
  t('KY EF %60 + HT dirençli: spironolakton iki kez yazılmaz', () => { const o = calis({ ...HT, ...KY, hsk: '165', hdk: '95', hef: '60', t_ras: '4', t_kkb: '10', t_diu: 't' }); const n = (a(o).match(/spironolakton/gi) || []).length; return n == 1 ? '' : n + ': ' + a(o); });
  t('KY EF %60 + KBH: ACEİ/ARB KBH’den gelir, SGLT2i tek satır', () => { const o = calis({ ...KB, ...KY, hcr: '1,6', hef: '60', t_ras: '0' }); return ve(var_(o, /pril|sartan/i), (a(o).match(/gliflozin/gi) || []).length == 1 ? '' : a(o)); });
  t('EF %3 reddedilir', () => kys('3').p.gec.length ? '' : 'kabul edildi');
  t('KBH: ACEİ/ARB sonrası 2–4 hafta', () => /2–4 hafta sonra KB, kreatinin/.test(met(calis({ ...KB, hra: 0 }))) ? '' : 'yok');
  t('Bazal insülin başlarken SU kesilir', () => { const l = ilac(calis({ ...DM, ha1: '11', hke: 'n', t_met: '2', t_su: '2' })); const s = l.find(i => /sülfonil|gliklazid/i.test(i.ad)); return ve(l.some(i => /insülin/i.test(i.ad) && i.t == 'Yeni') ? '' : 'insülin yok', s && s.t == 'Kes' ? '' : 'SU: ' + JSON.stringify(s)); });
  const lt = (d, x = {}) => calis({ ...TI, ht4: 0, hlv: 'e', hts: '8', hkg: '60', hlt: d, ...x });
  t('LT4 100 µg, 60 kg (1,67): artırılır', () => ilac(lt('100')).some(i => i.t != 'Aynı') ? '' : 'artmadı');
  t('LT4 112,5 µg, 60 kg (1,88): önce uyum ve emilim', () => ve(yeni(lt('112,5')).length ? a(lt('112,5')) : '', /emilimi araştır/.test(met(lt('112,5'))) ? '' : 'ileti yok'));
  t('Osteoporoz: yüksek riskte 10 yıl', () => /oral 10, IV 6 yıl/.test(met(calis(OS))) ? '' : 'yok'); }
/* 5. Geçersiz ve olağandışı değer */
[['hcr', '88', 'µmol/L'], ['hk', '43', 'olanaksız'], ['hya', '155', 'olanaksız'], ['hkg', '12abc', 'okunamadı'], ['hsk', '1.6.5', 'okunamadı'], ['hdk', '170', 'düşük olmalı'], ['hcr', '-1', 'olanaksız']].forEach(([a, x, m]) => t(`HT: ${a}=${x} reddedilir`, () => { const o = calis({ ...HT, [a]: x }); return ve(o.p.gec.some(z => z[1].includes(m)) ? '' : 'ileti: ' + JSON.stringify(o.p.gec), yeni(o).length ? 'ilaç var' : '', o.recete ? 'kopya var' : ''); }));
t('Nokta ve virgül aynı sonucu verir', () => calis({ ...HT, hk: '4.3' }).recete === calis(HT).recete ? '' : 'farklı');
t('Olağandışı ama olanaklı değer uyarı verir', () => calis({ ...HT, hcr: '5,5' }).p.sup.length ? '' : 'uyarı yok');
t('Erkekte kalmış gebelik bilgisi yok sayılır', () => { const o = calis({ ...HT, hge: 'g' }); return ve(o.p.gebe ? 'erkek gebe' : '', var_(o, /sartan/i)); });
t('Gebelik + 70 yaş uyumsuzluğu kilitler', () => { const o = calis({ ...HT, hci: 'k', hya: '70', hge: 'g' }); return yeni(o).length ? 'ilaç var' : ''; });
/* 6. Böbrek eşikleri: ham değerle */
const met = (g, k) => calis({ ...DM, ...(k ? { t_met: '2' } : {}), hcr: krGfr(55, false, g) });
[[45.1, 1], [44.9, 0], [30.1, 0]].forEach(([g, v]) => t(`Metformin başlama, eGFR ${g}: ${v ? 'verilir' : 'verilmez'}`, () => v ? var_(met(g), /metformin/i) : yok(met(g), /metformin/i)));
t('Metformin kullanan, eGFR 29,9: kes', () => ilac(met(29.9, 1)).some(i => /metformin/i.test(i.ad) && i.t == 'Kes') ? '' : adlar(ilac(met(29.9, 1))));
t('Metformin tam doz, eGFR 40: doz azalt', () => { const o = met(40, 1); return ilac(o).some(i => /metformin/i.test(i.ad) && (i.t == 'Azalt' || /1000 mg\/gün|500 mg 2x1|2x500|1x/.test(i.ad + i.doz))) ? '' : ilac(o).map(i => i.ad + i.doz + i.t).join('|'); });
t('SGLT2i, eGFR 19,9: başlanmaz', () => karsi(KB, { ...KB, hcr: krGfr(55, false, 19.9) }, /gliflozin/i));
t('SGLT2i, eGFR 20,5 + ACR 350: verilir', () => var_(calis({ ...KB, hcr: krGfr(55, false, 20.5) }), /empagliflozin/i));
const ap = o => { const i = yeni(o).find(i => /apiksaban/i.test(i.ad)); return i ? i.ad + ' ' + i.doz : ''; };
const afx = { ...AF, hp_ht: undefined, hya: '76', y1: 1 };
t('Apiksaban standart 5 mg 2x1', () => /5 mg/.test(ap(calis(afx))) && !/2,5/.test(ap(calis(afx))) ? '' : ap(calis(afx)) || calis(afx).bol[0].r.v);
t('Apiksaban ≥80 yaş + ≤60 kg: 2,5 mg', () => /2,5 mg/.test(ap(calis({ ...afx, hya: '80', hkg: '60' }))) ? '' : ap(calis({ ...afx, hya: '80', hkg: '60' })));
t('Apiksaban 79 yaş + 60 kg: tek ölçüt, 5 mg', () => /2,5/.test(ap(calis({ ...afx, hya: '79', hkg: '60' }))) ? 'gereksiz doz azaltma' : '');
t('Apiksaban ≥80 yaş + 61 kg, kreatinin 1,4: 5 mg', () => /2,5/.test(ap(calis({ ...afx, hya: '80', hkg: '61', hcr: '1,1' }))) ? 'gereksiz doz azaltma' : '');
t('Apiksaban CrCl 29,9: 2,5 mg', () => /2,5/.test(ap(calis({ ...afx, hcr: krCg(76, 80, false, 29.9) }))) ? '' : ap(calis({ ...afx, hcr: krCg(76, 80, false, 29.9) })));
t('Apiksaban CrCl 14,9: verilmez', () => karsi(afx, { ...afx, hcr: krCg(76, 80, false, 14.9) }, /apiksaban/i));
t('Bifosfonat CrCl 34,9: alendronat verilmez', () => karsi(OS, { ...OS, hcr: krCg(70, 65, true, 34.9) }, /alendronat/i));
const bd = (c, ad) => (M.BD(c, 80, 60, 80, 1, c)[0].find(x => x[0].startsWith(ad)) || [])[1];
[['Ramipril', 50, 50.1, /1,25/, /2,5 mg ile başla/], ['Pramipeksol', 50, 50.1, /2x0,125/, /3x0,125/], ['Solifenasin', 30, 30.1, /En çok 5/, /gerekirse 10/], ['Enoksaparin (tedavi)', 30, 30.1, /1 mg\/kg günde 1/, /ayarı yok/], ['Olmesartan', 60, 60.1, /En çok 20/, /ayarı yok/], ['Rosuvastatin', 59.9, 60, /5 mg ile başla/, /ayarı yok/], ['Rosuvastatin', 29.9, 30, /Kontrendike/, /5 mg ile başla/], ['Alendronat', 34.9, 35, /Önerilmez/, /ayarı yok/], ['Pregabalin', 29.9, 30, /25–50/, /75 mg/], ['Memantin', 49.9, 50, /10 mg/, /20 mg/], ['Duloksetin', 29.9, 30, /Kontrendike/, /ayarı yok/], ['Rivaroksaban', 49.9, 50, /15 mg/, /20 mg/], ['Dabigatran', 29.9, 30, /Kontrendike/, /mg/], ['Perindopril', 59.9, 60, /2,5 mg\/gün/, /5 mg ile/]].forEach(([ad, a, b, x, y]) => t(`Böbrek dozu ${ad} CrCl ${a} / ${b}`, () => x.test(bd(a, ad)) && y.test(bd(b, ad)) ? '' : `${bd(a, ad)} / ${bd(b, ad)}`));
/* 7. Hesaplayıcılar: elle hesaplanmış değerler */
const ya = (x, y, e = .05) => Math.abs(x - y) <= e ? '' : `${x} ≠ ${y}`;
t('CKD-EPI 2021 erkek 50 yaş kr 1,0 → 91,7', () => ya(M.ckdepi(50, 1, false), 91.7, .1)); t('CKD-EPI 2021 kadın 60 yaş kr 0,6 → 102,7', () => ya(M.ckdepi(60, .6, true), 102.69, .1));
t('CKD-EPI 2021 kadın 70 yaş kr 1,1 → 54,1', () => ya(M.ckdepi(70, 1.1, true), 54.06, .1)); t('Cockcroft-Gault kadın 70 yaş 65 kg kr 1,1 → 48,8', () => ya(M.cockcroft(70, 65, 1.1, true), 48.83)); t('Cockcroft-Gault erkek 40 yaş 72 kg kr 1 → 100', () => ya(M.cockcroft(40, 72, 1, false), 100, 1e-9));
t('BKİ 80 kg 160 cm → 31,25', () => ya(M.bki(80, 160), 31.25, 1e-9)); t('Devine erkek 180 cm → 75,0', () => ya(M.idealKilo(180, false), 74.99, .02)); t('Devine kadın 160 cm → 52,4', () => ya(M.idealKilo(160, true), 52.38, .02)); t('Düzeltilmiş kilo 120 kg, ideal 75 → 93', () => ya(M.duzeltilmisKilo(120, 75), 93, 1e-9)); t('Friedewald 240/50/150 → 160', () => ya(M.friedewald(240, 50, 150), 160, 1e-9)); t('Friedewald TG ≥400: hesaplanmaz', () => M.friedewald(240, 50, 400) == null ? '' : 'değer var'); t('Kreatinin 88,4 µmol/L → 1 mg/dL', () => ya(M.umolMgdl(88.4), 1, 1e-9));
t('Gösterim: 29,96 “30” diye yuvarlanmaz', () => M.yu(29.96) == '29,9' ? '' : M.yu(29.96)); t('Gösterim: 60 → 60', () => M.yu(60) == '60' ? '' : M.yu(60));
[[90, 'G1'], [89.9, 'G2'], [60, 'G2'], [59.9, 'G3a'], [45, 'G3a'], [44.9, 'G3b'], [30, 'G3b'], [29.9, 'G4'], [15, 'G4'], [14.9, 'G5']].forEach(([g, e]) => t(`KBH evresi ${g} → ${e}`, () => M.evreG(g) == e ? '' : M.evreG(g)));
t('Kilo yokken CrCl sınırlı ilaçta doz verilmez', () => { const v = { ...HT }; delete v.hkg; return yeni(calis(v)).length ? 'ilaç var' : ''; });
t('Tek eGFR ile KBH tedavisi başlanmaz', () => { const v = { ...KB }; delete v.h3a; delete v.hra; return karsi(KB, v, /./); });
/* 8. Gebelik, plan, emzirme */
const GEB = /sartan|pril|spironolakton|statin|gliflozin|gliptin|gliklazid|glimepirid|apiksaban|dronat|fibrat|ezetimib|indapamid|\bHCT\b/i;
for (const [d, n] of [['g', 'gebe'], ['p', 'plan'], ['e', 'emzirme']]) for (const f of ['HT', 'DM', 'LD', 'KB', 'KY', 'AF']) t(`${f} + ${n}: sakıncalı ilaç yok`, () => karsi({ ...F[f], hsk: '150', hdk: '95', ...(f == 'AF' ? { ...afx } : K9) }, { ...F[f], ...(f == 'AF' ? { ...afx } : {}), ...K9, hsk: '150', hdk: '95', hge: d }, f == 'DM' && d != 'p' ? /metformin|gliklazid/i : f == 'DM' ? /^$|gliklazid|gliflozin|gliptin/i : GEB));
t('Gebelik + HT 150/95: metildopa', () => var_(calis({ ...HT, ...K9, hge: 'g', hsk: '150', hkc: 'y' }), /metildopa/i));
t('Gebe, ACEİ kullanıyor: kes uyarısı', () => { const o = calis({ ...HT, ...K9, hge: 'g', hsk: '150', t_ras: '2' }); return ilac(o).some(i => i.t == 'Kes' && /ACEİ/i.test(i.ad)) || /ACEİ.*kes/i.test(o.vizit) ? '' : o.vizit; });
t('Gebe, statin kullanıyor: kes', () => /statin.*kes|kes.*statin/i.test(calis({ ...LD, ...K9, hge: 'g', t_st: 'a20' }).vizit) ? '' : calis({ ...LD, ...K9, hge: 'g', t_st: 'a20' }).vizit);
/* 9. Etkileşim ve mükerrer */
const X = (f, x) => ({ ...f, x_di: 'v', [x]: 1 });
t('Lityum + HT: ACEİ/ARB/tiyazid engellenir', () => ve(karsi(HT, X(HT, 'x_li'), /sartan|pril|HCT|indapamid/i), /Lityum/.test(calis(X(HT, 'x_li')).vizit) ? '' : 'gerekçe yok'));
t('Verapamil + KY: beta bloker engellenir', () => karsi(KY, X(KY, 'x_vd'), /metoprolol|bisoprolol/i));
t('Siklosporin: statin engellenir', () => karsi(LD, X(LD, 'x_sk'), /statin/i)); t('Gemfibrozil: statin engellenir', () => karsi(LD, X(LD, 'x_gm'), /statin/i));
t('CYP3A4 inhibitörü: atorvastatin 40–80 verilmez', () => karsi(LD, X(LD, 'x_cy'), /atorvastatin (40|80)/i)); t('K tutan ilaç + KY: MRA engellenir', () => karsi(KY, X(KY, 'x_kt'), /spironolakton/i));
t('Rifampisin/karbamazepin + AF: YOAK engellenir', () => karsi(afx, X(afx, 'x_in'), /apiksaban/i)); t('Antikoagülan kullanan AF: ikinci YOAK başlanmaz', () => karsi(afx, X(afx, 'x_ok'), /apiksaban/i));
t('Antiagregan + YOAK: kanama uyarısı', () => calis(X(afx, 'x_aa')).uyari.some(x => /kanama/i.test(x)) ? '' : 'uyarı yok'); t('Antiagregan + varfarin (HT hastası): uyarı', () => calis({ ...X(HT, 'x_aa'), x_ok: 1 }).uyari.some(x => /Antiagregan \+ antikoagülan/.test(x)) ? '' : 'uyarı yok');
t('NSAİİ + HT: uyarı', () => calis(X(HT, 'x_ns')).uyari.some(x => /NSAİİ/.test(x)) ? '' : 'uyarı yok'); t('Digoksin + KY: izlem uyarısı', () => calis(X(KY, 'x_dg')).uyari.some(x => /Digoksin/.test(x)) ? '' : 'uyarı yok');
t('“Başka ilaç: hayır” seçilince eski işaretler sayılmaz', () => var_(calis({ ...HT, x_di: 'y', x_li: 1 }), /sartan/i));
t('ACEİ ile ARB birlikte önerilmez (HT + KY)', () => { const l = adlar(ilac(calis({ ...HT, ...KY, hsk: '165', t_ras: '4' })).filter(i => i.t != 'Kes')); return /ARB|sartan/i.test(l) && /ACEİ|pril/i.test(l) ? l : ''; });
t('HT + KY: beta bloker, MRA iki kez yazılmaz', () => { const r = calis({ ...HT, ...KY, hsk: '165' }); const l = (r.recete || '').split('\n').filter(x => /^(metoprolol|spironolakton)/i.test(x)); return l.length > 2 ? l.join() : ''; });
t('DM + KBH: SGLT2i listede bir kez', () => { const r = calis({ ...DM, ...KB, t_met: '2' }).recete || ''; return (r.match(/gliflozin/gi) || []).length > 1 ? r : ''; });
t('SU + insülin: hipoglisemi uyarısı', () => { const o = calis({ ...DM, t_su: '1', t_in: 'b', hiu: '20', t_met: '2', hak: '120', ha1: '7,8' }); return /SU/.test(JSON.stringify(o.uyari)) || /hipoglisemi/i.test(JSON.stringify(o.bol)) ? '' : 'uyarı yok'; });
for (const f of ['HT', 'DM', 'LD', 'AF']) t(`Karaciğer yetmezliği + ${f}: riskli ilaç başlanmaz`, () => f == 'HT' ? yok(calis({ ...HT, ...K9, hge: 'g', hsk: '150', hkc: 'v' }), /metildopa/i) : karsi({ ...F[f], ...(f == 'AF' ? afx : {}) }, { ...F[f], ...(f == 'AF' ? afx : {}), hkc: 'v' }, /metformin|statin|gliklazid|apiksaban|gliflozin/i));
t('Etkileşim sorulmadıysa sonuçta belirtilir', () => /Kontrol edilmedi: diğer ilaçlar/.test(calis(HT).recete) ? '' : 'yazmıyor'); t('Alerji varsa uyarı', () => calis({ ...HT, x_al: 'v' }).uyari.some(x => /alerji/i.test(x)) ? '' : 'yok');
/* 10. Çoklu hastalık */
t('HT + anjiyoödem: ACEİ yok', () => karsi({ ...HT, t_ras: '1' }, { ...HT, t_ras: '1', hko: 'a' }, /pril|ACEİ/i)); t('HT + K 5,2: ACEİ/ARB başlanmaz', () => karsi(HT, { ...HT, hk: '5,2' }, /pril|sartan/i));
t('HT + gut: tiyazid başlanmaz', () => karsi({ ...HT, hsk: '185' }, { ...HT, hsk: '185', hgu: 1 }, /HCT|indapamid|tiyazid/i)); t('HT ≥80 yaş, kırılgan: tek ilaç', () => { const o = calis({ ...HT, hya: '84', hkr: 1, hsk: '170' }); return yeni(o).length == 1 && !/\+/.test(adlar(yeni(o))) ? '' : adlar(yeni(o)); });
t('HT + ortostatik düşme: tek ilaç veya sevk', () => { const o = calis({ ...HT, hya: '72', t_or: 1 }); return yeni(o).length <= 1 && !/\+/.test(adlar(yeni(o))) ? '' : adlar(yeni(o)); });
t('DM + ASKVH: SGLT2i öne geçer', () => var_(calis({ ...DM, hkv: 1, t_met: '2' }), /gliflozin/i)); t('DM + ağır hipoglisemi: SU başlanmaz', () => karsi({ ...DM, t_met: '2' }, { ...DM, hhg: 1, t_met: '2' }, /gliklazid|glimepirid/i));
t('ASKVH: LDL 200’de statin önerilir', () => var_(calis(LD), /statin/i)); t('LDL yüksek + ALT 5 kat: statin başlanmaz', () => karsi(LD, { ...LD, hat: '5' }, /statin/i));
t('18 yaş altı: karar aracı ilaç vermez', () => { const o = calis({ ...HT, hya: '17' }); return ve(o.cocuk ? '' : 'çocuk değil', yeni(o).length ? 'ilaç var' : '', o.recete ? 'kopya var' : ''); }); t('18 yaş: erişkin sayılır', () => calis({ ...HT, hya: '18' }).cocuk ? 'çocuk sayıldı' : '');
t('Vizit notu girilmeyen değeri uydurmaz', () => /HbA1c|LDL|TSH|nabız/.test(calis(HT).vizit) ? calis(HT).vizit : ''); t('Reçete metni monoterapi yetersizliği iddia etmez', () => /yetersiz/i.test(calis(HT).recete) ? 'iddia var' : '');
/* 11. SUT koşul araçları */
const A = (id, v) => { M.ayarla(v); return M.A[id].r(); };
[[{}, 190, 's'], [{}, 191, 'c'], [{ r1: 1, r3: 1 }, 160, 's'], [{ r1: 1, r3: 1 }, 161, 'c'], [{ r1: 1, r2: 1, r3: 1 }, 130, 's'], [{ r1: 1, r2: 1, r3: 1 }, 131, 'c']].forEach(([x, l, c]) => t(`Statin SUT eşiği ${Object.keys(x).length} risk, LDL ${l}`, () => A('statin', { ...x, l1: String(l), l2: String(l + 5) }).c == c ? '' : A('statin', { ...x, l1: String(l), l2: String(l + 5) }).v));
[[70, 's'], [71, 'c']].forEach(([l, c]) => t(`Statin + ASKVH/DM, LDL ${l}`, () => A('statin', { ask: 1, l1: String(l) }).c == c ? '' : A('statin', { ask: 1, l1: String(l) }).v));
t('Yüksek doz statin ilk rapor: uzman', () => A('statin', { stD: 'y', ask: 1, l1: '120' }).c == 's' ? '' : 'yanlış'); t('Yüksek doz statin 24 ay sonrası: AHU devam', () => A('statin', { stD: 'y', stG: 'd', y24: 1 }).c == 'd' ? '' : 'yanlış');
[[64, '2,9', 'n'], [64, '3', 's'], [65, '2,4', 'n'], [65, '2,5', 's'], [74, '1', 'n'], [75, '1', 's']].forEach(([y, T, c]) => t(`Osteoporoz SUT: ${y} yaş T −${T}`, () => A('op', { oy: String(y), ot: T }).c == c ? '' : A('op', { oy: String(y), ot: T }).v));
t('T skoru artı değer eksi sayılmaz', () => A('op', { oy: '66', ot: '2,8', otp: 1 }).c == 'n' ? '' : 'artı T eksi sayıldı'); [[23, 's'], [24, 'd']].forEach(([a, c]) => t(`Klopidogrel ${a}. ay`, () => A('klop', { ka: String(a) }).c == c ? '' : 'yanlış'));
[['40', 's'], ['41', 'n']].forEach(([f, c]) => t(`SGLT2i KY, EF %${f}`, () => A('sglt', { se: 'ky', ef: f, gf: '60', ny: 1, st: 1 }).c == c ? '' : A('sglt', { se: 'ky', ef: f, gf: '60', ny: 1, st: 1 }).v)); [['199', 'n'], ['200', 's']].forEach(([a, c]) => t(`SGLT2i KBH, ACR ${a}`, () => A('sglt', { se: 'kb', ac: a, gf: '50', a3: 1, ra: 1 }).c == c ? '' : 'yanlış'));
t('CrCl 29: kullandığı rosuvastatin atorvastatine çevrilir', () => { const o = calis({ ...LD, t_st: 'r20', hcr: krCg(55, 80, false, 29) }); return ve(var_(o, /atorvastatin/i), yok(o, /rosuvastatin/i)); });
t('CrCl 31: kullandığı rosuvastatin 10 zorunlu değiştirilmez', () => /kontrendike/.test(JSON.stringify(calis({ ...LD, t_st: 'r10', hcr: krCg(55, 80, false, 31) }).bol)) ? 'gereksiz değişim' : '');
t('Kreatinin yokken KBH notunda eGFR iddiası yok', () => /undefined|NaN/.test(calis({ hp_kb: 1, acl: 'y', hya: '60', hac: '700' }).vizit) ? 'bozuk metin' : '');
/* Vaka yanıtları kural motoruyla uyumlu: [vaka metninin başı, araç, girdiler, beklenen renk, sonuçta geçmesi gereken ifade, doğru seçenekte geçmesi gereken ifade] */
[['58 yaş, tip 2 DM, statin', 'statin', { l1: '92', ask: 1 }, 'c', /AHU düzenler/, /AHU düzenler/],
['45 yaş, risk faktörü yok', 'statin', { l1: '204', l2: '198' }, 'c', /AHU düzenler/, /karşılar/],
['67 yaş, HT, sigara', 'statin', { l1: '148', l2: '152', r1: 1, r3: 1 }, 's', />160/, /Karşılamaz.*160/],
['66 yaş, HT, babası', 'statin', { l1: '138', l2: '144', r1: 1, r2: 1, r3: 1 }, 'c', /AHU düzenler/, /Karşılar.*130/],
['Atorvastatin 20 mg raporu bitti', 'statin', { stG: 'd' }, 'c', /Yeni LDL gerekmez/, /Yenile/],
['58 yaş, HT; DM', 'statin', { stG: 'a', l1: '142', l2: '145', r1: 1 }, 's', />190/, /karşılamaz/],
['KAH, atorvastatin 20 mg ile', 'statin', { stD: 'y', l1: '88', ask: 1 }, 's', /sevk et/, /sevk et/],
['Mİ sonrası 26 aydır', 'statin', { stD: 'y', stG: 'd', y24: 1 }, 'd', /Devam raporunu AHU/, /AHU devam/],
['48 yaş, muayenede', 'ht', { sk: '126', dk: '78', ya: '48' }, 'n', /altında/, /Düzenlenmez/],
['Doğrulanmış yeni HT', 'ht', { sk: '152', dk: '96', ya: '50' }, 'c', /etken madde yeterli/, /gerekmez/],
['Yeni tanı HT, 164', 'ht', { sk: '164', dk: '102', ya: '50', hi: 'k' }, 'c', /yalnız doğruysa/, /doğru olmaz/],
['Perindopril öksürtüyor', 'ht', { sk: '150', dk: '92', ya: '50', hi: 'b' }, 'c', /etken madde yeterli/, /etken madde yeter/],
['84 yaş, kırılgan', 'ht', { sk: '152', dk: '78', ya: '84', kr: 1 }, 'n', /≥160/, /başlama/],
['Metformin 1000 mg/gün', 'sglt', { sg: 'd', gf: '88' }, 'n', /maksimum/, /2000/],
['Metformin 2000 mg + gliklazid', 'sglt', { sg: 's', gf: '80', mx: 1 }, 's', /endokrin veya iç/, /sevk/],
['Tip 2 DM, metformin 1000 mg, HbA1c %6,8', 'sglt', { se: 'kb', gf: '42', ac: '290', a3: 1, ra: 1 }, 's', /nefrolojili/, /nefrolojili/],
['Yalnız metformin kullanan', 'strip', { sp: 'o' }, 'c', /3 ayda en fazla 100/, /3 ayda en fazla 100/],
['Metforminli hastaya bazal', 'strip', { sp: 'i' }, 'c', /150/, /150/]].forEach(([bs, id, v, c, r, dg]) => t('Vaka ↔ kural: ' + bs, () => { const l = M.VAKA.filter(x => x.s.startsWith(bs)); if (l.length != 1) return l.length + ' vaka bulundu'; const o = A(id, v), m = JSON.stringify(o); return o.c != c ? 'renk ' + o.c + ' ' + o.v : !r.test(m) ? 'kural: ' + m.slice(0, 200) : dg.test(l[0].o[l[0].d]) ? '' : 'yanıt: ' + l[0].o[l[0].d]; }));
bitir('Motor');
