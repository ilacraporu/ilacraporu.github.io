/* Ortak arayüz parçaları */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const num = (k, t, o = '') => `<label class="t"><span>${t}</span><input type="text" inputmode="decimal" autocomplete="off" id="i-${k}" data-v="${k}" value="${esc(S.v[k] ?? '')}" ${o}></label>`;
const ck = (k, t) => `<label class="ck"><input type="checkbox" id="i-${k}" data-v="${k}" ${B(k) ? 'checked' : ''}><span>${t}</span></label>`;
const sel = (k, t, o) => `<label class="t"><span>${t}</span><select id="i-${k}" data-v="${k}">${o.map(([v, l]) => `<option value="${v}" ${(S.v[k] ?? o[0][0]) == v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`;
const ul = a => `<ul>${a.map(x => { const q = ayir(x); return `<li>${q && !/^<b>/.test(x) ? `<b>${q[0]}:</b> ${q[1]}` : x}</li>`; }).join('')}</ul>`;
const tbl = l => `<dl class="tb">${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
