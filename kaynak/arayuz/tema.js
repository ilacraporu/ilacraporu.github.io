/* Tema: ilk açılışta cihaz ayarı, dokununca kalıcı seçim. Cihazda bir de sık açılan kartlar saklanır (ortak.js). */
const kk = document.documentElement, mq = matchMedia('(prefers-color-scheme:dark)'), koyu = () => kk.dataset.theme ? kk.dataset.theme == 'dark' : mq.matches, tmb = $('#tm');
const temaCiz = () => { tmb.innerHTML = koyu() ? ikon('gunes') + 'Açık tema' : ikon('ay') + 'Koyu tema'; $('meta[name=theme-color]')?.setAttribute('content', koyu() ? '#000000' : '#14304f'); };
tmb.onclick = () => { const t = koyu() ? 'light' : 'dark'; kk.dataset.theme = t; try { (t == 'dark') == mq.matches ? localStorage.removeItem('tema') : localStorage.setItem('tema', t); } catch { } temaCiz(); };
mq.addEventListener('change', () => { let k; try { k = localStorage.getItem('tema'); } catch { } if (!k) delete kk.dataset.theme; temaCiz(); });
new MutationObserver(temaCiz).observe(kk, { attributeFilter: ['data-theme'] }); temaCiz();
