/* Kılavuz, eğitim ve kurallar sayfaları */
function kilavuz() {
  bas('Kılavuz ve SUT karşılaştırması', 'ESC, ADA, GOLD, GINA ve KDIGO önerileri, SUT ile yan yana.');
  const n = r => KL.filter(x => !r || x.r == r).length;
  const ciz = () => { const l = KL.filter(x => !S.kf || x.r == S.kf); $('#kls').innerHTML = [['Hipertansiyon', ['ht']], ['Lipid', ['lip']], ['Kalp yetersizliği ve böbrek', ['ky', 'kbh', 'kdigo']], ['Ritim ve koroner', ['af', 'kks', 'aks']], ['Astım ve KOAH', ['gina', 'gold']], ['Diyabet', ['ada9', 'ada7', 'ada10', 'ada11', 'ada4']]].map(([t, s]) => { const y = l.filter(x => s.includes(x.s)); return y.length ? `<h2>${t}</h2>${y.map(x => kld(x, 1)).join('')}` : ''; }).join(''); };
  $('#mn').innerHTML = `<div class="f tekf" role="group" aria-label="SUT uyumuna göre süz">${[['', 'Tümü'], ['c', 'Uyumlu'], ['d', 'Kısmen'], ['s', 'Karşılamıyor']].map(([v, t]) => `<button type="button" data-kf="${v}" aria-pressed="${S.kf == v}">${t} <small>${n(v)}</small></button>`).join('')}</div><p class="mut">Renk ödemeyi anlatır, tedavinin doğruluğunu değil.</p><div id="kls"></div>`;
  $$('[data-kf]').forEach(b => { b.onclick = () => { S.kf = b.dataset.kf; $$('[data-kf]').forEach(x => x.setAttribute('aria-pressed', x == b)); ciz(); }; }); ciz();
}
/* Eğitim: konu listesi (#egitim) ve konu içinde tek tek gelen vakalar (#e-<konu>).
   S.eg[konu] = { l: bu turdaki vakalar, p: sıradaki }; p == l.length ise sonuç ekranı. S.qz[vaka] = verilen yanıt. */
