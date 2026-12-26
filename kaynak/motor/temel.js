/* Durum ve girdi okuma. Hasta değerleri yalnız S.v içinde, bellekte tutulur; hiçbir yere yazılmaz. */
let S = { q: '', f: '', v: {}, txt: {}, qz: {}, ac: { kosul: true }, son: [], kf: '' };
const tr = x => x.toLocaleString('tr');
/* Tam sayı veya ondalık (virgül ya da nokta). "12abc", "1.2.3" geçersizdir. */
const sayiOku = m => { const s = String(m ?? '').trim().replace('−', '-'); return /^-?\d{1,5}([.,]\d{1,4})?$/.test(s) ? +s.replace(',', '.') : null; };
const N = k => sayiOku(S.v[k]), B = k => !!S.v[k];
const R = (c, v, l = [], k) => ({ c, v, l, k });
/* Alan tablosu: [ad, en az, en çok, olağandışı alt, olağandışı üst]. Aralık dışı değer reddedilir; olağandışı değer için doğrulama istenir. */
const ALAN = {
  hya: ['Yaş', 1, 115, 1, 100], hkg: ['Kilo', 25, 300, 35, 200], hby: ['Boy', 120, 220, 135, 205], hcr: ['Kreatinin', .2, 20, .35, 5],
  hk: ['Potasyum', 1.5, 9, 3, 6], hsk: ['Sistolik', 50, 300, 85, 230], hdk: ['Diyastolik', 20, 200, 40, 140], hnb: ['Nabız', 20, 250, 40, 150], hef: ['EF', 5, 85, 15, 75],
  ha1: ['HbA1c', 3.5, 20, 4.5, 15], hak: ['Açlık glukozu', 20, 1500, 55, 500], hdy: ['Diyabet süresi', 0, 80, 0, 60], hiu: ['Günlük insülin dozu', 1, 300, 1, 150],
  hl1: ['LDL', 10, 900, 20, 400], hl2: ['2. LDL', 10, 900, 20, 400], htk: ['Total kolesterol', 50, 1500, 80, 600], hhd: ['HDL', 5, 200, 15, 120], htg: ['Trigliserid', 20, 15000, 25, 2000],
  hts: ['TSH', 0, 500, 0, 150], hlt: ['Günlük LT4 dozu', 6, 400, 12.5, 250], hac: ['ACR', 0, 20000, 0, 5000], hT: ['T skoru', -9, 9, -6, 4], hck: ['CK katı', 0, 500, 0, 50], hat: ['ALT katı', 0, 200, 0, 20]
};
