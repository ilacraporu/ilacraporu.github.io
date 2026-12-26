/* Hiperlipidemi: risk düzeyi, hedef ve basamak */
function risk(p){
 if(p.kv)return['cok','ASKVH'];if(p.gf<30)return['cok','eGFR <30'];
 if(p.dm){const r=[p.ht,p.sg,B('hae'),p.bmi>=30].filter(Boolean).length;
  if(p.gf<45||p.ac>300||p.gf<60&&p.ac>=30)return['cok','diyabet + ağır böbrek hasarı'];if(r>=3)return['cok','diyabet + en az 3 büyük risk faktörü'];if(p.sy>=20)return['cok',`${p.sa} %${tr(Math.round(p.sy))}`];
  if(p.ya<50&&p.sure<10&&!r&&!(p.gf<60)&&!(p.LD>=190))return['orta','diyabet, <50 yaş, <10 yıl, ek risk yok'];return['yuk','diyabet']}
 if(p.gf<60)return['yuk','eGFR 30–59'];if(!p.st&&p.LD>=190)return['yuk','LDL ≥190'];if(p.tk>310&&!p.st)return['yuk','total kolesterol >310'];if(p.sk>=180||p.dk>=110)return['yuk','KB ≥180/110'];
 if(p.sy!=null){const y=p.sy;return[y>=20?'cok':y>=10?'yuk':y>=2?'orta':'dus',`${p.sa} %${tr(Math.round(y*10)/10)}`]}
 return[null,'']}
