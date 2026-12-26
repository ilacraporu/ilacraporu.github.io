/* Rapor kartı */
const DAY = {
  a: ['Açık hüküm', 'SUT, aile hekimliği uzmanını metinde sayar.'],
  g: ['Yorum', 'SUT branş saymaz; AHU yetkisi “uzman hekim raporu” ifadesine dayanır. MEDULA’da doğrula.'],
  y: ['Açık hüküm', 'SUT raporu düzenleyecek branşları sayar; aile hekimliği aralarında yok.'],
  e: ['Doğrulanamadı', 'Branş koşulu SUT metninde yazmıyor. MEDULA’da doğrula.']
};
const YT3 = { E: ['Evet', 'e'], K: ['Koşullu', 'k'], H: ['Hayır', 'h'], D: ['Doğrulanamadı', 'v'] };
const ozelYetki = (k, o) => o && o.k == k.id ? YI[o.v || o.e] : null;
const yetSat = (b, x) => { const [v, m] = x.split('|'); return `<div><dt>${b}</dt><dd><i class="yv ${YT3[v][1]}">${YT3[v][0]}</i>${m ? `<span>${m}</span>` : ''}</dd></div>`; };
function yetki(k, o, ek) {
  const ds = o && o.k == k.id ? o : null, t = ozelYetki(k, o) || YET[k.id], D = DAY[t.da], dz = ds?.Q?.dvar ? ' ' + dozYaz(ds.Q) : '';
  const gd = ds && SECIM[ds.e]?.x ? `<p class="mut">Günlük doz ${esc(ds.sec)} için${dz ? `;${esc(dz)} tek tablet kabul edildi` : ''}. <a class="kl" href="#s-${slug(ds.e)}">Günlük doz farklı</a></p>` : '';
  const cv = cevap(t, k);
  return `${ds ? `<div class="ilac"><b>${esc(ds.ad)}${esc(dz)}</b><span>${[ds.ad != ds.e && esc(ds.e), ds.sec && esc(ds.sec)].filter(Boolean).join(', ')}</span></div>${gd}` : ''}
 <section class="cvp ${cv.c}" aria-label="Kısa cevap"><h2>${cv.b}</h2>${cv.l.map(x => `<p>${x}</p>`).join('')}<button type="button" class="btn" data-j="metin">${/^SEVK/.test(k.metin) ? 'Sevk notunu aç' : 'Rapor metnini aç'}</button></section>${ek}
 <section class="yt" aria-label="Yetki"><h2>AHU ne yapabilir?</h2><dl>${yetSat('İlk rapor', t.i[0])}${yetSat('Devam raporu', t.d)}${cv.c == 'c' && /^E\|(Tüm hekimler yazar\.)?$/.test(t.r) ? '' : yetSat('Raporla reçete', t.r)}</dl>
 <dl class="facts"><dt>Rapor süresi</dt><dd>${t.su || k.sure}</dd><dt>Tanı (ICD-10)</dt><dd>${t.ic || k.icd}</dd><dt>SUT</dt><dd>${t.m}</dd><dt>Dayanak</dt><dd><b>${D[0]}.</b> ${D[1]}</dd><dt>Son kontrol</dt><dd>${SUTT}</dd><dt>Uzman olmayan aile hekimi</dt><dd><b>Rapor: hayır.</b> SUT uzman hekim raporu arar. Reçete kapsamı AHU ile aynıdır (4.1.1 (8)).</dd></dl>${maddeKutu(t.m)}</section>`;
}
/* Kartın başındaki tek cümlelik cevap; yetki tablosundan türetilir, ayrı veri tutulmaz. */
function cevap(t, k) {
  const [iv, im] = t.i.split('|'), dv = t.d[0], [rv] = t.r.split('|'), kur = t.et == 'Sağlık kurulu';
  const c = iv == 'E' || iv == 'K' ? 'c' : iv == 'D' ? 'v' : dv != 'H' ? 'd' : 's';
  const b = { c: 'Raporu AHU düzenler', v: 'Rapor yetkisi doğrulanamadı', d: 'Devam raporunu AHU düzenler', s: kur ? 'Raporu sağlık kurulu düzenler' : 'Raporu ilgili uzman düzenler' }[c];
  const rc = rv == 'H' ? 'AHU yazamaz.' : rv == 'D' ? 'MEDULA’da doğrula.' : rv == 'K' ? 'raporla AHU yazar, bazı ilaçlar hariç.' : 'raporla AHU yazar.';
  return { c, b, l: [im && (c == 'd' ? 'İlk rapor: ' : '') + im, `<b>Süre:</b> ${t.su || k.sure}`, (c != 'c' || rv != 'E') && `<b>Reçete:</b> ${rc}`, t.da == 'g' && 'Yetki, SUT’un branş saymamasına dayanır; MEDULA’da doğrula.'].filter(Boolean) };
}
/* "4.2.38 (4)(6), EK-4/F 1 ve 22; reçete 4.1.1 (8)" → [[madde, fıkralar]] */
function maddeler(m) {
  let on = ''; return m.split(/[,;]| ve /).map(x => {
    x = x.trim().replace(/^reçete /, ''); if (/^EK-4\/F/.test(x)) on = 'EK-4/F '; else if (/^EK-4\/D/.test(x)) on = 'EK-4/D '; else if (/^\d+\.\d/.test(x) && on != 'EK-4/D ') on = ''; else if (/^D-2/.test(x)) x = '4.2.15.' + x; else x = on + x;
    if (SUTM[x]) return [x, []]; const f = [...x.matchAll(/\((\d+)\)/g)].map(y => y[1]); let b = x.replace(/\s*\(\d+\)/g, ''); b = SUTM[b] ? b : SUTM[b + '.A'] ? b + '.A' : SUTM[b + '-1'] ? b + '-1' : b;
    return [b, f];
  });
}
function maddeMetni([b, f]) {
  const t = SUTM[b]; if (!t) return ''; const s = t.split('\n'); if (!f.length) return s;
  const o = [s[0]]; let al = false; s.slice(1).forEach(x => { const m = x.match(/^\((\d+)\)/); if (m) al = f.includes(m[1]); if (al) o.push(x); }); return o.length > 1 ? o : s;
}
function maddeKutu(m) {
  const l = maddeler(m), v = l.filter(x => SUTM[x[0]]), ara = [...new Set(l.map(x => x[0].replace(/^EK-4\/[A-Z] /, '')))];
  return `<details class="dgr" id="mdk"><summary>SUT madde metni</summary>${v.map(x => `<h3>${x[0]}${x[1].length ? ` (${x[1].join(')(')})` : ''}</h3><div class="mdm">${maddeMetni(x).map(p => `<p>${esc(p)}</p>`).join('')}</div>`).join('') || '<p>Bu hüküm EK-4/D muafiyet listesindeki tanı koduna dayanır; ayrı madde metni yoktur.</p>'}<p class="mut"><a class="kl" href="${SUTU}" target="_blank" rel="noopener">Tebliğ ve ekleri (mevzuat.gov.tr)</a> Bağlantı tebliğin tamamını açar; sayfada “${ara[0]}” ara.</p></details>`;
}
/* Rapor metni: {{etiket|cümle}} hekimin onayladığı ifadedir; işaretlenmeden metne girmez. */
const BEK = /\{\{([^|]+)\|([^}]+)\}\}/g;
const bekle = a => `[Onay bekliyor: ${a}]`;
const metinIlk = t => t.replace(BEK, (_, a) => bekle(a));
const metinSon = t => t.split('\n').filter(x => !/^\s*\[Onay bekliyor: /.test(x)).join('\n');
const durum = t => { const b = (t.match(/_{2,}/g) || []).length, o = (t.match(/\[Onay bekliyor: /g) || []).length; return [b && `${b} boşluk var`, o && `${o} ifade onaylanmadı, kopyaya girmez`].filter(Boolean).join('; '); };
function metinBox(k, f) {
  const key = k.id + f, t = S.txt[key] ?? metinIlk(k[f]), on = [...k[f].matchAll(BEK)];
  return `<div class="mt"><textarea id="t-${key}" data-t="${key}" aria-label="Rapor metni" aria-describedby="d-${key}">${esc(t)}</textarea>${on.map((m, i) => `<label class="ck"><input type="checkbox" data-on="${key}" data-n="${i}" ${t.includes(m[2]) ? 'checked' : ''}><span>${m[1]}</span></label>`).join('')}<p class="mut" id="d-${key}">${durum(t)}</p><button type="button" class="btn" data-cp="${key}">Metni kopyala</button><button type="button" class="btn g" data-rs="${key}">Sıfırla</button></div>`;
}
function metinBagla() {
  const al = key => { const f = key.endsWith('metin2') ? 'metin2' : 'metin'; return byId[key.slice(0, -f.length)][f]; }, yaz = key => { const t = $('#t-' + key); S.txt[key] = t.value; $('#d-' + key).textContent = durum(t.value); };
  $$('[data-t]').forEach(t => { t.oninput = () => yaz(t.dataset.t); });
  $$('[data-on]').forEach(c => { c.onchange = () => { const key = c.dataset.on, m = [...al(key).matchAll(BEK)][c.dataset.n], t = $('#t-' + key), [a, b] = c.checked ? [bekle(m[1]), m[2]] : [m[2], bekle(m[1])]; t.value = t.value.includes(a) ? t.value.replace(a, () => b) : c.checked ? t.value.trimEnd() + '\n' + b : t.value; yaz(key); }; });
  $$('[data-rs]').forEach(b => { b.onclick = () => { const key = b.dataset.rs; delete S.txt[key]; b.closest('.mt').outerHTML = metinBox(byId[key.replace(/metin2?$/, '')], key.endsWith('2') ? 'metin2' : 'metin'); metinBagla(); }; });
  $$('[data-cp]').forEach(b => { b.onclick = () => { const t = $('#t-' + b.dataset.cp).value, n = (t.match(/_{2,}/g) || []).length; kopyala(b, metinSon(t), n ? `, ${n} boşluk dolmadı` : ''); }; });
}
const takvim = k => { const d0 = S.v.bt || bugun(); return k.tk.map(([h, t]) => `<li><time>${gun(d0, h * 7)}<small>${h < 12 ? h + '. hafta' : h % 52 == 0 ? (h / 52) + '. yıl' : Math.round(h / 4.345) + '. ay'}</small></time><span>${t}</span></li>`).join(''); };
const kld = (x, kart) => `<details class="kd ${x.r}"><summary><span><b>${x.b}</b><small>${KS[x.s][0]} ${cip(x.r, KY[x.r])}</small></span></summary><dl><dt>Kılavuz</dt><dd>${x.o}</dd><dt>SUT</dt><dd>${x.u}</dd><dt>Öneri</dt><dd>${x.n}</dd>${x.x ? `<dt>Not</dt><dd>${x.x}</dd>` : ''}</dl><p><a class="kl" href="${KS[x.s][2]}" target="_blank" rel="noopener">Kaynak: ${KS[x.s][1]}</a>${kart ? ` <a class="kl" href="#k-${x.k[0]}">Rapor kartını aç</a>` : ''}</p></details>`;
const bildir = k => `<details class="dgr" id="hb"><summary>Hata bildir</summary><p>Metni tamamla, rehberi sana ulaştıran kişiye ilet. Hasta bilgisi yazma; metne girdiğin hasta değerleri eklenmez.</p><textarea id="hbt" aria-label="Hata bildirimi">İlaç raporu rehberi, hata bildirimi\nSürüm: ${SURUM_NO}\nKart: ${k.ad}\nSUT maddesi: ${YET[k.id].m}\nSUT kontrol tarihi: ${SUTT}\nYanlış olan: \nDoğrusu ve dayanağı: </textarea><button class="btn" id="hbg" type="button">Kopyala</button></details>`;
function kart(id) {
  const k = byId[id]; if (!k) return liste();
  sikArt(id);
  const o = S.sec, kl = KL.filter(x => x.k.includes(id)), pl = TL.filter(x => x.k.includes(id)), ek = [KH[id] && `<a class="btn g" href="#h-${KH[id]}">İlaç ve doz seç</a>`, pl.length && `<a class="btn g" href="#t-${o && o.k == id && tilac(o.e) || id}">Doz artırma planı</a>`, id == 'yoak' && '<a class="btn g" href="#a-crcl">CrCl hesapla</a>', k.arac && `<a class="btn g" href="#a-${k.arac}">Rapor koşuluna bak</a>`, kl.length && '<button type="button" class="btn g" data-j="kl">Kılavuz önerisi</button>'].filter(Boolean).join('');
  const bl = (i, t, h, c = '') => `<details class="b ${c}" id="${i}" ${S.ac[i] ? 'open' : ''}><summary><h2>${t}</h2></summary><div>${h}</div></details>`;
  bas(k.ad, k.ozet, 'liste');
  $('#mn').innerHTML = `${yetki(k, o, ek && `<div class="act">${ek}</div>`)}
 ${bl('kosul', 'SUT koşulu', uk(k.sut))}${bl('tetkik', 'Rapor öncesi tetkik', uk(k.tetkik))}
 ${bl('metin', /^SEVK/.test(k.metin) ? 'Sevk notu' : 'Rapor metni', `<p class="mut">Boşlukları doldur, geçerli ifadeleri işaretle. Ad ve kimlik numarası yazma.${k.metinNot ? ' ' + k.metinNot : ''}</p>${metinBox(k, 'metin')}${k.metin2 ? metinBox(k, 'metin2') : ''}`)}
 ${tedavi(k) ? bl('tedavi', 'Tedavi ve doz', tedavi(k)) : ''}${kl.length ? bl('kl', 'Kılavuz önerisi ve SUT uyumu', `${kl.map(x => kld(x)).join('')}`) : ''}
 ${bl('takip', 'Takip takvimi', `<label class="t"><span>Tedavi veya rapor başlangıcı</span><input type="date" id="bt" value="${esc(S.v.bt || bugun())}"></label><ul class="tk" id="tk">${takvim(k)}</ul>`)}
 ${bl('sevk', 'Sevk ve kırmızı bayrak', uk(k.sevk), 'kb')}${bl('tuzak', 'Sık hatalar', uk(k.tuzak))}
 <p class="son"><button type="button" class="btn g" id="hep"></button></p>
 <p class="mut"><b>Kaynak:</b> ${k.kay.join('; ')}. † işaretli maddeler genel klinik bilgidir; kılavuz dayanağı gösterilmemiştir.</p>${bildir(k)}`;
  const ds = $$('details.b'), he = () => { $('#hep').textContent = ds.every(d => d.open) ? 'Tüm bölümleri kapat' : 'Tüm bölümleri aç'; }; he();
  ds.forEach(d => { d.ontoggle = () => { S.ac[d.id] = d.open; he(); }; });
  $('#hep').onclick = () => { const a = !ds.every(d => d.open); ds.forEach(d => { d.open = a; }); };
  $('#bt').onchange = e => { S.v.bt = e.target.value; $('#tk').innerHTML = takvim(k); };
  $$('[data-j]').forEach(a => { a.onclick = () => { const d = document.getElementById(a.dataset.j); d.open = true; d.scrollIntoView(); d.querySelector('summary').focus({ preventScroll: true }); }; });
  $('#hbg').onclick = () => kopyala($('#hbg'), $('#hbt').value); metinBagla();
}
