/* Merkezi klinik güvenlik. Tanıdan bağımsızdır; bütün tanı bölümlerinden önce ve sonra çalışır.
   1) ACIL ve GUN kuralları rutin kararı durdurur.  2) KRIT eksik veriyi kilitler.  3) denetle() sonuçları birlikte sınar. */
const ACB = [
  ['a_go', 'Göğüs ağrısı, istirahatte nefes darlığı veya bayılma', 'göğüs ağrısı, istirahatte dispne veya senkop', ['112. EKG; AKS, aort diseksiyonu ve pulmoner emboliyi düşün.', 'SpO₂ düşükse oksijen, damar yolu, monitör†.']],
  ['a_no', 'Yeni nörolojik bulgu, görme kaybı, nöbet veya bilinç değişikliği', 'yeni nörolojik bulgu, görme kaybı, nöbet veya bilinç değişikliği', ['112. Belirtinin başlangıç saatini yaz.', 'Parmak ucu glukoz ölç; <70 ise önce glukoz ver†.']],
  ['a_me', 'Kusma, ketonüri veya dehidratasyon', 'kusma, ketonüri veya dehidratasyon', ['DKA/HHD dışlanmalı: glukoz, keton, kan gazı, elektrolit.', 'Damar yolu, izotonik sıvı†.']],
  ['a_ka', 'Aktif ciddi kanama', 'aktif ciddi kanama', ['Bası uygula; antikoagülan ve antiagreganın son doz saatini yaz.']],
  ['a_as', 'Ağır astım atağı', 'ağır astım atağı', ['Salbutamol 4–10 puf spacer ile, 20 dk arayla†; oksijen; prednizolon 40–50 mg†.', 'Konuşamama, SpO₂ <%92†, sessiz akciğer: 112.']],
  ['a_an', 'Dil, dudak veya boğazda şişme', 'dil, dudak veya boğazda şişme', ['Havayolunu değerlendir; anafilaksi bulgusu varsa adrenalin 0,5 mg IM†.', 'ACEİ/ARB kullanıyorsa acil ekibe bildir.']],
  ['a_kr', 'Şiddetli karın ağrısı', 'şiddetli karın ağrısı', ['Akut karın, pankreatit ve ketoasidozu düşün.']],
  ['a_di', 'Başka acil bulgu', 'acil bulgu', []]
];
/* d: acil (rutin karar yok) | gun (aynı gün değerlendirme; yeni ilaç ve doz artışı yok) | onc (öncelikli sevk; yeni ilaç yok) */
const kbYaz = p => `${p.sk != null ? tr(p.sk) : '?'}/${p.dk != null ? tr(p.dk) : '?'}`;
const KURAL_G = [
  ['tansiyon-gebe', 'acil', p => p.gebe && (p.sk >= 160 || p.dk >= 110), p => `Gebede kan basıncı ${kbYaz(p)}`, ['Ağır preeklampsi açısından acil değerlendirme; KHD’li merkeze sevk.']],
  ['k-yuksek', 'acil', p => p.K >= 6, p => `Potasyum ${tr(p.K)}`, ['Hemen EKG. Hemoliz olasılığı sevki geciktirmesin.', 'K yükselten ilaçları acil ekibe bildir (ACEİ/ARB, MRA, TMP-SMX, NSAİİ).']],
  ['k-dusuk', 'acil', p => p.K < 2.5, p => `Potasyum ${tr(p.K)}`, ['Hemen EKG; monitörlü yerine koyma gerekir.']],
  ['keton', 'acil', p => p.dm && p.ke == 'p', () => 'Keton pozitif', ['Ketoasidoz dışlanmalı: kan gazı, elektrolit. SGLT2i kullananda glukoz normal olabilir.']],
  ['glukoz', 'acil', p => p.aks >= 600, p => `Glukoz ${tr(p.aks)}`, ['Hiperosmolar durum dışlanmalı.']],
  ['ky-dekomp', 'acil', p => p.ky && B('hde'), () => 'Dekompanse kalp yetersizliği bulgusu', ['Oturur pozisyon, oksijen (SpO₂ düşükse), EKG†. Beta bloker başlama.']],
  ['aki', 'gun', () => B('hak_i'), () => 'Akut böbrek hasarı şüphesi', ['Kreatinin ve K’yı aynı gün tekrarla. Kreatinin sabit değilken CrCl ve eGFR geçersizdir.', 'Metformin, SGLT2i, ACEİ/ARB, diüretik ve NSAİİ’ye ara verme kararını aynı gün ver.']],
  ['ck', 'gun', p => p.ck > 10, p => `CK üst sınırın ${tr(p.ck)} katı`, ['Rabdomiyoliz: kreatinin, K, TİT aynı gün.']],
  ['k-3', 'gun', p => p.K >= 2.5 && p.K < 3, p => `Potasyum ${tr(p.K)}`, ['EKG, Mg; aynı gün yerine koyma planı†.']],
  ['hipotansiyon', 'gun', p => p.sk < 90, p => `Sistolik ${tr(p.sk)}`, ['Yeniden ölç. Sepsis, kanama, sıvı kaybı ve ilaç etkisini araştır.']],
  ['nabiz', 'gun', p => p.nb < 40 || p.nb >= 130, p => `Nabız ${tr(p.nb)}`, ['EKG aynı gün.']],
  ['hipoglisemi', 'gun', p => p.aks < 54, p => `Glukoz ${tr(p.aks)}`, ['Hemen 15–20 g hızlı karbonhidrat, 15 dk sonra tekrar ölç†.', 'SU veya insülin kullanıyorsa doz bugün azaltılmalı.']],
  ['kanama-yakin', 'gun', p => p.af && B('hka'), () => 'Yeni ciddi kanama veya koagülopati', ['Antikoagülan kararı aynı gün kardiyolojiyle.']],
  ['g5', 'onc', p => p.gf < 15, p => `eGFR ${yu(p.gf)}`, ['Nefroloji planı olmadan ilaç başlanmaz veya doz artırılmaz.']]
];
const SEV = { acil: ['Acile sevk et', 'Rutin ilaç kararı durduruldu.'], gun: ['Aynı gün değerlendir', 'Yeni ilaç ve doz artışı durduruldu.'], onc: ['Öncelikli sevk', 'Yeni ilaç ve doz artışı durduruldu.'] };
function tarama(p) {
  const o = [];
  if (S.v.acl == 'v') {
    const sec = ACB.filter(x => B(x[0]));
    (sec.length ? sec : [['', '', 'acil bulgu', ['Bulguyu aşağıdan seç; sevki bekletme.']]]).forEach(([id, , n, y]) => {
      const kb = p.sk >= 180 || p.dk >= 110, ya = [...y];
      if (kb && /^a_(go|no|di)?$/.test(id)) ya.push('Hipertansif acil: kan basıncını hızla düşürme, dil altı ilaç verme†.');
      if (id == 'a_kr' && p.tg >= 500) ya.push(`TG ${tr(p.tg)}: hipertrigliseridemik pankreatit olabilir.`);
      o.push({ id: id || 'acil', d: 'acil', n: n[0].toLocaleUpperCase('tr') + n.slice(1) + (kb ? `, kan basıncı ${kbYaz(p)}` : ''), y: ya });
    });
    if (B('t_sgi') && (B('a_me') || B('a_kr'))) o[0].y.push('SGLT2i kullanıyor: glukoz normalken de ketoasidoz olabilir; acil ekibe bildir.');
  }
  for (const [id, d, k, n, y] of KURAL_G) if (k(p)) o.push({ id, d, n: n(p), y });
  const s = { acil: 0, gun: 1, onc: 2 };
  return o.sort((a, b) => s[a.d] - s[b.d]);
}
/* Öneri için en az veri: alan → [etiket, form öğesi] */
const ALN = { acl: ['Acil bulgu var mı', 'acl'], ya: ['Yaş', 'hya'], cins: ['Cinsiyet', 'hci'], ge: ['Gebelik', 'hge'], kg: ['Kilo', 'hkg'], cr: ['Kreatinin', 'hcr'], K: ['Potasyum', 'hk'], sk: ['Sistolik', 'hsk'], dk: ['Diyastolik', 'hdk'], a1: ['HbA1c', 'ha1'], LD: ['LDL', 'hl1'], ac: ['ACR', 'hac'], ts: ['TSH', 'hts'], lt: ['Günlük LT4 dozu', 'hlt'], iu: ['Günlük insülin dozu', 'hiu'], nb: ['Nabız', 'hnb'], ef: ['EF', 'hef'], ke: ['Keton', 'hke'], ko: ['ACEİ ile sorun', 'hko'] };
const ins = i => /insülin|nph/i.test(i.ad);
const KRIT = {
  ht: p => p.gebe || p.plan || p.emz ? ['ya', 'sk', 'dk'] : ['ya', 'cins', 'sk', 'dk', 'cr', 'K'],
  dm: (p, r) => ['ya', 'cins', 'cr', ...(p.aks >= 300 || B('hkb') ? [] : ['a1']), ...(p.aks >= 300 || B('hkb') || p.a1 >= 10 ? ['ke'] : []), ...((r.il || []).some(i => ins(i) && i.t == 'Yeni') ? ['kg'] : []), ...((r.il || []).some(i => ins(i) && i.t != 'Yeni') ? ['iu'] : [])],
  ldl: (p, r) => ['ya', 'cins', 'cr', ...(p.tg >= 500 || r.il?.length && !r.il.some(i => /statin|Ezet/i.test(i.ad) && !/Kes|Azalt/.test(i.t)) ? [] : ['LD'])],
  tir: (p, r) => ['ts', 'ya', 'cins', ...((r.e || []).includes('kilo') ? ['kg'] : []), ...(S.v.hlv == 'e' ? ['lt'] : [])],
  kb: () => ['ya', 'cins', 'cr', 'K', 'ac'], ky: p => ['ya', 'cins', 'ef', 'sk', ...(p.kyk ? [] : ['nb']), 'cr', 'K'], af: () => ['ya', 'cins', 'kg', 'cr'], ost: () => ['ya', 'cins', 'kg', 'cr'], ast: () => ['ya']
};
/* Böbrek sınırı KÜB’de CrCl ile verilen sınıflar: kilo girilmeden doz önerilmez. */
const CRCL_SINIF = ['acei', 'arb', 'tiy', 'mra', 'yoak', 'bifos', 'rosu'];
const SINIF = { acei: /perindopril|ramipril|enalapril|acei/, arb: /sartan|\barb\b/, dhp: /amlodipin|nifedipin/, ndhp: /diltiazem|verapamil/, tiy: /indapamid|\bhct\b|tiyazid/, loop: /furosemid/, bb: /metoprolol|bisoprolol|beta bloker/, mra: /spironolakton|eplerenon/, mdop: /metildopa/, met: /metformin/, su: /gliklazid|sülfonilüre/, sglt2: /gliflozin|sglt2/, dpp4: /gliptin|dpp-4/, glp1: /glp-1/, pio: /pioglitazon/, ins: /insülin|nph/, statin: /statin/, rosu: /rosuvastatin/, eze: /ezetimib/, feno: /fenofibrat/, yoak: /apiksaban/, bifos: /dronat|dronik/, lt4: /levotiroksin/ };
const SAD = { acei: 'ACEİ', arb: 'ARB', dhp: 'dihidropiridin KKB', tiy: 'tiyazid grubu diüretik', bb: 'beta bloker', mra: 'MRA', sglt2: 'SGLT2 inhibitörü', dpp4: 'DPP-4 inhibitörü', su: 'sülfonilüre', met: 'metformin', statin: 'statin', eze: 'ezetimib', ins: 'insülin' };
const sinif = i => { const a = i.ad.toLocaleLowerCase('tr'); return Object.keys(SINIF).filter(k => SINIF[k].test(a)); };
const aktif = i => i.t != 'Kes', yeniMi = i => !/^(Kes|Azalt|Aynı)$/.test(i.t || 'Yeni');
/* Eksik veri kilidi */
function kilit(k, p, r) {
  const il = r.il || [];
  if (p.gec.length === 0 && (il.length ? il.every(i => i.t == 'Kes') : !/ gir(\b|$)/.test(r.v))) return r;
  if (p.gec.length && !il.length && !/ gir(\b|$)/.test(r.v)) return r;
  const kr = [...(S.v.acl ? [] : ['acl']), ...KRIT[k](p, r)];
  if (k != 'ast' && k != 'ost' && p.cins == 'k' && !(p.ya > 55)) kr.splice(kr.indexOf('cins') + 1, 0, 'ge');
  const yn = il.filter(yeniMi).flatMap(sinif);
  if (!kr.includes('kg') && yn.some(s => CRCL_SINIF.includes(s))) kr.push('kg');
  if (yn.some(s => s == 'acei' || s == 'arb')) kr.push('ko');
  const deger = f => f == 'acl' ? S.v.acl : f == 'ke' ? (p.ke == 'n' || p.ke == 'p' ? p.ke : '') : f == 'ko' ? S.v.hko : p[f];
  const bozuk = new Set(p.gec.map(x => x[0])), m = kr.filter(f => (deger(f) == null || deger(f) === '') && !bozuk.has(ALN[f][1]));
  if (!m.length && !p.gec.length) return r;
  const ok = p.gebe || p.plan || r.c == 's' || !il.some(yeniMi);
  return { c: 'n', v: m.length ? `İlaç ve doz için ${m.length} bilgi eksik` : 'Geçersiz değer düzeltilmeden öneri verilmez', kl: [...m.map(f => ALN[f]), ...p.gec.map(([q]) => [`${(ALAN[q] || ['Gebelik'])[0]}: düzelt`, q])], cip: r.cip, k: r.k, kay: r.kay, ac: ok ? kesMetni(il) : [] };
}
const kesMetni = il => il.filter(i => /Kes|Azalt/.test(i.t)).map(i => `${i.ad.replace(/ [\d,.]+ ?(mg|Ü|µg).*$/, '')}: ${i.t == 'Kes' ? 'kesilmesi gerekir' : 'dozu azaltılmalı'}.${i.t == 'Kes' && !/\d|Bırak/.test(i.doz) ? ' ' + i.doz + '.' : ''}`);
/* Bütün bölümlerin birlikte denetimi. e: engeller (ilgili bölümü durdurur), değilse uyarı. */
const DENET = [
  ['ras2', 1, ['acei', 'arb'], x => x.a('acei') && x.a('arb'), () => 'ACEİ ile ARB birlikte kullanılmaz.'],
  ['gebe-ras', 1, ['acei', 'arb', 'mra', 'statin', 'sglt2', 'yoak', 'su', 'dpp4', 'bifos', 'feno', 'eze'], (x, p) => (p.gebe || p.plan || p.emz) && ['acei', 'arb', 'mra', 'statin', 'sglt2', 'yoak', 'su', 'dpp4', 'bifos', 'feno', 'eze'].some(x.y), () => 'Gebelik, gebelik planı veya emzirmede uygun olmayan ilaç.'],
  ['met-gfr', 1, ['met'], (x, p) => x.y('met') && p.gf < 45 && (S.v.t_met || '0') == '0' || x.a('met') && p.gf < 30, () => 'Metformin: eGFR <45’te başlanmaz, <30’da kontrendikedir.'],
  ['bb-ndhp', 1, ['bb'], x => x.y('bb') && (x.a('ndhp') || B('x_vd')), () => 'Verapamil veya diltiazem kullanıyor: beta bloker eklenmez (AV blok).'],
  ['lityum', 1, ['acei', 'arb', 'tiy'], x => B('x_li') && ['acei', 'arb', 'tiy'].some(x.y), () => 'Lityum kullanıyor: ACEİ, ARB ve tiyazid lityum düzeyini yükseltir. Seçimi psikiyatriyle yap; amlodipin seçenektir.'],
  ['statin-sik', 1, ['statin'], x => x.y('statin') && (B('x_sk') || B('x_gm')), () => 'Siklosporin veya gemfibrozil kullanıyor: statin eklenmesi uzman kararıdır (miyopati).'],
  ['statin-cyp', 1, ['statin'], x => B('x_cy') && x.rs.some(i => yeniMi(i) && /(atorvastatin|ezetimib \+ atorvastatin).*\b(40|80) mg/i.test(i.ad)), () => 'Güçlü CYP3A4 inhibitörü kullanıyor: atorvastatin 20 mg’ı aşma veya inhibitör bitince artır.'],
  ['yoak-ind', 1, ['yoak'], x => x.y('yoak') && (B('x_in') || B('x_cy')), () => 'YOAK düzeyini belirgin değiştiren ilaç kullanıyor (CYP3A4/P-gp): seçim kardiyolojide.'],
  ['yoak-cift', 1, ['yoak'], x => x.y('yoak') && B('x_ok'), () => 'Zaten antikoagülan kullanıyor: geçiş planı olmadan ikinci antikoagülan başlanmaz.'],
  ['kc', 1, ['statin', 'met', 'su', 'yoak', 'mdop', 'feno', 'sglt2', 'pio'], x => S.v.hkc == 'v' && ['statin', 'met', 'su', 'yoak', 'mdop', 'feno', 'sglt2', 'pio'].some(x.y), () => 'Karaciğer yetmezliği veya siroz: bu ilaç uzman planı olmadan başlanmaz.'],
  ['kc-a', 0, [], x => S.v.hkc == 'v' && x.a('dhp'), () => 'Karaciğer yetmezliği: amlodipine en düşük dozla başla, yavaş artır.'],
  ['kc-dev', 0, [], x => S.v.hkc == 'v' && ['statin', 'met', 'su', 'yoak'].some(s => x.a(s) && !x.y(s)), () => 'Karaciğer yetmezliği: kullandığı statin, metformin, SU veya YOAK’ın devamını uzmanla gözden geçir.'],
  ['yoak-aa', 0, [], x => x.a('yoak') && B('x_aa'), () => 'Antiagregan + antikoagülan: kanama riski yüksek. Antiagreganın endikasyonunu ve bitiş tarihini kardiyolojiyle netleştir.'],
  ['aa-ok', 0, [], x => !x.a('yoak') && B('x_aa') && B('x_ok'), () => 'Antiagregan + antikoagülan kullanıyor: ikisinin de endikasyonunu ve süresini doğrula.'],
  ['ns-ok', 0, [], x => B('x_ns') && (x.a('yoak') || B('x_ok') || B('x_aa')), () => 'NSAİİ + antitrombotik: GİS kanaması riski; NSAİİ’yi bıraktır.'],
  ['ns-ras', 0, [], (x, p) => B('x_ns') && (['acei', 'arb', 'tiy', 'loop', 'mra', 'mdop', 'dhp', 'bb'].some(x.a) || p.gf < 60), (x, p) => `NSAİİ kan basıncını yükseltir${(x.a('acei') || x.a('arb')) && (x.a('tiy') || x.a('loop')) ? '; ACEİ/ARB + diüretikle birlikte akut böbrek hasarı riski' : p.gf < 60 ? ' ve böbrek işlevini bozar' : ''}: önce bıraktır.`],
  ['k-tutan', 1, ['mra'], x => x.y('mra') && B('x_kt'), () => 'Potasyum yükselten ilaç kullanıyor: MRA eklenmez, önce onu değerlendir.'],
  ['k-ras', 0, [], x => B('x_kt') && (x.a('acei') || x.a('arb')), () => 'Potasyum yükselten ilaç + ACEİ/ARB: K’yı 1 hafta içinde ölç†.'],
  ['digoksin', 0, [], x => B('x_dg') && ['tiy', 'loop', 'mra', 'ndhp'].some(x.a), () => 'Digoksin: K, kreatinin ve digoksin düzeyini izle; hipokalemi toksisiteyi artırır.'],
  ['cyp-aml', 0, [], x => B('x_cy') && x.a('statin'), () => 'CYP3A4 inhibitörü + statin: kas yakınmasını sor; kısa süreli kullanımda statine ara verilebilir†.'],
  ['ras-mra', 0, [], x => (x.a('acei') || x.a('arb')) && x.a('mra'), () => 'ACEİ/ARB + spironolakton: K ve kreatinin 1. hafta ve 1. ayda†.'],
  ['bb-ndhp2', 0, [], x => !x.y('bb') && x.a('bb') && (x.a('ndhp') || B('x_vd')), () => 'Beta bloker + verapamil/diltiazem kullanıyor: EKG ve nabız; birini bıraktırmayı değerlendir.'],
  ['ky-ndhp', 0, [], (x, p) => p.kyd && (x.a('ndhp') || B('x_vd')), () => 'Verapamil/diltiazem düşük EF’li KY’de kullanılmaz: değişikliği kardiyolojiyle yap.'],
  ['su-ins', 0, [], x => x.a('su') && x.a('ins'), () => 'SU + insülin: hipoglisemi riski; SU’yu azaltma veya kesme planı yap.'],
  ['sglt2-diu', 0, [], x => x.y('sglt2') && x.a('loop'), () => 'SGLT2i + furosemid: sıvı kaybı ve ortostatik düşme; diüretik dozunu gözden geçir.'],
  ['hiv', 0, [], x => B('hhi') && x.a('statin'), () => 'Antiretroviral tedavi: statin etkileşimini tek tek kontrol et; proteaz inhibitöründe doz sınırlanır.'],
  ['gut', 0, [], x => B('hgu') && x.y('tiy'), () => 'Gut: tiyazid grubu ürik asidi yükseltir; zorunlu değilse kaçın.'],
  ['orto', 0, [], x => B('t_or') && ['acei', 'arb', 'dhp', 'tiy', 'mra'].some(x.y), () => 'Ortostatik düşme: her artıştan önce ayakta ölç.'],
  ['poli', 0, [], (x, p) => p.ya >= 65 && new Set(x.rs.map(i => i.ad)).size + ['x_aa', 'x_ns', 'x_ok', 'x_li', 'x_dg', 'x_kt', 'x_sk', 'x_vd', 'x_in'].filter(B).length >= 5, () => '≥65 yaşta 5 veya daha fazla ilaç: gereksizleri kesmeyi değerlendir.'],
  ['al', 0, [], () => S.v.x_al == 'v', () => 'İlaç alerjisi var: önerilen her etkeni alerji kaydıyla karşılaştır.']
];
function denetle(p, bol) {
  const rs = bol.flatMap(b => b.r.kl ? [] : (b.r.il || []).filter(aktif)), x = { rs, a: s => rs.some(i => sinif(i).includes(s)), y: s => rs.some(i => yeniMi(i) && sinif(i).includes(s)) };
  const engel = {}, uyari = [], koy = (k, m) => (engel[k] = engel[k] || []).includes(m) || engel[k].push(m);
  for (const [, e, cl, k, m] of DENET) if (k(x, p)) { const t = m(x, p); if (!e) uyari.push(t); else bol.forEach(b => (b.r.il || []).some(i => !b.r.kl && yeniMi(i) && sinif(i).some(s => cl.includes(s))) && koy(b.k, t)); }
  /* aynı sınıftan iki satır, en az biri yeni */
  for (const s in SAD) { const y = bol.flatMap(b => b.r.kl ? [] : (b.r.il || []).filter(i => aktif(i) && sinif(i).includes(s)).map(i => [b.k, i])); if (y.length > 1 && y.some(z => yeniMi(z[1]))) y.filter(z => yeniMi(z[1])).slice(-1).forEach(z => koy(z[0], `Aynı sınıf iki kez: ${SAD[s]} (${y.map(q => q[1].ad).join(', ')}).`)); }
  return { engel, uyari };
}
