/* Doz artırma planları */
const TL = TT.flatMap(([g, l]) => l.map(x => { const p = norm(x.e).split(/[\s(+]+/)[0]; return Object.assign(x, { gr: g, p: x.e == 'Bazal insülin' ? 'bazal' : p, n: norm([x.e, x.m, x.a || '', g].join(' ')) }); }));
const tbas = () => S.v.td || bugun();
const tplan = x => `${x.e} doz planı\n${x.g.map(([g, d]) => `${g == null ? 'Sonra' : gun(tbas(), g)}: ${d}`).join('\n')}\nBir sonraki doza kontrol olmadan geçme.`.replaceAll('†', '');
const tilac = e => { if (!e || /\+/.test(e) && !/benserazid/.test(e)) return ''; const p = norm(e).split(/[\s(+]+/)[0]; return TL.some(x => x.p == p) ? p : ''; };
const tik = (x, i, ac) => `<details class="kd t" ${ac ? 'open' : ''}><summary><span><b>${x.e}</b><small>${x.m}</small></span></summary><div class="ti">${x.b ? '<p class="mut">Başlama ve doz artışı ilgili branşın planına göredir.</p>' : ''}${x.nt ? `<p>${x.nt}</p>` : ''}
 <ul class="tk">${x.g.map(([g, d]) => `<li><time>${g == null ? 'Sonra' : `${gun(tbas(), g)}<small>${g ? g % 7 ? `${g}. gün` : `${g / 7}. hafta` : 'Başlangıç'}</small>`}</time><span>${d}</span></li>`).join('')}</ul>
 ${tbl([['Artış aralığı', x.ar], ...(x.u ? [['Üst sınır, hedef', x.u]] : []), ...x.o, ['İzlem', x.z], ['Dur veya azalt', x.d], ...(x.od ? [['Ödeme', 'SGK ödeme listesinde yok (Aralık 2026)']] : [])])}
 <button class="btn" type="button" data-tp="${i}">Planı kopyala</button>${x.k.map(k => `<a class="btn g" href="#k-${k}">${byId[k].ad}</a>`).join('')}<p class="mut sm">Kaynak: ${x.s}.</p></div></details>`;
function titrasyon(h) {
  const kt = byId[h]; S.tq = h && !kt ? TL.find(x => x.p == h)?.e.split(' (')[0] || '' : '';
  bas('Doz artırma planları', `${kt ? kt.ad + ': ' : ''}Başlangıç dozu, artış tarihleri, üst sınır ve durdurma ölçütü.`, kt ? 'k-' + h : 'arac', kt ? 'Karta dön' : 'Karar sayfasına dön');
  $('#mn').innerHTML = `<div class="two"><label class="t"><span>İlaç veya marka</span><input type="text" id="tq" autocomplete="off" autocorrect="off" enterkeyhint="search" value="${esc(S.tq)}"></label><label class="t"><span>Başlangıç tarihi</span><input type="date" id="td" value="${esc(tbas())}"></label></div><p class="mut">Tarihler en erken artış günüdür. Her basamakta önce hastayı değerlendir; etkili en düşük dozda dur.</p>${h ? '<p><a class="btn g" href="#titrasyon">Tüm ilaçları göster</a></p>' : ''}<div id="kls"></div>${h ? '' : `<details class="b"><summary><h2>Düşük başlanmayacaklar</h2></summary><div>${tbl(DUS)}</div></details>`}<p class="mut">Erişkin dozlarıdır. † işaretli maddeler genel klinik bilgidir; kılavuz dayanağı gösterilmemiştir.</p>`;
  const ciz = () => {
    const w = norm(S.tq).split(/\s+/).filter(Boolean), l = TL.map((x, i) => [x, i]).filter(([x]) => (!kt || x.k.includes(h)) && w.every(y => x.n.includes(y)));
    $('#kls').innerHTML = l.length ? TT.map(([g]) => { const y = l.filter(([x]) => x.gr == g); return y.length ? `<h2>${g}</h2>${y.map(([x, i]) => tik(x, i, l.length == 1)).join('')}` : ''; }).join('') : '<p>Bu ilaç için plan yok.</p>';
    $$('[data-tp]').forEach(b => { b.onclick = () => kopyala(b, tplan(TL[b.dataset.tp])); });
  };
  $('#tq').oninput = e => { S.tq = e.target.value; ciz(); };
  $('#td').onchange = e => { const a = $$('.kd.t[open] summary b').map(x => x.textContent); S.v.td = e.target.value; ciz(); $$('.kd.t').forEach(x => { if (a.includes(x.querySelector('b').textContent)) x.open = true; }); }; ciz();
}