const vkl = t => VAKA.flatMap((v, i) => v.t == t ? [i] : []), dogruMu = i => S.qz[i] === VAKA[i].d;
/* Eğitim ilerlemesi cihazda kalır: vaka anahtarı → verilen yanıt, konu → sıradaki vaka. Anahtar vaka metninden türer; metni değişen vakanın eski yanıtı sayılmaz. */
const vkA = VAKA.map(v => { let h = 5381; for (const c of v.s + v.o.join() + v.d) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); });
const egtYaz = () => { try { localStorage.setItem('egt', JSON.stringify({ y: Object.fromEntries(Object.entries(S.qz).map(([i, j]) => [vkA[i], j])), k: Object.fromEntries(Object.entries(S.eg || {}).map(([t, e]) => [t, { p: e.p, l: e.l.length == vkl(t).length ? 0 : e.l.map(i => vkA[i]) }])) })); } catch { } };
const egtOku = () => { try {
  const o = JSON.parse(localStorage.getItem('egt') || '{}'), y = {}, k = {};
  for (const [a, j] of Object.entries(o.y || {})) { const i = vkA.indexOf(a); if (i >= 0 && VAKA[i].o[j]) y[i] = +j; }
  for (const { id } of KONU) { const e = o.k?.[id]; if (!e) continue; const tum = vkl(id), l = Array.isArray(e.l) ? tum.filter(i => e.l.includes(vkA[i])) : tum; k[id] = l.length ? { l, p: Math.min(Math.max(0, e.p | 0), l.length) } : { l: tum, p: 0 }; }
  S.qz = y; S.eg = k;
} catch { } };
const egtSil = () => { S.qz = {}; S.eg = {}; try { localStorage.removeItem('egt'); } catch { } };
const cubuk = (x, n) => `<div class="ilr" role="progressbar" aria-label="İlerleme" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${x}" aria-valuetext="${x} / ${n} vaka yanıtlandı"><i style="width:${100 * x / n}%"></i></div>`;
const kurallari = k => `<ul class="u">${k.kural.map(x => `<li>${x}</li>`).join('')}</ul>`;
function egitim() {
  const cz = Object.keys(S.qz).length, ds = VAKA.filter((_, i) => dogruMu(i)).length;
  bas('Vaka soruları', cz ? `${cz} / ${VAKA.length} yanıtlandı, ${ds} doğru` : `${VAKA.length} vaka. Her konu kolaydan zora ilerler.`);
  $('#mn').innerHTML = `<div class="ls">${KONU.map(k => { const l = vkl(k.id), y = l.filter(i => i in S.qz).length, d = l.filter(dogruMu).length; return `<a class="row k" href="#e-${k.id}"><b>${k.ad}</b><span class="yv ${d == l.length ? 'e' : y ? 'k' : 'h'}">${y ? `${d} / ${l.length} doğru` : `${l.length} vaka`}</span><span class="o">${k.alt}</span></a>`; }).join('')}</div>
 <h2>Kural özetleri</h2>${KONU.filter(k => k.kural).map(k => `<details class="b"><summary><h3>${k.ad}</h3></summary><div>${kurallari(k)}</div></details>`).join('')}`;
}
function vaka(t, odak) {
  const kj = KONU.findIndex(k => k.id == t), kn = KONU[kj]; if (!kn) return egitim();
  const tum = vkl(t), e = (S.eg ??= {})[t] ??= { l: tum, p: 0 }, { l, p } = e, n = l.length, cz = l.filter(i => i in S.qz), ds = cz.filter(dogruMu).length;
  const git = x => { e.p = x; egtYaz(); vaka(t, true); }, tur = a => { S.qz = Object.fromEntries(Object.entries(S.qz).filter(([i]) => !a.includes(+i))); e.l = a; git(0); };
  bas(kn.ad, `${cz.length} / ${n} yanıtlandı${cz.length ? `, ${ds} doğru` : ''}`, 'egitim', 'Konulara dön');
  if (p >= n) {
    const yn = cz.filter(i => !dogruMu(i)), bs = l.filter(i => !(i in S.qz)), tam = tum.every(dogruMu), sr = KONU[kj + 1];
    $('#mn').innerHTML = `${cubuk(cz.length, n)}<section class="vk"><h2 tabindex="-1" id="vh">${ds} / ${n} doğru</h2>${bs.length ? `<p>${bs.length} vaka yanıtlanmadı.</p>` : tam ? '<p>Konu tamam: bütün vakalar doğru.</p>' : ''}<div class="act">${bs.length ? '<button type="button" class="btn" id="vb">Yanıtlanmayana dön</button>' : ''}${yn.length ? `<button type="button" class="btn${bs.length ? ' g' : ''}" id="vy">Yanlışları tekrar çöz (${yn.length})</button>` : ''}${sr ? `<a class="btn${tam ? '' : ' g'}" href="#e-${sr.id}">Sonraki konu: ${sr.ad}</a>` : ''}<button type="button" class="btn g" id="qs">Baştan başla</button></div></section>
 ${kn.kural ? `<h2>Kural özeti</h2>${kurallari(kn)}` : ''}<h2>Vakalar</h2><div class="ls">${l.map((i, j) => `<button type="button" class="row k" data-v="${j}"><b>${VAKA[i].s}</b><span class="yv ${i in S.qz ? dogruMu(i) ? 'e' : 'n' : 'h'}">${i in S.qz ? dogruMu(i) ? 'Doğru' : 'Yanlış' : 'Boş'}</span></button>`).join('')}</div>`;
    $$('[data-v]').forEach(b => { b.onclick = () => git(+b.dataset.v); });
    if (bs.length) $('#vb').onclick = () => git(l.indexOf(bs[0]));
    if (yn.length) $('#vy').onclick = () => tur(yn);
    $('#qs').onclick = () => tur(tum);
  } else {
    const i = l[p], v = VAKA[i], c = i in S.qz, y = S.qz[i];
    $('#mn').innerHTML = `${cubuk(cz.length, n)}<section class="vk"><h2 tabindex="-1" id="vh">Vaka ${p + 1} / ${n}</h2><p class="so">${v.s}</p><div>${v.o.map((o, j) => `<button type="button" class="opt${c && j == v.d ? ' ok' : c && j == y ? ' no' : ''}" data-o="${j}"${c ? ' aria-disabled="true"' : ''}>${c && j == v.d ? 'Doğru: ' : c && j == y ? 'Senin yanıtın: ' : ''}${o}</button>`).join('')}</div>${c ? `<div class="box n" id="va" tabindex="-1"><p>${v.a}</p>${v.r ? `<p class="yz"><b>${/rica olunur/.test(v.r) ? 'Sevk notuna yaz' : 'Rapora yaz'}</b><span>${v.r}</span></p>` : ''}<a class="kl" href="#k-${v.k}">Kartı aç: ${byId[v.k].ad}</a></div>` : ''}</section>
 <div class="act vg">${p ? '<button type="button" class="btn g" id="vo">Önceki</button>' : ''}<button type="button" class="btn${c ? '' : ' g'}" id="vs">${p + 1 == n ? 'Sonucu gör' : c ? 'Sonraki vaka' : 'Geç'}</button></div>`;
    if (p) $('#vo').onclick = () => git(p - 1);
    $('#vs').onclick = () => git(p + 1);
    if (!c) $$('.opt').forEach(b => { b.onclick = () => { S.qz[i] = +b.dataset.o; egtYaz(); const k = scrollY; vaka(t); scrollTo({ top: k, behavior: 'instant' }); $('#va').focus({ preventScroll: true }); $('#va').scrollIntoView({ block: 'nearest' }); duyur(dogruMu(i) ? 'Doğru' : 'Yanlış. Doğru yanıt: ' + v.o[v.d]); }; });
  }
  if (odak === true) { scrollTo({ top: 0, behavior: 'instant' }); $('#vh').focus({ preventScroll: true }); }
}
function kurallar() {
  bas('Rapor kuralları', `İçerik sürümü ${SURUM_NO}. SUT son kontrol: ${SUTT}.`);
  const li = a => `<ul class="tk">${a.map(([x, b]) => `<li><time>${x}</time><span>${b}</span></li>`).join('')}</ul>`;
  $('#mn').innerHTML = `${KURAL.map(([a, b], i) => `<details class="b" ${i ? '' : 'open'}><summary><h2>${a}</h2></summary><div>${b}</div></details>`).join('')}<h2>Kimin yetkisi?</h2>${tbl([['Aile hekimliği uzmanı (AHU)', 'Branş sayılmayan maddelerde uzman hekim raporu düzenler; bu bir yorumdur, MEDULA’da doğrula.'], ['Uzman olmayan aile hekimi', 'Uzman hekim raporu düzenleyemez. AHU’nun yazabildiği ilaçları yazar (4.1.1 (8)).'], ['Aile hekimi dışındaki pratisyen', 'Yalnız “tüm hekimlerce” yazan maddelerde reçete eder.']])}
 <h2>SUT değişiklikleri</h2>${li(DEGISIM)}<h2>Rehber güncellemeleri</h2>${li(SURUM)}<h2>Verilerin</h2>${ul(VERI)}<div class="act"><button type="button" class="btn g" id="sks">Sık kullanılanları sil</button><button type="button" class="btn g" id="egs">Eğitim ilerlemesini sil</button></div>
 <h2>Kullanım</h2><ul><li>SUT metni ${SUTT} tarihinde kontrol edildi. Reçete ve rapor öncesi son söz MEDULA’nındır.</li><li>12.12.2026 ilaç hükümleri yayımdan 5 iş günü sonra yürürlüğe girer.</li><li>Karar desteğidir; klinik değerlendirmenin yerini tutmaz.</li><li>† işaretli maddeler genel klinik bilgidir; kılavuz dayanağı gösterilmemiştir.</li></ul>
 <h2>Kaynaklar</h2><ul>${KAYNAK.map(([a, b]) => `<li>${b ? `<a class="kl" href="${b}" target="_blank" rel="noopener">${a}</a>` : a}</li>`).join('')}</ul>`;
  $('#sks').onclick = () => { sikSil(); $('#sks').textContent = 'Silindi'; duyur('Sık kullanılanlar silindi'); };
  $('#egs').onclick = () => { egtSil(); $('#egs').textContent = 'Silindi'; duyur('Eğitim ilerlemesi silindi'); };
}
