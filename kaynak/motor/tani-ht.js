/* Hipertansiyon: Türk Hipertansiyon Uzlaşısı 2025 basamakları */

H.ht=p=>{
 const k='hipertansiyon',kay='Türk Hipertansiyon Uzlaşısı 2025; doz: KÜB',kr=B('hkr'),ko=S.v.hko||'y',ev=S.v.t_ol=='e',ras=+(S.v.t_ras||0),kkb=S.v.t_kkb||'0',diu=S.v.t_diu||'0',bb=B('t_bb'),mra=B('t_mra'),od=B('t_od'),or=B('t_or');
 const n=(ras?1:0)+(kkb!='0')+(diu!='0')+(bb?1:0)+(mra?1:0),S0=p.sk,D0=p.dk,s=ev&&S0>=135?S0+5:S0,d=ev&&D0>=85?D0+5:D0,g=p.b,pc=p.pc,ya80=p.ya>=80;
 const arb=ras>2||ko=='o'||(!ras&&pc<60),rap=rp('c',MUAF),h=kr?'140–150':ya80?'130–140':'120–130/70–80';
 if(p.emz){if(n)return{c:'d',v:'Emzirmede ilaçları gözden geçir',l:['Uzlaşı 2025: nifedipin veya enalapril tercih edilir; metildopa tavsiye edilmiyor.','ARB, tiyazid ve spironolakton için KÜB emzirme bölümüne bak; değişikliği KHD veya dahiliyeyle yap.'],k,kay};
  if(S0!=null&&D0!=null&&s<140&&d<90)return{c:'n',v:'İlaç gerekmez',l:['Eşik 140/90.'],k,kay};
  return{c:'c',v:'Emzirmede nifedipin uzun salımlı',il:[YT(I('Nifedipin uzun salımlı 30 mg','1x1; tableti bölme','nife'),'Yeni')],l:['Uzlaşı 2025: emzirmede nifedipin veya enalapril; metildopa tavsiye edilmiyor.','Doz † genel klinik bilgi; KÜB emzirme bölümünü oku.'],ra:rap,k,kay,kw:2}}
 if(p.gebe||p.plan){
  const kes=[...(ras?[YT(I('ACEİ/ARB','Gebelikte kontrendike',' '),'Kes')]:[]),...(mra?[YT(I('Spironolakton','Gebelikte verilmez',' '),'Kes')]:[])];
  if(p.gebe&&!n&&s<140&&d<90)return{c:'n',v:'İlaç gerekmez',l:['Gebelikte ilaç eşiği 140/90.'],k,kay};
  return{c:'c',v:p.gebe?'Gebelikte metildopa':'Gebelik planında metildopa',il:[...kes,YT(I('Metildopa 250 mg','Günde 2–3 kez 1 tablet','mdop'),'Yeni')],l:['Hedef sistolik <140, diyastolik 80–90.','İlk 48 saatten sonra, en az 2 gün arayla artır; en fazla 3 g/gün.',p.gebe?'KHD ile birlikte izle; idrar proteini, ALT, trombosit.':'Gebe kalınca KHD izlemine al.'],d:['Karaciğer hastalığında verme. Seçenek: nifedipin uzun salımlı 30 mg (Adalat Crono) 1x1†.'],ra:rap,k,kay,kw:2}}
 const e=eks(p,{sk:'sistolik',dk:'diyastolik',...BOB,K:'potasyum'}),yk=p.K>5,dk2=p.K<3.5,anj=ko=='a',cz=p.sk!=null&&p.dk!=null;
 const cip=[cz?`${S0}/${D0}${ev?' (ev)':''}`:'KB girilmedi',`Hedef ${h}`,...(p.sy!=null?[`${p.sa} %${tr(Math.round(p.sy*10)/10)}`]:[])];
 /* ilaç satırları */
 const R1=(t)=>anj||yk?null:YT(ko=='o'||pc<60?I('Valsartan 80 mg','1x1','vals',ko=='o'?'':`${p.pt} ${yu(pc)}: perindoprilde doz sınırı var (<60), valsartanda ayar yok.`):I(`Perindopril ${p.ya>=65||or||kr?'2,5':'5'} mg`,'1x1, sabah, yemekten önce','peri'),t),
  R2=()=>ras>2||ko=='o'||pc<60?I('Valsartan 160 mg','1x1; gerekirse 320 mg','vals'):I('Perindopril 10 mg','1x1, sabah, yemekten önce','peri'),
  rasSu=()=>ras<=2&&ko=='o'?YT(I(ras==1?'Valsartan 80 mg':'Valsartan 160 mg','1x1, ACEİ yerine','vals'),'Değiştir'):YT(I(ras<=2?'ACEİ':'ARB','Kullandığı dozda',ras<=2?'ör. '+MK.peri:'ör. '+MK.vals),'Aynı'),
  A5=t=>YT(I('Amlodipin 5 mg','1x1','amlo'),t),A10=()=>YT(I('Amlodipin 10 mg','1x1','amlo'),'Artır'),kSu=()=>kkb=='n'?YT(I('Diltiazem/verapamil','Kullandığı dozda',' ',bb?'Beta blokerle AV blok riski: birini bıraktır.':''),'Aynı'):A5s(),A5s=()=>YT(I(`Amlodipin ${kkb} mg`,'1x1','amlo'),'Aynı'),
  dSu=()=>YT(I(diu=='l'?'Furosemid':'Tiyazid/indapamid','Kullandığı dozda',' '),'Aynı'),IN=t=>YT(I('İndapamid SR 1,5 mg','1x1, sabah','inda',B('hgu')?'Gutta göreceli kontrendike; ürik asidi izle.':''),t),
  ek=[...(bb?[YT(I('Beta bloker','Kullandığı dozda',' '),'Aynı')]:[]),...(mra?[YT(I('Spironolakton','Kullandığı dozda',' '),'Aynı')]:[])],inOk=!(g<30)&&!dk2;
 /* tek tablet: RAS + amlodipin (+ tiyazid) satırlarını sabit kombinasyona çevirir */
 const tekT=(il,zor)=>{const r=il.find(x=>/^(Perindopril|Valsartan|ACEİ|ARB)/.test(x.ad)&&x.t!='Kes'),a=il.find(x=>/^Amlodipin (5|10) mg/.test(x.ad)&&x.t!='Kes'),d=il.find(x=>/^(İndapamid|Tiyazid)/.test(x.ad)&&x.t!='Kes'),u=[r,a,d].filter(Boolean);
  if(!r||!a||kr||or||p.kyd||pc<30||g<30||u.some(x=>x.t=='Azalt')||!zor&&u.every(x=>x.t=='Aynı'))return;
  const A=/10/.test(a.ad)?10:5,tam=r.t=='Aynı'?ras==2||ras==4:/ (10|160) mg/.test(r.ad),arb=r.t=='Yeni'||/^(Val|ARB)/.test(r.ad)||pc<60;let ad,m;
  if(!arb){ad=d?`Perindopril + indapamid + amlodipin ${tam?'10/2,5':'5/1,25'}/${A} mg`:`Perindopril + amlodipin ${tam?10:5}/${A} mg`;m=d?'Triplixam':'Coveram'}
  else{if(A==10&&!tam&&yk)return;const vs=A==10&&!tam||tam&&pc<60;
   ad=vs?`Amlodipin + valsartan${d?' + HCT':''} ${A}/160${d?'/12,5':''} mg`:`Olmesartan + amlodipin${d?' + HCT':''} ${tam?40:20}/${A}${d?'/12,5':''} mg`;m=vs?d?'Cardofix Plus':'Exforge, Cardofix, Valcodin':d?'Excaliba Plus':'Sevikar, Excaliba'}
  const esk=[ras&&(ras<=2?'ACEİ':'ARB'),kkb!='0'&&'amlodipin',diu=='t'&&'tiyazid/indapamid'].filter(Boolean);
  return{u,arb,d,ad,m,row:YT({ad,doz:'1x1'+(esk.length?`. Eski ${esk.join(', ')}: bırak`:''),m,not:d&&B('hgu')?'Gut: tiyazid ürik asidi yükseltir, izle.':'',n:u.length},n?'Değiştir':'Yeni')}};
 const son=(v,il,l,o={})=>{il=il.filter(Boolean);const tb=tekT(il);const ry=il.some(x=>/^(Per|Val)/.test(x.ad)&&x.t!='Aynı'),dy=il.some(x=>/^(İnd|Spi)/.test(x.ad)&&x.t=='Yeni');
  let ra=rap;
  if(tb){const ay=tb.u.map(x=>`${/^(ACEİ|ARB|Tiy)/.test(x.ad)?x.ad+' (aynı doz)':x.ad+' 1x1'}`).join(' + ');il=[tb.row,...il.filter(x=>!tb.u.includes(x))];v=o.bas?`Tek tablette ${tb.d?'üçlü':'ikili'} tedavi başla`:v+', tek tablette';
   l=[...(tb.arb&&ras&&ras<=2&&ko!='o'?[`${p.pt} ${yu(pc)}: perindoprilli tek tablet uygun değil (<60), ARB’liye geç.`]:[]),...l,...(!tb.arb?[`KÜB: ${tb.m}, aynı dozları ayrı tabletle alan hastada ikame içindir. Doz oturmadıysa önce ayrı tabletle ayarla.`]:!n?['KÜB endikasyonu: monoterapiyle kontrol edilemeyen hasta. Başlangıçta tek tablet Uzlaşı 2025 tercihidir; ödeme reddedilirse ayrı yaz.']:[])];
   o={...o,d:[`Ayrı yazacaksan: ${ay}.`,...(o.d||[])]};
   ra=rp('c',!tb.arb?MUAF:!n?'Rapor için “monoterapi ile kan basıncı yeterli oranda kontrol altına alınamadı” ifadesi şart; monoterapi denenmediyse bu raporu yazma.':'Raporu AHU düzenler; “monoterapi ile kan basıncı yeterli oranda kontrol altına alınamadı” ifadesi yalnız doğruysa eklenir.')}
  return{c:'c',v,il,l:[...(yk&&!(p.K>5.5&&ras)?[`K ${tr(p.K)}: ACEİ/ARB ${ras?'dozunu artırma':'başlama'}, K’yı tekrarla.`]:[]),...(anj?['Anjiyoödem öyküsü: ACEİ kontrendike, ARB’den de kaçın†.']:[]),...(dk2?[`K ${tr(p.K)}: diüretik ekleme; önce düzelt, aldosteronizm araştır.`]:[]),...l,...(ry||dy?['1–2 hafta sonra kreatinin, K, Na†. Kreatinin >%30 artar veya K >5,5 olursa kes, araştır.']:[]),...(ry&&p.cins=='k'&&p.ya<50?['Doğurganlık çağı: ACEİ/ARB gebelikte kontrendike; kontrasepsiyonu konuş.']:[])],ra,k,kay,e,cip,kw:4,...o}};
 const sek=[...(p.ya<30?['<30 yaş: sekonder HT araştır, sevk et.']:p.ya>60&&!n&&(s>=160||d>=100)?['60 yaşından sonra ani başladıysa sekonder HT düşün.']:[]),'Soruştur: NSAİİ, dekonjestan, steroid, oral kontraseptif, venlafaksin, meyan kökü, tuz, uyku apnesi.'];
 if(ras&&anj)return son('ACEİ/ARB’yi bugün kes',[YT(I(ras<=2?'ACEİ':'ARB','Anjiyoödem öyküsü',' '),'Kes'),kkb=='0'?A5('Yeni'):kSu(),diu!='0'?dSu():null,...ek],[],{c:'s',kw:2});
 if(ras&&p.K>5.5)return son('Önce potasyum',[YT(I(ras<=2?'ACEİ':'ARB','Ara ver; K’yı tekrarla',' '),'Kes'),mra?YT(I('Spironolakton','K >5,5',' '),'Kes'):null,kkb=='0'?A5('Yeni'):kSu(),diu!='0'?dSu():null],['K’yı 2–3 gün içinde tekrarla†; NSAİİ, K’lı tuz ve TMP-SMX’i sor.'],{c:'s',kw:1});
 const bas=(a,x='')=>{const m=a.filter(Boolean).length;return m>1?`${m==2?'İki':'Üç'} ilacı birlikte${x} başla`:'Amlodipin başla'};
 /* ilaç kullanmıyor */
 if(!n){
  if(cz){const es=kr?s>=160:s>=140||d>=90;
   if(!es){if(kr&&(s>=140||d>=90))return{c:'n',v:'Kırılgan hastada ilaç eşiği SKB ≥160',l:['Ayakta da ölç, ilaçlarını gözden geçir, bireysel karar ver.'],k,kay,cip,kw:12};
    if((s>=130||d>=80)&&!kr&&!ya80){
     const dmR=p.dm&&p.ya>40&&p.sure>10&&(p.sg||p.bmi>=30||p.kb),ne=p.kv?'kardiyovasküler hastalık':p.ky?'kalp yetersizliği':p.ac>=30?'albüminürik KBH':dmR?'>10 yıllık, ek riskli diyabet':p.sy>(p.ya>=70?20:15)?`${p.sa} %${tr(Math.round(p.sy))}`:'';
     if(ne)return B('hyt')?son('Artmış KB, yüksek risk: tek ilaç',[R1('Yeni')||A5('Yeni')],[`Neden: ${ne}; 3 ay yaşam tarzına rağmen ${S0}/${D0}.`],{d:sek}):{c:'n',v:'Önce 3 ay yaşam tarzı',l:[`${ne}: 3 ay sonra hâlâ 130–139/80–89 ise ilaç başla.`,'Tuz <5 g/gün, kilo, egzersiz, alkol, uyku.'],k,kay,cip,kw:12};
     return{c:'n',v:'İlaç gerekmez: artmış KB',l:['Yaşam tarzı; 3–6 ayda bir ölç.',...(p.sy==null&&!p.yok?[`SCORE2 için gir: ${p.sE.join(', ')}. SCORE2 >%15 (70 yaş üstü >%20) ise ilaç gündeme gelir.`]:[])],k,kay,cip,kw:12}}
    return{c:'n',v:'Hipertansiyon yok',l:[ya80?'≥80 yaşta ilaç eşiği 140/90.':'Yılda bir ölç.'],k,kay,cip}}}
  const dog=cz&&!ev&&s<180&&d<110?['İlaçtan önce doğrula: 5 gün sabah–akşam ev ölçümü ≥135/85 veya AKBÖ. Ölçüm zaten doğrulandıysa başla.']:[],
   tet=['İlk tetkikler: hemogram, TİT, AKŞ/HbA1c, kreatinin, Na, K, ürik asit, lipid, ALT/AST, Ca, TSH, ACR, EKG; evre 2’de aldosteron/renin.',...sek];
  if(p.kyd)return{c:'n',v:'Önce KY ilaçlarını titre et',l:['ACEİ/ARB, beta bloker ve MRA kan basıncını da düşürür. Dozlar KY sonucunda.'],k};
  if(g<30)return son(p.gf<30?'Amlodipin başla, nefrolojiye sevk et':'Amlodipin başla',[A5('Yeni')],[`${p.bt} ${yu(g)}: ACEİ/ARB ve kıvrım diüretiği kararı nefrolojiyle; indapamid verme.`],{c:p.gf<30?'s':'c',d:tet,kw:2});
  if(kr||ya80||or)return son('Tek ilaç, düşük doz',[A5('Yeni')],[...dog,`${kr?'Kırılgan':ya80?'≥80 yaş':'Ortostatik düşme'}: tek ilaçla başla, yavaş artır.`,'Her kontrolde ayakta da ölç.'],{d:[...(or&&!yk&&!anj?['Seçenek: perindopril 2,5 mg.']:[]),...tet]});
  if(s>=180)return son(bas([R1('Yeni'),A5('Yeni'),inOk&&!B('hgu')?IN('Yeni'):null],', düşük dozla'),[R1('Yeni'),A5('Yeni'),inOk&&!B('hgu')?IN('Yeni'):null],[...(B('hgu')?['Gut: başlangıçta tiyazid grubu eklenmedi.']:[]),'SKB ≥180, akut bulgu yok. Uzlaşı tam doz ikili veya üçlüyle başlamaya izin veriyor.','EKG, fundus, kreatinin, TİT bugün. Belirti gelişirse acil.'],{d:tet,kw:1,bas:1});
  const r=R1('Yeni');
  const ik=r?[r,A5('Yeni')]:inOk?[A5('Yeni'),IN('Yeni')]:[A5('Yeni')];
  return son(bas(ik),ik,[...dog,...(p.kv?['Mİ öyküsü veya anjina varsa beta bloker ekle.']:[]),...(p.dm||p.ac>=30?['DM/albüminüri: ACEİ/ARB vazgeçilmez, dayandığı en yüksek doza çık.']:[])],{d:tet,bas:1})}
 /* ilaç kullanıyor */
 /* KY varsa ACEİ/ARB, beta bloker ve MRA satırlarını KY bölümü yönetir; burada yinelenmez */
 const hep=()=>[ras&&!p.ky?rasSu():null,kkb!='0'?kSu():null,diu!='0'?dSu():null,...(p.ky?[]:ek)],oks=ras&&ras<=2&&ko=='o'&&!p.ky;
 if(!cz)return son('KB değerini gir',[],['Sıradaki adım tansiyona bağlı.'],{c:'n',e:[]});
 if(s<110||(kr||ya80)&&(s<120||d<60)||or&&s<140){
  const il=hep().filter(Boolean),sec=[/^Spi/,/^(Tiy|Fur)/,/^Amlo/,/^(Dil|Beta)/,/./].map(q=>il.findIndex(x=>q.test(x.ad))).find(q=>q>=0);
  if(sec!=null){const x=il[sec];il[sec]=x.ad=='Amlodipin 10 mg'?YT(I('Amlodipin 5 mg','1x1','amlo'),'Azalt'):YT({...x,doz:/^Beta/.test(x.ad)?'Yarıya in; aniden kesme':/^(ACE|ARB)/.test(x.ad)?'Yarıya in':'Bırak veya yarıya in'},'Azalt')}
  if(p.ky&&sec==null)return{c:'s',v:'Kan basıncı düşük: KY ilaç dozunu kardiyolojiyle ayarla',l:['Belirti yoksa düşük değer tek başına KY ilacını azaltma nedeni değildir†.','Volüm kaybı, anemi, alfa bloker, trisiklik ve nitratı sor.'],k,kay,cip,e:[],kw:1};
  return son('Doz azalt',il,['Tek ilacı azalt, kademeli in.',...(p.ky||p.kv||p.ac>=30?['KY, KAH ve albüminüride ACEİ/ARB’yi en sona bırak†.']:[]),'Volüm kaybı, anemi, alfa bloker, trisiklik ve nitratı sor.'],{c:'d',kw:2})}
 const ok=kr?s<=150&&d<90:ya80?s<=140&&d<90:s<=130&&d<=80;
 if(ok&&!oks)return son('Hedefte: aynı tedavi',hep(),[...(od?['Ödem: amlodipini 5 mg’a in veya ACEİ/ARB ile birleştir; diüretik ödemi çözmez†.']:[]),...(t=>t?[`Tek tablete geç: ${t.ad} 1x1 (${t.m}).`]:[])(tekT(hep().filter(Boolean),1)),'Yılda en az bir kreatinin, K, ACR, lipid, glukoz†.'],{kw:26});
 if(ok)return son('Öksürük: ARB’ye geç',hep(),['Kan basıncı hedefte; eşdeğer dozla değiştir.'],{kw:4});
 if(p.kyd)return{c:'s',v:'Önce KY ilaçlarını titre et',il:hep().filter(Boolean).map(x=>/^Dil/.test(x.ad)?YT(I('Diltiazem/verapamil','Düşük EF’li KY’de verilmez',' '),'Kes'):x),l:['ACEİ/ARB, beta bloker ve MRA kan basıncını da düşürür; dozları KY sonucunda.','Hedef doza rağmen kan basıncı yüksekse ek ilacı kardiyolojiyle seç.'],k,kay,cip,e,kw:4};
 const uy=['Önce doğrula: uyum, ev ölçümü, NSAİİ, tuz.'],fark=s-(kr?150:ya80?140:130),rT=ras==2||ras==4||ras==1&&pc<60&&ko!='o',kT=kkb=='10'||kkb=='n'||kkb=='5'&&od;
 if(g<30)return son('Nefrolojiyle birlikte artır',[...hep().filter(x=>x&&!/^Amlo/.test(x.ad)),kkb=='0'?A5('Yeni'):kkb=='5'?A10():kSu()],[`${p.bt} ${yu(g)}: tiyazid yerine kıvrım diüretiği düşünülür; karar nefrolojide.`,...uy],{c:'s',kw:2});
 if(!ras&&!anj&&!yk)return son('ACEİ/ARB ekle',[R1('Yeni'),...hep(),kkb=='0'&&diu=='0'?A5('Yeni'):null],[...uy,...(bb&&kkb=='0'&&!p.kv&&!p.af&&!p.kyd?['Beta bloker zorunlu endikasyon yoksa HT’de ilk seçenek değil; aniden kesme.']:[])]);
 if(kkb=='0')return son('Amlodipin ekle',[ras?rasSu():null,A5('Yeni'),diu!='0'?dSu():null,...ek],uy);
 const rU=ras&&!rT&&!yk?YT(R2(),oks||pc<60&&ras<=2?'Değiştir':'Artır'):ras?rasSu():null,kU=kT?kSu():A10(),dolu=(!ras||rT||yk)&&kT;
 if(diu=='0'){
  if(!dolu&&fark<20)return son('İkiliyi tam doza çıkar',[rU,kU,...ek],[...uy,'Seçenek: doz artırmak yerine düşük doz indapamid ekle; Uzlaşı ikisini de kabul ediyor.',...(od?['Bacak ödemi var: amlodipin dozu artırılmaz.']:[])]);
  if(!inOk)return son('Diüretik öncesi sevk',hep(),['Hipokalemi: primer aldosteronizm için aldosteron/renin, dahiliye veya nefroloji.'],{c:'s'});
  return son('Üçlüye geç: diüretik ekle',[rU,kkb!='0'?kSu():null,IN('Yeni'),...ek],[...uy,...(fark>=20?[`Hedefin ${Math.round(fark)} mmHg üzerinde: tek doz artışı yetmez.`]:[])],{d:[...sek]})}
 if(diu=='l'&&!p.ky&&!(g<30)&&inOk)return son('Furosemidi indapamide çevir',[ras?rasSu():null,kSu(),YT(I('Furosemid','eGFR ≥30’da HT için tiyazid tipi tercih edilir',' '),'Kes'),IN('Yeni'),...ek],[...uy,'Ödem veya KY için kullanıyorsa kesme.']);
 if(!dolu)return son('Üçlüyü tam doza çıkar',[rU,kU,dSu(),...ek],uy);
 const dl=['Uyum ve AKBÖ (≥130/80) ile gerçek dirençli HT’yi doğrula.','Aldosteron/renin gönder: K normal olsa da gerekir, MRA’dan önce al.'];
 if(!mra&&p.kyk)return son('Dirençli HT: spironolakton KY sonucunda, sevk et',hep(),dl,{c:'s',d:sek});
 if(!mra)return p.K==null||yk||dk2?son(p.K==null?'Dirençli HT: önce potasyum bak':'Dirençli HT: MRA’sız sevk et',hep(),dl,{c:p.K==null?'n':'s',d:sek}):son('Dirençli HT: spironolakton ekle, sevk et',[...hep(),YT(I('Spironolakton 25 mg†','1x1','spir'),'Yeni')],[...dl,'K’yı 1. haftada ve 1. ayda ölç†. >5,5 ise yarıya in, ≥6 ise kes.'],{c:'d',d:sek});
 return son('Dört ilaçla kontrolsüz: sevk et',hep(),[...dl.slice(0,1),'Sekonder HT ve dördüncü basamak sonrası için nefroloji/kardiyoloji.'],{c:'s',d:sek})};

