/* Hash rotaları: #liste #dizin #arac #kilavuz #egitim #kurallar #titrasyon #k-kart #a-araç #h-tanı #t-plan #s-seçim #d-doz #e-konu */
let yol = 'liste', son_y = 0; const pos = {};
const SAYFA = { liste, dizin, arac: degerlendirme, kilavuz, egitim, kurallar, titrasyon: () => titrasyon('') };
function git() {
  gz?.disconnect(); $('#hd').className = ''; $('#hd').removeAttribute('style'); yanCiz();
  const h = yol, r = h[1] == '-' ? h[0] : '', a = h.slice(2), t = /[ksd]/.test(r) && r || h == 'dizin' ? 'liste' : r == 'e' ? 'egitim' : r || h == 'titrasyon' ? 'arac' : h;
  if (r == 'h') { if (PAD[a]) S.v['hp_' + a] = true; degerlendirme(); } else (r ? { k: kart, s: secimSay, d: dozSor, a: arac, t: titrasyon, e: vaka }[r] : SAYFA[h] || liste)?.(a);
  $('#nv').innerHTML = [['liste', 'Raporlar'], ['arac', 'Karar'], ['kilavuz', 'Kılavuz'], ['egitim', 'Eğitim'], ['kurallar', 'Kurallar']].map(([x, b]) => `<a href="#${x}" ${t == x ? 'aria-current="page"' : ''}>${ikon(x)}<span>${b}</span></a>`).join('');
}
/* Gömülü görünümde # bağlantıları sayfayı bozabildiği için dokunuş burada işlenir. */
function gec(h) { h = h || 'liste'; if (h == yol) return; pos[yol] = son_y; yol = S.yol = h; git(); const y = h[1] == '-' ? 0 : pos[h] || 0; scrollTo({ top: y, behavior: 'instant' }); if (!y) $('#hd h1')?.focus({ preventScroll: true }); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); const h = a.getAttribute('href').slice(1); if (h == 'mn') return $('#hd h1').focus(); if (h == yol) return scrollTo({ top: 0 }); gitH(h); });
addEventListener('hashchange', () => gec(location.hash.slice(1)));
addEventListener('scroll', () => { son_y = scrollY; }, { passive: true });
try { history.scrollRestoration = 'manual'; } catch { }
/* Artefakt görünümünde yalnız gezinme durumu saklanır; hasta değerleri (v) ve rapor metinleri (txt) saklanmaz. */
const start = d => { if (d && d.son) S = { ...S, q: d.q || '', f: d.f || '', son: d.son, kf: d.kf || '', qz: d.qz || {}, eg: d.eg }; if (!Object.keys(S.qz).length) egtOku(); yol = S.yol = location.hash.slice(1) || d?.yol || 'liste'; git(); };
window.claude?.hot?.snapshot(() => ({ q: S.q, f: S.f, son: S.son, kf: S.kf, qz: S.qz, eg: S.eg, yol: S.yol }));
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data ?? {});
