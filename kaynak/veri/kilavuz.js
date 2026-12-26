/* Kılavuz kaynakları ve SUT karşılaştırmaları. r: c uyumlu, d kısmen, s karşılamıyor */
const KS = {
  ada7: [
    "ADA 2027",
    "ADA Standards of Care in Diabetes—2027, bölüm 7",
    "https://diabetesjournals.org/care/article/50/Supplement_1/S172/173027/7-Diabetes-Technology-Standards-of-Care-in"
  ],
  ada9: [
    "ADA 2027",
    "ADA Standards of Care in Diabetes—2027, bölüm 9",
    "https://diabetesjournals.org/care/article/50/Supplement_1/S209/173038/9-Pharmacologic-Approaches-to-Glycemic-Treatment"
  ],
  ada10: [
    "ADA 2027",
    "ADA Standards of Care in Diabetes—2027, bölüm 10",
    "https://diabetesjournals.org/care/article/50/Supplement_1/S247/173040/10-Cardiovascular-Disease-and-Risk-Management"
  ],
  ada11: [
    "ADA 2027",
    "ADA Standards of Care in Diabetes—2027, bölüm 11",
    "https://diabetesjournals.org/care/article/50/Supplement_1/S279/173021/11-Chronic-Kidney-Disease-and-Risk-Management"
  ],
  ada4: [
    "ADA 2027",
    "ADA Standards of Care in Diabetes—2027, bölüm 4",
    "https://diabetesjournals.org/care/article/50/Supplement_1/S64/173036/4-Comprehensive-Medical-Evaluation-and-Assessment"
  ],
  ht: ["ESC 2024","ESC Hipertansiyon Kılavuzu 2024","https://academic.oup.com/eurheartj/article/45/38/3912/7741010"],
  lip: [
    "ESC/EAS 2025",
    "ESC/EAS Dislipidemi Odaklı Güncelleme 2025 (ESC özeti)",
    "https://www.escardio.org/communities/councils/cardiology-practice/education/cardiopractice/what-is-new-in-the-2025-focused-update-of-the-2019-esc-eas-guidelines-for-the-m/"
  ],
  af: [
    "ESC 2024",
    "ESC/EACTS Atriyal Fibrilasyon Kılavuzu 2024 (özet makale)",
    "https://doi.org/10.1093/europace/euae298"
  ],
  kks: [
    "ESC 2024",
    "ESC Kronik Koroner Sendrom Kılavuzu 2024 (derleme)",
    "https://academic.oup.com/ehjacc/article/14/3/178/7917416"
  ],
  aks: [
    "ESC 2023",
    "ESC Akut Koroner Sendrom Kılavuzu 2023 (özet makale)",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC11413259/"
  ],
  ky: [
    "ESC 2026",
    "ESC Kalp Yetersizliği Kılavuzu 2026",
    "https://academic.oup.com/eurheartj/article/47/38/5346/8766302"
  ],
  kbh: [
    "ESC/ERA 2026",
    "ESC/ERA KVH ve KBH Kılavuzu 2026",
    "https://academic.oup.com/ndt/article/41/Supplement_4/1/9117527"
  ]
};
KS.gold = ["GOLD 2027","GOLD KOAH Raporu 2027","https://goldcopd.org/2027-gold-report-and-pocket-guide/"];
KS.gina = ["GINA 2026","GINA Astım Özet Kılavuzu 2026","https://ginasthma.org/wp-content/uploads/2026/07/GINA-Summary-Guide-2026-WEB-WMS.pdf"];
KS.kdigo = ["KDIGO 2024","KDIGO KBH Kılavuzu 2024","https://kdigo.org/guidelines/ckd-evaluation-and-management/"];
const KL = [
{
  s: "gold",
  k: ["koah"],
  r: "d",
  b: "KOAH başlangıç: A’da LAMA, B ve E’de LABA+LAMA",
  o: "Az belirtili, alevlenmesiz (A) hastada da LAMA. B ve E’de LABA+LAMA. LAMA bulunamıyorsa kısa etkili bronkodilatör.",
  u: "LAMA ve LABA+LAMA göğüs, göğüs cerrahisi, iç, çocuk veya kardiyoloji raporuyla ödenir.",
  n: "SFT ile sevk et; rapor çıkana kadar kısa etkili bronkodilatör yaz. Raporla reçeteyi AHU yazar."
},
{
  s: "gold",
  k: ["koah"],
  r: "s",
  b: "KOAH, eozinofil ≥300 ve alevlenme: baştan üçlü",
  o: "Yılda ≥1 orta/ağır alevlenme ve eozinofil ≥300 ise başlangıçta LABA+LAMA+İKS düşünülür.",
  u: "Üçlü için en az 3 ay ikili tedaviye yanıtsızlık, yılda ≥2 atak veya ≥1 yatış ve mMRC ≥2 ya da CAT ≥10 gerekir.",
  n: "Sevk notuna eozinofil, atak sayısı ve CAT’ı yaz; ikiliyle başlanıp 3. ayda koşul yeniden bakılır."
},
{
  s: "gina",
  k: ["astim"],
  r: "d",
  b: "Astım: kurtarıcı İKS-formoterol",
  o: "Her basamakta tercih edilen kurtarıcı İKS-formoterol. Yalnız SABA ile tedavi önerilmez.",
  u: "Formoterollü kombinasyon göğüs, göğüs cerrahisi, alerji, iç veya çocuk raporuyla ödenir.",
  n: "SFT ile sevk et. Beklerken her SABA kullanımına düşük doz İKS eşlik etsin."
},
{
  s: "kdigo",
  k: ["sglt2-ky-kbh","hipertansiyon"],
  r: "c",
  b: "Albüminürik KBH: ACEİ veya ARB",
  o: "Diyabette ACR ≥30, diyabetsizde ACR >300 ise güçlü öneri (1B); diyabetsiz 30–300’de zayıf öneri (2C). İkisi birlikte verilmez.",
  u: "ACEİ ve tek başına ARB raporunda özel ifade istenmez.",
  n: "En yüksek tolere doza çık; 2–4 haftada kreatinin ve K. Kreatinin >%30 artmadıkça kesme."
},
{
  s: "ht",
  k: ["hipertansiyon"],
  r: "d",
  b: "İkili kombinasyonla başla",
  o: "≥140/90 doğrulanmış HT’de çoğu hastaya düşük doz ikili kombinasyon, tercihen tek tablet (Sınıf I). Tek ilaç: ≥85 yaş, orta–ciddi kırılganlık, semptomatik ortostatik hipotansiyon.",
  u: "ACEİ + KKB ve ACEİ + diüretik için engel yok. ARB’li kombinasyonun raporunda “monoterapi yetersiz” ifadesi şart. KÜB’ler sabit kombinasyonu başlangıç için önermiyor.",
  n: "ARB’li kombinasyon raporunu ancak monoterapi gerçekten yetersiz kaldıysa çıkar."
},
{
  s: "ht",
  k: ["hipertansiyon"],
  r: "c",
  b: "Tedavide hedef SKB 120–129",
  o: "Tolere ediliyorsa SKB 120–129 (Sınıf I). Edilemiyorsa, tolere edilen en düşük değer.",
  u: "Rapor veya doz artışı için hedef değer koşulu yok.",
  n: "Hedefe ulaşana dek dozu artır; ortostatik ölçümü atlama."
},
{
  s: "ht",
  k: ["hipertansiyon"],
  r: "d",
  b: "130–139/80–89 ve yüksek risk: ilaç başla",
  o: "3 ay yaşam tarzı değişikliğine rağmen KB ≥130/80 ve KV risk yeterince yüksekse ilaç (Sınıf I).",
  u: "Muafiyet raporu I10–I13, I15 tanısına bağlı; bu hasta HT tanı ölçütünü karşılamıyor.",
  n: "HT tanısı koymadan I10 muafiyet raporu çıkarma."
},
{
  s: "ada10",
  k: ["hipertansiyon","diyabet"],
  r: "d",
  b: "Diyabette hedef <130/80, ≥140/90’da iki ilaç",
  o: "Hedef <130/80; yüksek KV veya böbrek riskinde SKB <120 teşvik ediliyor. İki ilaçla başlama eşiği bu yıl ≥150/90’dan ≥140/90’a indi.",
  u: "ACEİ + KKB veya diüretik uygun. ARB kombinasyonunun raporunda “monoterapi yetersiz” şartı var.",
  n: "ACEİ veya ARB temelli ikili başla, tek tableti tercih et. Yaşlı ve kırılganda <140/90 yeterli olabilir."
},
{
  s: "lip",
  k: ["statin"],
  r: "s",
  b: "Yüksek risk: LDL ≥100 ise statin",
  o: "Birincil korumada yüksek riskte (SCORE2 %10–20) LDL ≥100, çok yüksek riskte (≥%20) LDL ≥70 ise ilaç. Orta riskte LDL 100–190 arasında düşünülür (IIa).",
  u: "DM/ASKVH yoksa LDL >190; 2 ek risk faktörüyle >160; 3 ile >130. SCORE2, sigara ve KBH sayılmıyor.",
  n: "SCORE2’yi hesapla, sonucu hastaya söyle. SUT eşiği tutmuyorsa ücretli reçete seçeneğini sun; değeri rapora uydurma."
},
{
  s: "lip",
  k: ["statin"],
  r: "s",
  b: "HIV, ≥40 yaş: LDL’ye bakmadan statin",
  o: "Tahmini risk ve LDL düzeyinden bağımsız statin (Sınıf I, düzey B). Seçimi ilaç etkileşimi belirler.",
  u: "ART alan HIV yalnız bir ek risk faktörü; LDL eşiği yine aranıyor.",
  n: "Enfeksiyon hastalıkları ile etkileşimi konuş; eşik tutmuyorsa ücretli reçete."
},
{
  s: "ada10",
  k: ["statin","diyabet"],
  r: "c",
  b: "40–75 yaş diyabet: en az orta yoğunluk statin",
  o: "Hedef LDL <100. PREVENT 10 yıllık riski ≥%10 veya ek risk faktörü varsa yüksek yoğunluk, hedef LDL <70.",
  u: "Diyabette LDL >70 yeterli; tek ölçümle orta doz raporunu AHU düzenler.",
  n: "Orta dozu başlat. Yüksek yoğunluk gerekiyorsa ilk rapor için sevk et."
},
{
  s: "kbh",
  k: ["statin"],
  r: "s",
  b: "eGFR <60: LDL’den bağımsız statin",
  o: "Diyalize girmeyen KBH’de lipid düzeyine bakmadan yoğun statin temelli tedavi, ezetimibli veya ezetimibsiz (Sınıf I, A).",
  u: "KBH ne eşlik eden hastalık ne ek risk faktörü listesinde.",
  n: "DM, KAH veya HT + yaş üzerinden koşul tutuyor mu bak. Tutmuyorsa ücretli reçete.",
  x: "ESC ve KDIGO sınıfları tabloda ayrı sütunlardadır; kritik kararda tabloya bak."
},
{
  s: "lip",
  k: ["yuksek-statin"],
  r: "d",
  b: "ASKVH: yüksek yoğunluklu statin, LDL <55",
  o: "Hedefler 2019 ile aynı: çok yüksek riskte LDL <55. AKS’de lipid düşürücü tedavi yatışta başlar.",
  u: "LDL >70 ise ödenir, ama ilk 24 ayın yüksek doz raporu AHU yetkisinde değil. LDL 55–70 başlangıç eşiğinin altında.",
  n: "Orta dozu başlat, aynı gün yüksek doz için sevk et. LDL’yi 4–6 haftada tekrarla."
},
{
  s: "ada10",
  k: ["yuksek-statin"],
  r: "d",
  b: "Diyabet + ASKVH: yüksek yoğunluk, LDL <55",
  o: "Yüksek yoğunluklu statin, hedef LDL <55. Sabit yüzde düşüş koşulu bu yıl kalktı.",
  u: "LDL >70 ile ödenir; ilk yüksek doz raporu uzmandan, 24 ay sonrası AHU’dan.",
  n: "Sevk notuna ASKVH tanısını ve tarihli LDL’yi yaz."
},
{
  s: "lip",
  k: ["ezetimib-fibrat","yuksek-statin"],
  r: "s",
  b: "LDL hedefte değilse statine ekle",
  o: "Tolere edilen en yüksek statinle hedef tutmuyorsa KV yararı gösterilmiş statin dışı ilaç eklenir. LDL, başlangıç veya artıştan 4–6 hafta sonra ölçülür.",
  u: "Ezetimib için ≥6 ay statin ve LDL >100 gerekir. Kılavuz hedefi <55 olan hastada arada geniş bir boşluk kalıyor.",
  n: "Önce statini en yüksek doza çıkar. LDL 55–100 arasında kalırsa ezetimib ücretli; bunu hastaya söyle."
},
{
  s: "lip",
  k: ["ezetimib-fibrat"],
  r: "s",
  b: "AKS’de yatışta statin + ezetimib",
  o: "Hedefe statinle ulaşması beklenmeyen hastada yatış sırasında birlikte başlanması düşünülmeli (IIa, B).",
  u: "6 ay statin şartının istisnası yok.",
  n: "Epikrizde ezetimib varsa SUT’a göre raporlanamaz; 6. ayda LDL >100 ise sevk et."
},
{
  s: "ada10",
  k: ["ezetimib-fibrat"],
  r: "d",
  b: "KV koruma için statine fibrat ekleme",
  o: "Statine fibrat, niasin veya n-3 desteği eklemek ek KV yarar sağlamıyor.",
  u: "DM veya ASKVH’de TG >200 ise fibratı öder. SUT’un ödemesi, kılavuzun önerdiği anlamına gelmiyor.",
  n: "Fibratı TG >500’de pankreatit önlemi olarak düşün†; TG 200–500’de önce glisemi, alkol, kilo."
},
{
  s: "ada9",
  k: ["diyabet","dpp4-sglt2"],
  r: "s",
  b: "SGLT2i ve/veya GLP-1 RA’yı erken başla",
  o: "Erişkin tip 2 DM’de glisemi, kilo, kalp ve böbrek yararı için erken kullanım (öneri 9.6).",
  u: "SGLT2i için metformin ve/veya SU maksimum dozda yetersiz olmalı. GLP-1 grubundan yalnız eksenatid (VKİ >35, endokrin raporu) ve glarjin+liksisenatid geçiyor.",
  n: "Metformini hızla en yüksek tolere doza çıkar, HbA1c’yi tarihle; yetersizse bekletmeden sevk et."
},
{
  s: "ada9",
  k: ["dpp4-sglt2"],
  r: "s",
  b: "ASKVH veya yüksek risk: HbA1c’ye bakmadan başla",
  o: "KV yararı kanıtlı GLP-1 RA ve/veya SGLT2i, HbA1c ve metformin kullanımından bağımsız (öneri 9.7).",
  u: "Glisemik yetersizlik şartı sürüyor; ASKVH ayrı bir ödeme ölçütü değil.",
  n: "Hastada KY (EF ≤%40) veya proteinürik KBH var mı bak; o endikasyonlarda glisemi şartı yok."
},
{
  s: "ada9",
  k: ["dpp4-sglt2"],
  r: "c",
  b: "DPP-4i ile GLP-1 RA’yı birleştirme",
  o: "Ek glukoz düşürücü yarar yok; birlikte kullanım önerilmiyor.",
  u: "Birlikte kullanım ödenmiyor.",
  n: "GLP-1 RA başlanınca DPP-4i’yi kes."
},
{
  s: "ky",
  k: ["sglt2-ky-kbh","koroner"],
  r: "c",
  b: "KY, EF ≤%40: SGLT2i",
  o: "Semptomatik KY’de EF’den bağımsız dapagliflozin veya empagliflozin (Sınıf I, A).",
  u: "NYHA II–IV ve standart tedaviyle ödenir; kardiyolojili kurul, 1 yıl.",
  n: "Sevk notuna EF, NYHA ve ACEİ/ARB + BB + MRA’yı veya kullanılamama gerekçesini yaz."
},
{
  s: "ky",
  k: ["sglt2-ky-kbh","koroner"],
  r: "s",
  b: "KY, EF >%40: SGLT2i",
  o: "Aynı öneri EF >%40 için de geçerli (Sınıf I, A). ESC 2026’da düşük EF artık <%50; ara grup kaldırıldı.",
  u: "KY maddesi yalnız EF ≤%40 hastayı kapsıyor.",
  n: "Tip 2 DM veya proteinürik KBH koşulu tutuyor mu bak; tutmuyorsa ücretli."
},
{
  s: "kbh",
  k: ["sglt2-ky-kbh"],
  r: "d",
  b: "KBH: eGFR ≥20 ise SGLT2i",
  o: "Tip 2 DM + KBH’de glisemiden bağımsız (Sınıf I, A). Diyabetsiz KBH’de ACR ≥20 mg/mmol (≈177 mg/g) ise Sınıf I, A; eGFR 20–44 ve daha düşük ACR’de düşünülmeli (IIa).",
  u: "En az 3 ay ACR ≥200 mg/g (veya PCR >300) ve RAAS inhibitörü şart. Dapagliflozinde eGFR ≥25.",
  n: "Her DM ve HT hastasında yılda bir ACR iste. ACR 200’ün altındaysa DM fıkrasını dene.",
  x: "ESC ve KDIGO sınıfları tabloda ayrı sütunlardadır; kritik kararda tabloya bak."
},
{
  s: "ada11",
  k: ["sglt2-ky-kbh","diyabet"],
  r: "d",
  b: "Diyabet + KBH: SGLT2i, eGFR ≥20",
  o: "eGFR ≥20’de başla, diyaliz veya nakle dek sürdür (öneri 11.11). ACR eşiği yok.",
  u: "KBH maddesinde ACR ≥200 mg/g; DM fıkrasında metformin/SU yetersizliği gerekir.",
  n: "İki yoldan hangisi tutuyorsa sevk notunu ona göre yaz."
},
{
  s: "ky",
  k: ["koroner"],
  r: "c",
  b: "Semptomatik KY’de MRA",
  o: "EF’den bağımsız, tüm semptomatik hastalara (Sınıf I, A).",
  u: "Spironolakton I50 tanısında muaf. Eplerenon kardiyoloji raporu ister.",
  n: "Spironolaktonla başla; K ve kreatinini 1–2 haftada kontrol et†."
},
{
  s: "ada9",
  k: ["analog-insulin"],
  r: "d",
  b: "Hipoglisemi riski varsa analog insülin",
  o: "İlaç tablosunda insan insülini daha yüksek hipoglisemi riskli (özellikle NPH ve hazır karışım) ama ucuz; analoglar pahalı.",
  u: "Analog için endokrin, iç, çocuk veya kardiyoloji raporu gerekir. NPH ve regüler raporu AHU’da.",
  n: "Sevk notuna hipoglisemi tarih ve değerlerini yaz. Randevu gecikecekse NPH ile başla.",
  x: "Kılavuzun ilaç tablosuna dayanır, numaralı bir öneri değildir."
},
{
  s: "ada9",
  k: ["analog-insulin"],
  r: "s",
  b: "İnsülinle birlikte GLP-1 RA",
  o: "İnsülin kullanan tip 2 DM’de GLP-1 temelli tedaviyle birleştir; insülin dozunu yeniden ayarla (öneri 9.22).",
  u: "Yalnız VKİ >35 hastada: bazal insüline ek eksenatid veya glarjin+liksisenatid. Rapor endokrinden, reçete endokrin veya içten.",
  n: "VKİ >35 ise endokrine sevk et; pankreatit öyküsünü sorgula."
},
{
  s: "ada7",
  k: ["strip","diyabet"],
  r: "s",
  b: "Sürekli glukoz izlemi: tanıdan itibaren",
  o: "İnsülin veya başka diyabet tedavisi alan erişkin ve çocuklarda tanıda ve sonrasında öneriliyor (öneri 7.18; erişkinde A).",
  u: "Sensör EK-3/C-4’te var (A10142, aylık 3.850 TL). Bildirilen koşul: yalnız 2–18 yaş tip 1; çocuk endokrinli, 1 yıllık kurul.",
  n: "Tip 1 çocuğu çocuk endokrine yönlendir. Diğerlerinde çubuk raporunu AHU düzenler; sensör ücretli.",
  x: "Yaş ve kurul koşulu için tebliğ metnini esas al."
},
{
  s: "af",
  k: ["yoak"],
  r: "d",
  b: "CHA₂DS₂-VA ≥2: antikoagülan",
  o: "Puan ≥2 ise önerilir (Sınıf I), 1 ise düşünülmeli (IIa). KY, HT, DM, vasküler hastalık, 65–74 yaş 1’er; ≥75 yaş ve inme/TİA 2’şer. Cinsiyet puanı yok.",
  u: "İnme/TİA, ≥75 yaş, KY, DM, HT’den biri yeterli. 65–74 yaş ve vasküler hastalık ölçüt değil.",
  n: "Örn. 70 yaş + PAH: puan 2, ama YOAK ödenmez. Varfarin seçeneğini konuş, kardiyolojiye sevk et."
},
{
  s: "af",
  k: ["yoak"],
  r: "c",
  b: "Varfarin yerine YOAK",
  o: "Mekanik kapak ve orta–ciddi mitral darlık dışında YOAK tercih edilir. Ölçüt yoksa düşük doz verme; antiagregan alternatif değil.",
  u: "Varfarin/INR ön şartı 12.12.2026’da kalktı. Aynı kapak dışlamaları geçerli.",
  n: "İnme önlemek için AF hastasına tek başına ASA yazma."
},
{
  s: "kks",
  k: ["klopidogrel"],
  r: "c",
  b: "Mİ/PKG sonrası klopidogrel, ASA’ya eşdeğer",
  o: "İlk ikili tedavi döneminden sonra uzun süreli tek ilaç olarak klopidogrel 75 mg (Sınıf I, A). KKS’de PKG sonrası ikili tedavi 6 ay.",
  u: "Anjiyografik KAH’ta 12’şer aylık raporla ödenir; 24 ay sonrası raporu AHU düzenler.",
  n: "Yenilerken sor: ASA da alıyor mu? İkisini birlikte uzatmak ayrı gerekçe ister."
},
{
  s: "aks",
  k: ["klopidogrel","koroner"],
  r: "c",
  b: "AKS sonrası 12 ay ikili tedavi",
  o: "ASA + P2Y12 inhibitörü, varsayılan 12 ay (Sınıf I, A). İlk seçenek güçlü P2Y12 inhibitörü; klopidogrel yaşlı ve kanama riski yüksek hastada.",
  u: "Klopidogrel raporu en fazla 12 ay; ilk rapor kardiyoloji, KDC, iç, acil tıptan.",
  n: "12. ayda ikili tedaviyi kendiliğinden uzatma; kardiyolojiye sor."
},
{
  s: "ada10",
  k: ["klopidogrel","koroner"],
  r: "c",
  b: "Diyabet + ASKVH: ASA; alerjide klopidogrel",
  o: "İkincil korumada ASA 75–162 mg (A). ASA alerjisinde klopidogrel 75 mg (B).",
  u: "Klopidogrel ASKVH tanısı ve raporla ödenir.",
  n: "ASA alerjisini rapora yaz. Birincil korumada ASA’yı rutin verme."
},
{
  s: "ada4",
  k: ["osteoporoz"],
  r: "d",
  b: "Diyabette kırık riski: ≥65 yaşta DXA",
  o: "≥65 yaşta, ayrıca ek riskli ≥50 yaşta DXA; 2–3 yılda bir tekrar (öneri 4.9, A). ADA 2024 metninde tedavi eşiği T ≤−2,0 idi.",
  u: "DXA yılda bir ödenir. İlaç için ≥65 yaşta T ≤−2,5, <65’te ≤−3. Tip 1 DM sekonder neden sayılır (≤−1), tip 2 sayılmaz.",
  n: "Tip 2 DM, T −2,0 ile −2,5: vertebra grafisiyle sessiz kırık ara; varsa eşik −1 olur.",
  x: "−2,0 eşiği 2024 baskısındandır; güncel baskıda değişmiş olabilir."
}
];
