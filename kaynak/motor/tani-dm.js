/* Tip 2 diyabet: TÜRKDİAB 2026 basamakları */
H.dm=p=>{
 const k='diyabet',kd='dpp4-sglt2',kay='TÜRKDİAB 2026, ADA/EASD 2022, ADA 2026; doz: KÜB',a=p.a1,g=p.gf,kr=B('hkr'),yz=kr||p.ya>=80,m=S.v.t_met||'0',su=+(S.v.t_su||0),d4=B('t_d4'),sg=B('t_sgi'),gl=B('t_gl'),pi=B('t_pi'),ins=S.v.t_in||'0',hg=B('hhg'),baska=p.ky||p.kb,
  uz=p.kv||p.sure>=10||g<60,oh=yz?8:p.ya>=65||uz?7.5:7,h=+(S.v.t_h||0)||oh,hn=S.v.t_h&&S.v.t_h!='0'?'senin seçimin':yz?(kr?'kırılgan':'≥80 yaş†'):p.ya>=65?'≥65 yaş':uz?(p.kv?'damar hastalığı':g<60?'böbrek hastalığı':'≥10 yıl diyabet'):'standart',
  E=eks(p,{a1:'HbA1c',...BOB}),org=p.kv||p.ky||p.kb||g<60||p.ac>=30,sgOk=!(g<20),n=(m=='1'||m=='2'?1:0)+(su?1:0)+d4+sg+gl+pi,mx=m=='2'||m=='x'||su==2;
 const cip=[a!=null?`HbA1c %${tr(a)}`:'HbA1c girilmedi',`Hedef <%${tr(h)} (${hn})`,...(p.bmi?[`BKİ ${tr(Math.round(p.bmi*10)/10)}`]:[])],alt=kr?90:80,ust=kr?150:130;
 const X={met:null,su:null,sg:null,d4:null,gl:null,pi:null,ins:null},uyr=[];
 const M5=t=>YT(I('Metformin 500 mg','2x1, tok; 1–2 haftada 1000 mg 2x1','met'),t),M1=t=>YT(I('Metformin 1000 mg','2x1, tok','met'),t),MY=t=>YT(I('Metformin 500 mg','2x1, tok (en fazla 1000 mg/gün)','met'),t),
  G=(d,t)=>YT(I(`Gliklazid MR ${d} mg`,'1x1, kahvaltıda'+(t=='Yeni'?'; ayda bir 30 mg artır, en fazla 120':''),'glik'),t),EM=t=>YT(I('Empagliflozin 10 mg','1x1, sabah','empa'),t),LI=t=>YT(I('Linagliptin 5 mg','1x1','lina'),t);
 if(m=='1'||m=='2')X.met=g<30?YT(I('Metformin','eGFR <30: kontrendike',' '),'Kes'):g<45?MY(m=='2'?'Azalt':'Aynı'):YT(I('Metformin','Kullandığı dozda','met'),'Aynı');
 if(su)X.su=g<30?YT(I('Sülfonilüre','eGFR <30: hipoglisemi',' '),'Kes'):YT(I('Gliklazid/SU','Kullandığı dozda','glik'),'Aynı');
 if(sg)X.sg=YT(I('SGLT2 inhibitörü',g<20?'eGFR <20: devamı nefrolojiye sor':'Kullandığı dozda','empa'),'Aynı');if(d4)X.d4=gl?YT(I('DPP-4 inhibitörü','GLP-1 ile ek yarar yok, SUT ödemez',' '),'Kes'):YT(I('DPP-4 inhibitörü',g<45?'Linagliptin dışındakinde böbrek doz ayarı yap':'Kullandığı dozda','lina'),'Aynı');
 if(gl)X.gl=YT(I('GLP-1 analoğu','Kullandığı dozda',' '),'Aynı');if(pi)X.pi=p.ky?YT(I('Pioglitazon','Kalp yetersizliğinde kontrendike',' '),'Kes'):YT(I('Pioglitazon','Kullandığı dozda','pio'),'Aynı');
 const insY=(u,t)=>YT(I(ins=='b'||t=='Yeni'?'NPH / bazal insülin':'İnsülin',u,'nph'),t);if(ins!='0')X.ins=insY(p.iu?`Günde ${p.iu} Ü`:'Kullandığı dozda','Aynı');
 const rs=`Tip 2 DM. Açlık glukozu: ${p.aks??'…'} mg/dL, HbA1c: %${a!=null?tr(a):'…'} (tarih: …), kilo: ${p.kg??'…'} kg.`,sv=()=>rp('s',mx?`Endokrin veya iç hastalıkları raporu; reçeteyi AHU yazar. Sevk notu: metformin ${m=='x'?'kullanılamıyor':'maksimum dozda'}${su?', SU altında':''}, HbA1c %${a!=null?tr(a):'…'}.`:'SUT metformin ve/veya SU’nun maksimum tolere dozda yetersizliğini arar; bunu belgele. Rapor endokrin veya iç hastalıklarında.');
 const bit=(v,l,o={})=>{const il=Object.values(X).filter(Boolean),ye=il.filter(x=>x.t=='Yeni'),sv1=ye.some(x=>/^(Emp|Lin)/.test(x.ad)),ni=ye.some(x=>/NPH/.test(x.ad));let v2=v,l2=l,il2=il;
  if(!(g<45)){const mt=m=='2'&&X.met?.t=='Aynı',kur=(ad,doz,mk)=>YT({ad,doz,m:mk,not:'',n:2},'Değiştir');let y;
   if(X.d4?.t=='Yeni'&&X.sg?.t=='Aynı'&&(mt||su||m=='1')){y=kur('Empagliflozin + linagliptin 10/5 mg','1x1, sabah. Eski SGLT2i: bırak','Glyxambi');il2=[...il.filter(x=>x!=X.d4&&x!=X.sg),y]}
   else if(mt&&X.sg?.t=='Yeni'){y=kur('Empagliflozin + metformin 5/1000 mg','2x1, yemekle. Eski metformin: bırak','Synjardy, Empafel Met, Empance Met');il2=[y,...il.filter(x=>x!=X.met&&x!=X.sg)]}
   else if(mt&&X.d4?.t=='Yeni'){y=kur('Sitagliptin + metformin 50/1000 mg','2x1, yemekle. Eski metformin: bırak','Janumet, Arliptin Met, Jasita Met');il2=[y,...il.filter(x=>x!=X.met&&x!=X.d4)];v2=v.replace('Linagliptin','Sitagliptin').replace('linagliptin','sitagliptin')}
   if(y){v2+=', tek tablette';l2=[...l,`Rapor çıkana kadar ${/linag/.test(y.ad)?'mevcut ilaçlar':'metformin'} sürsün.`]}}
  return{c:sv1?'s':'c',v:v2,il:il2,l:[...uyr,...l2],d:[...(ye.some(x=>/^Emp/.test(x.ad))?['Genital mikozu anlat; ishal, kusma, ameliyat, uzun açlıkta ara ver. Tip 1 DM’de verme†.']:[]),...(ye.some(x=>/^Glik/.test(x.ad))||ni?['Hipoglisemi eğitimi ver; araç kullananda ayrıca konuş.']:[]),...(ye.some(x=>/^Met/.test(x.ad))?['GİS yakınmasında XR form. Metforminde B12’ye periyodik bak.']:[]),...(ni&&!gl&&!B('hkb')&&!(a>=10)&&!(p.aks>=300)?['ADA 2026: ağır hiperglisemi yoksa insülinden önce GLP-1 tercih edilir; ödeme kısıtı nedeniyle endokrine sor.']:[]),...(p.bmi>=35&&!gl?['BKİ ≥35: GLP-1 analoğu kılavuzda öncelikli. SUT eksenatidi yalnız endokrin raporuyla, met/SU veya bazal insülin yetersizse öder.']:[]),ins!='0'||ni?'Strip: insülinle ayda en fazla 150, rapor AHU yetkisinde.':'Strip: oral ilaçla 3 ayda en fazla 100, rapor AHU yetkisinde.','Yıllık: ACR, eGFR, göz dibi, ayak, lipid, EKG, diş; influenza ve pnömokok aşısı†.'],ra:sv1?sv():rp('c',rs),k:sv1?kd:k,kay,e:E,cip,kw:12,...o}};
 if(p.gebe)return{c:'s',v:'Aynı hafta endokrin ve KHD’ye sevk et',l:['Gebelikte tercih insülin. SGLT2i, DPP-4i, GLP-1 ve SU verme; geçişi aynı gün görüş.'],k,kay};
 if(p.emz)return{c:'s',v:'Emzirmede ilaç seçimi endokrinle',l:['İnsülin emzirmede kullanılabilir. KÜB’ler SU, SGLT2i, DPP-4i ve GLP-1’i emzirmede önermiyor; metformin için yarar–risk kararı istiyor.'],k,kay};
 if(p.plan){X.met=g<45?X.met:m=='2'?M1('Aynı'):M5('Yeni');for(const [q,ad] of [['su','Sülfonilüre'],['sg','SGLT2 inhibitörü'],['d4','DPP-4 inhibitörü'],['gl','GLP-1 analoğu'],['pi','Pioglitazon']])if(X[q])X[q]=YT(I(ad,'Gebelikten önce bırak; gerekirse insülin',' '),'Kes');return bit('Gebelik öncesi endokrine sevk et',['HbA1c <%6,5 olana kadar gebelik ertelensin†.','Statin ve ACEİ/ARB’yi de gözden geçir. Folik asit, göz dibi.'],{c:'s',kw:4})}
 if(d4&&gl)uyr.push('DPP-4i ile GLP-1 birlikte kullanılmaz.');if(pi&&p.ky)uyr.push('Pioglitazonu kes: kalp yetersizliği.');if(g<30&&(m=='1'||m=='2'||su))uyr.push(`eGFR ${yu(g)}: metformin ve SU’yu kes.`);else if(g<45&&m=='2')uyr.push(`eGFR ${yu(g)}: metformini yarıya in.`);
 /* hipoglisemi */
 if(hg){if(su&&X.su.t!='Kes')X.su=su==2?G(60,'Azalt'):YT(I('Sülfonilüre','Hipoglisemi',' '),'Kes');
  if(ins=='b')X.ins=insY(p.iu?`${p.iu} → ${Math.max(2,Math.round(Math.min(p.iu*.85,p.iu-(p.iu>8?4:2))))} Ü`:'Dozu 4 Ü veya %10–20 azalt†','Azalt');else if(ins!='0')X.ins=insY('Hipoglisemi saatindeki dozu %10–20 azalt†','Azalt');
  return su||ins!='0'?bit('Önce hipoglisemiyi düzelt',['Atlanan öğün, alkol, egzersiz, böbrek fonksiyonu ve enjeksiyon yerini (lipohipertrofi) sor.','Bilinç kaybı veya yardım gerektiren atak olduysa endokrine sevk et.',...(a>=h?[`HbA1c %${tr(a)}: yerine hipoglisemi yapmayan ilaç koy (${sgOk&&!sg?'SGLT2i':'DPP-4i'}); rapor için sevk.`]:[])],{c:'d',kw:2}):bit('Hipoglisemi bu ilaçlarla beklenmez',['Ölçümü doğrula; alkol, adrenal yetmezlik, böbrek/karaciğer yetmezliği ve gizli SU kullanımını araştır.'],{c:'d',kw:2})}
 const yeniIns=()=>{const x=yz||g<60?.1:.2;X.ins=insY(p.kg?`Gece ${Math.max(4,Math.round(p.kg*x))} Ü sc`:`Gece ${tr(x)} Ü/kg sc`,'Yeni');if(X.su&&X.su.t!='Kes')X.su=YT(I('Sülfonilüre','İnsülin başlanınca bırak: hipoglisemi',' '),'Kes')};
 const TIT=['3 günde bir ayarla: açlık 131–159 ise +2, 160–199 ise +4, ≥200 ise +6 Ü.','Açlık <80 ise 2–4 Ü azalt; <70 ise o gün azalt.'];
 /* insülin kullanıyor */
 if(ins=='b'&&X.su&&X.su.t!='Kes')uyr.push('Bazal insülin + SU hipoglisemi riskini artırır: SU’yu bırakmayı değerlendir.');
 if(ins=='b'){const kg=p.iu&&p.kg?p.iu/p.kg:0,over=kg>.5;
  if(p.aks!=null&&p.aks<alt){const y=p.iu&&Math.max(2,p.iu-(p.aks<70?Math.max(4,Math.round(p.iu*.1)):2));X.ins=insY(y?`${p.iu} → ${y} Ü`:'2–4 Ü azalt','Azalt');return bit('Bazal insülini azalt',[`Açlık ${p.aks}; hedef ${alt}–${ust}.`],{kw:1})}
  if(p.aks>ust&&!over&&!(a<h-.5)){let dd=p.aks>=200?6:p.aks>=160?4:2;if(yz||g<45)dd=2;X.ins=insY(p.iu?`${p.iu} → ${p.iu+dd} Ü`:`${dd} Ü artır`,'Artır');return bit(`Bazal insülini ${dd} Ü artır`,[`Açlık ${p.aks}; hedef ${alt}–${ust}.`,yz||g<45?'3 günde bir 2 Ü’yü geçme (kırılgan, ≥80 yaş veya eGFR <45)†.':TIT[0],'Önce teknik, saat ve gece hipoglisemisini sor (gece 03:00 ölçümü).'],{kw:2,e:eks(p,{iu:'insülin dozu',kg:'kilo'})})}
  if(a==null)return bit(p.aks==null?'Açlık ortalamasını ve HbA1c’yi gir':'Açlık hedefte: HbA1c gir',['Son 3 günün açlık ortalaması yeterli.'],{c:'n',e:[]});
  if(a<h)return bit('Hedefte: aynı tedavi',[],{kw:12});
  if(p.aks==null)return bit('Açlık ortalamasını gir',['HbA1c yüksek; bazal doz mu yetersiz, öğün sonrası mı yüksek, açlık değeri ayırır.'],{c:'n',e:[]});
  const ne=[over?`Bazal ${tr(Math.round(kg*100)/100)} Ü/kg: >0,5’te bazalı artırma, aşırı bazalizasyon.`:`Açlık ${p.aks} hedefte, HbA1c yüksek: sorun öğün sonrası.`];
  if(!sg&&sgOk&&!baska){X.sg=EM('Yeni');return bit('Bazalı artırma, SGLT2i ekle',[...ne,'Eklerken insülini kısma kararını açlığa göre ver; ketoasidoz belirtilerini anlat.'])}
  if(!d4&&!gl){X.d4=LI('Yeni');return bit('Bazalı artırma, linagliptin ekle',ne)}
  const T=p.iu?Math.round(p.iu):0;return bit('Öğün insülini gerekiyor: endokrine sevk',[...ne,`Beklerken insan karışım insüline (Humulin-M 70/30) geçilebilir: ${T?`toplam ${T} Ü; sabah ${Math.round(T*.65)}, akşam ${T-Math.round(T*.65)} Ü`:'toplamın %60–70’i sabah, kalanı akşam'}, yemekten 30 dk önce†.`,'Karışım veya bolus başlanınca SU’yu kes. İnsan insülini raporu AHU yetkisinde.'],{c:'s',kw:2})}
 if(ins!='0'){if(X.su&&X.su.t!='Kes')X.su=YT(I('Sülfonilüre','Öğün insülini varken kes',' '),'Kes');if(a==null)return bit('HbA1c gir',[],{c:'n',e:[]});
  return a<h?bit('Hedefte: aynı tedavi',[]):bit('Çoklu doz insülin: endokrine sevk',['Ölçüm profili iste: 3 gün, öğün öncesi ve 2. saat.',...(!sg&&sgOk&&!baska?['Sevkte SGLT2i’yi sor.']:[])],{c:'s',kw:4})}
 if(a>=10||B('hkb')||p.aks>=300){yeniIns();if(m=='0'&&!(g<45))X.met=M5('Yeni');return bit('Bazal insülin başla',[a>=10?`HbA1c %${tr(a)}.`:B('hkb')?'Kilo kaybı, poliüri: katabolik tablo.':`Açlık ${p.aks}.`,'Keton negatif. Hasta zayıf veya gençse tip 1 düşün; belirti gelişirse aynı gün acile.',...TIT],{kw:2,e:eks(p,{kg:'kilo',...BOB})})}
 if(a==null)return m=='0'&&!n&&!(g<45)?(X.met=M5('Yeni'),bit('Metformin başla',['3 ay sonra HbA1c.'])):bit('HbA1c gir',['Son 3 aydaki değer.'],{c:'n',e:[]});
 if(a<h){
  if(!n&&a<6.5)return bit('Bu değerle ilaç gerekmez',['HbA1c <%6,5: tanıyı AKŞ/OGTT ile doğrula. Prediyabette yaşam tarzı.'],{c:'n',ra:null});
  if(su&&X.su.t!='Kes'&&(yz||a<6.5)){X.su=su==2?G(60,'Azalt'):YT(I('Sülfonilüre','Hedefin altında, hipoglisemi riski',' '),'Kes');return bit('Hedefte: SU’yu azalt',[yz?'Kırılgan veya ≥80 yaşta sıkı kontrol zarar verir.':'Metformin tek başına yetebilir; 3 ay sonra HbA1c.'])}
  if(!n&&!(g<45)){X.met=M5('Yeni');return bit('Metformin başla',['HbA1c hedefte ama diyabet tanısında metformin ilk seçenek.','3 ay sonra HbA1c.'])}
  if(org&&!sg&&sgOk&&!baska){X.sg=EM('Yeni');return bit('Şeker hedefte; organ koruması için SGLT2i',['Kılavuz: ASKVH/KBH’de HbA1c’den bağımsız.'],{ra:rp('s','SUT yetersiz glisemik kontrol arar; hedefte hastada DM fıkrasından ödenmeyebilir. ACR ≥200 veya EF ≤%40 varsa KBH/KY yolunu kullan.')})}
  return bit(X.met?.t=='Azalt'||X.met?.t=='Kes'?'Hedefte: böbreğe göre doz ayarla':'Hedefte: aynı tedavi',['HbA1c 6 ayda bir†.'],{kw:26})}
 /* hedefin üstünde, insülin yok */
 const ytr=[`HbA1c hedefin ${tr(Math.round((a-h)*10)/10)} puan üzerinde.`],ne='3 ay sonra HbA1c.',big=a>=h+1.5;
 const sonra=()=>{
  if(a>=9&&n>=2){yeniIns();return['Bazal insülin ekle',[`${n} ilaca rağmen HbA1c ≥%9.`,...TIT,...(org&&!sg&&sgOk&&!baska?['SGLT2i için ayrıca sevk et.']:[])],{kw:2,e:eks(p,{kg:'kilo',...BOB})}]}
  if(g<30){if(!d4&&!gl){X.d4=LI('Yeni');return['Linagliptin, nefrolojiye sevk',['Böbrek doz ayarı yok.',...(g>=20&&!sg?['Böbrek/kalp koruması için empagliflozin 10 mg’ı sevkte iste.']:[])],{c:'s'}]}yeniIns();return['Düşük doz bazal insülin, nefrolojiye sevk',TIT,{c:'s',kw:2}]}
  if(baska&&(p.ky||org)&&!sg&&sgOk&&!(g<45)&&a<h+1.5)return['Şekere ek ilaç yok, SGLT2i’yi bekle',[`${p.ky?'KY':'KBH'} bölümündeki SGLT2i şekeri de düşürür; 3 ay sonra karar ver.`,...(su?['SU kullanıyor: SGLT2i başlayınca hipoglisemiyi izle.']:[])]];
  if(org&&!sg&&sgOk&&!baska){X.sg=EM('Yeni');return['SGLT2i ekle',['ASKVH/KBH/albüminüri: ilk seçenek SGLT2i.',...(g<45?['Bu eGFR’de şekeri az düşürür; gerekirse linagliptin eklenir.']:[]),...(!su&&!yz?['Rapor beklerken gliklazid MR 30 mg eklenebilir.']:[])]]}
  if(yz&&!d4&&!gl){X.d4=LI('Yeni');return['Linagliptin ekle',['Kırılgan veya ≥80 yaş: SU hipoglisemi yapar.']]}
  if(p.bmi>=30&&!sg&&sgOk&&!baska){X.sg=EM('Yeni');return['SGLT2i ekle',['Obezite: kilo aldırmayan ilaç öncelikli.',...(su?[]:['Hasta bugün ilaç istiyorsa gliklazid MR 30 mg raporu AHU yetkisinde.'])]]}
  if(!su&&!yz){X.su=G(30,'Yeni');return['Gliklazid MR ekle',['Raporu AHU yetkisinde olduğu için bugün başlanır.',`Hipoglisemi kaygısı varsa ${sg?(d4||gl?'endokrin görüşü al':'DPP-4i için sevk et'):'SGLT2i için sevk et'}.`]]}
  if(su==1&&!yz&&a<h+1){X.su=YT(I('Gliklazid MR','Dozu 30 mg artır; en fazla 120 mg','glik'),'Artır');return['Gliklazidi artır',['Ayda bir 30 mg basamak.']]}
  if(!sg&&sgOk&&!baska){X.sg=EM('Yeni');return['SGLT2i ekle',['Hipoglisemi olursa önce SU’yu azalt.']]}
  if(!d4&&!gl){X.d4=LI('Yeni');return['Linagliptin ekle',sg?['SUT, SGLT2i + DPP-4i’yi biriyle yetersizlikte öder; raporda yazsın.']:[]]}
  if(su==1&&!yz){X.su=YT(I('Gliklazid MR','En fazla 120 mg’a çık','glik'),'Artır');return['Gliklazidi tam doza çıkar',[]]}
  yeniIns();return['Bazal insülin ekle',TIT,{kw:2,e:eks(p,{kg:'kilo',...BOB})}]};
 if(m=='0'&&!(g<45)){X.met=M5('Yeni');if(big&&!yz&&!su){X.su=G(30,'Yeni');return bit('Metformin + gliklazid MR başla',[...ytr,'Hedefin ≥1,5 üzerinde: ikili başla (TÜRKDİAB).',...(org&&!baska?['ASKVH/KBH: metformin/SU yetersiz kalır kalmaz SGLT2i’ye geç.']:[]),ne])}return bit(n?'Metformin ekle':'Metformin başla',[...ytr,...(org&&!baska&&!sg?['ASKVH/KBH: kılavuz SGLT2i’yi baştan ister; SUT önce metformin/SU yetersizliği arar. 3 ayda sevk et.']:[]),ne])}
 if(m=='1'&&!(g<45)){X.met=M1('Artır');if(!big)return bit('Metformini tam doza çıkar',[...ytr,'Dayanamazsa en yüksek dayandığı dozu nota yaz; SUT için gerekir.',ne]);const[v,l,o]=sonra();return bit('Metformini tam doza çıkar + '+v.toLowerCase().replace('sglt2i','SGLT2i').replace('mr','MR'),[...ytr,...l,ne],o)}
 const[v,l,o]=sonra();return bit(v,[...ytr,...(m=='0'&&g<45?[`eGFR ${yu(g)}: metformine yeni başlama.`]:[]),...l,...(o?.kw?[]:[ne])],o)};

