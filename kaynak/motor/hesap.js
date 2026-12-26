/* Hesaplayıcılar. Hiçbir sonuç yuvarlanmaz: karar ham değerle verilir, yuvarlama yalnız gösterimdedir (yu). */
/* CKD-EPI 2021 (ırksız), mL/dk/1,73 m². cr mg/dL. */
const ckdepi = (ya, cr, kad) => { const k = kad ? .7 : .9, a = kad ? -.241 : -.302; return 142 * Math.min(cr / k, 1) ** a * Math.max(cr / k, 1) ** -1.2 * .9938 ** ya * (kad ? 1.012 : 1); };
/* Cockcroft-Gault, mL/dk. */
const cockcroft = (ya, kg, cr, kad) => (140 - ya) * kg / (72 * cr) * (kad ? .85 : 1);
const bki = (kg, boy) => kg / (boy / 100) ** 2;
/* Devine ideal ağırlık; 152,4 cm altında tanımlı değildir. */
const idealKilo = (boy, kad) => boy < 152.4 ? null : (kad ? 45.5 : 50) + 2.3 * (boy / 2.54 - 60);
const duzeltilmisKilo = (kg, ideal) => ideal + .4 * (kg - ideal);
const friedewald = (tk, hdl, tg) => tg < 400 ? tk - hdl - tg / 5 : null;
const umolMgdl = x => x / 88.4;
/* Gösterim: eşiğe yakın değerde ondalık bırakır; 29,96 "30" diye görünmez. */
const yu = x => { const t = Math.round(x); return x !== t && t % 5 == 0 ? tr(Math.floor(x * 10) / 10) : tr(t); };
const bobrek = (ya, kg, cr, kad, boy) => {
  const o = { gf: ckdepi(ya, cr, kad) };
  if (kg) { o.cl = cockcroft(ya, kg, cr, kad); if (boy) { o.bmi = bki(kg, boy); const id = idealKilo(boy, kad); if (o.bmi >= 30 && id) { o.id = id; o.dk = duzeltilmisKilo(kg, id); o.cd = cockcroft(ya, o.dk, cr, kad); } } }
  return o;
};
const evreG = g => g >= 90 ? 'G1' : g >= 60 ? 'G2' : g >= 45 ? 'G3a' : g >= 30 ? 'G3b' : g >= 15 ? 'G4' : 'G5';

/* SCORE2 (EHJ 2021), SCORE2-OP (EHJ 2021), SCORE2-Diabetes (EHJ 2023); yüksek riskli bölge kalibrasyonu */
function skorHesap({ya,kad,sg,sk,tk,hd,dm,tani,a1,gf}){
 const s=sg?1:0,D=dm?1:0,kal=(b,x,[u,v])=>100*(1-Math.exp(-Math.exp(u+v*Math.log(-Math.log(Math.pow(b,Math.exp(x)))))));
 if(ya>=70){const a=ya-73,b=sk-150,c=tk-6,h=hd-1.4;
  return kad?kal(.8082,.0789*a+.6010*D+.4921*s+.0102*b+.0605*c-.3040*h-.0107*a*D-.0255*a*s-.0004*a*b-.0009*a*c+.0154*a*h-.229,[.38,1.09])
   :kal(.7576,.0634*a+.4245*D+.3524*s+.0094*b+.0850*c-.3564*h-.0174*a*D-.0247*a*s-.0005*a*b+.0073*a*c+.0091*a*h-.0929,[.08,1.15])}
 const a=(ya-60)/5,b=(sk-120)/20,c=tk-6,h=(hd-1.3)/.5,K=kad?[.5710,.9369]:[.3207,.9360];
 if(D){const t=(tani-50)/5,m=(a1-31)/9.34,g=(Math.log(gf)-4.5)/.15;
  return kad?kal(.9776,.6624*a+.6139*s+.1421*b+.8096+.1127*c-.1568*h-.1122*a*s-.0167*a*b-.1272*a-.0200*a*c+.0186*a*h-.118*t+.1173*m-.0640*g+.0062*g*g-.0196*m*a+.0169*g*a,K)
   :kal(.9605,.5368*a+.4774*s+.1322*b+.6457+.1102*c-.1087*h-.0672*a*s-.0268*a*b-.0983*a-.0181*a*c+.0095*a*h-.0998*t+.0955*m-.0591*g+.0058*g*g-.0134*m*a+.0115*g*a,K)}
 return kad?kal(.9776,.4648*a+.7744*s+.3131*b+.1002*c-.2606*h-.1088*a*s-.0277*a*b-.0226*a*c+.0613*a*h,K)
  :kal(.9605,.3742*a+.6012*s+.2777*b+.1458*c-.2698*h-.0755*a*s-.0255*a*b-.0281*a*c+.0426*a*h,K)}
