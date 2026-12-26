/* Hasta değerlendirme ekranı: motor çıktısını gösterir, karar üretmez. */
const SR = { Yeni: 'c', 'Değiştir': 'c', 'Artır': 'c', 'Aynı': 'n', Azalt: 'd', Kes: 's' };
const RAD = { c: 'Rapor: AHU', d: 'Rapor: AHU, devam', s: 'Rapor: uzman/kurul', n: 'Rapor: eksik', x: 'SUT ödemez' };
const RSN = { c: 'c', d: 'd', s: 'u', n: 'n', x: 'u' };
const ilacSat = i => `<li${i.t == 'Kes' ? ' class="ks"' : ''}>${i.t ? cip(SR[i.t] || 'n', i.t) : ''}<b>${i.ad}</b><span>${i.doz}</span>${i.m.trim() || i.not ? `<small>${[i.m.trim(), i.not].filter(Boolean).join('. ')}</small>` : ''}</li>`;
const sevkKutu = o => `<section class="res ${o.acil ? 's' : 'd'}" id="r-sevk"><strong class="v">${SEV[o.seviye][0]}</strong><p>${SEV[o.seviye][1]}</p>${o.tar.map(x => `<h3>${x.n}</h3>${x.y.length ? ul(x.y) : ''}`).join('')}</section>`;
const bolum = ({ k, a, r }) => {
  const s = r.kl ? 'n' : r.engel ? 's' : rk(r.c, r.v), ak = (r.il || []).filter(aktif), n = ak.reduce((x, i) => x + (i.n || 1), 0);
  return `<section class="res ${s}${r.kl ? ' kil' : ''}" id="r-${k}"><span class="sm">${a}</span><strong class="v">${r.v}</strong>${r.cip ? `<p class="cip">${r.cip.map(x => `<span>${x}</span>`).join('')}</p>` : ''}
 ${r.engel ? ul(r.engel) : ''}${r.kl ? `${r.ac.length ? `<p class="kon"><b>Bunun için bekleme:</b></p>${ul(r.ac)}` : ''}<p>Girilmeden öneri verilmez:</p><div class="ek">${r.kl.map(x => `<button type="button" data-fo="${x[1]}">${x[0]}</button>`).join('')}</div>` : ''}
 ${r.il?.length && !r.kl ? `${n > 1 ? `<p class="bir">${ak.length == 1 ? `${n} etken, tek tablette` : n > ak.length ? `${n} etken, ${ak.length} ayrı ürün` : `${n} ilaç birlikte kullanılacak`}</p>` : ''}<ul class="ilc">${r.il.map(ilacSat).join('')}</ul>` : ''}
 ${r.e?.length ? `<p class="eks"><b>Girilmeyen:</b> ${r.e.join(', ')}.</p>` : ''}${r.ra && !r.durdu ? `<p>${cip(RSN[r.ra.c], RAD[r.ra.c])} ${r.ra.v}</p>` : ''}${r.l?.length ? ul(r.l) : ''}${r.kw ? `<p class="kon"><b>Kontrol:</b> ${TA(r.kw)} (${r.kw >= 52 ? '1 yıl' : r.kw >= 12 ? Math.round(r.kw / 4.3) + ' ay' : r.kw + ' hafta'})</p>` : ''}${r.d?.length ? `<details class="dgr" data-dt="${k}" ${S.dt?.[k] ? 'open' : ''}><summary>Gerekçe, eğitim, tetkik</summary>${ul(r.d)}</details>` : ''}<p class="mut sm">${r.kay ? `Kaynak: ${r.kay}. ` : ''}<a class="kl" href="#k-${r.k}">Kart ve rapor metni</a></p></section>`;
};
function sonucHtml(o) {
  const p = o.p, bb = p.gf != null ? `<p class="bobrek"><b>eGFR ${yu(p.gf)}</b> (CKD-EPI 2021)${p.cl != null ? `, <b>CrCl ${yu(p.cl)}</b> mL/dk (Cockcroft-Gault)` : '. CrCl için kilo gir'}${p.cd ? `. Düzeltilmiş kiloyla CrCl ${yu(p.cd)}` : ''}.</p>` : '';
  if (o.cocuk && !o.acil) return '<h2>Sonuç</h2><section class="res s"><strong class="v">Bu araç 18 yaş ve üstü içindir</strong><p>Çocuk ve ergende doz ve rapor için ilgili uzmana sevk et.</p></section>';
  const at = o.dur ? [] : atla(p);
  return `<h2>Sonuç</h2>${o.dur ? sevkKutu(o) : ''}${p.gec.length ? `<div class="box s"><b>Geçersiz değer</b>${ul(p.gec.map(x => x[1]))}</div>` : ''}${p.sup.length ? `<div class="box u"><b>Olağandışı değer</b>${ul(p.sup)}</div>` : ''}${o.acil ? '' : bb}${o.bol.map(bolum).join('')}
 ${o.uyari.length ? `<section class="box u"><b>Etkileşim ve izlem</b>${ul(o.uyari)}</section>` : ''}${o.sor.length ? `<div class="box n"><b>Kontrol edilmedi</b><p>Sonuç bu bilgiler olmadan verildi:</p><div class="ek">${o.sor.map(x => `<button type="button" data-fo="${x[1]}">${x[0]}</button>`).join('')}</div></div>` : ''}
 ${at.length ? `<div class="box n"><b>Ek değerlendirme</b><div class="ek">${at.map(([k, t]) => `<button type="button" data-at="${k}">${t} +</button>`).join('')}</div></div>` : ''}
 ${o.recete ? `<div class="kpy"><button class="btn" id="hrc" type="button">İlaç listesini kopyala</button><details class="dgr"><summary>Kopyalanacak metin</summary><pre>${esc(o.recete)}</pre></details></div>` : `<p class="mut">${o.dur ? 'Sevk kararında ilaç listesi kopyalanmaz.' : o.kapali ? 'İlaç listesi, eksik bilgi tamamlanınca kopyalanır.' : ''}</p>`}
 <div class="kpy"><button class="btn g" id="hvn" type="button">Vizit notunu kopyala</button><details class="dgr"><summary>Kopyalanacak metin</summary><pre>${esc(o.vizit)}</pre></details></div>
 <button class="btn g" type="button" id="hcl">Yeni hasta</button>
 <p class="mut sm">Karar desteğidir. Etkileşim denetimi yalnız bu formda sayılan ilaçları kapsar. † genel klinik bilgi. Markalar SGK ödeme listesinden örnektir (Aralık 2026).</p>`;
}
const ozetSat = o => {
  if (o.dur) return [o.acil ? 's' : 'd', `${SEV[o.seviye][0]}: ${o.tar[0].n}`]; if (o.cocuk) return ['s', '18 yaş altı: araç uygun değil'];
  const e = [...new Set(o.bol.flatMap(b => (b.r.kl || []).map(x => x[0])))]; if (e.length) return ['n', `Eksik: ${e.join(', ')}`];
  if (o.bol.some(b => b.r.engel)) return ['s', 'Öneri durduruldu']; const c = o.bol.map(b => rk(b.r.c, b.r.v)), ad = b => (b.r.il || []).filter(aktif).map(i => i.ad.replace(/ [\d,.\/]+ ?(mg|Ü|µg).*$/, '')).join(' + ') || b.r.v;
  return [c.includes('s') ? 's' : c.every(x => x == 'c') ? 'c' : c.includes('d') ? 'd' : 'n', o.bol.map(ad).slice(0, 3).join(', ')];
};
let gz, yh;
function degerlendirme() {
  bas('Hasta değerlendirme', 'Tanıyı, bulguları ve kullandığı ilaçları gir. Değerler cihazında kalır, kaydedilmez.');
  $('#mn').innerHTML = `<div id="ust" role="alert"></div><nav class="hiz" aria-label="Yardımcı araçlar"><a href="#a-crcl"><b>Böbrek hesaplayıcı</b><small>CrCl, eGFR ve ilaç dozu</small></a><a href="#titrasyon"><b>Doz artırma planları</b><small>${TL.length} ilaç, tarihli</small></a></nav><div class="cift"><form id="fm" autocomplete="off">${hform()}</form><button id="mini" type="button" hidden></button><div id="rs"></div></div>
 <details class="b" id="tkk" ${S.tkk ? 'open' : ''}><summary><h2>Rapor koşulu sorgulama</h2></summary><div class="ls">${Object.entries(A).filter(([, a]) => !a.ust).map(([k, a]) => `<a class="row" href="#a-${k}"><b>${a.ad}</b><span class="o">${a.ac}</span></a>`).join('')}</div></details>`;
  $('#fm').onsubmit = e => e.preventDefault(); $('#tkk').ontoggle = () => { S.tkk = $('#tkk').open; };
  const mini = $('#mini'); let gorun = false;
  const go = () => {
    const o = degerlendir(), rs = $('#rs'), ust = $('#ust');
    $$('#fm [aria-invalid]').forEach(x => { x.removeAttribute('aria-invalid'); x.removeAttribute('aria-describedby'); }); $$('#fm .hata').forEach(x => x.remove());
    if (!o) { rs.innerHTML = ''; ust.innerHTML = ''; mini.hidden = true; return; }
    o.p.gec.forEach(([q, m]) => { const x = $('#i-' + q); if (x) { x.setAttribute('aria-invalid', 'true'); x.setAttribute('aria-describedby', 'h-' + q); x.parentElement.insertAdjacentHTML('beforeend', `<small class="hata" id="h-${q}">${esc(m)}</small>`); } });
    rs.innerHTML = sonucHtml(o); const [c, m] = ozetSat(o), sv = o.dur ? `<b>${SEV[o.seviye][0]}</b><span>${o.tar.map(x => x.n).join('; ')}</span>` : '';
    if (ust.dataset.m != sv) { ust.dataset.m = sv; ust.className = o.acil ? 'acil' : 'gun'; ust.innerHTML = sv; }
    mini.className = c; mini.innerHTML = `<span>${esc(m)}</span>`; mini.hidden = gorun || o.dur; if (!o.dur) { clearTimeout(yh); yh = setTimeout(() => duyur(m), 900); }
    if ($('#hrc')) $('#hrc').onclick = () => { const z = degerlendir(); if (z?.recete) kopyala($('#hrc'), z.recete); }; $('#hvn') && ($('#hvn').onclick = () => { const z = degerlendir(); if (z) kopyala($('#hvn'), z.vizit); });
    $$('#rs [data-fo]').forEach(b => { b.onclick = () => { const x = $('#i-' + b.dataset.fo); if (x) { x.closest('details')?.setAttribute('open', ''); x.scrollIntoView({ block: 'center' }); x.focus({ preventScroll: true }); } }; });
    $$('[data-dt]').forEach(x => { x.ontoggle = () => { (S.dt = S.dt || {})[x.dataset.dt] = x.open; }; });
    $$('[data-at]').forEach(b => { b.onclick = () => { S.v['hp_' + b.dataset.at] = true; degerlendirme(); const x = $('#b-' + b.dataset.at); x.scrollIntoView(); x.focus({ preventScroll: true }); }; });
    const yn = $('#hcl'); if (yn) yn.onclick = () => { if (!yn.dataset.em) { yn.dataset.em = 1; yn.textContent = 'Değerler silinsin mi? Onayla'; duyur('Onaylamak için yeniden dokun'); setTimeout(() => { if (yn.isConnected) { delete yn.dataset.em; yn.textContent = 'Yeni hasta'; } }, 5000); return; } yeniHasta(); };
  };
  $$('#fm details').forEach(x => { x.ontoggle = () => { S[x.id] = x.open; }; });
  const yeni = f => { const y = scrollY; degerlendirme(); scrollTo({ top: y, behavior: 'instant' }); $(f)?.focus({ preventScroll: true }); };
  $$('[data-hp]').forEach(b => { b.onclick = () => { const k = 'hp_' + b.dataset.hp; S.v[k] = !B(k); yeni(`[data-hp=${b.dataset.hp}]`); }; });
  $$('#fm [data-v]').forEach(e => { const metin = e.type == 'text'; e.addEventListener(metin ? 'input' : 'change', () => { S.v[e.dataset.v] = e.type == 'checkbox' ? e.checked : e.value; if (e.tagName == 'SELECT' || e.type == 'radio') yeni('#' + e.id); else go(); }); });
  go(); mini.onclick = () => { $('#rs').scrollIntoView(); };
  gz?.disconnect(); gz = new IntersectionObserver(([e]) => { gorun = e.isIntersecting || e.boundingClientRect.top < 0; mini.hidden = gorun || !$('#rs').innerHTML || !!$('#ust').innerHTML; }, { rootMargin: '0px 0px -140px 0px' }); gz.observe($('#rs'));
}
/* Hasta verisinin tamamı bellekte S.v ve S.txt içindedir; ikisi de boşaltılır. */
function yeniHasta() { S.v = {}; S.txt = {}; S.dgr = S.s2 = false; S.dt = {}; degerlendirme(); scrollTo({ top: 0, behavior: 'instant' }); $('#hd h1').focus({ preventScroll: true }); duyur('Değerler silindi'); }
/* Tek rapor koşulu araçları */
function arac(id) {
  const a = A[id]; if (!a) return degerlendirme();
  bas(a.ad, a.ac, 'arac', 'Karar sayfasına dön');
  $('#mn').innerHTML = `<div class="cift"><form id="fm" autocomplete="off">${a.f()}</form><button id="mini" type="button" hidden></button><div id="rs"></div></div>`;
  $('#fm').onsubmit = e => e.preventDefault();
  const dol = () => $$('#fm [data-v]').some(e => e.type == 'checkbox' ? e.checked : e.tagName == 'INPUT' && e.value); let alt = false;
  const go = () => { const r = a.r(), c = rk(r.c, r.v), m = $('#mini'); $('#rs').innerHTML = `<h2>Sonuç</h2><section class="res ${c}"><strong class="v">${esc(r.v)}</strong>${r.l.length ? ul(r.l.filter(Boolean)) : ''}</section>${r.h || ''}${r.k ? `<a class="btn" href="#k-${r.k}">Kart ve hazır metin</a>` : ''}<button class="btn g" type="button" id="cl">Alanları temizle</button>`; m.className = c; m.innerHTML = `<span>${esc(r.v)}</span>`; m.hidden = !(alt && dol()); clearTimeout(yh); yh = setTimeout(() => dol() && duyur(r.v), 900); $('#cl').onclick = () => { $$('#fm [data-v]').forEach(e => { delete S.v[e.dataset.v]; }); arac(id); }; };
  $$('#fm [data-v]').forEach(e => e.addEventListener(e.type == 'text' ? 'input' : 'change', () => { S.v[e.dataset.v] = e.type == 'checkbox' ? e.checked : e.value; if (e.dataset.v == 'se') { arac(id); $('#i-se').focus(); } else go(); }));
  go(); $('#mini').onclick = () => $('#rs').scrollIntoView();
  gz?.disconnect(); gz = new IntersectionObserver(([e]) => { alt = !e.isIntersecting && e.boundingClientRect.top > 0; $('#mini').hidden = !(alt && dol()); }, { rootMargin: '0px 0px -90px 0px' }); gz.observe($('#rs'));
}
