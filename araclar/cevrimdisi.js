/* Yalnız sitede: hizmet çalışanını kaydeder, çevrimdışı ve yeni sürüm şeridini gösterir. Sayfa kendiliğinden yenilenmez; girilen değerler korunur. */
addEventListener('DOMContentLoaded', () => {
  const s = document.createElement('div'), sw = navigator.serviceWorker; s.id = 'srm'; s.setAttribute('role', 'status'); document.getElementById('ub').after(s); let yeni = false;
  const ciz = () => {
    s.textContent = yeni ? 'Yeni sürüm hazır. Yenileyince girdiğin değerler silinir.' : navigator.onLine === false ? 'İnternet yok, kayıtlı kopya açık. SUT son kontrol: @@SUTT@@' : '';
    if (yeni) { const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Yenile'; b.onclick = () => location.reload(); s.append(b); }
  };
  addEventListener('online', ciz); addEventListener('offline', ciz); ciz();
  if (!sw || !/^https?:$/.test(location.protocol)) return;
  const sor = () => sw.controller?.postMessage('surum');
  sw.addEventListener('message', e => { if (e.data?.surum && e.data.surum != '@@SURUM@@') { yeni = true; ciz(); } });
  sw.addEventListener('controllerchange', sor);
  sw.register('sw.js', { updateViaCache: 'none' }).then(r => { sor(); document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => { }); }); }).catch(() => { });
});
