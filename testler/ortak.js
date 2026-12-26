/* Test yardımcıları. Beklentiler motordan değil, kılavuz/KÜB/SUT eşiklerinden elle yazılmıştır. */
const yukle = require('./yukle');
const M = yukle(['degerlendir', 'K', 'YET', 'YI', 'SECIM', 'KL', 'KS', 'ON', 'GUC', 'DZ', 'TT', 'VAKA', 'KURAL', 'KAYNAK', 'SUTM', 'A', 'BD', 'MK', 'ALAN', 'ACB', 'ckdepi', 'cockcroft', 'bki', 'idealKilo', 'duzeltilmisKilo', 'friedewald', 'umolMgdl', 'sayiOku', 'yu', 'evreG', 'sorgu', 'icdKod', 'icdUy', 'dozVar', 'norm', 'skorHesap', 'KH', 'KISA', 'TED', 'DOZ', 'bobrek', 'hform', 'PR']);
let gec = 0; const kal = [], ad = new Set();
const t = (isim, f) => { if (ad.has(isim)) throw new Error('Yinelenen test adı: ' + isim); ad.add(isim); try { const r = f(); if (r) throw new Error(r); gec++; } catch (e) { kal.push(isim + ' → ' + e.message); } };
const bitir = b => { console.log(`${b}: ${gec} geçti, ${kal.length} kaldı`); kal.forEach(x => console.log('  ✗ ' + x)); process.exitCode = kal.length ? 1 : 0; };
/* Bağımsız formüller (motordakiyle paylaşılmaz) */
const gfr = (y, c, k) => { const K = k ? .7 : .9, r = c / K; return 142 * (r < 1 ? Math.pow(r, k ? -.241 : -.302) : Math.pow(r, -1.2)) * Math.pow(.9938, y) * (k ? 1.012 : 1); };
const cg = (y, w, c, k) => ((140 - y) * w) / (72 * c) * (k ? .85 : 1);
const coz = (f, h) => { let a = .3, b = 15; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; f(m) > h ? a = m : b = m; } return a; };
const vir = x => String(x).replace('.', ',');
const krGfr = (y, k, h) => vir(coz(c => gfr(y, c, k), h).toFixed(4)), krCg = (y, w, k, h) => vir(coz(c => cg(y, w, c, k), h).toFixed(4));
const calis = v => { M.ayarla(v); return M.degerlendir(); };
const ilac = o => o.bol.flatMap(b => b.r.kl ? [] : (b.r.il || []).map(i => ({ ...i, k: b.k })));
const yeni = o => ilac(o).filter(i => !/^(Kes|Azalt|Aynı)$/.test(i.t || 'Yeni')), adlar = l => l.map(i => i.ad).join(' | ');
module.exports = { M, t, bitir, gfr, cg, krGfr, krCg, vir, calis, ilac, yeni, adlar };
