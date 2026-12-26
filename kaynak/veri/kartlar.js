/* Rapor kartları. y: c=raporu AHU düzenler, d=devam raporunu AHU düzenler, s=uzman veya kurul düzenler.
   † işareti genel klinik bilgiyi gösterir. */
const K = [
{
  id: "hipertansiyon",
  ad: "Hipertansiyon",
  grup: "Kalp damar",
  y: "c",
  tur: "Muafiyet raporu + ARB raporu",
  ozet: "ACEİ, ARB, KKB, beta bloker, diüretik ve kombinasyonları.",
  kw: "tansiyon ht arb acei valsartan diovan cardopan kandesartan ayra atacand losartan cozaar sarilen telmisartan micardis olmesartan olmetec irbesartan karvea amlodipin norvasc monovas exforge perindopril coversyl coveram triplixam ramipril delix enalapril enapril metoprolol beloc bisoprolol concor nebivolol vasoxen indapamid fludex rilmeniden hyperium moksonidin spironolakton aldactone",
  sut: [
    "ARB, rilmeniden, moksonidin (EK-4/F 51): uzman hekim raporu; branş kısıtı yok. Raporda doz ve süre yazma zorunluluğu yok.",
    "ARB + başka antihipertansif kombinasyonu <b>raporla</b> yazılacaksa raporda <b>“monoterapi ile kan basıncı yeterli oranda kontrol altına alınamadı”</b> ifadesi şart.",
    "EK-4/D kodları: I10–I13, I15."
  ],
  icd: "I10 Esansiyel (primer) hipertansiyon; I11–I13; I15 Sekonder",
  sure: "En fazla 2 yıl",
  tetkik: [
    "Tanı: ofis ≥140/90, ev veya gündüz AKBM ≥135/85",
    "Hemogram, TİT, spot idrar ACR",
    "APG/HbA1c, lipid profili",
    "Kreatinin/eGFR, Na, K, Ca, ürik asit",
    "AST/ALT, TSH, EKG",
    "Evre 2’de aldosteron/PRA (sekonder tarama)"
  ],
  metin: "Tanı: Esansiyel (primer) hipertansiyon (I10)\nHastanın kan basıncı ölçümleri: __/__ mmHg (tarih: __), __/__ mmHg (tarih: __).\n{{Monoterapi yetersiz kaldı|Monoterapi ile kan basıncı yeterli oranda kontrol altına alınamamıştır.}}\nHastanın aşağıdaki ilaçları kullanması uygundur.\nEtken maddeler: __________\nRapor süresi: 2 yıl",
  metinNot: "ARB’li kombinasyonda monoterapi ifadesi zorunludur; yalnız gerçekten yetersiz kaldıysa işaretle.",
  bas: [
    "≥140/90 tüm hastalarda hemen ilaç; çoğunda ikili kombinasyon: ACEİ veya ARB + KKB ya da diüretik",
    "SKB ≥180: tam doz ikili veya üçlü kombinasyon",
    "Monoterapi: ≥80 yaş, kırılgan, artmış KB (130–139/80–89), ortostatik hipotansiyon",
    "Hedef: 18–79 yaş 120–130/70–80; dinç ≥80 yaş SKB 130–140; kırılgan SKB 140–150 (eşik ≥160)"
  ],
  doz: [
    "Hedef yoksa 3–4 haftada bir basamak: ikili düşük doz → ikili tam doz → üçlü (ACEİ/ARB + KKB + diüretik) → MRA",
    "Hedefe en geç 3 ayda ulaş",
    "ACEİ/ARB sonrası kreatinin artışı ≤%30 ise devam†; >%30 ise kes, renal arter darlığı araştır",
    "K >5,5: ACEİ/ARB/MRA dozunu azalt veya kes, tekrar bak†",
    "ACEİ + ARB birlikte verme†"
  ],
  tk: [
    [2,"K ve kreatinin (ACEİ/ARB/MRA başlandıysa)†"],
    [4,"KB kontrolü, ev ölçümleri, doz basamağı"],
    [12,"Hedefe ulaşma sınırı; ulaşılmadıysa üçlü tedavi/uyum/ikincil neden"],
    [26,"Yüksek risklide kontrol"],
    [52,"Yıllık: kreatinin/eGFR, K, ACR, lipid, glukoz, EKG"]
  ],
  sevk: [
    "<b>Acil:</b> ≥180/110 + göğüs ağrısı, dispne, nörolojik bulgu, görme kaybı, akut böbrek hasarı",
    "Dirençli HT (diüretik dahil 3 ilaç, uyum doğrulanmış)",
    "<30 yaş başlangıç veya >60 yaş ani evre 2",
    "Hipokalemi, orantısız organ hasarı, aniden bozulan kontrol",
    "Gebelik: ACEİ/ARB/MRA kes, KHD ile izle"
  ],
  tuzak: [
    "Monoterapi denenmediyse “monoterapi yetersiz” raporu yazma.",
    "Perindopril/amlodipin (Coveram) ve Triplixam: KÜB başlangıç tedavisi için uygun bulmuyor, CrCl <60’ta Coveram verilmez.",
    "ARB’li tek ilaç raporuyla kombinasyon karşılanmaz; raporu kombinasyonu kapsayacak şekilde yaz.",
    "İlk kez yazılan ilaç raporlu olsa bile en fazla 1 aylık verilir. Doz veya form değişikliği de ilk yazım sayılır."
  ],
  kay: ["SUT EK-4/F 51, EK-4/D 4.5","Türk Hipertansiyon Uzlaşı Raporu 2025"],
  arac: "ht"
},
{
  id: "statin",
  ad: "Statin, düşük ve orta doz",
  grup: "Kalp damar",
  y: "c",
  tur: "İlaç raporu (zorunlu)",
  ozet: "Atorvastatin 10–20, rosuvastatin 5–10, pravastatin ≤20, pitavastatin ≤4 mg.",
  kw: "kolesterol lipid ldl hiperlipidemi atorvastatin ator lipitor ateroz tarden rosuvastatin crestor rosucor colnar simvastatin pravastatin e78 diyabet inme koroner pitavastatin",
  sut: [
    "LDL >190: risk faktörü aranmaz",
    "LDL >160 + 2 ek risk faktörü",
    "LDL >130 + 3 ek risk faktörü",
    "LDL >70: DM, AKS, Mİ, inme, KAH, PAH, AAA veya karotis hastalığı",
    "<b>Ek risk faktörü yalnız dört tane:</b> HT, ailede erken KVH, ≥65 yaş, ART alan HIV. Sigara ve düşük HDL sayılmaz.",
    "İlk raporda son 6 ay içinde, en az 1 hafta arayla 2 yüksek ölçüm (ilk üç madde için). DM/ASKVH’de tek ölçüm yeter; son 6 aydan olsun, tarihini ve hastalığı açıklamaya yaz."
  ],
  icd: "E78 ve alt kodları",
  sure: "En fazla 2 yıl",
  tetkik: [
    "Lipid profili x2 (en az 1 hafta arayla)",
    "ALT/AST, bazal CK",
    "TSH, glukoz/HbA1c, kreatinin",
    "Sekonder neden: hipotiroidi, nefrotik sendrom, kolestaz, ilaç",
    "LDL >190: ailede erken KVH ve ksantom → ailesel hiperkolesterolemi"
  ],
  metin: "Tanı: Hiperlipidemi (E78._)\nLDL-kolesterol: ___ mg/dL (tarih: __.__.____) ve ___ mg/dL (tarih: __.__.____).\nEk risk faktörleri / eşlik eden hastalık: ____________________\n{{SUT başlama ölçütleri karşılanıyor|Tedaviye başlama kriterlerini karşılamaktadır.}}\nHastanın __________ (etken madde) kullanması uygundur.\nRapor süresi: 2 yıl",
  metin2: "YENİLEME\nTanı: Hiperlipidemi (E78._)\nHasta __.__.____ tarihinden beri statin tedavisi almaktadır. Başlangıç LDL-kolesterol: ___ mg/dL. Önceki rapor tarihi: __.__.____ .\n{{Tedaviye 6 ay veya daha uzun ara verilmedi|Tedaviye 6 ay veya daha uzun ara verilmemiştir.}}\n__________ (etken madde) tedavisine devamı uygundur.\nRapor süresi: 2 yıl",
  bas: [
    "LDL hedefi (Uzlaşı 2025, ESC/EAS ile uyumlu): düşük–orta risk <100, yüksek <70, çok yüksek <55 mg/dL",
    "Orta yoğunluk: atorvastatin 10–20, rosuvastatin 5–10 mg",
    "Doz iki katına çıkınca ek LDL düşüşü yaklaşık %6’dır†. Hedef uzaksa ezetimib eklemek daha etkilidir."
  ],
  doz: [
    "8 (±4) hafta sonra hedefte değilse: dozu artır. Atorva 40 veya rosuva 20 mg’a çıkınca raporu ilgili uzman düzenler.",
    "ALT <3 kat: devam, 4–6 haftada tekrar",
    "ALT ≥3 kat: kes veya azalt, 4–6 haftada tekrar; düzelince dikkatle yeniden başla",
    "Bazal CK ≥4 kat: başlama, tekrarla",
    "Miyalji varsa CK bak. >4 kat: kes, böbrek fonksiyonunu izle"
  ],
  tk: [
    [8,"Lipid profili + ALT (kabul edilen aralık 4–12 hafta)"],
    [16,"Doz değiştiyse tekrar"],
    [52,"Yıllık lipid; uyum sorgusu"],
    [100,"Rapor yenileme hazırlığı: başlangıç LDL ve tarihini bul"]
  ],
  sevk: [
    "ALT ≥3 kat ve düşmüyorsa: iç hastalıkları",
    "CK >10 kat, koyu idrar, belirgin güçsüzlük: acil (rabdomiyoliz)",
    "LDL >190 + aile öyküsü/ksantom: ailesel hiperkolesterolemi değerlendirmesi",
    "6 ay statine rağmen LDL >100: ezetimib raporu için iç hastalıkları/kardiyoloji/nöroloji",
    "TG >500: pankreatit riski, fibrat raporu için sevk"
  ],
  tuzak: [
    "65 yaş üstü, HT’li, LDL 150 olan hastada iki risk faktörü var ama eşik 160. SUT’u karşılamaz.",
    "Tedavi altındaki düşük LDL rapor yenilemeyi engellemez. Başlangıç değerini yaz.",
    "≥6 ay ara verilirse kriterler sıfırdan aranır.",
    "Gebelik ve emzirmede statin verme†. Klaritromisin, azol, gemfibrozil etkileşimine bak†."
  ],
  kay: ["SUT 4.2.28.A, 4.2.28.D","TEMD Dislipidemi 2021","Türk Hipertansiyon Uzlaşı Raporu 2025"],
  arac: "statin"
},
{
  id: "yuksek-statin",
  ad: "Statin, yüksek doz",
  grup: "Kalp damar",
  y: "d",
  tur: "İlaç raporu (zorunlu)",
  ozet: "Atorva/simva/prava ≥40, rosuva ≥20, fluva ≥80 mg.",
  kw: "atorvastatin 40 80 rosuvastatin 20 40 ator lipitor crestor rosucor colnar koroner stent ldl kolesterol lipid",
  sut: [
    "İlk rapor: kardiyoloji, KDC, endokrinoloji, geriatri, nöroloji, iç hastalıkları",
    "İlk rapor süresi (24 ay) bitince <b>devam raporu aile hekimliği uzmanı</b>",
    "LDL ve risk kriterleri düşük dozla aynı"
  ],
  icd: "E78; eşlik eden I20, I21, I25, I63 vb.",
  sure: "En fazla 2 yıl",
  tetkik: [
    "Önceki raporun tarihi ve başlangıç LDL’si",
    "Yeni LDL zorunlu değil; klinik için iste",
    "ALT, semptom varsa CK"
  ],
  metin: "DEVAM RAPORU\nTanı: Hiperlipidemi (E78._) , __________\nHasta __.__.____ tarihli uzman hekim raporu ile (__________ uzmanı) yüksek doz statin kullanmaktadır.\n{{İlk rapor süresi (24 ay) doldu|İlk rapor süresi (24 ay) tamamlanmıştır.}}\nBaşlangıç LDL-kolesterol: ___ mg/dL.\n__________ __ mg tedavisine devamı uygundur.\nRapor süresi: 2 yıl",
  bas: ["AKS sonrası veya çok yüksek riskte orta dozla başlayıp yüksek doz raporu için sevk et."],
  doz: [
    "≥75 yaş, düşük kilo, KBH, etkileşen ilaç: yüksek doz gerekliliğini gözden geçir†",
    "Yan etki varsa orta doza in; bu dozun raporunu AHU düzenler"
  ],
  tk: [[8,"Lipid + ALT"],[52,"Yıllık lipid"],[100,"Devam raporu hazırlığı"]],
  sevk: ["24 ay dolmadıysa: ilk raporu veren branşlar","LDL hedefte değil: ezetimib","Statin intoleransı"],
  tuzak: [
    "24 ayı hesaplarken rapor tarihlerini MEDULA’dan doğrula.",
    "Yüksek doz + ezetimib kombinasyonu ayrıca ezetimib kuralına da tabidir; onun raporunda AHU yer almıyor."
  ],
  kay: ["SUT 4.2.28.A-1 (4)","TEMD Dislipidemi 2021"],
  arac: "statin"
},
{
  id: "diyabet",
  ad: "Tip 2 diyabet, oral ilaçlar ve insan insülini",
  grup: "Endokrin",
  y: "c",
  tur: "Muafiyet raporu; bazı kombinasyonlarda ilaç raporu",
  ozet: "Metformin, sülfonilüre, akarboz, glinid, insan insülini.",
  kw: "dm şeker metformin glifor glukofen matofin diaformin gliklazid diamicron betanorm glimepirid amaryl glimax akarboz glucobay repaglinid nateglinid insulin nph humulin insulatard hba1c e11",
  sut: [
    "Metformin, SU, metformin+SU, alfa glukozidaz inhibitörü, insan insülini: tüm hekimler yazar",
    "Repaglinid, nateglinid ve bunların dışındaki oral antidiyabetik kombinasyonları: <b>aile hekimliği uzmanı reçete eder ve rapor düzenler</b>",
    "DPP-4i, SGLT2i, pioglitazon ve kombinasyonları bu kapsamda değil; kendi fıkraları var",
    "EK-4/D kodları: E10–E14",
    "Uygulama notu: rapor açıklamasına açlık glukozu, HbA1c ve <b>kilo</b> gir. SUT şartı değildir, uygulamada istenebilir."
  ],
  icd: "E11 Tip 2 diyabetes mellitus; E10; E13; E14",
  sure: "En fazla 2 yıl",
  tetkik: [
    "HbA1c ≥%6,5 veya APG ≥126 (semptom yoksa tekrarla)",
    "Kreatinin/eGFR, spot ACR, TİT",
    "Lipid, ALT",
    "Göz dibi (tanıda), ayak muayenesi, EKG",
    "Uzun süreli metforminde B12†"
  ],
  metin: "Tanı: Tip 2 diyabetes mellitus (E11._)\nHbA1c: %__ (tarih: __.__.____), açlık plazma glukozu: ___ mg/dL, eGFR: ___ mL/dk/1,73 m², kilo: __ kg.\nHastanın __________ (etken maddeler) kullanması uygundur.\nRapor süresi: 2 yıl",
  bas: [
    "Metformin 500 mg ile başla, 1–2 haftada bir artır, hedef 2000 mg/gün†",
    "HbA1c hedefin >1,5 puan üstünde: ikili başla",
    "HbA1c ≥%10 ve semptom/katabolizma: insülin",
    "Hedef: genel <%7; yaşlı 7–7,5; kırılgan 7,5–8",
    "ASKVH, KY veya KBH varsa HbA1c’den bağımsız SGLT2i/GLP-1 RA düşün; rapor için sevk et"
  ],
  doz: [
    "Metformin: eGFR 30–45 doz yarıya; <45 yeni başlama; <30 kes",
    "Gliklazid MR 30–120 mg; glimepirid 1–6 mg (en fazla 8)",
    "Hipoglisemi varsa önce SU azalt",
    "Kontrast öncesi ≥2 gün metformin kes (TÜRKDİAB 2026)"
  ],
  tk: [
    [2,"GİS tolerans, SMBG, hipoglisemi eğitimi†"],
    [12,"HbA1c, doz basamağı"],
    [26,"Stabilde HbA1c 3–6 ayda bir"],
    [52,"Yıllık: eGFR + ACR, göz dibi, ayak, lipid"]
  ],
  sevk: [
    "<b>Acil:</b> DKA/HHD şüphesi, ağır hipoglisemi, enfekte/iskemik ayak",
    "Tip 1/LADA şüphesi, gebelik",
    "2 ilaçla 3–6 ayda hedef dışı: DPP-4i/SGLT2i raporu",
    "eGFR <30 veya hızlı düşüş, ACR artışı: nefroloji",
    "Yeni başlangıç + kilo kaybı + >50 yaş: pankreas kanserini düşün†"
  ],
  tuzak: [
    "Sevk notuna “metformin ve/veya SU maksimum tolere edilen dozda yetersiz” ve HbA1c’yi yaz; DPP-4i/SGLT2i raporunun şartı bu.",
    "eGFR 45–60 ise 6 ayda, 30–44 ise 3 ayda bir böbrek kontrolü."
  ],
  kay: ["SUT 4.2.38 (1)(2), EK-4/D 7.2","TÜRKDİAB Diyabet Tanı ve Tedavi Rehberi 2026"],
  arac: "sglt"
},
{
  id: "strip",
  ad: "Şeker ölçüm çubuğu ve cihazı",
  grup: "Endokrin",
  y: "c",
  tur: "Tıbbi malzeme raporu",
  ozet: "Adet, tedaviye göre değişir.",
  kw: "glukometre strip şeker çubuğu cihaz kan şekeri ölçüm gestasyonel gebe",
  sut: [
    "Rapor: aile hekimi uzmanı, endokrinoloji, iç hastalıkları, çocuk",
    "Yalnız oral antidiyabetik: <b>3 ayda en fazla 100</b>",
    "Erişkin tip 1 ve insülin kullanan tip 2: <b>ayda en fazla 150</b>",
    "Tip 1 <18 yaş, gebe, transplant: raporda yazan adet",
    "Hiperinsülinemik hipoglisemi: çocuk ayda 150, erişkin ayda 50",
    "Cihaz 2 yılda bir yenilenir"
  ],
  icd: "E10, E11, O24, E16",
  sure: "En fazla 2 yıl (genel üst sınır)",
  tetkik: ["Gebede OGTT sonucu"],
  metin: "Tanı: ____________________ (E1_._)\nHasta __________ (insülin / yalnız oral antidiyabetik) tedavisi almaktadır. Kendi kendine kan şekeri takibi gereklidir.\nKan şekeri ölçüm cihazı ve ölçüm çubuğu kullanması uygundur. Ölçüm sıklığı: günde __ kez; adet: ayda ___ .\nRapor süresi: __",
  bas: [
    "Bazal insülin: açlık ölçümü; bazal-bolus: öğün öncesi ve yatarken†",
    "Yalnız metformin alanda rutin SMBG’nin yararı sınırlı†"
  ],
  doz: ["Tedavi insüline geçince raporu yenile; adet hakkı değişir."],
  tk: [[12,"Ölçüm defteri + HbA1c"],[52,"Sıklığı gözden geçir"]],
  sevk: ["Tekrarlayan hipoglisemi, labil glisemi"],
  tuzak: [
    "Çocuk, gebe ve transplantta raporda adet yoksa ödeme dayanağı kalmaz.",
    "Sensör (CGM) bu maddede değil; ayrı hükme bak."
  ],
  kay: ["SUT 3.3.2"],
  arac: "strip"
},
{
  id: "hipotiroidi",
  ad: "Hipotiroidi",
  grup: "Endokrin",
  y: "c",
  tur: "Muafiyet raporu",
  ozet: "Levotiroksin.",
  kw: "levotiroksin euthyrox levotiron tsh guatr hashimoto e03 e89 gebelik tiroid",
  sut: [
    "EK-4/D kodları: E00–E02, E03.0–E03.4, E03.8–E03.9, E89.0",
    "E06.3 (Hashimoto) listede yok; hipotiroidi kodunu yaz"
  ],
  icd: "E03.9 Hipotiroidizm; E89.0 Girişim sonrası; E02 Subklinik iyot eksikliği hipotiroidisi",
  sure: "En fazla 2 yıl",
  tetkik: ["TSH, sT4","Subklinikte 1–3 ay arayla en az 2 TSH","Anti-TPO","Nodül şüphesi varsa USG"],
  metin: "Tanı: Hipotiroidizm, tanımlanmamış (E03.9)\nTSH: ___ mU/L, sT4: ___ (tarih: __.__.____).\nHastanın levotiroksin sodyum kullanması uygundur.\nRapor süresi: 2 yıl",
  bas: [
    "Aşikâr: 1,2–1,8 µg/kg/gün",
    "Yaşlı veya KVH: 12,5–25 µg ile başla (TEMD 2025), yavaş artır",
    "TSH ≥10: tedavi; 4,5–9,9: yaş, semptom, anti-TPO, gebelik planına göre bireysel",
    "Aç karnına, kahvaltıdan 30–60 dk önce; demir, kalsiyum, PPİ ile arayı aç†"
  ],
  doz: [
    "TSH’ye göre 12,5–25 µg basamak; önce uyum ve emilimi sor",
    "Tiroidi yerinde hastada >1,7 µg/kg gerekiyorsa uyumsuzluk veya emilim bozukluğu araştır",
    "Hedef 0,4–2,5; ≥65–70 yaş 3–6; >80–85 yaş ≤10 kabul edilebilir",
    "TSH düşükse azalt: AF ve kemik kaybı riski†"
  ],
  tk: [
    [7,"TSH (başlangıç veya doz değişikliğinden 6–8 hafta sonra)"],
    [26,"Stabilde 6–12 ayda bir TSH"],
    [52,"Yıllık TSH, uyum, etkileşen ilaç"]
  ],
  sevk: [
    "<b>Acil:</b> bilinç değişikliği, hipotermi, bradikardi (miksödem koması)",
    "Gebelik veya planı, <18 yaş",
    "Santral hipotiroidi (sT4 düşük, TSH normal/düşük): önce kortizol, sonra LT4",
    "Nodül, hızlı büyüme, ses kısıklığı",
    "Uygun doza rağmen TSH yüksek: malabsorbsiyon, çölyak"
  ],
  tuzak: [
    "Gebelik saptanınca bekleme, dozu yaklaşık %25–30 artır† ve TSH’yi trimestere özgü aralıkla izle.",
    "Biyotin alımı tiroid testlerini bozar†.",
    "TSH’yi 6 haftadan önce bakıp doz değiştirme."
  ],
  kay: ["SUT EK-4/D 7.9.1","TEMD Tiroid Hastalıkları 2025","ETA 2025"],
  arac: "tsh"
},
{
  id: "hipertiroidi",
  ad: "Hipertiroidi",
  grup: "Endokrin",
  y: "c",
  tur: "Muafiyet raporu",
  ozet: "Metimazol, propiltiourasil, beta bloker.",
  kw: "metimazol thyromazol propiltiourasil propycil graves e05 tsh düşük",
  sut: ["EK-4/D kodu: E05"],
  icd: "E05 Tirotoksikoz",
  sure: "En fazla 2 yıl",
  tetkik: [
    "TSH, sT4, tT3/sT3, TRAb",
    "Hemogram, AST/ALT, bilirubin (ilaç öncesi zorunlu say)",
    "EKG, gebelik testi",
    "Nötrofil <1000 veya transaminaz >5 kat: başlama"
  ],
  metin: "Tanı: Tirotoksikoz (E05._)\nTSH: ___ mU/L, sT4: ___, T3: ___ (tarih: __.__.____).\nHastanın __________ (metimazol / propiltiourasil) ve __________ (beta bloker) kullanması uygundur.\nRapor süresi: __",
  bas: [
    "Metimazol, sT4 düzeyine göre: üst sınırın 1–1,5 katı 5–10 mg; 1,5–2 katı 10–20 mg; 2–3 katı 30–40 mg",
    "Gebelik 1. trimester: PTU",
    "Semptom için beta bloker (astımda dikkat)†"
  ],
  doz: [
    "2–6 haftada sT4 ve T3’e göre azalt",
    "Erken dönemde TSH’ye bakarak doz ayarlama; aylarca baskılı kalabilir",
    "Toplam süre 12–18 ay"
  ],
  tk: [
    [4,"sT4, T3, hemogram, ALT"],
    [8,"sT4, T3; dozu azalt"],
    [26,"TSH dahil panel"],
    [65,"Kesme kararı için TRAb, endokrin"]
  ],
  sevk: [
    "<b>Acil:</b> ateş/boğaz ağrısı → ilacı kes, aynı gün hemogram (agranülositoz)",
    "<b>Acil:</b> ateş + ajitasyon + taşikardi (tiroid fırtınası)",
    "Sarılık, orbitopati, gebelik, AF",
    "Nodüler toksik guatr, tiroidit ayrımı yapılamıyor"
  ],
  tuzak: [
    "Tiroiditte antitiroid işe yaramaz. TRAb veya uptake ile ayır.",
    "Hastaya yazılı “ateşin çıkarsa ilacı kes, hemogram yaptır” talimatı ver."
  ],
  kay: ["SUT EK-4/D 7.9.2","TEMD Tiroid Hastalıkları 2025"]
},
{
  id: "hrt",
  ad: "Menopoz ve kadın cinsiyet hormonları",
  grup: "Kadın sağlığı",
  y: "c",
  tur: "İlaç raporu",
  ozet: "Östrojen, östrojen+progestojen, tibolon, progestojen.",
  kw: "hrt menopoz östrojen estradiol estrofem activelle progesteron progestan tibolon sıcak basması",
  sut: [
    "Rapor ve reçete: endokrinoloji, KHD, iç hastalıkları, <b>aile hekimliği uzmanı</b>",
    "Hariç: tek başına dienogest ve infertilite için topikal progesteron → KHD",
    "Uygulama notu: raporda tedavi şeması ve dozu yaz."
  ],
  icd: "N95.1 Menopoz ve klimakterik durumlar",
  sure: "En fazla 2 yıl",
  tetkik: [
    "Meme muayenesi + güncel mamografi†",
    "Pelvik USG (kanama varsa zorunlu)†",
    "KB, lipid, glukoz, ALT†",
    "VTE, meme CA, inme, KAH öyküsü"
  ],
  metin: "Tanı: Menopozal ve kadın klimakterik durumları (N95.1)\nSon adet tarihi: __.____ . \n{{Vazomotor semptom var|Vazomotor semptomları mevcuttur.}}\n{{Kontrendikasyonlar sorgulandı, yok|Meme kanseri, tromboembolizm, aktif karaciğer hastalığı ve açıklanamayan vajinal kanama öyküsü yoktur.}}\nHastanın __________ (etken madde, doz ve uygulama şeması) kullanması uygundur.\nRapor süresi: __",
  bas: [
    "En uygun pencere: <60 yaş veya menopozdan sonraki ilk 10 yıl†",
    "Uterus varsa östrojene mutlaka progestojen ekle†",
    "VTE riski, obezite, migren: transdermal tercih et†"
  ],
  doz: ["En düşük etkili dozla başla, 8–12 haftada değerlendir†"],
  tk: [[12,"Semptom, kanama, KB†"],[52,"Yıllık yarar–risk, meme, mamografi takvimi†"]],
  sevk: [
    "Postmenopozal kanama: KHD",
    "Memede kitle",
    "VTE, inme, göğüs ağrısı: ilacı kes, acil",
    "Erken menopoz (<40 yaş)"
  ],
  tuzak: [
    "Yalnız genital semptomda sistemik HRT yerine vajinal düşük doz östrojen†.",
    "KVH önleme veya yalnız osteoporoz için başlama†."
  ],
  kay: ["SUT 4.2.29","Klinik kısım genel bilgidir (†); güncel menopoz kılavuzuyla teyit et"]
},
{
  id: "dmah",
  ad: "Düşük molekül ağırlıklı heparin",
  grup: "Kalp damar",
  y: "c",
  tur: "İlaç raporu (zorunlu)",
  ozet: "Enoksaparin ve diğer DMAH’lar.",
  kw: "dmah enoksaparin clexane oksapar enox heparin dvt immobil gebelik tromboz",
  sut: [
    "Uzman hekim raporu en fazla 6 ay; <b>kullanılacak dozu göstermek zorunlu</b>",
    ">6 ay: ilgili branşlı sağlık kurulu",
    "Gebelik: KHD’nin 10 ay süreli raporuyla AHU da yazar.",
    "İki farklı DMAH birlikte ödenmez"
  ],
  icd: "I80, I82, I26, Z29.9 vb.",
  sure: "En fazla 6 ay",
  tetkik: ["Hemogram (trombosit), kreatinin/eGFR, kilo","Kanama öyküsü"],
  metin: "Tanı: ____________________ (___)\nVücut ağırlığı: __ kg, eGFR: ___ mL/dk, trombosit: ______ /mm³.\nHastanın enoksaparin sodyum ______ anti-Xa IU/0,_ mL, günde _ x _ , subkutan kullanması uygundur.\nRapor süresi: __ (en fazla 6 ay)",
  bas: [
    "Profilaksi: enoksaparin 40 mg 1x1†",
    "Tedavi: 1 mg/kg 2x1 veya 1,5 mg/kg 1x1†",
    "eGFR <30: profilaksi 20–30 mg, tedavi 1 mg/kg 1x1†"
  ],
  doz: ["Trombosit ≥%50 düşerse kes: HIT†"],
  tk: [
    [1,"Hemogram (5–10. gün, HIT)†"],
    [4,"Endikasyon sürüyor mu?"],
    [22,"6 ay dolmadan: kes, oral antikoagülan veya kurul"]
  ],
  sevk: ["Akut DVT/PE şüphesi: acil","Gebe: 10 aylık rapor için KHD","6 aydan uzun gereksinim: kurul"],
  tuzak: [
    "Ortopedi ameliyatı sonrası “devam” istenirse epikrizdeki süreyi esas al.",
    "Eski listelerde “başlangıçta 3 ay, devamda 1 yıl” yazıyor. Güncel metin: en fazla 6 ay, uzunu kurul."
  ],
  kay: ["SUT 4.2.7"]
},
{
  id: "koroner",
  ad: "Koroner hastalık, KY, ritim: temel ilaçlar",
  grup: "Kalp damar",
  y: "c",
  tur: "Muafiyet raporu",
  ozet: "ASA, beta bloker, ACEİ, nitrat, diüretik, varfarin.",
  kw: "kah kalp yetmezliği aritmi atriyal fibrilasyon asa coraspin ecopirin beloc concor varfarin warfmadin lasix aldactone digoksin nitrat i25 i50 i48 stent",
  sut: [
    "EK-4/D: I50 KY; I20, I21, I25, Z95.1, Z95.5–Z95.9 KAH; I44–I45, I47–I49 ritim",
    "KAH’ta antikoagülan yalnız I20.0, I25.2–I25.5, Z95.1–Z95.9; ritimde yalnız I48 ve I49.5 kodlarında muaf",
    "Klopidogrel, YOAK, ivabradin, ranolazin, SGLT2i ayrı kurala tabi"
  ],
  icd: "I25.1, I50.0, I48, Z95.5",
  sure: "En fazla 2 yıl",
  tetkik: [
    "Kardiyoloji epikrizi/EKO (tanı dayanağı)",
    "EKG, kreatinin/eGFR, K, Na",
    "Hemogram, lipid, HbA1c",
    "KY: NT-proBNP",
    "Varfarin: INR"
  ],
  metin: "Tanı: ____________________ (I__._)\nTanı dayanağı: __________ (koroner anjiyografi / ekokardiyografi, EF: %__ , tarih: __.__.____).\nHastanın __________ (etken maddeler) kullanması uygundur.\nRapor süresi: 2 yıl",
  bas: ["HFrEF: ACEİ/ARB/ARNİ + BB + MRA + SGLT2i; son ikisinden SGLT2i için kurul","KAH: ASA + statin, LDL <55"],
  doz: [
    "BB: 2 haftada bir iki katına, nabız <50 veya semptomda dur†",
    "MRA: K >5,5 yarıya, >6 kes†",
    "Varfarin INR hedefi 2–3 (mekanik mitral 2,5–3,5)†"
  ],
  tk: [
    [2,"KY’de titrasyon: KB, nabız, K, kreatinin†"],
    [12,"Semptom, kilo, uyum"],
    [26,"Kontrol; varfarinde INR en geç 4–6 haftada bir†"],
    [52,"Yıllık lipid, böbrek, EKG; kardiyoloji"]
  ],
  sevk: [
    "<b>Acil:</b> istirahat göğüs ağrısı, senkop, akciğer ödemi, INR >4,5 + kanama",
    "Yeni KY veya yeni AF: kardiyoloji, EKO",
    "NYHA kötüleşmesi, 3 günde >2 kg artış"
  ],
  tuzak: [
    "KY’de verapamil/diltiazem, NSAİİ, pioglitazon, saksagliptinden kaçın.",
    "Yanlış alt kod antikoagülanda muafiyeti düşürür."
  ],
  kay: ["SUT EK-4/D 4.1–4.3","Klinik kısımda † olanlar genel bilgi"]
},
{
  id: "klopidogrel",
  ad: "Klopidogrel",
  grup: "Kalp damar",
  y: "d",
  tur: "İlaç raporu (zorunlu)",
  ozet: "AKS, KAH, PAH, iskemik inme, biyoprotez.",
  kw: "plavix karum pingel clopra antiagregan stent aks inme pah",
  sut: [
    "İlk raporlar: AKS’de kardiyoloji, KDC, iç, acil tıp; KAH/PAH/iskemik inme/biyoprotezde ayrıca nöroloji. Her biri en fazla 12 ay.",
    "İlk iki rapor (toplam 24 ay) sonrası <b>aile hekimliği uzmanı, en fazla 12’şer ay</b>",
    "Girişimsel periferik/serebral stent fıkrasında bu devam hakkı yoktur"
  ],
  icd: "I21, I25.1, I63, I70.2, Z95.5",
  sure: "En fazla 12 ay",
  tetkik: ["Önceki iki raporun tarihleri","Hemogram, kanama öyküsü","Belge: anjiyo, epikriz, görüntüleme"],
  metin: "DEVAM RAPORU\nTanı: ____________________ (I__._)\nTanı dayanağı: __________ (anjiyografi / epikriz, tarih: __.__.____).\nHasta __.__.____ ve __.__.____ tarihli raporlarla klopidogrel kullanmıştır.\n{{Raporlu süre toplam 24 ayı doldurdu|Raporlu kullanım süresi toplam 24 aydır.}}\nKlopidogrel 75 mg 1x1 tedavisine devamı uygundur.\nRapor süresi: 12 ay",
  bas: [],
  doz: [
    "75 mg 1x1; titrasyon yok",
    "Yenilemeden önce sor: ikili tedavi hâlâ gerekli mi? AKS sonrası çoğu hastada 12 ay sonunda teke inilir†."
  ],
  tk: [[26,"Hemogram, kanama, GİS yakınma†"],[48,"Yenileme; ikili tedavi gerekçesi için kardiyoloji görüşü"]],
  sevk: [
    "Melena, Hb düşüşü: acil",
    "Stentten sonraki 12 ay içinde kesme isteği: kardiyolojiye sormadan kesme",
    "Yeni nörolojik bulgu: acil"
  ],
  tuzak: ["Omeprazol/esomeprazol yerine pantoprazol†.","Cerrahi öncesi 5 gün kesme kararını kardiyoloji ile ver†."],
  kay: ["SUT 4.2.15.A"],
  arac: "klop"
},
{
  id: "astim",
  ad: "Astım",
  grup: "Solunum",
  y: "s",
  tur: "LABA/LTRA raporu: ilgili uzman. İKS ve SABA: AHU",
  ozet: "İKS+LABA ve montelukast. Tek başına İKS ve SABA raporu AHU’da.",
  kw: "budesonid formoterol symbicort foster seretide relvar montelukast singulair salbutamol ventolin iks laba j45",
  sut: [
    "Formoterol, salmeterol, vilanterol ve kombinasyonları: göğüs, göğüs cerrahisi, alerji, iç, çocuk",
    "Montelukast: iç, çocuk, göğüs, alerji",
    "İnhale SABA ve SABA+SAMA kısıttan istisna",
    "J45: İKS, BD, LTRA muaf (tiotropium hariç). Kısıtsız ilaçlar için muafiyet raporunu AHU düzenleyebilir."
  ],
  icd: "J45",
  sure: "En fazla 2 yıl",
  tetkik: [
    "SFT + reverzibilite (tanı mutlaka belgelensin)",
    "PEF değişkenliği",
    "Hemogram eozinofil, gerekirse alerji testi",
    "Akciğer grafisi (ilk tanı)"
  ],
  metin: "Tanı: Astım (J45._)\nTanı dayanağı: SFT, FEV1 reverzibilitesi %__ / ___ mL (tarih: __.__.____).\nHastanın inhale __________ (budesonid / flutikazon) ve salbutamol kullanması uygundur.\nRapor süresi: __",
  metin2: "SEVK NOTU\nAstım tanılı hastada (SFT: __________) son 4 haftada gündüz semptomu haftada __ gün, gece uyanma __ , SABA kullanımı haftada __ . Son 12 ayda __ atak. İnhale kortikosteroid + formoterol tedavisi ve uzman hekim raporu açısından değerlendirilmesi rica olunur.",
  bas: [
    "GINA 2026: tercih edilen kurtarıcı İKS-formoterol. Yalnız SABA ile izleme.",
    "Sevk beklerken: düşük doz İKS + SABA (her SABA ile birlikte İKS)"
  ],
  doz: ["Basamak çıkmadan önce: inhaler tekniği, uyum, tetikleyici, rinit, GÖRH","En az 3 ay kontrollü: bir basamak in"],
  tk: [[4,"Kontrol testi, teknik†"],[12,"Basamak değerlendirmesi†"],[52,"SFT, atak planı, influenza aşısı†"]],
  sevk: [
    "<b>Acil:</b> cümle kuramama, SpO₂ <%92, sessiz akciğer",
    "Yılda ≥2 sistemik steroid veya yatış",
    "Orta doz İKS-LABA’ya rağmen kontrolsüz",
    "Mesleki astım, tanı belirsiz, gebe ve kontrolsüz"
  ],
  tuzak: [
    "SUT, GINA’nın birinci basamak tedavisini senin başlatmanı engelliyor. İlk raporu hızlı almak için SFT ile sevk et.",
    "Aynı reçetede iki İKS veya iki LABA’dan yalnız biri ödenir."
  ],
  kay: ["SUT 4.2.24.A, EK-4/D 5.1","GINA 2026"]
},
{
  id: "koah",
  ad: "KOAH",
  grup: "Solunum",
  y: "s",
  tur: "Rapor: ilgili uzman. Reçete: AHU",
  ozet: "LABA, LAMA ve kombinasyonları.",
  kw: "tiotropium spiriva anoro trelegy umeklidinyum indakaterol seretide symbicort lama laba j44",
  sut: [
    "Üçlü (Trelegy vb.): en az 3 ay İKS+LABA veya LABA+LAMA’ya yanıtsızlık <b>ve</b> yılda ≥2 atak veya ≥1 yatış <b>ve</b> mMRC ≥2 veya CAT ≥10; raporda yazmalı",
    "J43–J44: bronkodilatörler ve kortikosteroidler muaf"
  ],
  icd: "J44",
  sure: "En fazla 2 yıl",
  tetkik: [
    "Post-bronkodilatör FEV1/FVC <0,70",
    "Hemogram (eozinofil), SpO₂",
    "mMRC, CAT, son 12 ay atak sayısı",
    "Akciğer grafisi"
  ],
  metin: "SEVK NOTU\nKOAH (J44._): post-BD FEV1/FVC __ , FEV1 %__ (tarih: __.__.____). mMRC __ , CAT __ . Son 12 ayda __ atak, __ yatış. Eozinofil: ___ /µL.\nMevcut tedavi: __________ (__ aydır). LABA/LAMA (veya üçlü) tedavi için uzman hekim raporu açısından değerlendirilmesi rica olunur.",
  bas: ["GOLD 2027: A grubunda LAMA, B ve E’de LABA+LAMA","E (yılda ≥1 orta/ağır alevlenme) ve eozinofil ≥300: baştan üçlü","LABA+İKS başlama; İKS gerekiyorsa üçlü. Astım eşlik ediyorsa İKS şart"],
  doz: [
    "Önce teknik ve uyum. LABA+LAMA altında alevlenme: eozinofil ≥100 ise üçlüye geç",
    "Eozinofil <100 veya üçlüde alevlenme: göğüs hastalıkları (azitromisin, roflumilast, biyolojik)",
    "İKS’yi ağır veya tekrarlayan pnömonide kesmeyi düşün; eozinofil ≥300’de kesmek alevlenmeyi artırır"
  ],
  tk: [[6,"Teknik, CAT, SpO₂†"],[26,"Atak sayımı"],[52,"SFT, aşılar (influenza, pnömokok, RSV, zoster)"]],
  sevk: [
    "<b>Acil:</b> SpO₂ <%88, konfüzyon, siyanoz",
    "Stabilken SaO₂ ≤%88 veya PaO₂ ≤55 mmHg (3 haftada iki ölçüm): uzun süreli oksijen; 60–90 günde yeniden değerlendirme",
    "<40 yaş KOAH: alfa-1 antitripsin",
    "Hemoptizi, kilo kaybı: malignite"
  ],
  tuzak: [
    "Üçlü raporda atak sayısı ve skor yoksa SUT karşılanmaz. Sevk notuna yaz.",
    "GOLD A grubunda da LAMA istiyor; SUT’ta LAMA raporu uzmanda. Rapor çıkana kadar kısa etkili bronkodilatör yaz."
  ],
  kay: ["SUT 4.2.24.B, EK-4/D 5.2","GOLD 2027"]
},
{
  id: "dpp4-sglt2",
  ad: "DPP-4i, SGLT2i (tip 2 diyabet)",
  grup: "Endokrin",
  y: "s",
  tur: "Rapor: ilgili uzman. Reçete: AHU",
  ozet: "Tip 2 DM’de DPP-4i, SGLT2i ve kombinasyonları.",
  kw: "sitagliptin januvia janumet vildagliptin galvus linagliptin trajenta empagliflozin jardiance synjardy glyxambi dapagliflozin forziga glifix dropia pioglitazon",
  sut: [
    "Şart: metformin ve/veya SU maksimum tolere edilen dozda yetersiz",
    "SGLT2i yalnız tip 2 DM’de",
    "DPP-4i + GLP-1 analoğu ödenmez",
    "Empagliflozin+linagliptin: ikisinden biriyle yetersizlik gerekir",
    "Pioglitazon: endokrin, iç, çocuk, kardiyoloji"
  ],
  icd: "E11",
  sure: "En fazla 2 yıl",
  tetkik: ["HbA1c (son 3 ay)","eGFR, ACR","Pankreatit, DKA, genital enfeksiyon öyküsü"],
  metin: "SEVK NOTU\nTip 2 diyabetes mellitus (E11._). HbA1c %__ (tarih: __.__.____), eGFR ___ , ACR ___ mg/g.\nMetformin ____ mg/gün ve/veya __________ (sülfonilüre) __ mg/gün, __ aydır kullanıyor.\n{{Maksimum tolere dozda yetersiz kaldı|Maksimum tolere edilebilir dozlarda yeterli glisemik kontrol sağlanamamıştır.}}\nDPP-4 inhibitörü / SGLT2 inhibitörü raporu açısından değerlendirilmesi rica olunur.",
  bas: [
    "ASKVH, KY, KBH: SGLT2i öncelikli",
    "Yaşlı/kırılgan, eGFR düşük: linagliptin (doz ayarı yok)†",
    "Dapagliflozin 10; empagliflozin 10–25 mg"
  ],
  doz: [
    "SU veya insülinle birlikteyse hipoglisemi için SU/insülini azalt†",
    "eGFR <20–25: SGLT2i başlama",
    "Akut hastalık, açlık, cerrahi öncesi SGLT2i’yi geçici kes†"
  ],
  tk: [[4,"Volüm, KB, genital enfeksiyon, eGFR†"],[12,"HbA1c"],[52,"eGFR + ACR, göz, ayak"]],
  sevk: [
    "<b>Acil:</b> bulantı-kusma-dispne; glukoz normal olsa bile ketona bak (öglisemik DKA)",
    "<b>Acil:</b> perine ağrısı ve ateş (Fournier)",
    "DPP-4i altında şiddetli karın ağrısı: pankreatit"
  ],
  tuzak: ["KY veya KBH endikasyonu ayrı madde ve kurul raporu ister.","KY’de saksagliptin verme."],
  kay: ["SUT 4.2.38 (3)(4)(6)(8)","TÜRKDİAB 2026"],
  arac: "sglt"
},
{
  id: "sglt2-ky-kbh",
  ad: "SGLT2i (kalp yetmezliği, KBH)",
  grup: "Kalp damar",
  y: "s",
  tur: "Rapor: sağlık kurulu. Reçete: AHU",
  ozet: "EF ≤%40 KY ve proteinürik KBH.",
  kw: "dapagliflozin empagliflozin jardiance forziga proteinüri albuminüri böbrek kbh ky",
  sut: [
    "KY: EF ≤%40, NYHA II–IV, standart tedavi altında (veya kullanamama gerekçesi); 1 yıllık kurul",
    "KBH: RAAS inhibitörü + en az 3 ay ACR ≥200 mg/g veya PCR >300 mg/g; nefrolojili kurul",
    "eGFR: empagliflozin ≥20, dapagliflozin ≥25"
  ],
  icd: "I50, N18",
  sure: "KY 1 yıl",
  tetkik: ["EKO (EF), NYHA","eGFR","ACR x2, en az 3 ay arayla"],
  metin: "SEVK NOTU\n( ) Kalp yetmezliği: EF %__ (EKO: __.__.____), NYHA __ . ACEİ/ARB, beta bloker, MRA: __________ . Kullanılamayan grup ve gerekçesi: __________ .\n( ) KBH: eGFR ___ ; ACR ___ mg/g (__.__.____) ve ___ mg/g (__.__.____). RAAS inhibitörü: __________ .\nSGLT2 inhibitörü sağlık kurulu raporu açısından değerlendirilmesi rica olunur.",
  bas: ["10 mg 1x1"],
  doz: ["İlk haftalarda eGFR’de küçük düşüş beklenir; >%30 ise değerlendir","eGFR sonradan <20’ye inse de sürdürülür; uzun açlık, ameliyat ve ağır hastalıkta ara verilir"],
  tk: [[4,"eGFR, K, volüm†"],[26,"ACR, eGFR"],[48,"Kurul raporu yenileme"]],
  sevk: ["DKA, Fournier, hipovolemi"],
  tuzak: ["KBH’li hastada ACR istenmediği için bu tedavi kaçıyor. DM ve HT’de yılda bir ACR iste."],
  kay: ["SUT 4.2.74","KDIGO 2024","ESC KY 2026"],
  arac: "sglt"
},
{
  id: "analog-insulin",
  ad: "Analog insülinler",
  grup: "Endokrin",
  y: "s",
  tur: "Rapor: ilgili uzman. Reçete: AHU",
  ozet: "Glarjin, detemir, degludek, aspart, lispro, glulizin.",
  kw: "glarjin lantus basaglar toujeo detemir levemir aspart novorapid lispro humalog glulizin apidra ryzodeg degludek",
  sut: [
    "Degludek+aspart: endokrinli kurul; ilk 24 aydan sonra iç hastalıklı kurul da olur"
  ],
  icd: "E10, E11",
  sure: "En fazla 2 yıl",
  tetkik: ["HbA1c, SMBG profili, eGFR","C-peptid ± anti-GAD (tip belirsizse)"],
  metin: "SEVK NOTU\nDiyabetes mellitus (E1_._). HbA1c %__ , açlık glukozu ___ mg/dL. Mevcut tedavi: __________ . Hipoglisemi: __________ .\nAnalog insülin raporu açısından değerlendirilmesi rica olunur.",
  bas: ["Bazal: 10 Ü veya 0,1–0,2 Ü/kg†","Rapor yokken gecikme olmasın: gece NPH ile başlayabilirsin"],
  doz: [
    "3 günde bir 2 Ü artır, açlık hedefine kadar†",
    "Hipoglisemide %10–20 azalt†",
    "Bazal >0,5 Ü/kg ve HbA1c yüksek: bolus/GLP-1†"
  ],
  tk: [[1,"Telefonla açlık değerleri†"],[4,"Doz, enjeksiyon yeri†"],[12,"HbA1c"]],
  sevk: ["Ağır hipoglisemi, ketoz, gebelik, tip 1"],
  tuzak: ["Reçetede kalem iğnesini unutma."],
  kay: ["SUT 4.2.38 (1)(3)","TÜRKDİAB 2026"]
},
{
  id: "osteoporoz",
  ad: "Osteoporoz",
  grup: "Kas iskelet",
  y: "s",
  tur: "Rapor: ilgili uzman. Reçete: AHU",
  ozet: "Bifosfonatlar ve denosumab.",
  kw: "alendronat fosamax ibandronat bonviva denosumab prolia zoledronat kmy dxa t skoru kırık bifosfonat",
  sut: [
    "Patolojik kırık + T ≤−1",
    "≥65 yaş, kırık yok: T ≤−2,5",
    "<65 yaş, kırık yok: T ≤−3",
    "Sekonder neden (RA, çölyak, İBH, AS, hipertiroidi, KOAH, tip 1 DM, ≥3 ay >5 mg/gün steroid vb.): T ≤−1",
    "≥75 yaş veya osteoporotik kalça kırığı: KMY aranmaz",
    "KMY son 2 yıldan; yılda birden sık yapılamaz",
    "Denosumab: bifosfonat intoleransı/yanıtsızlığı veya böbrek yetmezliği, kurul raporu"
  ],
  icd: "M80, M81",
  sure: "2 yıl",
  tetkik: [
    "DXA: lomber L1–4 + femur",
    "Ca, P, ALP, PTH, 25(OH)D, kreatinin",
    "TSH, hemogram, sedimantasyon",
    "Şüphede protein elektroforezi, çölyak serolojisi",
    "Boy kısalması/bel ağrısı: vertebra grafisi"
  ],
  metin: "SEVK NOTU\nYaş: __ . DXA (__.__.____): lomber total T __ , femur boynu T __ , femur total T __ . Kırık öyküsü: __________ . Sekonder neden: __________ . eGFR: ___ , Ca: __ , 25(OH)D: __ .\n{{SUT 4.2.17.A ölçütleri karşılanıyor|SUT 4.2.17.A ölçütlerini karşılamaktadır.}}\nOsteoporoz ilaç raporu açısından değerlendirilmesi rica olunur.",
  bas: [
    "25(OH)D ≥20 ng/mL ve normokalsemi sağla, sonra başla",
    "Alendronat 70 mg haftada bir; aç, dik, bol suyla",
    "eGFR <35: alendronat, zoledronat verme; <30: risedronat, ibandronat verme"
  ],
  doz: [
    "Oral 5, IV 3 yıl sonra yeniden değerlendir; yalnız düşük–orta riskte 1–2 yıl ara",
    "≥70 yaşta başlandıysa, kalça/omurga kırığı, prednizolon ≥7,5 mg/gün veya tedavide kırık varsa oral 10, IV 6 yıla uzat",
    "<b>Denosumabda tatil yok.</b> Kesilirse ardışık bifosfonat gerekir"
  ],
  tk: [[12,"Uyum, GİS yakınma, Ca†"],[52,"Boy, kırık, düşme riski"],[100,"DXA (1–2 yılda bir) + rapor yenileme"]],
  sevk: [
    "Tedavi altında kırık",
    "Uyluk/kasık ağrısı: atipik femur kırığı",
    "Premenopozal veya erkek osteoporozu",
    "Hiperkalsemi, yüksek PTH, monoklonal bant"
  ],
  tuzak: [
    "64 yaş, T −2,7, kırık yok: kılavuza göre osteoporoz, SUT’a göre ödenmez.",
    "Denosumab dozunun gecikmesi vertebra kırığı riskidir. 6 aylık takvimi aile hekimi izler.",
    "Planlı diş çekimi varsa önce diş hekimi.",
    "Primer osteoporoz EK-4/D’de yok."
  ],
  kay: ["SUT 4.2.17.A","TEMD Osteoporoz ve Metabolik Kemik Hastalıkları 2025"],
  arac: "op"
},
{
  id: "yoak",
  ad: "YOAK (AF, DVT/PE)",
  grup: "Kalp damar",
  y: "s",
  tur: "Rapor: sağlık kurulu. Reçete: AHU",
  ozet: "Apiksaban, rivaroksaban, edoksaban, dabigatran.",
  kw: "rivaroksaban xarelto apiksaban eliquis dabigatran pradaxa edoksaban lixiana af inme antikoagülan",
  sut: [
    "12.12.2026: varfarin/INR ön şartı metinde yok",
    "NVAF + en az biri: inme/TİA, ≥75 yaş, KY NYHA ≥II, DM, HT",
    "Orta–ciddi mitral darlık ve mekanik kapak hariç",
    "İlk iki rapor 1’er yıllık kurul; 24 ay sonra ilgili uzman raporu",
    "İki YOAK birlikte ödenmez"
  ],
  icd: "I48; I80, I82, I26",
  sure: "1 yıl",
  tetkik: ["EKG’de AF, EKO","Hemogram, kreatinin (Cockcroft-Gault), ALT","Kilo, yaş, etkileşen ilaç"],
  metin: "SEVK NOTU\nNonvalvüler atriyal fibrilasyon (I48), EKG tarihi: __.__.____ . Risk: ( ) inme/TİA ( ) ≥75 yaş ( ) KY NYHA ≥II ( ) DM ( ) HT.\nKreatinin klirensi: ___ mL/dk, Hb: __ , kilo: __ kg.\n{{Orta–ciddi mitral darlık ve mekanik kapak yok|Orta-ciddi mitral darlık veya mekanik protez kapağı olmayan nonvalvuler atriyal fibrilasyonlu hasta.}}\nSUT 4.2.15.D-1 kapsamında YOAK raporu açısından değerlendirilmesi rica olunur.",
  bas: [
    "Apiksaban 5 mg 2x1; şu üçten ikisi varsa 2,5 mg: ≥80 yaş, ≤60 kg, kreatinin ≥1,5†",
    "Rivaroksaban 20 mg yemekle; KrKl 15–49 ise 15 mg†",
    "Edoksaban 60 mg; KrKl 15–50 veya ≤60 kg ise 30 mg†"
  ],
  doz: ["Dozu yalnız ölçüt varsa düşür; “yaşlı diye düşük doz” inme riskidir†"],
  tk: [
    [4,"Uyum, kanama, KB†"],
    [26,"≥75 yaş veya KrKl <60: hemogram, kreatinin†"],
    [48,"Rapor yenileme"],
    [52,"Yıllık hemogram, kreatinin, ALT†"]
  ],
  sevk: [
    "<b>Acil:</b> majör kanama, inme bulgusu, kafa travması",
    "KrKl <15–30",
    "Antiagreganla birlikte kullanım: kardiyoloji"
  ],
  tuzak: [
    "Hasta raporla dönünce kontrol et: “Orta-ciddi mitral darlık veya mekanik protez kapağı olmayan nonvalvuler atriyal fibrilasyonlu hasta” ibaresi, doz, uygulama planı ve süre yazıyor mu?",
    "Reçete arası boşluk bırakma; kısa yarı ömür nedeniyle korunma 1 günde kaybolur.",
    "Eski kaynaklardaki “2 ay varfarin, INR” kuralını yazma."
  ],
  kay: ["SUT 4.2.15.D-1, D-2 (RG 12.12.2026/33458)","Doz bilgileri † KÜB’den teyit et"],
  arac: "yoak"
},
{
  id: "ezetimib-fibrat",
  ad: "Ezetimib ve fibrat",
  grup: "Kalp damar",
  y: "s",
  tur: "Rapor: ilgili uzman. Reçete: AHU",
  ozet: "Ezetimib, fenofibrat, gemfibrozil.",
  kw: "ezetrol fenofibrat lipanthyl lipofen trigliserid gemfibrozil kolestiramin niasin ldl kolesterol lipid",
  sut: [
    "Ezetimib: ≥6 ay statine rağmen LDL >100; <b>veya</b> statinle AST/ALT ≥3 kat ya da CK ≥2 kat (belgeli)",
    "Fibrat: TG >500; veya DM/ASKVH’de TG >200",
    "Fibratta ≥6 ay ara verilirse kriter yeniden aranır"
  ],
  icd: "E78",
  sure: "En fazla 2 yıl",
  tetkik: [
    "Statin başlangıç tarihi ve dozu",
    "Güncel LDL veya açlık TG",
    "ALT, CK, kreatinin",
    "TG yüksekse HbA1c, TSH, alkol"
  ],
  metin: "SEVK NOTU\nHasta __.__.____ tarihinden beri (en az 6 ay) __________ __ mg kullanmaktadır. Güncel LDL: ___ mg/dL (__.__.____). [veya ALT ___ / CK ___ nedeniyle statin kullanılamamıştır; TG ___ mg/dL]\nEzetimib / fibrat raporu açısından değerlendirilmesi rica olunur.",
  bas: ["Ezetimib 10 mg: ek yaklaşık %20 LDL düşüşü†","TG >500: önce pankreatit önle; alkol, glisemi, diyet"],
  doz: ["Statin + gemfibrozil verme; fenofibrat seç†","Fenofibrat: eGFR <30 verme†"],
  tk: [[8,"Lipid, ALT; fibratta kreatinin†"],[52,"Yıllık lipid"]],
  sevk: ["TG >1000 veya karın ağrısı: acil/iç hastalıkları"],
  tuzak: ["Kılavuz hedefi <55–70 iken SUT ezetimib eşiği 100. LDL 80 olan KAH hastasında seçenek yüksek doz statin."],
  kay: ["SUT 4.2.28.B, 4.2.28.C","TEMD Dislipidemi 2021"]
},
{
  id: "antidepresan",
  ad: "Antidepresan ve antipsikotik",
  grup: "Nöropsikiyatri",
  y: "s",
  tur: "1 yıldan sonra psikiyatri raporu",
  ozet: "SSRI ve TCA’da 1 yıldan uzun kullanım veya grup değişikliği psikiyatri raporu ister.",
  kw: "ssri essitalopram cipralex sertralin lustral selectra venlafaksin duloksetin mirtazapin ketiapin trisiklik depresyon anksiyete f32 f41 lityum haloperidol sülpirid biperiden trazodon",
  sut: [
    "TCA, tetrasiklik, SSRI: tüm hekimler toplam 1 yıl",
    "<b>Bu gruplar arası ilaç değişimi</b> veya >1 yıl: psikiyatri veya raporu",
    "SNRI, NASSA, SSRE, RIMA: psikiyatri, nöroloji, geriatri; >6 ay psikiyatri",
    "Bupropion, trazodon XR, agomelatin, vortioksetin: psikiyatri",
    "Atipik antipsikotik: psikiyatri; demansta ayrıca nöroloji, geriatri",
    "Lityum, haloperidol, sülpirid, biperiden, buspiron gibi klasik ilaçlarda branş kısıtı yoktur; raporu AHU düzenleyebilir.",
    "SSRE’de 6 aydan sonra psikiyatri şartı var; rapor AHU yetkisinde değil."
  ],
  icd: "F32, F33, F41",
  sure: "Raporun süresi psikiyatride",
  tetkik: [
    "PHQ-9, GAD-7",
    "İntihar riski, mani öyküsü (mutlaka sor)",
    "TSH, hemogram, B12",
    "Sitalopram/essitalopram: QT riski varsa EKG†"
  ],
  metin: "SEVK NOTU\n__________ (F__._) tanısıyla __.__.____ tarihinden beri __________ __ mg kullanmaktadır (toplam __ ay). PHQ-9: başlangıç __ , güncel __ . İntihar düşüncesi: __ . Mani öyküsü: __ .\nTedavinin 1 yıldan uzun sürdürülmesi / ilaç değişikliği ve uzman hekim raporu açısından değerlendirilmesi rica olunur.",
  bas: [
    "Sertralin 50 mg veya essitalopram 10 mg; anksiyetede yarı dozla başla†",
    "Yaşlıda essitalopram en fazla 10 mg†"
  ],
  doz: ["4–6 haftada yanıt yoksa artır†","Remisyondan sonra en az 6 ay sürdür, sonra haftalar içinde azaltarak kes†"],
  tk: [
    [2,"İntihar riski, yan etki (özellikle <25 yaş)†"],
    [6,"PHQ-9, doz†"],
    [26,"Remisyon, sürdürme kararı†"],
    [48,"1 yıl dolmadan sevk veya kesme planı"]
  ],
  sevk: ["<b>Acil:</b> aktif intihar planı, psikoz, mani","İki ilaca yanıtsızlık","Gebelik, bipolar öyküsü, <18 yaş"],
  tuzak: ["Yaşlıda SSRI + tiyazid: hiponatremi; 2–4 haftada Na bak†.","SSRI + NSAİİ/ASA: GİS kanama†."],
  kay: ["SUT 4.2.2","Klinik kısım genel bilgi (†)"]
},
{
  id: "demans-norolojik",
  ad: "Demans, yeni antiepileptik, nöropatik ağrı",
  grup: "Nöropsikiyatri",
  y: "s",
  tur: "Rapor: ilgili uzman",
  ozet: "Donepezil, memantin, yeni antiepileptikler, dopamin agonistleri, pregabalin, gabapentin.",
  kw: "donepezil aricept memantin ebixa pregabalin gabapentin levetirasetam triptan migren alzheimer nöropati duloksetin alfa lipoik pramipeksol ropinirol rasajilin entakapon amantadin lamotrijin topiramat keppra",
  sut: [
    "Donepezil, memantin vb.: nöroloji, geriatri, psikiyatri",
    "Lamotrijin, topiramat, levetirasetam, vigabatrin: nöroloji, beyin cerrahisi. Klasik antiepileptikler ve levodopa AHU yetkisinde; ayrı karta bak.",
    "Pramipeksol, ropinirol, rasajilin, entakapon, amantadin: nöroloji, geriatri",
    "Pregabalin/gabapentin (nöropatik ağrı): kurul, 6 ay; ikisi birlikte ödenmez",
    "Triptan: nöroloji reçetesi, ayda 6 doz"
  ],
  icd: "F00–F03, G30, G40, G63.2",
  sure: "İlaca göre",
  tetkik: [
    "Demans: MMSE/MoCA, B12, TSH, Ca, glukoz, beyin görüntüleme",
    "Nöropati: B12, HbA1c, TSH, protein elektroforezi",
    "Antiepileptik: ALT, hemogram, Na"
  ],
  metin: "SEVK NOTU\nYakınma ve süre: __________ . MMSE/MoCA: __ . B12: __ , TSH: __ , görüntüleme: __________ . Kullandığı ilaçlar: __________ .\nTanı ve ilaç raporu açısından değerlendirilmesi rica olunur.",
  bas: ["Sevk öncesi antikolinerjik yükü azalt†"],
  doz: ["Pregabalin/gabapentin: eGFR’ye göre azalt†","Donepezil: nabız <50 veya senkopta kes, EKG†"],
  tk: [[4,"Yan etki, nabız, sedasyon†"],[22,"Nöropatik ağrıda 6 aylık rapor yenileme"],[26,"Bilişsel test†"]],
  sevk: ["Hızlı ilerleyen demans, fokal bulgu, yeni nöbet: acil/nöroloji"],
  tuzak: [
    "Amitriptilin nöropatik ağrıda AHU’nun başlayabildiği seçenektir; yaşlıda antikolinerjik etkisine dikkat†.",
    "Pregabalin kötüye kullanımını sorgula."
  ],
  kay: ["SUT EK-4/F 7 ve ilgili maddeler","Klinik kısım genel bilgi (†)"]
},
{
  id: "gut-fmf",
  ad: "Gut, FMF, romatolojik izlem",
  grup: "Kas iskelet",
  y: "c",
  tur: "Muafiyet raporu",
  ozet: "Allopurinol, kolşisin, febuksostat.",
  kw: "allopurinol urikoliz kolşisin kolsin colchicum febuksostat romatoid artrit leflunomid sulfasalazin salazopyrin m10 e85",
  sut: [
    "M10–M11: NSAİİ ve kortikosteroidler muaf; <b>allopurinol listede yok</b>",
    "E85.0 FMF: kolşisin muaf",
    "Febuksostat: iç, nefroloji, romatoloji, FTR raporu, 1 yıl",
    "Leflunomid: iç, romatoloji, çocuk, FTR raporu (1 yıl); aile hekimi reçete eder (29.8.2026)"
  ],
  icd: "E85.0 (FMF), M10",
  sure: "En fazla 2 yıl",
  tetkik: [
    "Gut: ürik asit (atak dışında tekrarla), kreatinin, hemogram, ALT",
    "FMF: CRP, SAA, yılda TİT/proteinüri",
    "Kolşisin: eGFR, klaritromisin/statin etkileşimi"
  ],
  metin: "Tanı: Ailesel Akdeniz ateşi (E85.0)\nTanı dayanağı: tekrarlayan ateş ve serozit atakları; MEFV: __________ . Proteinüri: __ .\nHastanın kolşisin kullanması uygundur.\nRapor süresi: 2 yıl",
  bas: ["Allopurinol 100 mg (eGFR <60: 50 mg) ile başla†","FMF erişkin: kolşisin 1–1,5 mg/gün†"],
  doz: ["Allopurinolü 2–5 haftada 100 mg artır, hedef ürik asit <6†","İlk 3–6 ay kolşisin profilaksisi†"],
  tk: [[4,"Ürik asit, kreatinin, döküntü†"],[26,"Ürik asit; FMF’de CRP, TİT†"],[52,"FMF: proteinüri (amiloidoz)†"]],
  sevk: [
    "<b>Acil:</b> tek sıcak eklem + ateş (septik artrit)",
    "Allopurinolde döküntü: kes, acil",
    "Proteinürili FMF: nefroloji/romatoloji",
    "Kolşisine dirençli FMF"
  ],
  tuzak: [
    "Atakta allopurinolü kesme; almıyorsa atak içinde başlamak şart değil†.",
    "Kolşisin + klaritromisin ölümcül olabilir†."
  ],
  kay: ["SUT EK-4/D 9.1.8; EK-4/F","Klinik kısım genel bilgi (†)"]
},
{
  id: "diger-sevk",
  ad: "Göz, üroloji, mama ve diğerleri",
  grup: "Diğer",
  y: "s",
  tur: "Rapor: ilgili uzman veya kurul",
  ozet: "Göz, üroloji, dermatoloji ve kurul raporu isteyen ilaçlar.",
  kw: "glokom xalatan latanoprost göz damlası suni gözyaşı solifenasin mirabegron tolterodin aşırı aktif mesane orlistat enteral beslenme mama ensure demir ferinject parenteral adrenalin otoenjektör ursodeoksikolik silostazol ivabradin ranolazin takrolimus pankreatin kreon potasyum sitrat",
  sut: [
    "Glokom: göz",
    "Suni gözyaşı: 1 yıldan uzun kullanımda göz uzmanı raporu, 1 yıl",
    "Antimuskarinik/mirabegron: üroloji, nöroloji, FTR, geriatri, KHD, çocuk",
    "Yetişkin enteral beslenme: kurul, 3 ay",
    "Orlistat: endokrin, VKİ ≥40, 3 ay",
    "Parenteral demir: rapor zorunlu; kardiyoloji, KHD, genel cerrahi, iç, çocuk, anestezi; 6 ay. <b>Reçeteyi de AHU yazamaz</b>: yalnız kardiyoloji, KHD, genel cerrahi, iç, çocuk",
    "Adrenalin otoenjektör: alerji/immünoloji, çocuk, dermatoloji",
    "Silostazol: kurul, 1 yıl; AHU reçete eder",
    "İvabradin: kardiyoloji raporu, 1 yıl; AHU raporla reçete eder",
    "Topikal takrolimus/pimekrolimus: 2 kutudan fazlası için dermatoloji raporu, 1 yıl",
    "Potasyum sitrat: nefroloji, üroloji raporu, 6 ay"
  ],
  icd: "İlaca göre",
  sure: "İlaca göre",
  tetkik: [
    "Aşırı aktif mesane: TİT, glukoz, rezidü",
    "Malnütrisyon: kilo, boy, son 3–6 ay kilo kaybı, albümin",
    "Demir: Hb, ferritin, TSAT, oral demir intoleransı"
  ],
  metin: "SEVK NOTU\nTanı: ____________________ . Bugüne kadar kullanılan tedavi ve süresi: __________ . Sonuç: __________ . İlgili tetkikler: __________ .\n__________ için rapor açısından değerlendirilmesi rica olunur.",
  bas: [],
  doz: [],
  tk: [[4,"Rapor alındı mı, reçete çıktı mı?"],[12,"Yanıt ve yan etki"]],
  sevk: ["Kırmızı ağrılı göz, ani görme kaybı: acil","Hematüri, retansiyon: üroloji"],
  tuzak: ["Parenteral demiri AHU raporla da yazamaz."],
  kay: ["SUT ilgili maddeler, EK-4/F"]
},
{
  id: "katilimli",
  ad: "Raporlu ama katılım paylı ilaçlar",
  grup: "Diğer",
  y: "c",
  tur: "Uzun süreli kullanım raporu",
  ozet: "EK-4/D ve EK-4/F dışındaki uzun süreli ilaçlar; 3 aylık yazım için.",
  kw: "bph prostat alfa bloker tamsulosin finasterid allopurinol demir d vitamini ppi pantoprazol betahistin nsaii lansoprazol famotidin trimetazidin diosmin daflon kalsiyum dobesilat pirasetam flunarizin doksazosin",
  sut: [
    "Raporda belirtilmek kaydıyla en fazla 3 aylık doz",
    "BPH ve demir eksikliği EK-4/D listesinde yok. <b>BPH’de doksazosin: doğrulanamadı.</b> SUT metninde branş şartı yok; eczane kontrolünde 1 yıllık üroloji raporu aranabilir. Alfa blokerler birbiriyle birlikte ödenmeyebilir.",
    "<b>Tamsulosin (BPH): doğrulanamadı.</b> SUT metninde branş şartı yok; üroloji raporu aranabilir. İlk hastada MEDULA’da dene.",
    "EK-4/F 65 potasyum iyodür: uzman hekim raporu",
    "EK-4/F 90 naproksen+esomeprazol: endoskopik ülser/GÖRH + OA/RA/AS, raporda veya reçetede"
  ],
  icd: "Tanıya göre",
  sure: "En fazla 2 yıl",
  tetkik: ["BPH: TİT, PSA (bilgilendirilmiş karar), IPSS, rezidü†"],
  metin: "Tanı: ____________________ (___)\nHastanın __________ (etken madde) uzun süreli kullanması uygundur.\nRapor süresi: __ yıl",
  bas: [],
  doz: ["PPİ: 4–8 hafta sonra en düşük doz veya kesme†"],
  tk: [[12,"Endikasyon sürüyor mu?†"],[52,"Yıllık ilaç gözden geçirme†"]],
  sevk: ["BPH: retansiyon, hematüri, PSA yüksekliği, tekrarlayan İYE → üroloji","Alarm bulgulu dispepsi → endoskopi"],
  tuzak: ["PPİ ve NSAİİ çoğu zaman kronik değildir; raporu alışkanlıkla yenileme."],
  kay: ["SUT 4.1.4 (5), EK-4/D, EK-4/F"]
},
{
  id: "colyak",
  ad: "Çölyak: glutensiz ürün",
  grup: "Diğer",
  y: "d",
  tur: "Uzman hekim raporu",
  ozet: "Glutensiz ürün ödemesi.",
  kw: "gluten glutensiz un makarna k90 çölyak",
  sut: [
    "İlk rapor: gastroenteroloji; bulunmayan hastanede çocuk veya iç hastalıkları, 3 yıl süreli",
    "<b>İkinci ve sonraki raporları aile hekimliği uzmanı da düzenler</b>",
    "Aylık ödeme: 0–5 yaş 447,82 TL; 5–15 yaş 682,50 TL; 15 yaş üstü 618,46 TL (26.12.2026 metni)"
  ],
  icd: "K90.0 Çölyak hastalığı",
  sure: "İlk rapor 3 yıl; sonrakiler için metin ayrı süre belirtmez",
  tetkik: [
    "Önceki rapor ve tanı biyopsisi/serolojisi",
    "Doku transglutaminaz IgA (uyum)†",
    "Hemogram, ferritin, B12, folat, 25(OH)D, Ca, ALT, TSH†"
  ],
  metin: "DEVAM RAPORU\nTanı: Çölyak hastalığı (K90.0)\nTanı dayanağı: __________ (biyopsi / seroloji, tarih: __.__.____). Önceki rapor: __.__.____ tarihli, __________ uzmanı.\nHastanın yaşam boyu glutensiz diyet uygulaması ve özel formüllü un ile özel formüllü un içeren mamul ürünleri kullanması gereklidir.\nRapor süresi: __",
  bas: [],
  doz: ["Semptom sürüyorsa önce gizli gluten alımını sorgula†"],
  tk: [
    [26,"tTG-IgA, semptom, kilo†"],
    [52,"Yıllık tTG-IgA, hemogram, ferritin, D vitamini, TSH†"],
    [150,"Rapor yenileme hazırlığı"]
  ],
  sevk: [
    "Diyete rağmen süren ishal, kilo kaybı, anemi: refrakter çölyak/lenfoma",
    "Yeni tanı şüphesi: diyete başlamadan seroloji ve sevk",
    "Çocukta büyüme geriliği"
  ],
  tuzak: [
    "Diyete başlanmışsa seroloji ve biyopsi yanlış negatif çıkar†.",
    "Çölyak, osteoporoz maddesinde sekonder nedendir: T eşiği −1."
  ],
  kay: ["SUT 4.2.16 (6)","Klinik kısım genel bilgi (†)"]
},
{
  id: "klasik-noroloji",
  ad: "Epilepsi, Parkinson, trigeminal: klasik ilaçlar",
  grup: "Nöropsikiyatri",
  y: "c",
  tur: "Muafiyet raporu",
  ozet: "Levodopa, karbamazepin, okskarbazepin, valproat, fenitoin.",
  kw: "levodopa benserazid madopar karbidopa sinemet karbamazepin tegretol okskarbazepin trileptal valproat depakin fenitoin epdantoin piribedil biperiden klonazepam baklofen piridostigmin mestinon g40 g20 g50 nöbet",
  sut: [
    "Epilepsi G40: klasik antiepileptikler; Parkinson G20: levodopa kombinasyonları, piribedil, biperiden; trigeminal nevralji G50.0: antiepileptikler. EK-4/D’de muaf.",
    "<b>AHU yetkisi dışında:</b> lamotrijin, topiramat, levetirasetam, vigabatrin (nöroloji, beyin cerrahisi); zonisamid (nöroloji, 1 yıl); pramipeksol, ropinirol, rasajilin, entakapon, kabergolin (Parkinson), bornaprin, amantadin (nöroloji, geriatri)",
    "Valproat bipolar bozuklukta: psikiyatri, nöroloji",
    "Baklofen (spastisite), piridostigmin (miyastenia): kısıt yok"
  ],
  icd: "G40, G20, G50.0, G70.0, G81.1",
  sure: "En fazla 2 yıl",
  tetkik: [
    "Nöroloji tanısı veya epikriz",
    "Karbamazepin/okskarbazepin: Na, hemogram, ALT†",
    "Valproat: ALT, trombosit, gebelik testi†",
    "İlaç düzeyi: toksisite veya uyumsuzluk şüphesinde†"
  ],
  metin: "Tanı: ____________________ (G__._)\nTanı dayanağı: nöroloji değerlendirmesi / epikriz, tarih: __.__.____ .\nHasta __.__.____ tarihinden beri __________ (etken madde) kullanmaktadır; tedaviye devamı uygundur.\nRapor süresi: 2 yıl",
  bas: ["İlk tanı ve başlangıç nörolojide; AHU yeniler ve izler."],
  doz: [
    "Nöbet veya motor dalgalanma varsa dozu tek başına değiştirme; nörolojiyle konuş",
    "Antiepileptiği aniden kesme†"
  ],
  tk: [
    [4,"Yan etki, Na (karbamazepin/okskarbazepin)†"],
    [26,"Nöbet günlüğü, düşme, ruh hali†"],
    [52,"Yıllık hemogram, ALT, Na; nöroloji kontrolü†"]
  ],
  sevk: [
    "<b>Acil:</b> >5 dk nöbet, ardışık nöbet, ateşle nöbet",
    "<b>Acil:</b> döküntü + ateş veya mukoza lezyonu: ilacı kes (SJS/DRESS)†",
    "Gebelik veya planı",
    "Levodopa altında halüsinasyon, donma, sık düşme"
  ],
  tuzak: [
    "Doğurganlık çağındaki kadında valproat raporunu otomatik yenileme: teratojen. Kontrasepsiyon ve alternatif için nörolojiye sevk et†.",
    "Karbamazepin oral kontraseptif, YOAK ve varfarinin etkisini azaltır†."
  ],
  kay: ["SUT 4.2.25, 4.2.36, EK-4/D 10","Klinik kısım genel bilgi (†)"]
},
{
  id: "prolaktin",
  ad: "Hiperprolaktinemi",
  grup: "Endokrin",
  y: "c",
  tur: "Muafiyet raporu",
  ozet: "Kabergolin, bromokriptin.",
  kw: "kabergolin dostinex bromokriptin parlodel galaktore amenore prolaktinoma e22",
  sut: [
    "EK-4/D kodları: E22.0–E22.1",
    "Kabergolin: SUT’taki nöroloji/geriatri şartı Parkinson maddesinde (4.2.36). Hiperprolaktinemide branş kısıtı yoktur."
  ],
  icd: "E22.1 Hiperprolaktinemi",
  sure: "En fazla 2 yıl",
  tetkik: [
    "Prolaktin tekrarı, makroprolaktin†",
    "Gebelik testi, TSH, kreatinin†",
    "İlaç öyküsü: antipsikotik, metoklopramid, SSRI†",
    "Fizyolojik ve ilaç nedeni yoksa hipofiz MR†"
  ],
  metin: "Tanı: Hiperprolaktinemi (E22.1)\nProlaktin: ___ ng/mL (tarih: __.__.____). Hipofiz MR: __________ .\nHastanın __________ (kabergolin / bromokriptin) kullanması uygundur.\nRapor süresi: __",
  bas: [
    "İlk değerlendirme ve MR yorumu için endokrin görüşü al",
    "Kabergolin genellikle haftada 0,25–0,5 mg ile başlanır†"
  ],
  doz: ["4 haftada bir prolaktine göre artır†"],
  tk: [
    [4,"Prolaktin, ortostatik hipotansiyon†"],
    [12,"Prolaktin, adet düzeni†"],
    [52,"Prolaktin; makroadenomda MR; yüksek dozda EKO†"]
  ],
  sevk: [
    "<b>Acil:</b> ani baş ağrısı + görme kaybı (hipofiz apopleksisi)",
    "Prolaktin >200, makroadenom, görme alanı kusuru: endokrin†",
    "Gebelik"
  ],
  tuzak: ["Hafif yükseklikte önce ilacı, gebeliği ve hipotiroidiyi dışla†.","Kumar ve dürtü kontrol sorununu sor†."],
  kay: ["SUT 4.2.36, EK-4/D 7.1.4","Klinik kısım genel bilgi (†)"]
},
{
  id: "inflamatuar",
  ad: "RA, İBH: klasik immün ilaçlar",
  grup: "Kas iskelet",
  y: "c",
  tur: "İlaç raporu + muafiyet",
  ozet: "Mesalazin, sülfasalazin, hidroksiklorokin, metotreksat, azatioprin.",
  kw: "mesalazin salofalk sulfasalazin salazopyrin hidroksiklorokin plaquenil metotreksat azatioprin imuran romatoid artrit crohn ülseratif kolit lupus m05 k50 k51",
  sut: [
    "EK-4/F 1 (immünsupresifler) ve 22 (mesalazin): rapor zorunlu, branş sayılmaz. Raporda doz, plan ve süre yaz.",
    "K50–K52: mesalazin, sülfasalazin, azatioprin, metotreksat, kortikosteroid muaf",
    "M05–M06, M32 vb.: antimalaryal, metotreksat, sülfasalazin, azatioprin, NSAİİ, kortikosteroid muaf",
    "Leflunomid ve biyolojikler AHU yetkisinde değil"
  ],
  icd: "K50, K51, M05, M06, M32",
  sure: "En fazla 2 yıl",
  tetkik: [
    "Branş epikrizi ve güncel tedavi planı",
    "Hemogram, ALT, kreatinin",
    "HBsAg, anti-HBc, anti-HCV; akciğer grafisi (metotreksat, azatioprin öncesi)†",
    "Hidroksiklorokin: göz muayenesi†"
  ],
  metin: "Tanı: ____________________ (___)\nTanı dayanağı: __________ uzmanı değerlendirmesi, tarih: __.__.____ .\nHasta __.__.____ tarihinden beri __________ kullanmaktadır. Doz ve uygulama planı: __________ .\nTedaviye devamı uygundur.\nRapor süresi: __",
  bas: ["Başlangıç romatoloji/gastroenterolojide. AHU stabil hastada yeniler."],
  doz: [
    "Metotreksat <b>haftada bir</b>; raporda ve reçetede günü yaz. Folik asit ekle†",
    "eGFR <30: metotreksat verme†"
  ],
  tk: [
    [4,"Hemogram, ALT, kreatinin (yeni/doz değişikliği)†"],
    [12,"Stabilde 3 ayda bir hemogram, ALT, kreatinin†"],
    [52,"Hidroksiklorokin: göz (5 yıldan sonra yıllık, riskliyse erken); aşılar†"]
  ],
  sevk: [
    "<b>Acil:</b> ateş + lökopeni, mukozit, yeni nefes darlığı",
    "ALT >3 kat, lökosit <3500, trombosit <100.000: ilacı durdur, branşı ara†",
    "Alevlenme, gebelik planı"
  ],
  tuzak: [
    "Günlük metotreksat yazımı ölümcül hatadır.",
    "Trimetoprim-sülfametoksazol + metotreksat verme†.",
    "Allopurinol + azatioprin birlikte: ağır kemik iliği baskılanması†."
  ],
  kay: ["SUT EK-4/F 1 ve 22, EK-4/D 6.3 ve 9","Klinik kısım genel bilgi (†)"]
}
];
