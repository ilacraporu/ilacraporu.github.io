/* Böbrek işlevine göre doz. Sınırlar ilaçların KÜB’lerinden; CrCl ve eGFR birbirinin yerine kullanılmaz. ">50" yazımı kesin büyüktür. */
/* [ilaç, sonuç, 1 = doz değişir veya verilmez] */
const ust=(x,s)=>typeof s=='string'?x>+s.slice(1):x>=s;
const BD=(c,g,ya,kg,cr,cx)=>{const q=[],e=[],C=(ad,...x)=>{for(const[s,t,d]of x)if(ust(c,s))return q.push([ad,t,d])},G=(ad,...x)=>{for(const[s,t,d]of x)if(ust(g,s))return e.push([ad,t,d])};
 if(c!=null){const w=cx,ol=[ya>=80,kg<=60,cr>=1.5].filter(Boolean).length;
  q.push(['Apiksaban (AF)',...(w<15?['Verme',1]:w<30?['2x2,5 mg',1]:ol>1?['2x2,5 mg (yaş, kilo, kreatinin ölçütlerinden ikisi var)',1]:['2x5 mg',0])]);
  q.push(['Rivaroksaban (AF)',...(w<15?['Verme',1]:w<50?['15 mg 1x1',1]:['20 mg 1x1',0])]);
  q.push(['Edoksaban (AF)',...(w<15?['Verme',1]:w<=50||kg<=60?['30 mg 1x1'+(w>50?' (kilo ≤60 kg)':''),1]:['60 mg 1x1',0])]);
  q.push(['Dabigatran (AF)',...(w<30?['Kontrendike',1]:ya>=80?['2x110 mg (≥80 yaş)',1]:w<=50?['2x150 veya 2x110 mg; kanama riskine göre',1]:ya>=75?['2x150 mg; kanama riski yüksekse 2x110 mg',0]:['2x150 mg',0])]);
  C('Perindopril',[60,'5 mg ile başla',0],[30,'2,5 mg/gün',1],[15,'Gün aşırı 2,5 mg',1],[0,'Yalnız diyaliz günü 2,5 mg',1]);
  C('Ramipril',['>50','2,5 mg ile başla',0],[20,'1,25 mg ile başla, en çok 5 mg',1],[0,'Nefroloji görüşü',1]);
  C('Olmesartan',['>60','Doz ayarı yok',0],[20,'En çok 20 mg/gün',1],[0,'Önerilmez',1]);
  C('Rosuvastatin',[60,'Doz ayarı yok',0],[30,'5 mg ile başla; 40 mg kontrendike',1],[0,'Kontrendike',1]);
  C('Eplerenon (KY)',[60,'25 mg ile başla',0],[30,'Gün aşırı 25 mg ile başla',1],[0,'Kontrendike',1]);
  C('Alendronat',[35,'Doz ayarı yok',0],[0,'Önerilmez',1]);C('İbandronat',[30,'Doz ayarı yok',0],[0,'Önerilmez',1]);
  C('Pregabalin',[60,'150 mg/gün ile başla, en çok 600',0],[30,'75 mg/gün ile başla, en çok 300',1],[15,'25–50 mg/gün ile başla, en çok 150',1],[0,'25 mg/gün ile başla, en çok 75',1]);
  C('Gabapentin',[80,'900–3600 mg/gün',0],[50,'600–1800 mg/gün',1],[30,'300–900 mg/gün',1],[15,'Gün aşırı 300 – günde 600 mg',1],[0,'Klirensle orantılı azalt',1]);
  C('Duloksetin',[30,'Doz ayarı yok',0],[0,'Kontrendike',1]);
  C('Memantin',[50,'20 mg/gün',0],[30,'10 mg/gün; 7 gün iyi giderse 20’ye çıkılabilir',1],[5,'10 mg/gün',1],[0,'Nöroloji görüşü',1]);
  C('Pramipeksol (Parkinson)',['>50','3x0,125 mg ile başla',0],[20,'2x0,125 mg ile başla, en çok 2,25 mg/gün',1],[0,'1x0,125 mg ile başla, en çok 1,5 mg/gün',1]);
  C('Kolşisin (profilaksi)',['>50','Doz ayarı yok',0],[10,'Günde 1 tablet',1],[0,'Kontrendike',1]);
  C('Solifenasin',['>30','5 mg, gerekirse 10 mg',0],[0,'En çok 5 mg',1]);
  C('Enoksaparin (tedavi)',['>30','Doz ayarı yok',0],[15,'1 mg/kg günde 1 kez',1],[0,'Önerilmez',1]);
  C('Siprofloksasin (oral)',['>60','Doz ayarı yok',0],[30,'12 saatte bir 250–500 mg',1],[0,'24 saatte bir 250–500 mg',1]);
  C('Famotidin',[30,'Doz ayarı yok',0],[0,'Dozu yarıya in',1]);C('Akarboz',[25,'Doz ayarı yok',0],[0,'Kontrendike',1])}
 if(g!=null){
  G('Metformin',[60,'Doz ayarı yok',0],[45,'En çok 2000 mg/gün',1],[30,'Yeni başlama; kullanıyorsa en çok 1000 mg/gün',1],[0,'Kontrendike',1]);
  G('Empagliflozin',[60,'10 mg, gerekirse 25 mg',0],[45,'10 mg',1],[20,'10 mg; şekeri az düşürür, kalp ve böbrek için verilir',1],[0,'Yeni başlama',1]);
  G('Dapagliflozin',[45,'10 mg',0],[25,'10 mg; şekeri az düşürür, kalp ve böbrek için verilir',1],[0,'Yeni başlama',1]);
  G('Sitagliptin',[45,'100 mg',0],[30,'50 mg',1],[0,'25 mg',1]);G('Linagliptin',[0,'5 mg, her evrede aynı',0]);
  G('Gliklazid, glimepirid',[30,'Doz ayarı yok; hipoglisemiyi izle',0],[0,'Kontrendike',1]);
  G('Fenofibrat',[60,'Doz ayarı yok',0],[30,'Önerilmez',1],[0,'Kontrendike',1])}
 return[q,e]};
