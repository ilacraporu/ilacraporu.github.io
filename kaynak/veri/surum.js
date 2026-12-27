/* İçerik sürümü. SUTT yalnız SUT metni gerçekten yeniden kontrol edildiğinde değiştirilir. */
const SURUM_NO = '2026.12.12', SUTU = KAYNAK[0][1], SUTT = '26.12.2026';
const SURUM = [
  ['27.12.2026', 'Koyu tema siyah zemine geçti; büyük renkli kutular geceye göre koyultuldu.'],
  ['26.12.2026', 'Bilgisayarda liste solda kalır, kart sağda açılır.'],
  ['26.12.2026', 'Eğitimde kaldığın yer bu cihazda saklanır.'],
  ['26.12.2026', 'Eğitim 50 vakaya çıktı: hipertansiyon, diyabet, hiperlipidemi ve diğer raporlar. Vakalar tek tek gelir; konu sonunda kural özeti ve yanlışları tekrar çözme var.'],
  ['26.12.2026', 'Rehber internetsiz de açılır. Bağlantı varken her zaman güncel sürüm gelir.'],
  ['26.12.2026', 'Kartlardaki tekrarlar ve bilinen bilgiler çıkarıldı; özet satırı yalnız kapsamdaki ilaçları yazıyor.'],
  ['26.12.2026', 'Kartlar yalnız rapora odaklandı. Menüye ikon, ana ekrana uygulama simgesi eklendi.'],
  ['26.12.2026', 'Yeni görünüm: kartın başında kısa cevap, ana sayfada sık kullanılan raporlar, sadeleşen listeler. Kurallar ve dozlar değişmedi.'],
  ['26.12.2026', 'Kalp yetersizliğinde EF sorulur: <%50’de dört ilaç grubu, ≥%50’de SGLT2i ve MRA (ESC 2026). SUT hâlâ EF ≤%40 arar.'],
  ['26.12.2026', 'KOAH kartı GOLD 2027’ye güncellendi: A grubunda LAMA, eozinofil ≥300 ve alevlenmede baştan üçlü.'],
  ['26.12.2026', 'Bazal insülin başlanırken sülfonilüre azaltılmaz, kesilir (ADA/EASD 2022).'],
  ['26.12.2026', 'KBH: ACEİ/ARB sonrası kontrol 2–4 hafta; nefroloji sevk ölçütleri KDIGO 2024’e göre.'],
  ['26.12.2026', 'Levotiroksin >1,7 µg/kg ise doz artırılmadan uyum ve emilim araştırılır (ETA 2025).'],
  ['26.12.2026', 'Osteoporozda yüksek riskli hastada bifosfonat 5 yılda kesilmez (NOGG 2021).'],
  ['26.12.2026', 'Hasta değerlendirme ortak güvenlik denetimiyle çalışır: acil bulguda bütün tanılardaki ilaç kararı durur.'],
  ['26.12.2026', 'Etkileşim, mükerrer etken, karaciğer hastalığı, emzirme ve akut böbrek hasarı denetimi eklendi.'],
  ['26.12.2026', 'eGFR ve CrCl yuvarlanmadan karşılaştırılır; sınır değerlerde doz değişti.'],
  ['26.12.2026', 'Arama, listede olmayan dozu doğrulatır; kutu adedini doz saymaz.'],
  ['26.12.2026', 'Kartlara SUT madde metni ve uzman olmayan aile hekiminin yetkisi eklendi.'],
  ['26.12.2026', 'BPH ilaçlarında branş koşulu “Doğrulanamadı” olarak işaretlendi: SUT metninde yazmıyor.'],
  ['26.12.2026', 'Düzeltme: çölyak hükmünün SUT maddesi 4.2.16 (6). İvabradini AHU kardiyoloji raporuyla yazabilir (4.1.1 (8)).']
];
const VERI = ['Girdiğin değerler yalnız bu cihazdaki tarayıcıda, bellekte hesaplanır; gönderilmez, kaydedilmez.', 'Sayfayı kapatınca veya yenileyince bütün değerler silinir. Cihazda tema seçimin, sık açtığın kartların adı, eğitimdeki yanıtların ve internetsiz açılış için sayfanın bir kopyası kalır; hasta bilgisi içermez.', '“Yeni hasta” bütün değerleri ve düzenlenmiş rapor metinlerini siler; geri alınamaz.', 'Kopyaladığın metin panoya yazılır. Kopyalamadan önce metnin tamamını görebilirsin; ad ve kimlik numarası ekleme.', 'Barındırma hizmeti, her web sitesinde olduğu gibi ziyaretin IP adresini kaydedebilir.'];