const RA={cok:'Çok yüksek risk',yuk:'Yüksek risk',orta:'Orta risk',dus:'Düşük risk'},HL={cok:55,yuk:70,orta:100,dus:116};
/* yaklaşık LDL düşüşü (%), Crestor/Lipitor KÜB doz-yanıt aralığının temkinli tarafı */
const STD={a10:[37,'Atorvastatin 10 mg','atv'],a20:[43,'Atorvastatin 20 mg','atv'],a40:[49,'Atorvastatin 40 mg','atv'],a80:[55,'Atorvastatin 80 mg','atv'],r5:[40,'Rosuvastatin 5 mg','rosu'],r10:[46,'Rosuvastatin 10 mg','rosu'],r20:[52,'Rosuvastatin 20 mg','rosu'],r40:[55,'Rosuvastatin 40 mg','rosu'],d:[30,'Diğer orta/düşük doz statin','']};
H.ldl=p=>{
 const k='statin',ks='yuksek-statin',kf='ezetimib-fibrat',kay='ESC/EAS 2025, TEMD Dislipidemi 2021'+(p.dm?', TÜRKDİAB 2026':'')+(p.gf<60?', ESC/ERA 2026':'')+'; doz: KÜB',st=S.v.t_st||'0',ez=B('t_ez'),L=p.LD,[R,rn]=risk(p),h=+(S.v.t_lh||0)||HL[R]||100,yks=['a40','a80','r20','r40'].includes(st),
  rf={r1:p.ht,r2:B('hae'),r3:p.ya>=65,r4:B('hhi')},rfa=[p.ht&&'hipertansiyon',B('hae')&&'ailede erken KVH',p.ya>=65&&'≥65 yaş',B('hhi')&&'ART alan HIV'].filter(Boolean),bek=x=>Math.max(5,Math.round(x)),
  sv=d=>sut('statin',{stD:d,ask:p.kv||p.dm,l1:L,l2:p.l2??undefined,...rf}),D=(x,t,doz='1x1',nt='')=>YT(I(STD[x][1],doz,STD[x][2],nt),t),cur=t=>YT(I(STD[st][1],t=='Kes'?'Bırak':t=='Azalt'?'Yarıya in veya bırak':'Kullandığı dozda',STD[st][2]||' '),t||'Aynı'),EZ=t=>YT(I('Ezetimib 10 mg','1x1','eze'),t),
  cip=[L!=null?`LDL ${yu(L)}${p.fr?' (hesap)':''}`:'LDL girilmedi',+S.v.t_lh?`Hedef <${h} (senin seçimin)`:R?`Hedef <${h}`:'Hedef <100†',R?`${RA[R]}: ${rn}`:p.yok||`SCORE2 için: ${p.sE.join(', ')}`],
  rt=`LDL-K: ${L!=null?yu(L):'…'} mg/dL (tarih: …)${p.l2!=null?`, ${p.l2} mg/dL (tarih: …)`:''}. ${p.kv||p.dm?'Eşlik eden: '+[p.dm&&'tip 2 diyabet',p.kv&&'aterosklerotik kardiyovasküler hastalık'].filter(Boolean).join(', '):'Ek risk faktörü: '+(rfa.join(', ')||'yok')}.`,
  O=o=>{const s=o.il?.find(x=>/^(Ator|Rosu)/.test(x.ad)&&!['Kes','Azalt'].includes(x.t)),z=o.il?.find(x=>/^Ezet/.test(x.ad)&&x.t!='Kes');
   if(s&&z){const[,q,w]=s.ad.match(/^(\S+) (\d+)/),yok=q[0]=='A'&&w=='80',ad=`Ezetimib + ${q.toLowerCase()} 10/${w} mg`,m=q[0]=='A'?'Ezetec Plus':'Ezeros';
    if(yok)o={...o,d:['Atorvastatin 80 mg içeren tek tablet ödeme listesinde yok; ayrı yaz.',...(o.d||[])]};
    else if(s.t=='Aynı'&&z.t=='Aynı')o={...o,l:[...o.l,`Tek tablete geçebilirsin: ${ad} 1x1 (${m}).`]};
    else o={...o,v:o.v+', tek tablette',il:[YT({ad,doz:`1x1. Eski statin${z.t=='Aynı'?' ve ezetimib':''}: bırak`,m,not:'',n:2},'Değiştir')],l:[...o.l,...(z.t=='Yeni'?['Rapor çıkana kadar mevcut statin sürsün.']:[])]}}
   return{k,kay,cip,kw:8,...o}},son8='8 (±4) hafta sonra lipid ve ALT.',
  nonh=p.nh!=null&&p.nh>=h+30?[`Non-HDL ${Math.round(p.nh)}, hedef <${h+30}: ikincil hedef tutmuyor.`]:[],
  tgn=p.tg>=200&&p.tg<500?[p.dm||p.kv?`TG ${p.tg}: önce LDL’yi hedefe indir, glisemi, kilo, alkol. Sürerse fenofibrat: SUT koşulu var (TG >200 + DM/ASKVH), rapor için sevk.`:`TG ${p.tg}: kilo, alkol, şeker, TSH. SUT fibratı TG >500’de öder.`]:[],
  sekn='Sekonder neden: TSH, AKŞ/HbA1c, kreatinin, ALT, ALP/GGT, TİT (proteinüri).',ros=p.pc<30?'Rosuvastatin CrCl <30’da kontrendike.':p.pc<60?'Rosuvastatin CrCl <60’ta 5 mg ile başlar, 40 mg verilmez.':'';
 if(p.gebe||p.plan||p.emz)return O({c:'s',v:'Statin verme',il:st!='0'?[cur('Kes'),ez?EZ('Kes'):null].filter(Boolean):[],l:[p.emz?'Emzirmede kontrendike.':'Gebelik ve planında kontrendike.','Ailesel hiperkolesterolemide kardiyoloji/endokrine sevk et.'],kw:null});
 if(p.tg>=500)return O({c:'s',v:'Önce trigliserid: pankreatit riski',il:[...(st!='0'?[cur()]:p.kv||p.dm?[D('a20','Yeni')]:[]),...(p.gf<60||p.b<60?[]:[YT(I('Fenofibrat 160 mg','1x1, yemekle','feno','Safra taşı ve karaciğer hastalığında verme.'),'Yeni')])],
  l:[p.tg>=1000?`TG ${tr(p.tg)}: birkaç gün içinde endokrin†; karın ağrısı varsa acil.`:`TG ${p.tg}: açken tekrarla, tedaviyi geciktirme.`,'Alkolü kes, yağ ve şekeri azalt; HbA1c, TSH, kreatinin, gebelik, östrojen, retinoid, steroid sor.',...(p.gf<60||p.b<60?['KÜB böbrek yetmezliğinde fenofibratı önermiyor (<30 kontrendike): endokrine sevk.']:['Kreatinin: ilk 3 ayda izle; >%50 artarsa kes.'])],d:['Gemfibrozili statinle birlikte verme.','TG ≥400’de hesaplanan LDL güvenilmez; direkt LDL veya non-HDL kullan.'],ra:rp('s',p.tg>500?'Fenofibrat: TG >500 koşulu var; kardiyoloji, KDC, endokrin, iç veya nöroloji raporu.':'Fenofibrat: SUT TG >500 arar (DM/ASKVH varsa >200).'),k:kf,kw:4});
 /* kas ve karaciğer */
 if(st!='0'&&(B('t_ka')||p.ck>=4||p.al>=3)){
  const sek2='Hipotiroidi, D vitamini, egzersiz, alkol ve etkileşimi (makrolid, azol, gemfibrozil, amiodaron, verapamil) sor.',yol=rp('s','Statin kullanılamıyorsa ezetimib: SUT ALT/AST ≥3 kat veya CK ≥2 kat belgesi arar; kardiyoloji, iç, nöroloji veya KDC raporu.');
  if(p.ck>10)return O({c:'s',v:'Statini kes, bugün sevk et',il:[cur('Kes')],l:[`CK ${tr(p.ck)} kat: miyopati/rabdomiyoliz. Kreatinin, K, TİT; hidrasyon.`],ra:null,kw:1});
  if(p.al>=3)return O({c:'d',v:'Statini kes veya dozu azalt',il:[cur('Azalt')],l:[`ALT ${tr(p.al)} kat: 4–6 hafta sonra tekrarla.`,'Normale dönerse düşük dozla yeniden başla; dönmezse başka neden ara.',sek2],ra:yol,k:kf,kw:5});
  if(p.ck>=4)return O({c:'d',v:'Statine ara ver',il:[cur('Kes')],l:[`CK ${tr(p.ck)} kat: 2–4 hafta sonra tekrarla†.`,'CK düzelince farklı statini düşük dozla dene.',sek2],ra:yol,k:kf,kw:3});
  return O({c:'c',v:'Ara ver, sonra farklı statinle dene',il:[cur('Kes'),...(p.pc<30?[]:[D('r5','Yeni','2–4 hafta ara sonrası† 1x1; olmazsa gün aşırı')])],l:[p.ck==null?'Önce CK, ALT, TSH bak.':`CK ${tr(p.ck)} kat: ciddi değil.`,sek2,'Şikâyet statini kesince geçmiyorsa neden statin değildir.'],d:['TEMD: hidrofilik statine geçiş veya gün aşırı kullanım denenir. Kas ağrısının çoğu nosebo.',ros].filter(Boolean),ra:rp('c','Orta doz statin raporu AHU yetkisinde. Ezetimib için SUT CK ≥2 kat veya ALT/AST ≥3 kat belgesi arar.'),kw:4})}
 if(st=='0'&&(B('hal')||p.al>=3||p.ck>=4))return O({c:'s',v:'Statin başlama, nedeni araştır',l:[p.ck>=4?'Bazal CK ≥4 kat: tekrarla, TSH bak.':'Aktif karaciğer hastalığı veya ALT/AST ≥3 kat.','Yağlı karaciğer tek başına engel değildir; ALT <3 kat ise statin verilir.'],kw:4});
 const e=[...(L==null?['LDL']:[]),...(p.ya==null?['yaş']:[]),...(!R&&!p.yok?p.sE.filter(x=>x!='yaş').map(x=>x+' (SCORE2)'):[])];
 const or=()=>{const q=sv('o');return L==null?rp('n','SUT için LDL değeri gerekli.'):q.c=='c'?rp('c',rt):rp(q.c=='s'?'x':q.c,`${q.v}. ${q.l[0]||''}`)},yuk=()=>{const q=sv('o');return q.c=='s'?rp('x',`${q.v}. ${q.l[0]||''}`):q.c=='n'?rp('n','İlk raporda en az 1 hafta arayla 2. LDL gerekli.'):rp('s','40 mg için ilk rapor kardiyoloji, KDC, endokrin, geriatri, nöroloji veya iç hastalıklarında. 20 mg raporu AHU yetkisinde.')};
 /* statin kullanıyor */
 if(st!='0'){
  if(p.pc!=null&&p.pc<30&&/^r/.test(st)){const y=st=='r5'||st=='r10'?'a20':'a40',dvm=B('t_24');return O({c:y=='a20'?'c':dvm?'d':'s',v:'Rosuvastatini atorvastatine çevir',il:[D(y,'Değiştir'),ez?EZ('Aynı'):null].filter(Boolean),l:['CrCl <30: rosuvastatin kontrendike. Atorvastatinde böbrek doz ayarı yok.',son8],ra:y=='a20'?rp('c','20 mg raporu AHU yetkisinde.'):dvm?rp('d','24 ay doldu: devam raporu AHU yetkisinde.'):rp('s','40 mg için uzman raporu gerekir; çıkana kadar atorvastatin 20 mg.'),k:y=='a20'?k:ks,kw:8})}
  if(L==null)return O({c:'n',v:'LDL gir',l:['Tedavi altındaki güncel değer gerekli.']});
  const pc=STD[st][0]/100,bz=L/(1-pc)/(ez?.8:1),sn=x=>bek(bz*(1-STD[x][0]/100)*(ez?.8:1)),dv=yks?(B('t_24')?rp('d','24 ay doldu: devam raporu AHU yetkisinde.'):rp('s','24 ay dolmadan yüksek doz raporu AHU yetkisinde değil.')):rp('c','Yenileme raporu AHU yetkisinde; yeni LDL eşiği aranmaz. Başlangıç tarihi ve değerini yaz.'),uy='Önce uyumu ve etkileşimi sor.';
  if(L<h)return O({c:'c',v:'Hedefte: aynı tedavi',il:[cur(),ez?EZ('Aynı'):null].filter(Boolean),l:[...nonh,...tgn,'Yılda 1 lipid; ALT’yi rutin tekrarlama.'],ra:dv,k:yks?ks:k,kw:52,e:R?[]:e});
  const kes=['a80','r40'].includes(st)||st=='r20'&&p.pc<60;
  if(ez&&kes)return O({c:'s',v:'Maksimum oral tedavi: sevk et',il:[cur(),EZ('Aynı')],l:[uy,'Kardiyoloji/endokrin: PCSK9 inhibitörü ve ailesel hiperkolesterolemi değerlendirmesi.'],ra:dv,k:ks,kw:12});
  const ezs=rp('s',B('t_6')&&L>100?'Ezetimib: SUT koşulu var (≥6 ay statin, LDL >100). Kardiyoloji, iç, nöroloji veya KDC raporu.':L>100?'Ezetimib: SUT ≥6 ay statin sonrası LDL >100 arar; süreyi doldur.':'Ezetimib: SUT LDL >100 arar; bu değerle ücretli.');
  if(!yks){
   if(['a10','r5','d'].includes(st)&&(sn('a20')<h||!R))return O({c:'c',v:'Orta dozun üstüne çık: atorvastatin 20',il:[D('a20',st=='a10'?'Artır':'Değiştir'),ez?EZ('Aynı'):null].filter(Boolean),l:[uy,`Beklenen LDL ~${sn('a20')}.`,son8],ra:rp('c','20 mg raporu AHU yetkisinde. Yenilemede yeni LDL aranmaz.'),e:R?[]:e});
   return O({c:'s',v:'Yüksek doza çık',il:[D('a40','Artır','1x1; gerekirse 80 mg'),ez?EZ('Aynı'):null].filter(Boolean),l:[uy,`Beklenen LDL ~${sn('a40')}${sn('a40')>=h?`; 80 mg ile ~${sn('a80')}${sn('a80')>=h&&!ez?', ezetimib de gerekecek':''}`:''}.`,`Rapor çıkana kadar ${st=='r10'?'rosuvastatin 10':'atorvastatin 20'} mg sürsün.`,son8],d:['Klaritromisin veya itrakonazolle atorvastatin 20 mg’ı aşma.',ros].filter(Boolean),ra:rp('s','40 mg için ilk rapor AHU yetkisinde değil: kardiyoloji, KDC, endokrin, geriatri, nöroloji veya iç.'),k:ks})}
  if(!kes&&sn('a80')<h&&(st=='a40'))return O({c:B('t_24')?'d':'s',v:'Atorvastatini 80 mg yap',il:[D('a80','Artır'),ez?EZ('Aynı'):null].filter(Boolean),l:[uy,`Beklenen LDL ~${sn('a80')}. Ezetimib eklemek de benzer etki sağlar (~${bek(L*.8)}).`,son8],ra:dv,k:ks});
  if(ez)return O({c:'s',v:'Statini en yüksek doza çıkar',il:[D(st=='r20'?'r40':'a80','Artır'),EZ('Aynı')],l:[uy,`Beklenen LDL ~${sn(st=='r20'?'r40':'a80')}.`,...(st=='r20'?['Rosuvastatin 40 mg’ı kardiyoloji/endokrin başlasın.']:[]),son8],ra:dv,k:ks});
  return O({c:'s',v:'Ezetimib ekle',il:[cur(),EZ('Yeni')],l:[uy,`Beklenen LDL ~${bek(L*.8)}${L*.8>=h?'; yine hedefe yetmez, kardiyoloji/endokrin görüşü al':''}.`,...(!kes&&L<=100&&sn('a80')<L?[`Ödenen seçenek: atorvastatin 80 mg, beklenen LDL ~${sn('a80')}.`]:[]),son8],ra:ezs,k:kf})}
 /* statin kullanmıyor */
 const de=x=>L!=null?`Beklenen LDL ~${bek(L*(1-STD[x][0]/100))}`:'';
 if(p.kv)return O({c:'s',v:'Yüksek doz statin başla',il:[D('a40','Yeni','1x1; hedefte değilse 80 mg')],l:['ASKVH: LDL ne olursa olsun statin.','Rapor çıkana kadar bugün atorvastatin 20 mg yaz.',...(L!=null?[de('a40')+(L*.51>=55?'; büyük olasılıkla 80 mg veya ezetimib gerekecek.':'.')]:[]),son8],d:[sekn,ros,...tgn].filter(Boolean),ra:yuk(),k:ks,e:e.filter(x=>x=='LDL')});
 if(L>=190)return O({c:'s',v:'Yüksek doz statin başla',il:[D('a40','Yeni')],l:['LDL ≥190: ailesel hiperkolesterolemi araştır (ksantom, arkus, aile taraması).','Rapor çıkana kadar atorvastatin 20 mg; raporu AHU yetkisinde.',de('a40')+'.',son8],d:[sekn,ros].filter(Boolean),ra:yuk(),k:ks});
 if(R=='cok'&&!(L<55))return O({c:'s',v:'Yüksek doz statin başla',il:[D('a40','Yeni')],l:[`Çok yüksek risk: ${rn}.`,'Rapor çıkana kadar atorvastatin 20 mg yaz.',...(L!=null?[de('a40')+'.']:[]),...(L<70?['LDL 55–69: başlamadan hastayla yarar/zararı konuş.']:[]),son8],d:[sekn,ros,...tgn].filter(Boolean),ra:yuk(),k:ks,e:e.filter(x=>x=='LDL')});
 const kb=p.gf<60,dm4=p.dm&&!(p.ya<40);
 if(p.dm&&p.ya<40)return O({c:'n',v:'<40 yaş diyabet: bireysel karar',l:['Ek ASKVH risk faktörü varsa orta doz statin makul (TÜRKDİAB 2026).',...(p.cins!='e'?['Gebelik olasılığı ve kontrasepsiyonu konuş.']:[])],ra:or(),kw:12});
 if(L==null&&!kb&&!dm4)return O({c:'n',v:'LDL gir',l:['LDL yoksa total kolesterol, HDL ve TG gir; hesaplarım.'],e});
 if((R=='yuk'||dm4||kb)&&!(L<70&&!kb)){
  const ye=L==null||L*.57<h,yv=p.ya>75?'a10':'a20';
  return O({c:'c',v:'Statin başla',il:[D(yv,'Yeni')],l:[...(R?[`${RA[R]}: ${rn}.`]:[]),...(kb?['eGFR <60 (≥3 ay): LDL’den bağımsız önerilir.']:[]),...(L!=null?[de(yv)+(ye?'.':`; hedefe yetmez, ilk kontrolde 40 mg için sevk planla.`)]:[]),...(L<100&&!dm4&&!kb?['LDL 70–99: önce yaşam tarzı, sonra ilaç.']:[]),...(p.ya>75?['75 yaş üstü birincil korumada bireysel karar, düşük başla.']:[]),son8],
   d:[...(h==70?['ESC yüksek riskte LDL’de ≥%50 düşüş ister; 20 mg yaklaşık %43 indirir. 40 mg’ın ilk raporu AHU yetkisinde olmadığından başlangıç 20 mg.']:[]),sekn,ros,...(p.cins=='k'&&p.ya<50?['Doğurganlık çağı: statin gebelikte verilmez; kontrasepsiyonu konuş.']:[]),...nonh,...tgn].filter(Boolean),ra:or(),e:e.filter(x=>x=='LDL')})}
 if(L<70)return O({c:'n',v:'Statin gerekmez: LDL <70',l:[...tgn,...(dm4?['Diyabette kararı risk düzeyiyle ver; SUT >70 arar.']:[])],kw:52});
 const q=sv('o');
 if(q.c=='c'&&L>=HL[R||'orta'])return O({c:'c',v:R=='orta'||R=='dus'?'Yaşam tarzı yetmezse statin başla':'Statin başla',il:[D(p.ya>75?'a10':'a20','Yeni')],l:[q.l[0],...(R=='orta'||R=='dus'?[`${RA[R]} (${rn}): kılavuzda önce yaşam tarzı; 3 ay denediyse başla.`]:[]),de('a20')+'.',son8],d:[sekn,ros,...tgn].filter(Boolean),ra:or(),e});
 if(R=='orta'||R=='dus')return O({c:'n',v:L<h?'Hedefte: ilaç gerekmez':'İlaç yok: yaşam tarzı, 3 ay sonra tekrar',l:[`${RA[R]} (${rn}).`,...(L<h?[]:['Akdeniz tipi beslenme, doymuş yağ <%10, kilo, egzersiz, sigara.','Ailede erken KVH, Lp(a) >50 mg/dL veya subklinik ateroskleroz riski yukarı taşır.']),...tgn],d:[`SUT: ${q.v.toLowerCase()}. ${q.l[0]||''}`,sekn],ra:rp(q.c=='n'?'n':q.c=='c'?'c':'x',q.l[0]||q.v),kw:L<h?52:12});
 return O({c:'n',v:p.yok&&!R?'Bireysel karar: '+q.v:'Riski hesaplamak için değer gir',l:[...(p.yok?[p.yok+'.']:[`Eksik: ${p.sE.join(', ')}.`,'SCORE2 ≥%10 ve LDL ≥100 ise statin.']),`SUT: ${q.l[0]||q.v}`],ra:rp(q.c=='n'?'n':q.c=='c'?'c':'x',q.l[0]||q.v),e})};

