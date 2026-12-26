/* Seçim ekranı: günlük doz veya endikasyon belli değilse sorulur. s soru, e etiket, x doz eşiği, o: [etiket, kart, yetki, ilaca özel yetki, bu tanıda geçerli dozlar] */
const SECIM={
Atorvastatin:{s:'Günlük doz kaç mg?',e:'Doza göre',x:40,o:[['10–20 mg','statin','c'],['40–80 mg','yuksek-statin','d']]},
Rosuvastatin:{s:'Günlük doz kaç mg?',e:'Doza göre',x:20,o:[['5–10 mg','statin','c'],['20–40 mg','yuksek-statin','d']]},
Pravastatin:{s:'Günlük doz kaç mg?',e:'Doza göre',x:40,o:[['10–20 mg','statin','c'],['40 mg ve üstü','yuksek-statin','d']]},
Doksazosin:{s:'Hangi tanı için?',e:'Tanıya göre',o:[['Hipertansiyon','hipertansiyon','c'],['BPH','katilimli','s','Doksazosin/BPH']]},
Kabergolin:{s:'Hangi tanı için?',e:'Tanıya göre',o:[['Hiperprolaktinemi','prolaktin','c'],['Parkinson','demans-norolojik','s','Kabergolin/Parkinson']]},
Valproat:{s:'Hangi tanı için?',e:'Tanıya göre',o:[['Epilepsi','klasik-noroloji','c'],['Bipolar bozukluk','antidepresan','s','Valproat/Bipolar']]},
Lamotrijin:{s:'Hangi tanı için?',e:'Uzman',o:[['Epilepsi','demans-norolojik','s','Lamotrijin/Epilepsi'],['Bipolar bozukluk','antidepresan','s','Lamotrijin/Bipolar']]},
Duloksetin:{s:'Hangi tanı için?',e:'Uzman',o:[['Depresyon, anksiyete','antidepresan','s','Duloksetin/Depresyon'],['Diyabetik nöropatik ağrı','demans-norolojik','s','Duloksetin/Nöropati']]}};
for(const e of ['Dapagliflozin','Empagliflozin'])SECIM[e]={s:'Hangi tanı için?',e:'Tanıya göre',o:[['Tip 2 diyabet','dpp4-sglt2','s'],['Kalp yetmezliği (EF ≤%40)','sglt2-ky-kbh','s','KY',[10]],['Kronik böbrek hastalığı','sglt2-ky-kbh','s','KBH',[10]]]};
for(const e of ['Budesonid + formoterol','Beklometazon + formoterol','Flutikazon + salmeterol','Flutikazon furoat + vilanterol'])SECIM[e]={s:'Hangi tanı için?',e:'Uzman',o:[['Astım','astim','s'],['KOAH','koah','s']]};
