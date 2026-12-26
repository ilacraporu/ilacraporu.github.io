/* Ortak arayüz işlevleri */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const Y2 = { c: 'AHU', d: 'Devam raporu', s: 'Uzman / kurul' }, KY = { c: 'SUT ile uyumlu', d: 'SUT kısmen uyumlu', s: 'SUT karşılamıyor' }, Y = { c: 'Raporu AHU düzenler', d: 'Devam raporunu AHU düzenler', s: 'Raporu uzman veya kurul düzenler' };
const byId = Object.fromEntries(K.map(k => [k.id, k]));
const etk = k => k.y == 's' ? (YET[k.id].et || 'Uzman') : Y2[k.y];
/* Sık açılan kartlar: cihazda yalnız kart kimliği ve açılma sayısı durur; ilaç, doz ve hasta değeri yazılmaz. */
const SIKD = ['hipertansiyon', 'statin', 'diyabet', 'strip', 'hipotiroidi', 'yoak']; let sikB = {};
const sikOku = () => { try { const o = JSON.parse(localStorage.getItem('sik') || '{}'); sikB = Object.fromEntries(Object.entries(o).filter(([i, n]) => byId[i] && n > 0)); } catch { } return sikB; };
const sikArt = id => { sikOku(); sikB[id] = (sikB[id] || 0) + 1; try { localStorage.setItem('sik', JSON.stringify(sikB)); } catch { } };
const sikSil = () => { sikB = {}; try { localStorage.removeItem('sik'); } catch { } };
const sikler = () => { const o = sikOku(), l = Object.keys(o).sort((a, b) => o[b] - o[a]); return { kendi: l.length > 0, l: [...new Set([...l, ...SIKD])].slice(0, 6).map(i => byId[i]) }; };
const cip = (y, t) => `<span class="y ${y}">${t}</span>`;
const duyur = t => { $('#lv').textContent = ''; setTimeout(() => { $('#lv').textContent = t; }, 30); };
const bas = (h, p, geri, gt = 'Listeye dön') => { $('#hd').innerHTML = `<div class="w">${geri ? `<a class="back" href="#${geri}">${gt}</a>` : ''}<h1 tabindex="-1">${h}</h1>${p ? `<p>${p}</p>` : ''}</div>`; document.title = `${h.replace(/<[^>]+>/g, '')} | İlaç raporu rehberi`; };
/* Satır içi çizgi ikonlar; metnin yanında süs olarak durur */
const IK = { liste: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6', arac: 'M9 4H6v17h12V4h-3M9 3h6v4H9zM9 14l2.3 2.3L15.5 12', kilavuz: 'M12 6.5C10 5 7 4.5 3.5 4.5v14c3.5 0 6.500 .5 8.500 2 2-1.500 5-2 8.500-2v-14C17 4.500 14 5 12 6.500zM12 6.500v14', egitim: 'M12 5 2.500 9.500 12 14l9.500-4.500zM6.500 11.500V16c1.500 1.500 3.500 2.300 5.500 2.300s4-.8 5.500-2.300v-4.500M21.500 9.500V15', kurallar: 'M12 4v16M8 20h8M5 7h14M5 7l-2.500 6.500h5zM19 7l-2.500 6.500h5zM2.500 13.500a2.500 2 0 0 0 5 0M16.500 13.500a2.500 2 0 0 0 5 0', ay: 'M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z', gunes: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400' };
const ikon = a => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${IK[a]}"/></svg>`;
const bugun = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const gun = (d0, g) => { const d = new Date(d0 + 'T12:00'); d.setDate(d.getDate() + g); return isNaN(d) ? '' : d.toLocaleDateString('tr', { day: 'numeric', month: 'short', year: 'numeric' }); };
const gitH = h => { if (location.hash.slice(1) == h) return gec(h); gec(h); try { location.hash = h; } catch { } };
/* Panoya kopyalar; izin yoksa metni seçilebilir alanda gösterir. */
async function kopyala(b, metin, ek = '') {
  const e = b.dataset.ad || (b.dataset.ad = b.textContent); let t = 'Kopyalandı' + ek;
  b.parentElement.querySelector('.kopya')?.remove();
  try { await navigator.clipboard.writeText(metin); } catch { const x = document.createElement('textarea'); x.className = 'kopya'; x.value = metin; x.readOnly = true; x.setAttribute('aria-label', 'Kopyalanacak metin'); b.after(x); x.focus(); x.select(); t = 'Seçildi, elle kopyala'; }
  b.textContent = t; duyur(t); setTimeout(() => { b.textContent = e; }, 2200);
}
