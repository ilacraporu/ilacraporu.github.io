# İlaç raporu rehberi

Tek dosyalık, sunucusuz sayfa. `index.html` elle düzenlenmez; `kaynak/` klasöründen üretilir.

## Klasörler

| Yol | İçerik |
|---|---|
| `kaynak/veri/` | İçerik: kartlar, yetki tablosu, SUT madde metinleri, ilaç ve marka adları, tablet güçleri, böbrek dozları, doz planları, kılavuz önerileri, vaka soruları, sürüm |
| `kaynak/motor/` | Kararlar: hesaplayıcılar, güvenlik kuralları (`guvenlik.js`), tanı kuralları, birleştirme (`karar.js`), sorgu ve doz çözümleme |
| `kaynak/arayuz/` | Ekranlar; karar üretmez, motorun çıktısını gösterir |
| `kaynak/stil.css`, `sablon.html`, `sira.json` | Görünüm, sayfa iskeleti, birleştirme sırası |
| `araclar/` | SUT metni ve tablet gücü dosyalarını resmî belgelerden üreten betikler |
| `testler/` | Otomatik testler |

## Değişiklik yapma

1. `kaynak/` içinde düzenle.
2. `python3 yap.py` çalıştır. Sözdizimi hatası varsa `index.html` değişmez.
3. Testleri çalıştır; hepsi geçmeden yayımlama.

```bash
node testler/motor.test.js
node testler/veri.test.js
node testler/fuzz.js 15000
node testler/mutasyon.js
node testler/arama.e2e.js
node testler/akis.e2e.js
node testler/gorunum.e2e.js <axe.min.js yolu>
```

Tarayıcı testleri Playwright ister. `mutasyon.js` motoru bilerek bozar ve geri yükler; çalışırken dosya düzenleme.

## SUT değiştiğinde

1. Güncel SUT ve EK-4 metnini mevzuat.gov.tr'den indir.
2. `araclar/sut_metin.py` ile `kaynak/veri/sut-metin.js` dosyasını yeniden üret.
3. Değişen maddeyi kullanan kartı (`kartlar.js`) ve yetki satırını (`yetki.js`) düzelt.
4. `veri.test.js` içindeki SUT ifade testlerini güncelle.
5. `surum.js` içinde sürüm numarasını ve değişiklik satırını yaz. Kontrol tarihini (`SUTT`) yalnız metni gerçekten yeniden okuduysan değiştir.

## Değişmez kurallar

- Acil bulguda hiçbir tanı için yeni ilaç, ilaç listesi veya kontrol tarihi üretilmez.
- Zorunlu veri eksik veya geçersizse doz verilmez.
- Doğrulanmamış mevzuat bilgisi "Doğrulanamadı" olarak gösterilir.
- Hasta değeri hiçbir yere kaydedilmez ve gönderilmez; cihazda yalnız tema seçimi ve sık açılan kartların kimliği, eğitim yanıtları (`egt`) ve internetsiz açılış için sayfanın kopyası (`araclar/sw.js` → `sw.js`) saklanır.
- Yuvarlama yalnız gösterimdedir; eşikler ham değerle karşılaştırılır.
