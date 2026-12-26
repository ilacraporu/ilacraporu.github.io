/* Yetki tablosu (AHU için): i ilk rapor, d devam raporu, r raporla reçete. E evet, K koşullu, H hayır, D doğrulanamadı.
   da dayanak türü; br branş; et etiket; m SUT maddesi. */
const TH='Tüm hekimler yazar.';
const YET={
hipertansiyon:{i:'E|ARB’li kombinasyonda “monoterapi yetersiz” ifadesi raporda yazmalı.',d:'E|',r:'E|'+TH,da:'g',m:'EK-4/F 51, EK-4/D 4.5'},
statin:{i:'E|Atorvastatin ≤20, rosuvastatin ≤10 mg; SUT’taki LDL eşiği karşılanmalı.',d:'E|Yeni LDL istenmez. 6 ay ara verildiyse eşik yeniden aranır.',r:'E|'+TH,da:'g',m:'4.2.28.A'},
'yuksek-statin':{i:'H|Kardiyoloji, KDC, endokrinoloji, iç hastalıkları, nöroloji veya geriatri.',d:'K|İlk rapor süresi (24 ay) dolduktan sonra evet.',r:'E|'+TH,da:'a',m:'4.2.28.A-1 (4)',br:'İlk rapor: kardiyoloji, KDC, endokrin, iç, nöroloji, geriatri'},
diyabet:{i:'E|',d:'E|',r:'E|'+TH,da:'a',m:'4.2.38 (1)(2), EK-4/D 7.2'},
strip:{i:'E|',d:'E|',r:'E|',da:'a',m:'3.3.2'},
hipotiroidi:{i:'E|',d:'E|',r:'E|',da:'g',m:'EK-4/D 7.9.1'},
hipertiroidi:{i:'E|',d:'E|',r:'E|',da:'g',m:'EK-4/D 7.9.2'},
hrt:{i:'E|Tek başına dienogest ve infertilitede topikal progesteron: yalnız KHD.',d:'E|',r:'E|'+TH,da:'a',m:'4.2.29'},
dmah:{i:'E|En fazla 6 ay; kullanılacak doz raporda yazmalı.',d:'K|Toplam 6 aya kadar. Daha uzunu sağlık kurulu.',r:'E|Gebede KHD’nin 10 aylık raporuyla da yazılır.',da:'g',m:'4.2.7'},
koroner:{i:'E|Tanı kodu EK-4/D’de olmalı.',d:'E|',r:'E|',da:'g',m:'EK-4/D 4.1–4.3'},
klopidogrel:{i:'H|Kardiyoloji, iç hastalıkları, nöroloji, KDC veya acil tıp; en fazla 12 ay.',d:'K|İlk iki rapor (toplam 24 ay) dolduktan sonra evet; en fazla 12 ay.',r:'E|'+TH,da:'a',m:'4.2.15.A (3)',br:'İlk 24 ay: kardiyoloji, iç, nöroloji, KDC, acil tıp'},
colyak:{i:'H|Gastroenteroloji; bulunmayan hastanede çocuk veya iç hastalıkları. Süre 3 yıl.',d:'E|İkinci ve sonraki raporlar.',r:'E|Bir aylık yazılır.',da:'a',m:'4.2.16 (6)',br:'İlk rapor: gastroenteroloji; yoksa çocuk veya iç'},
astim:{i:'H|LABA ve kombinasyonları: göğüs hastalıkları, göğüs cerrahisi, alerji, iç hastalıkları, çocuk.',d:'H|Aynı branşlar.',r:'E|'+TH,da:'y',m:'4.2.24.A',br:'Göğüs, göğüs cerrahisi, alerji, iç, çocuk'},
koah:{i:'H|Göğüs hastalıkları, göğüs cerrahisi, iç hastalıkları, çocuk veya kardiyoloji.',d:'H|Aynı branşlar.',r:'E|'+TH,da:'y',m:'4.2.24.B',br:'Göğüs, göğüs cerrahisi, iç, çocuk, kardiyoloji'},
'dpp4-sglt2':{i:'H|Endokrinoloji veya iç hastalıkları.',d:'H|Aynı branşlar.',r:'E|'+TH,da:'y',m:'4.2.38 (4)(6)(8)',br:'Endokrin, iç'},
'sglt2-ky-kbh':{i:'H|Sağlık kurulu. KY: kardiyoloji uzmanı bulunan, 1 yıl. KBH: nefroloji uzmanı bulunan.',d:'H|Yine sağlık kurulu.',r:'E|'+TH,da:'y',m:'4.2.74',br:'KY: kardiyolojili kurul. KBH: nefrolojili kurul',et:'Sağlık kurulu'},
'analog-insulin':{i:'H|Endokrinoloji, iç hastalıkları, çocuk veya kardiyoloji.',d:'H|Aynı branşlar.',r:'E|'+TH,da:'y',m:'4.2.38 (3)',br:'Endokrin, iç, çocuk, kardiyoloji'},
osteoporoz:{i:'H|Bifosfonat: iç hastalıkları, FTR, ortopedi, romatoloji, KHD, endokrinoloji, tıbbi ekoloji.',d:'H|Aynı branşlar.',r:'E|Tüm uzman hekimler yazar.',da:'y',m:'4.2.17.A',br:'İç, FTR, ortopedi, romatoloji, KHD, endokrin'},
yoak:{i:'H|İlk 24 ay sağlık kurulu, 1’er yıl. AF’de en az biri kardiyoloji veya nöroloji.',d:'H|24 aydan sonra tek uzman yeter: kardiyoloji, iç, göğüs, KDC, nöroloji, girişimsel radyoloji (AF’de beyin cerrahisi de).',r:'E|AHU raporla yazar.',da:'y',m:'4.2.15.D-1, D-2; reçete 4.1.1 (8)',br:'İlk 24 ay kurul; sonra kardiyoloji, iç, göğüs, KDC, nöroloji',et:'Sağlık kurulu'},
'ezetimib-fibrat':{i:'H|Ezetimib: kardiyoloji, iç, nöroloji, KDC. Fibratta endokrinoloji de.',d:'H|Aynı branşlar.',r:'E|'+TH,da:'y',m:'4.2.28.B, 4.2.28.C',br:'Kardiyoloji, iç, nöroloji, KDC (fibratta endokrin de)'},
antidepresan:{i:'H|SSRI ve trisiklik: psikiyatri. SNRI, mirtazapin: psikiyatri, nöroloji, geriatri.',d:'H|SNRI ve mirtazapinde 6 aydan sonra yalnız psikiyatri.',r:'E|'+TH,da:'y',m:'4.2.2',br:'Psikiyatri; SNRI’da ilk 6 ay nöroloji, geriatri de'},
'demans-norolojik':{i:'H|Demans: nöroloji, geriatri, psikiyatri. Yeni antiepileptik: nöroloji, beyin cerrahisi. Parkinson: nöroloji, geriatri.',d:'H|Aynı branşlar.',r:'K|Çoğunda evet. Pregabalin ve gabapentin: hayır.',da:'y',m:'EK-4/F 7, 4.2.25, 4.2.35, 4.2.36',br:'Nöroloji; ilaca göre geriatri, psikiyatri, beyin cerrahisi'},
'gut-fmf':{i:'E|Allopurinol ve kolşisin. Febuksostat ve leflunomid: hayır.',d:'E|',r:'E|',da:'g',m:'EK-4/D 9.1.8, 4.2.52, 4.2.1.A'},
'diger-sevk':{i:'H|Branş ilaca göre değişir; aşağıdaki SUT koşuluna bak.',d:'H|',r:'K|Çoğunda evet. Parenteral demir: hayır.',da:'y',m:'EK-4/F ve ilgili maddeler',br:'Göz, üroloji, dermatoloji, kardiyoloji; ilaca göre'},
katilimli:{i:'E|BPH ilaçları: doğrulanamadı; üroloji raporu aranabilir.',d:'E|',r:'E|En fazla 3 aylık doz.',da:'g',m:'4.1.4 (3)'},
'klasik-noroloji':{i:'E|Epilepsi ve Parkinson’da klasik ilaçlar. Bipolarda valproat: psikiyatri, nöroloji.',d:'E|',r:'E|',da:'g',m:'EK-4/D 10, 4.2.25, 4.2.36'},
prolaktin:{i:'E|Parkinson’da kabergolin: nöroloji, geriatri.',d:'E|',r:'E|',da:'g',m:'EK-4/D 7.1.4'},
inflamatuar:{i:'E|Doz, plan ve süre raporda yazmalı. Tedavi planını ilgili branş kurmalı.',d:'E|',r:'E|',da:'g',m:'EK-4/F 1 ve 22, EK-4/D 6.3 ve 9'}};
/* ilaca özel tablo: kartın genelinden ayrılan ilaçlar */
const YI={};{const y=(ad,o)=>ad.split(';').forEach(a=>YI[a]=o),HB='H|Aynı branşlar.';
y('Tamsulosin;Silodosin;Alfuzosin;Doksazosin/BPH',{i:'D|SUT metninde branş kısıtı yok; eczane kontrolünde üroloji raporu aranabilir.',d:'D|Aynı durum.',r:'D|Rapor varsa AHU yazar; MEDULA’da doğrula.',da:'e',m:'Ayrı madde yok',br:'Üroloji',su:'1 yıl',ic:'N40'});
y('Salbutamol;Budesonid (inhaler);Flutikazon (inhaler)',{i:'E|',d:'E|',r:'E|'+TH,da:'g',m:'4.2.24.A, EK-4/D 5.1'});
y('Montelukast',{i:'H|İç hastalıkları, çocuk, göğüs hastalıkları veya alerji.',d:HB,r:'E|'+TH,da:'y',m:'4.2.24.A (2)',ic:'J45',br:'İç, çocuk, göğüs, alerji'});
y('Pioglitazon',{i:'H|Endokrinoloji, iç hastalıkları, çocuk veya kardiyoloji.',d:HB,r:'E|'+TH,da:'y',m:'4.2.38 (3)',br:'Endokrin, iç, çocuk, kardiyoloji'});
y('İnsülin degludek + aspart',{i:'H|Endokrinoloji uzmanı bulunan sağlık kurulu.',d:'H|24 aydan sonra iç hastalıkları uzmanı bulunan kurul da olur.',r:'E|AHU raporla yazar.',da:'y',m:'4.2.38 (3); reçete 4.1.1 (8)',br:'Endokrinli sağlık kurulu',et:'Sağlık kurulu'});
y('Denosumab',{i:'H|Sağlık kurulu; bifosfonat intoleransı, yanıtsızlığı veya böbrek yetmezliği yazmalı.',d:'H|Sağlık kurulu.',r:'E|Tüm uzman hekimler yazar.',da:'y',m:'4.2.17.A (6)',br:'Sağlık kurulu',et:'Sağlık kurulu'});
y('Ezetimib',{i:'H|Kardiyoloji, iç hastalıkları, nöroloji veya KDC.',d:HB,r:'E|'+TH,da:'y',m:'4.2.28.C',br:'Kardiyoloji, iç, nöroloji, KDC'});
y('Fenofibrat;Gemfibrozil',{i:'H|Kardiyoloji, KDC, endokrinoloji, iç hastalıkları veya nöroloji.',d:HB,r:'E|'+TH,da:'y',m:'4.2.28.B',br:'Kardiyoloji, KDC, endokrin, iç, nöroloji'});
y('Essitalopram;Sitalopram;Sertralin;Fluoksetin;Paroksetin',{i:'H|Psikiyatri.',d:'H|Psikiyatri.',r:'E|'+TH,da:'y',m:'4.2.2 (1)',br:'Psikiyatri (1 yıldan sonra)'});
y('Venlafaksin;Mirtazapin;Duloksetin/Depresyon',{i:'H|Psikiyatri, nöroloji veya geriatri.',d:'H|6 aydan sonra yalnız psikiyatri.',r:'E|'+TH,da:'y',m:'4.2.2 (1)',br:'Psikiyatri, nöroloji, geriatri'});
y('Duloksetin/Nöropati',{i:'H|Endokrinoloji veya üçüncü basamakta nöroloji.',d:HB,r:'E|'+TH,da:'y',su:'En fazla 2 yıl',ic:'G63.2',m:'4.2.35.A (3)',br:'Endokrin; üçüncü basamakta nöroloji'});
y('Bupropion',{i:'H|Psikiyatri.',d:'H|Psikiyatri.',r:'E|'+TH,da:'y',m:'4.2.2 (1)',br:'Psikiyatri'});
y('Ketiapin',{i:'H|Psikiyatri. Demansta nöroloji ve geriatri de.',d:HB,r:'E|'+TH,da:'y',m:'4.2.2 (2)(6)',br:'Psikiyatri; demansta nöroloji, geriatri'});
y('Lityum',{i:'E|Tedavi planını psikiyatri kurmalı.',d:'E|',r:'E|'+TH,da:'g',m:'4.2.2'});
y('Donepezil;Memantin',{i:'H|Nöroloji, geriatri veya psikiyatri.',d:HB,r:'E|'+TH,da:'y',su:'En fazla 2 yıl',ic:'F00–F03, G30',m:'EK-4/F 7',br:'Nöroloji, geriatri, psikiyatri'});
y('Pregabalin;Gabapentin',{i:'H|Nöropatik ağrı: ikinci/üçüncü basamakta 6 aylık sağlık kurulu. Epilepsi: nörolojili kurul, 1 yıl.',d:'H|Yine sağlık kurulu.',r:'H|Reçeteyi SUT’ta sayılan uzmanlar yazar.',da:'y',su:'Nöropatik ağrı 6 ay, epilepsi 1 yıl',ic:'G63.2, G40',m:'4.2.25 (3)(5), 4.2.35.A (1)(2)',br:'Sağlık kurulu',et:'Sağlık kurulu'});
y('Levetirasetam;Topiramat;Lamotrijin/Epilepsi',{i:'H|Nöroloji veya beyin cerrahisi.',d:HB,r:'E|'+TH,da:'y',su:'En fazla 2 yıl',ic:'G40',m:'4.2.25 (1)',br:'Nöroloji, beyin cerrahisi'});
y('Lamotrijin/Bipolar',{i:'H|Psikiyatri.',d:'H|Psikiyatri.',r:'E|'+TH,da:'y',su:'En fazla 2 yıl',ic:'F31',m:'4.2.2 (8)',br:'Psikiyatri'});
y('Valproat/Bipolar',{i:'H|Psikiyatri veya nöroloji.',d:HB,r:'E|'+TH,da:'y',su:'En fazla 2 yıl',ic:'F31',m:'4.2.2 (7)',br:'Psikiyatri, nöroloji'});
y('Pramipeksol;Ropinirol;Rasajilin;Amantadin;Bornaprin;Kabergolin/Parkinson',{i:'H|Nöroloji veya geriatri.',d:HB,r:'E|'+TH,su:'En fazla 2 yıl',ic:'G20',da:'y',m:'4.2.36',br:'Nöroloji, geriatri'});
y('Febuksostat',{i:'H|İç hastalıkları, nefroloji, romatoloji veya FTR; 1 yıl.',d:HB,r:'E|',su:'1 yıl',ic:'M10',da:'y',m:'4.2.52',br:'İç, nefroloji, romatoloji, FTR'});
y('Leflunomid',{i:'H|İç hastalıkları, romatoloji, çocuk veya FTR; 1 yıl.',d:HB,r:'E|Aile hekimi raporla yazar.',su:'1 yıl',ic:'M05, M06, L40.5',da:'y',m:'4.2.1.A',br:'İç, romatoloji, çocuk, FTR'});
y('Takrolimus merhem',{i:'H|Dermatoloji.',d:'H|Dermatoloji.',r:'E|',su:'1 yıl',da:'y',m:'4.2.58',br:'Dermatoloji'});
y('İvabradin',{i:'H|Kardiyoloji, 1 yıl.',d:'H|Kardiyoloji.',r:'E|AHU raporla yazar.',su:'1 yıl',da:'y',m:'4.2.15.C; reçete 4.1.1 (8)',br:'Kardiyoloji'});
y('Silostazol',{i:'H|KDC uzmanı bulunan sağlık kurulu, 1 yıl. KDC yoksa kardiyoloji ve genel cerrahi birlikte.',d:'H|Yine sağlık kurulu.',r:'E|AHU metinde sayılıyor.',su:'1 yıl',ic:'I70.2, I73',da:'y',m:'4.2.15.B',br:'KDC’li sağlık kurulu',et:'Sağlık kurulu'});
y('Solifenasin;Mirabegron',{i:'H|Üroloji, nöroloji, FTR, geriatri, KHD veya çocuk.',d:HB,r:'E|Tüm uzman hekimler yazar.',su:'En fazla 2 yıl',da:'y',m:'EK-4/F 45',br:'Üroloji, nöroloji, FTR, geriatri, KHD, çocuk'});
y('Potasyum sitrat',{i:'H|Nefroloji veya üroloji, 6 ay.',d:HB,r:'E|'+TH,su:'6 ay',da:'y',m:'EK-4/F 44',br:'Nefroloji, üroloji'});
y('Demir (parenteral)',{i:'H|Kardiyoloji, KHD, genel cerrahi, iç, çocuk veya anestezi; 6 ay.',d:HB,r:'H|Reçeteyi aynı branşlar yazar.',su:'6 ay',ic:'D50',da:'y',m:'4.2.41',br:'Kardiyoloji, KHD, genel cerrahi, iç, çocuk, anestezi'});
y('Latanoprost',{i:'H|Göz hastalıkları.',d:'H|Göz hastalıkları.',r:'E|'+TH,su:'En fazla 2 yıl',ic:'H40',da:'y',m:'4.2.11',br:'Göz hastalıkları'})}
YI.KY={i:'H|Kardiyoloji uzmanı bulunan sağlık kurulu, 1 yıl.',d:'H|Yine sağlık kurulu.',r:'E|'+TH,su:'1 yıl',ic:'I50',da:'y',m:'4.2.74 (1)',br:'Kardiyolojili sağlık kurulu',et:'Sağlık kurulu'};
YI.KBH={i:'H|Nefroloji uzmanı bulunan sağlık kurulu.',d:'H|Yine sağlık kurulu.',r:'E|'+TH,su:'Ayrı süre belirtilmemiş; en fazla 2 yıl',ic:'N18',da:'y',m:'4.2.74 (2)',br:'Nefrolojili sağlık kurulu',et:'Sağlık kurulu'};
{const ARB={i:'E|Kombinasyonda “monoterapi yetersiz” ifadesi raporda yazmalı.',d:'E|',r:'E|'+TH,da:'g',m:'EK-4/F 51'},SER={i:'E|',d:'E|',r:'E|'+TH,da:'g',m:'EK-4/D 4.5'};
ON.filter(o=>o[1]=='hipertansiyon').forEach(o=>YI[o[0]]=/sartan|rilmeniden|moksonidin/i.test(o[0])?ARB:SER)}
YI.Trazodon={i:'D|Uzatılmış salımlı form: psikiyatri. Düz form için SUT’ta açık branş hükmü yok.',d:'D|Aynı durum.',r:'E|'+TH,da:'g',m:'4.2.2 (1)'};
