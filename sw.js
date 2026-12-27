/* İnternetsiz çalışma. yap.py bu dosyadan kökteki sw.js'i üretir; de6bf2ae04fa içerik özetidir.
   Çevrimiçiyken önce ağ (güncel SUT içeriği), ağ yoksa, bozuksa veya 3 sn'de yanıt vermezse kayıtlı kopya. */
const AD = 'rehber-de6bf2ae04fa', KOK = new URL('./', self.location).pathname, EK = ['manifest.webmanifest', 'apple-touch-icon.png', 'ikon-192.png', 'ikon-512.png'];
const rehberMi = async r => r && r.ok && !r.redirected && (await r.clone().text()).includes('<title>İlaç raporu rehberi</title>');
const agdan = async () => { const r = await fetch(KOK, { cache: 'no-cache', signal: AbortSignal.timeout(20000) }); if (!await rehberMi(r)) throw new Error('rehber değil'); await (await caches.open(AD)).put(KOK, r.clone()); return r; };
self.addEventListener('install', e => e.waitUntil((async () => { await agdan(); await (await caches.open(AD)).addAll(EK.map(x => new Request(KOK + x, { cache: 'reload' }))); await self.skipWaiting(); })()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('rehber-') && k != AD) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('message', e => { if (e.data == 'surum') e.source.postMessage({ surum: 'de6bf2ae04fa' }); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method != 'GET' || u.origin != self.location.origin) return;
  if (e.request.mode == 'navigate' && (u.pathname == KOK || u.pathname == KOK + 'index.html')) {
    const ag = agdan(); e.waitUntil(ag.catch(() => { }));
    e.respondWith((async () => { const kopya = await caches.match(KOK); if (!kopya) return ag.catch(() => fetch(e.request)); return Promise.race([ag.catch(() => kopya), new Promise(t => setTimeout(() => t(kopya), 3000))]); })());
  } else if (EK.some(x => u.pathname == KOK + x)) e.respondWith(caches.match(u.pathname).then(k => k || fetch(e.request)));
});
