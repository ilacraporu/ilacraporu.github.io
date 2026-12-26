/* Karar akışı. Sıra: acil → geçersiz/eksik veri → etkileşim ve mükerrer → klinik öneri → SUT → izlem.
   Saf işlevdir: her çağrıda güncel S.v'den baştan hesaplar, önceki sonucu saklamaz. */
const TEH = /acil|bugün|aynı (gün|hafta)|verme|başlama(?!k)|önerilmez|(^|[^a-zçğıöşü])kes([^a-zçğıöşü]|$)|kontrendik|pankreatit|önce potasyum/i;
const rk = (c, v) => c == 's' && !TEH.test(v) ? 'u' : c;
const TA = w => new Date(Date.now() + w * 6048e5).toLocaleDateString('tr', { day: 'numeric', month: 'long', year: 'numeric' });
const tz = x => String(x).replaceAll('†', '').replace(/<[^>]+>/g, '');
/* Yalnız formda görünen alanlar hesaba katılır; gizlenen alanda kalmış eski değer kararı etkilemez. */
const gorunen = () => new Set([...hform().matchAll(/data-v="(\w+)"/g)].map(m => m[1]));
function degerlendir() {
  const asil = S.v, g = gorunen();
  S.v = Object.fromEntries(Object.entries(asil).filter(([k]) => k.startsWith('hp_') || g.has(k)));
  try { return karar(hasta()); } finally { S.v = asil; }
}
const degerler = p => [p.ya != null && tr(p.ya) + ' yaş', { k: 'kadın', e: 'erkek' }[p.cins], { g: 'gebe', p: 'gebelik planlıyor', e: 'emziriyor' }[p.ge], p.kg && tr(p.kg) + ' kg', p.sk && p.dk && `KB ${tr(p.sk)}/${tr(p.dk)}`, p.nb && `nabız ${tr(p.nb)}`, p.a1 && `HbA1c %${tr(p.a1)}`, p.aks && `AKŞ ${tr(p.aks)}`, p.ke && { n: 'keton negatif', p: 'keton pozitif' }[p.ke], p.LD && `LDL ${yu(p.LD)}${p.fr ? ' (hesaplanan)' : ''}`, p.tg && `TG ${tr(p.tg)}`, p.ts != null && `TSH ${tr(p.ts)}`, p.cr && `kreatinin ${tr(p.cr)}`, p.gf != null && `eGFR ${yu(p.gf)}`, p.cl != null && `CrCl ${yu(p.cl)}`, p.K && `K ${tr(p.K)}`, p.ac != null && `ACR ${tr(p.ac)}`, p.sy != null && `${p.sa} %${tr(Math.round(p.sy * 10) / 10)}`].filter(Boolean).join(', ');
function karar(p) {
  const v = PR.filter(([k]) => p[k]);
  if (!v.length) return null;
  const tar = tarama(p), acil = tar.some(x => x.d == 'acil'), dur = tar.length > 0, cocuk = p.ya != null && p.ya < 18, deg = degerler(p);
  const o = { p, tar, acil, dur, cocuk, bol: [], uyari: [], sor: [], recete: null, kapali: true, seviye: tar[0]?.d };
  const bas = SEV[o.seviye]?.[0];
  if (cocuk && !acil) { o.vizit = tz(`${deg}\n18 yaş altı: karar aracı kullanılmadı.`); return o; }
  if (!acil) {
    o.bol = v.map(([k, a]) => ({ k, a, r: H[k](p) }));
    if (dur) o.bol.forEach(b => { const il = b.r.il || [], y = il.some(yeniMi); b.r = y ? { c: 's', v: 'Yeni ilaç ve doz artışı durduruldu', durdu: 1, l: kesMetni(il), k: b.r.k, kay: b.r.kay, cip: b.r.cip } : { ...b.r, kw: null, durdu: 1 }; });
    else {
      o.bol.forEach(b => { b.r = kilit(b.k, p, b.r); });
      const { engel, uyari } = denetle(p, o.bol);
      o.uyari = uyari;
      o.bol.forEach(b => { if (engel[b.k]) b.r = { c: 's', v: 'Öneri durduruldu', engel: engel[b.k], l: kesMetni(b.r.il || []), k: b.r.k, kay: b.r.kay, cip: b.r.cip }; });
      o.kapali = o.bol.some(b => b.r.kl || b.r.engel) || p.gec.length > 0;
      const ilacVar = o.bol.some(b => (b.r.il || []).some(aktif));
      if (ilacVar) { if (!S.v.x_di) o.sor.push(['diğer ilaçlar', 'x_di']); if (!S.v.hkc) o.sor.push(['karaciğer hastalığı', 'hkc']); if (!S.v.x_al) o.sor.push(['ilaç alerjisi', 'x_al']); }
      if (ilacVar && !o.kapali) o.recete = receteMetni(o, deg);
    }
  }
  o.vizit = vizitMetni(o, deg, bas);
  return o;
}
function receteMetni(o, deg) {
  const gor = new Set(), sat = [];
  o.bol.forEach(b => (b.r.il || []).filter(aktif).forEach(i => { const s = sinif(i).filter(x => x != 'rosu').join() || i.ad; if (gor.has(s)) return; gor.add(s); sat.push(`${i.ad}${i.m.trim() ? ` (${i.m.split(',')[0]})` : ''}: ${i.doz}${i.t == 'Aynı' ? ' [mevcut tedavi]' : ''}`); }));
  return tz([deg, ...sat, ...o.bol.filter(b => b.r.e?.length).map(b => `${b.a}, girilmeyen: ${b.r.e.join(', ')}.`), o.sor.length && `Kontrol edilmedi: ${o.sor.map(x => x[0]).join(', ')}.`, ...o.uyari, 'Karar desteği çıktısıdır.'].filter(Boolean).join('\n'));
}
/* Vizit notu yalnız girilen değerleri ve verilen kararı yazar; yapılmamış muayene veya tetkik eklemez. */
function vizitMetni(o, deg, bas) {
  const s = [deg];
  if (o.dur) { s.push(`${bas.toLocaleUpperCase('tr')}. Gerekçe: ${o.tar.map(x => x.n).join('; ')}.`); s.push(o.acil ? 'Rutin ilaç başlama veya doz değişikliği kararı verilmedi.' : 'Yeni ilaç ve doz artışı ertelendi.'); const y = o.tar.flatMap(x => x.y); if (y.length) s.push('Öneri: ' + y.join(' ')); }
  if (o.p.gec.length) s.push(`Geçersiz değer: ${o.p.gec.map(x => x[1]).join('; ')}.`);
  o.bol.forEach(({ a, r }) => {
    if (r.kl) s.push(`${a}: öneri oluşturulmadı. Eksik: ${r.kl.map(x => x[0].replace(/^[A-ZÇİÖŞÜ](?=[a-zçğıöşü]{2})/, q => q.toLocaleLowerCase('tr'))).join(', ')}.${r.ac.length ? ' ' + r.ac.join(' ') : ''}`);
    else if (r.engel) s.push(`${a}: öneri durduruldu. ${r.engel.join(' ')} ${r.l.join(' ')}`.trim());
    else s.push(`${a}: ${r.v}.${r.durdu && r.l?.length && !r.il ? ' ' + r.l.join(' ') : ''}${r.il?.length ? ' ' + r.il.map(i => `${i.ad} ${i.doz}${i.t ? ` [${i.t.toLocaleLowerCase('tr')}]` : ''}`).join(' + ') + '.' : ''}${r.e?.length ? ` Girilmeyen: ${r.e.join(', ')}.` : ''}${r.kw ? ` Kontrol: ${TA(r.kw)}.` : ''}`);
  });
  if (o.sor.length) s.push(`Kontrol edilmedi: ${o.sor.map(x => x[0]).join(', ')}.`);
  return tz([...s, ...o.uyari].filter(Boolean).join('\n'));
}
/* seçilmeyen ama gözden kaçabilecekler */
function atla(p) {
  const o = [];
  if (p.dm && !p.ldl && !(p.ya < 40) && !p.gebe && !p.plan && !p.emz) o.push(['ldl', 'Diyabet: statin endikasyonu var mı?']); else if ((p.ht || p.kv) && !p.ldl && !p.gebe) o.push(['ldl', p.kv ? 'Damar hastalığı: statin alıyor mu?' : 'Hipertansiyon: lipid ve SCORE2']);
  if ((p.dm || p.ldl) && !p.ht) o.push(['ht', p.sk >= 140 ? `Sistolik ${tr(p.sk)}: hipertansiyon` : 'Kan basıncı']);
  if ((p.ht || p.ldl) && !p.dm && (p.a1 >= 6.5 || p.aks >= 126)) o.push(['dm', 'Glukoz/HbA1c diyabet sınırında']);
  if ((p.dm || p.ht) && !p.kb && (p.gf < 60 || p.ac >= 30)) o.push(['kb', 'eGFR/ACR böbrek hastalığını düşündürüyor']);
  return o;
}
