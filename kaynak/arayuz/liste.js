/* Rapor listesi, ilaç dizini, tanı/doz seçimi ve doz doğrulama ekranları */
const dzRow = ([a, b, y, f, k]) => `<div class="row"><b>${a}</b>${cip(y, Y[y])}<span class="o">${b}</span>${f ? `<span class="o"><b class="i">Dikkat:</b> ${f}</span>` : ''}${k ? `<a class="kl" href="#k-${k}">Kartı aç</a>` : ''}</div>`;
const kartRow = (k, oz) => `<a class="row k" href="#k-${k.id}"${yol == 'k-' + k.id ? ' aria-current="page"' : ''}><b>${k.ad}</b>${cip(k.y, etk(k))}${YET[k.id].br ? `<span class="o">${YET[k.id].br}</span>` : ''}${oz ? `<span class="o">${k.ozet}</span>` : ''}</a>`;
const ACIK = { '': 'Etiket, raporu kimin düzenlediğini gösterir. AHU: aile hekimliği uzmanı.', c: 'Raporu aile hekimliği uzmanı (AHU) düzenler.', d: 'İlk raporu ilgili uzman, devam raporunu AHU düzenler.', s: 'Raporu ilgili uzman veya kurul düzenler. Reçeteyi çoğunda AHU yazar.' };
/* Geniş ekranda (≥1000 px) liste solda #yan içinde kalır, kart sağda açılır; dar ekranda liste kendi sayfasıdır. */
const genis = matchMedia('(min-width:1000px)'), yanMi = () => genis.matches && (/^[ksd]-/.test(yol) || yol == 'dizin' || !(yol in SAYFA) && yol[1] != '-' || yol == 'liste');
const araKutu = () => `<div class="ara"><input id="q" type="text" inputmode="search" enterkeyhint="search" aria-label="İlaç, marka, tanı veya ICD ara" placeholder="İlaç, marka, tanı veya ICD" value="${esc(S.q)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"><button id="qx" type="button" hidden>Temizle</button></div>`;
const suzKutu = () => `<div class="f tekf" role="group" aria-label="Yetkiye göre süz">${[['', 'Tümü'], ['c', 'AHU'], ['d', 'Devam raporu'], ['s', 'Uzman / kurul']].map(([v, t]) => `<button type="button" data-f="${v}" aria-pressed="${S.f == v}">${t}</button>`).join('')}</div>`;
const hizli = () => { const s = sikler(); return `<h2>${s.kendi ? 'Sık kullanılanlar' : 'Hızlı erişim'}</h2><div class="hiz sk">${s.l.map(k => `<a href="#k-${k.id}"><b>${k.ad}</b>${cip(k.y, etk(k))}</a>`).join('')}</div>`; };
function listeKur() {
  $('#q').oninput = e => { S.yaz = true; S.q = e.target.value; ls(); if (yanMi()) $('#ls').scrollTop = 0; else if (scrollY > 150) scrollTo({ top: 0, behavior: 'instant' }); };
  $('#qx').onclick = () => { S.q = $('#q').value = ''; ls(); $('#q').focus(); };
  $$('[data-f]').forEach(b => { b.onclick = () => suz(b.dataset.f); }); ls(); oneriKur();
}
function yanCiz() {
  const y = $('#yan'), v = yanMi(); document.body.classList.toggle('iki', v); y.hidden = !v;
  if (!genis.matches) { y.innerHTML = ''; return; } if (!v) return;
  if (!$('#yan #q')) {
    $('#hd').innerHTML = $('#mn').innerHTML = ''; S.yaz = false; y.innerHTML = `<h2 class="gizli">Rapor listesi</h2>${araKutu()}${suzKutu()}<div id="ls" tabindex="-1"></div>`; listeKur();
    /* Listeden açılan kart, önceki aramada seçilmiş ilacı taşımaz. */
    $('#ls').onclick = e => { const a = e.target.closest('a[href^="#k-"]'); if (!a || !S.sec) return; S.sec = null; if (a.hash.slice(1) == yol) git(); };
  }
  $$('#ls a.row').forEach(a => a.hash.slice(1) == yol ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const a = $('#ls [aria-current]'), k = $('#ls'); if (a) { const r = a.getBoundingClientRect(), z = k.getBoundingClientRect(); if (r.top < z.top || r.bottom > z.bottom) k.scrollTop += r.top - z.top - 60; }
}
genis.addEventListener('change', () => { yanCiz(); if (/^[ksd]-/.test(yol) || yol == 'dizin' || yol == 'liste') git(); });
function liste() {
  S.sec = null; bas('İlaç raporları', `SUT son kontrol: ${SUTT}`);
  if (yanMi()) { $('#mn').innerHTML = `${hizli()}<p class="bos">Listeden bir rapor seç veya ilaç adı yaz; kart burada açılır.</p><p><a class="btn g" href="#dizin">İlaç dizini, ${DZ.length} satır</a></p>`; return; }
  S.yaz = false; $('#hd .w').insertAdjacentHTML('beforeend', araKutu());
  $('#hd').classList.add('st'); const olc = () => $('#hd').style.setProperty('--st', -($('.ara').offsetTop - 10) + 'px'); olc(); document.fonts?.ready.then(() => $('#hd .ara') && olc());
  $('#mn').innerHTML = `<div id="hz"></div>${suzKutu()}<div id="ls"></div>`; listeKur();
}
const suz = f => { S.f = f; $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x.dataset.f == f)); ls(); };
/* Sorguya uyan kart ve dizin satırları */
function listeAra(q) {
  const ic = icdKod(q); if (ic) return { r: K.filter(k => icdUy(k, ic)), z: DZ.filter(d => ICDT[ic.h + ic.n] ? d.n.includes(ICDT[ic.h + ic.n]) : icdUy({ icd: d[1] }, ic)), w: 1 };
  const o = oner(q), bol = x => x.split(/\s+/).filter(Boolean), uy = (w, n) => w.every(x => n.includes(x)), Q = sorgu(q);
  if (o.kis) return { r: o.kis.map(i => byId[i]), z: [], w: 1 };
  if (Q.dvar) { /* yalnız dozu karşılayan kartlar */
    const h = (o.hep || o.l).filter(x => x.e), iyi = h.filter(x => x.dv !== false);
    if (h.length && !o.ya) { const s = new Set(iyi.flatMap(x => { const z = secimBul(x); return z ? [z.k] : SECIM[x.e] ? SECIM[x.e].o.filter(y => !y[4] || y[4].includes(x.d)).map(y => y[1]) : [x.k]; })); return { r: K.filter(k => s.has(k.id)), z: [], w: 1, dg: iyi.length ? null : h[0] }; }
  }
  const w0 = bol(Q.h), w = [...K, ...DZ].some(x => uy(w0, x.n)) ? w0 : bol(Q.s);
  return { r: K.filter(k => uy(w, k.n)), z: w.length ? DZ.filter(d => uy(w, d.n)) : [], w: w.length };
}
function ls() {
  const A0 = listeAra(S.q), r = A0.r.filter(k => !S.f || k.y == S.f), z = A0.z.filter(d => !S.f || d[2] == S.f), g = [...new Set(r.map(k => k.grup))]; $('#qx').hidden = !S.q;
  let h = `<p class="mut">${ACIK[S.f]}</p>`;
  const bs = A0.w && !yanMi() ? 'h2' : 'h3', hz = $('#hz'); if (hz) { hz.hidden = !!A0.w; if (!A0.w) hz.innerHTML = hizli() + '<h2>Tüm raporlar</h2>'; }
  if (A0.dg) h += `<div class="box u" id="dgk"><p><b>${esc(A0.dg.ad)} ${esc(dozYaz(A0.dg.Q))} listede yok.</b> Kart açılmadan önce dozu doğrula.</p><button class="btn" type="button" id="dgb">Dozu doğrula</button></div>`;
  else if (r.length || z.length) h += g.map(x => `<${bs} class="gr">${x}</${bs}><div class="ls">${r.filter(k => k.grup == x).map(k => kartRow(k, A0.w)).join('')}</div>`).join('') + (z.length ? `<${bs} class="gr">İlaç dizininden</${bs}><div class="ls">${z.map(dzRow).join('')}</div>` : '');
  else { const n = A0.r.length + A0.z.length; h += n ? `<p class="bos"><b>“${Y2[S.f]}” süzgecinde eşleşme yok.</b> Diğerlerinde ${n} sonuç var.</p><button class="btn" type="button" id="kal">Süzgeci kaldır</button>` : '<p class="bos"><b>Eşleşme yok.</b> Etken maddeyi veya tanıyı dene. Listede olmayan ilaçta EK-4/F ve MEDULA uyarısına bak; burada olmaması kısıtsız olduğu anlamına gelmez.</p>'; }
  if (!A0.w && !yanMi()) h += `<p class="bos"><a class="btn g" href="#dizin">İlaç dizini, ${DZ.length} satır</a></p>`;
  $('#ls').innerHTML = h; if ($('#kal')) $('#kal').onclick = () => suz(''); if ($('#dgb')) $('#dgb').onclick = () => sec(A0.dg);
  if (A0.w) duyur(`${r.length + z.length} sonuç`);
}
function dizin() {
  bas('İlaç dizini', 'İlacın raporunu kim düzenler, hangi koşulla.', 'liste');
  $('#mn').innerHTML = `<p class="mut">“Raporu AHU düzenler” satırlarının çoğunda yetki, SUT’ta branş kısıtı bulunmamasına dayanır. Rapor yetkisi, tedaviyi başlatma gereği anlamına gelmez.</p><div class="ls">${DZ.map(dzRow).join('')}</div>`;
}
/* Tanı veya günlük doz seçimi */
function secimSay(q) {
  const e = Object.keys(SECIM).find(e => slug(e) == q); if (!e) return liste();
  const o = S.sc && S.sc.e == e ? S.sc : { ad: e, e, t: 1 }, s = SECIM[e], dz = o.Q?.dvar ? ' ' + dozYaz(o.Q) : '';
  bas(esc(o.ad) + esc(dz), `${o.ad != e ? esc(e) + '. ' : ''}${s.s}`, 'liste');
  $('#mn').innerHTML = `<div class="ls tek">${s.o.map((x, i) => { const t = YI[x[3]] || YET[x[1]], uz = x[4] && o.d != null && !x[4].includes(o.d); return `<button type="button" class="row k" data-sc="${i}"><b>${x[0]}</b>${cip(x[2], x[2] == 's' ? t.et || 'Uzman' : Y2[x[2]])}${t.br ? `<span class="o">${t.br}</span>` : ''}${uz ? `<span class="o uy"><b>Doz uyumsuz:</b> bu tanıda doz ${x[4].map(tr).join(' veya ')} mg, yazdığın ${tr(o.d)} mg. Dokunursan kart ${tr(x[4][0])} mg için açılır.</span>` : ''}</button>`; }).join('')}</div>${s.x ? '<p class="mut">Tablet gücü değil, günlük toplam doz esas alınır.</p>' : ''}`;
  $$('[data-sc]').forEach(b => { b.onclick = () => { const x = s.o[b.dataset.sc], z = secilen(o, x); if (x[4] && o.d != null && !x[4].includes(o.d)) { z.d = x[4][0]; z.Q = { d: z.d, dvar: true }; } S.sec = z; gitH('k-' + z.k); }; });
}
/* Listede olmayan doz: sessizce dönüştürülmez, sorulur */
function dozSor() {
  const o = S.dg; if (!o) return liste(); const l = gucler(o) || [], br = MKGR.test(o.e) ? 'µg' : 'mg';
  bas(`${esc(o.ad)} ${esc(dozYaz(o.Q))}`, 'Bu güç SGK ödeme listesinde bulunmuyor. Dozu doğrula.', 'liste');
  $('#mn').innerHTML = `<h2>Hangi tablet?</h2><div class="sec3">${l.map((x, i) => `<button type="button" data-dg="${i}">${x.replaceAll('.', ',')} ${br}</button>`).join('')}</div><p class="mut">Liste: EK-4/A, Aralık 2026. Yazdığın değer günlük toplam doz ise${SECIM[o.e]?.x ? ' <a class="kl" href="#s-' + slug(o.e) + '">günlük doza göre seç</a>' : ' tablet gücünü seç; günlük dozu reçetede belirt'}.</p>`;
  $$('[data-dg]').forEach(b => { b.onclick = () => { const x = l[b.dataset.dg], Q = x.includes('/') ? { kb: x, dvar: true } : { d: +x.replace(',', '.'), br, dvar: true }; S.sc = null; sec({ ...o, Q, d: Q.d ?? null, dv: true }); }; });
}
