/* Arama dizini, öneri sıralaması ve öneri listesi (combobox) */
const markaAd = s => s.toLowerCase().replace(/[a-z]+/g, w => w != 'co' && w.length < 3 || /^(nph|odt|bid)$/.test(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1));
/* satır: {ad, alt, y yetki, k kart, e etken, n aranan ad, t: 0 marka, 1 etken, 2 kart, g ham marka adı} */
const OL = [];
K.forEach(k => { k.n = norm([k.ad, k.kw, k.grup, k.ozet, k.icd, k.tur].join(' ')); });
DZ.forEach(d => { d.n = norm(d[0] + ' ' + d[1]); });
byId.hipertansiyon.n += ' ' + norm('doksazosin cardura'); byId.hipertansiyon.kw += ' doksazosin cardura';
ON.forEach(([e, k, y, m]) => {
  const c = byId[k], kws = new Set(norm(c.kw).split(' ')), yy = y == 'n' ? '' : y || c.y, h = m ? m.split(',') : [], b = h.map(markaAd);
  OL.push({ ad: e, alt: b.length ? b.slice(0, 4).join(', ') + (b.length > 4 ? '…' : '') : c.ad, y: yy, k, e, n: norm(e), t: 1 });
  b.forEach((x, i) => OL.push({ ad: x, alt: e, y: yy, k, e, n: norm(x), t: 0, g: h[i], p: kws.has(norm(x)) ? 0 : 1 }));
  c.n += ' ' + norm(e + ' ' + b.join(' '));
});
DZ.filter(d => !d[4] || !byId[d[4]]).forEach(d => d[0].replace(/\([^)]*\)/g, '').split(',').map(x => x.trim()).filter(Boolean).forEach(x => { const n = norm(x); if (!OL.some(o => o.n.replace(/ /g, '') == n.replace(/ /g, ''))) OL.push({ ad: x[0].toLocaleUpperCase('tr') + x.slice(1), alt: d[1], y: d[2], dz: x, n, t: 1 }); }));
K.forEach(k => OL.some(o => o.n == norm(k.ad)) || OL.push({ ad: k.ad, alt: 'Rapor kartı', y: k.y, k: k.id, n: norm(k.ad), kw: norm(k.kw).split(' '), t: 2 }));
TL.forEach(x => { if (x.k.length) return; [x.e.split(' (')[0], ...x.m.split(', ')].forEach((ad, i) => { const n = norm(ad); if (!OL.some(o => o.n == n)) OL.push({ ad, alt: i ? `${x.e.split(' (')[0]}, doz planı` : 'Doz planı', y: '', h: 't-' + x.p, n, t: i ? 0 : 1 }); }); });

const uzak = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] != b[j - 1])); p = c; } return p[b.length]; };
/* yalnız Türkçe harf farkını yok sayar; c/k, ph/f gibi ses eşleşmeleri otomatik seçilmez */
const duz = s => s.toLocaleLowerCase('tr').replace(/[ıi]/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]/g, '');
/* uluslararası adı farklı yazılan markalar */
const YABANCI = { Forziga: 'Forxiga' };
const secilen = (o, [ad, k, y, v]) => ({ ...o, k, y, v, sec: ad });
/* doz tek başına kartı belirliyorsa (statin) sonucu doğrudan bulur */
const secimBul = o => { const s = o.t != 2 && SECIM[o.e]; if (!s || !s.x || o.d == null) return; return secilen(o, s.o[o.d >= s.x ? 1 : 0]); };
const kartSat = k => ({ ad: k.ad, alt: 'Rapor kartı', y: k.y, k: k.id, t: 2 });
/* Sıra: 0 ticari ad+doz, 1 etken+doz, 2 ticari ad, 3 etken, 4 hastalık/ICD, 5 sınıf, 6+ kısmi eşleşme; ya=1 yakın yazılış */
function oner(q) {
  const c = icdKod(q);
  if (c && ICDT[c.h + c.n]) return { l: [{ ad: 'BPH ilaçları', alt: 'ICD-10: N40. Tamsulosin, doksazosin, alfuzosin, silodosin', y: 's', k: 'katilimli', e: 'Tamsulosin', t: 1 }], ya: 0, c };
  if (c) return { l: K.filter(k => icdUy(k, c)).slice(0, 7).map(k => ({ ...kartSat(k), alt: 'ICD-10: ' + icdM(k) })), ya: 0, c, tam: K.filter(k => icdUy(k, c)).length == 1 };
  const Q = sorgu(q), kis = KISA[Q.h];
  if (kis) return { l: kis.map(i => kartSat(byId[i])), ya: 0, Q, kis, tam: kis.length == 1 };
  const bir = Q.dvar ? Q.s : Q.h, iki = Q.dvar ? Q.h : Q.s; let z = tara(bir, Q); if (iki != bir && (z.ya || !z.l.length)) { const y = tara(iki, Q); if (y.l.length && !y.ya || !z.l.length) z = y; }
  const u = z.l[0], dq = duz(q), aday = u && [u.ad, YABANCI[u.ad] || u.ad, ...(u.kw || [])].map(duz);
  if (z.tam && u.t != 2 && !aday.some(x => dq.startsWith(x))) { z.tam = false; z.ya = 1; }
  return { ...z, Q };
}
function tara(w, Q) {
  if (w.length < 2) return { l: [], ya: 0 };
  const ekle = o => o.e ? { ...o, Q, d: Q.d, dv: dozVar(o, Q) } : o;
  let r = OL.map(o => { const tam = o.n == w; let s = 99; if (tam && o.t == 0) s = 2; else if (tam && o.t == 1) s = 3; else if (tam || o.kw?.includes(w)) s = 4; else if (o.n.startsWith(w)) s = 6; else if (o.n.split(/[\s+(-]+/).some(x => x.startsWith(w))) s = 7; else if (o.kw?.some(x => x.startsWith(w))) s = 8; else if (w.length > 2 && o.n.includes(w)) s = 9; return [s, o]; }).filter(x => x[0] < 99), ya = 0;
  if (!r.length && w.includes(' ')) { const p = w.split(' '); r = OL.filter(o => p.every(x => o.n.includes(x) || o.kw?.some(y => y.startsWith(x)))).map(o => [7, o]); }
  if (!r.length && w.length > 3) { const m = w.length > 6 ? 2 : 1; r = OL.map(o => [Math.min(uzak(w, o.n.slice(0, w.length)), uzak(w, o.n.slice(0, w.length + 1)), uzak(w, o.n)) + uzak(w, o.n) / 100, o]).filter(x => x[0] < m + 1); ya = 1; }
  r = r.map(([s, o]) => { const z = ekle(o); return [z.dv === true && (s == 2 || s == 3) ? s - 2 : s, z]; });
  /* doz yazıldıysa: kartlar ve dozu tutmayan kısmi eşleşmeler çıkar */
  if (Q.dvar && r.some(x => x[1].e)) { r = r.filter(x => x[1].t != 2); if (r.some(x => x[1].dv === true)) r = r.filter(x => x[1].dv !== false); }
  const say = o => o.t == 1 ? 0 : o.t == 0 ? 1 : 2;
  r.sort((a, b) => a[0] - b[0] || (a[0] < 6 ? 0 : say(a[1]) - say(b[1])) || (a[1].p || 0) - (b[1].p || 0) || a[1].ad.length - b[1].ad.length || a[1].ad.localeCompare(b[1].ad, 'tr'));
  return { l: r.slice(0, 7).map(x => x[1]), ya, tam: !ya && r.length && r[0][0] < 6 && !(r[1] && r[1][0] == r[0][0]), hep: r.map(x => x[1]) };
}
const oneriEt = o => {
  if (o.dv === false) return cip('k', 'Dozu doğrula');
  const z = secimBul(o) || o, s = !z.sec && o.t != 2 && SECIM[o.e]; if (s) return cip(s.e == 'Uzman' ? 's' : 'n', s.e);
  const t = YI[z.v || z.e] || YET[z.k]; return z.y ? cip(z.y, z.y == 's' ? t?.et || 'Uzman' : Y2[z.y]) : '';
};
/* Öneri seçimi */
function sec(o) {
  if (o.dv === false) { S.dg = o; return gitH('d-' + slug(o.ad)); }
  if (o.t != 2 && SECIM[o.e]) { const z = secimBul(o); if (z) { S.sec = z; return gitH('k-' + z.k); } S.sc = o; return gitH('s-' + slug(o.e)); }
  if (o.h) return gitH(o.h);
  if (o.k) { S.sec = o.t == 2 ? null : o; return gitH('k-' + o.k); }
  S.q = $('#q').value = o.dz; ls();
}
function oneriKur() {
  const q = $('#q'), kutu = q.parentElement, ul = document.createElement('ul'); let ac = -1, l = [], son = {};
  ul.id = 'on'; ul.setAttribute('role', 'listbox'); ul.setAttribute('aria-label', 'Öneriler'); ul.hidden = true; kutu.append(ul);
  for (const [a, v] of Object.entries({ role: 'combobox', 'aria-autocomplete': 'list', 'aria-controls': 'on', 'aria-expanded': 'false', 'aria-haspopup': 'listbox' })) q.setAttribute(a, v);
  const kapat = () => { ul.hidden = true; ac = -1; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); };
  const ciz = () => {
    son = oner(q.value); l = son.l; ac = -1; q.removeAttribute('aria-activedescendant'); if (!l.length) return kapat();
    ul.innerHTML = (son.ya ? '<li class="bk" role="presentation">Tam eşleşme yok. Yakın yazılışlar:</li>' : '') + l.map((o, i) => `<li role="option" id="on${i}" data-i="${i}" aria-selected="false"><span><b>${esc(o.ad)}${o.dv === true ? ' ' + dozYaz(o.Q) : ''}</b><small>${o.dv === false ? `${esc(dozYaz(o.Q))} listede yok. ${esc(o.alt)}` : esc(o.alt)}</small></span>${oneriEt(o)}</li>`).join('');
    ul.hidden = false; ul.scrollTop = 0; q.setAttribute('aria-expanded', 'true');
  };
  q.addEventListener('input', ciz); q.addEventListener('focus', () => { if (q.value && S.yaz) ciz(); });
  $('#qx').addEventListener('click', kapat);
  ul.onclick = e => { const li = e.target.closest('[data-i]'); if (li) { kapat(); sec(l[li.dataset.i]); } };
  q.addEventListener('keydown', e => {
    if (e.key == 'Enter') { e.preventDefault(); const o = ac >= 0 ? l[ac] : !ul.hidden && son.tam ? l[0] : null; kapat(); o ? sec(o) : q.blur(); return; }
    if (e.key == 'Escape') { if (!ul.hidden) { e.preventDefault(); kapat(); } else if (q.value) { e.preventDefault(); $('#qx').click(); } return; }
    if (e.key == 'Tab') return kapat();
    if (e.key == 'ArrowDown' || e.key == 'ArrowUp') {
      if (ul.hidden) { ciz(); if (ul.hidden) return; } e.preventDefault();
      ac = (ac + (e.key == 'ArrowDown' ? 1 : ac < 0 ? 0 : -1) + l.length) % l.length;
      ul.querySelectorAll('[data-i]').forEach((x, i) => { x.setAttribute('aria-selected', i == ac); if (i == ac) { x.scrollIntoView({ block: 'nearest' }); q.setAttribute('aria-activedescendant', x.id); } });
    }
  });
}
document.addEventListener('pointerdown', e => { const u = $('#on'); if (u && !u.hidden && !e.target.closest('.ara')) { u.hidden = true; $('#q')?.setAttribute('aria-expanded', 'false'); } });
