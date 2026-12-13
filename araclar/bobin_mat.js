// ===== BOBİN HESAPLARI (GR-4 DEDEKTÖR Sürüm 60, 13.12.2026) — sadece ölçülen değerlerden =====
// 1) egim(): zayıf sinyalde demir ölçüsü. Boştaki (kalibrasyondaki) güç ve ferro çıkarılır; olaydaki
//    (Δgüç, Δferro) çiftlerinden sıfırdan geçen doğru: eğim = ΣΔgΔf / ΣΔg². Hata payı (SE) da verilir.
// 2) derinCoz(): KALDIRMA TESTİ. Bobin yerde (A0), 1. yükseklikte (A1), 2. yükseklikte (A2).
//    Model: A(h) = K · (a² + (d+h)²)^(-n/2)   a = bobin yarıçapı (bobinin yakın alanı), d = derinlik,
//    n = düşüş üssü (küçük toplu cisim ≈ 6, büyük/geniş cisim daha küçük). Üç ölçümden d ve n birlikte bulunur.
//    Gürültüyle (ölçülen σ) 400 kez yeniden hesaplanır → aralık. Aralık çok genişse "en az …" der, uydurmaz.
(function(){
  function egim(ciftler){ // [[dg,df],...]
    let sgg=0,sgf=0,n=0;for(const [g,f] of ciftler){sgg+=g*g;sgf+=g*f;n++;}
    if(n<4||sgg<=0)return null;const b=sgf/sgg;let r=0;for(const [g,f] of ciftler)r+=(f-b*g)**2;
    const se=Math.sqrt(r/Math.max(1,n-1)/sgg);return {b,se,n};}
  // r(d) = (a²+(d+h)²)/(a²+d²)
  const oran=(a,d,h)=>(a*a+(d+h)*(d+h))/(a*a+d*d);
  function coz1(A0,A1,A2,h1,h2,a){ // tek çözüm: d (cm, bobin altından), n
    if(!(A0>0&&A1>0&&A2>0)||!(A0>A1&&A1>A2))return null;
    const L1=Math.log(A0/A1),L2=Math.log(A0/A2);let en=null;
    for(let d=1;d<=500;d+=d<60?0.5:d<200?1:2){const n=2*L1/Math.log(oran(a,d,h1));if(!(n>0))continue;
      const p=n/2*Math.log(oran(a,d,h2)),e=Math.abs(p-L2);if(!en||e<en.e)en={d,n,e};}
    if(!en||en.e>0.03||en.n<1.5||en.n>8)return null;return en;} // tutarsız ölçüm → çözüm yok (uydurma yok)
  function derinCoz(o){ // {A0,A1,A2,s0,s1,s2,h1,h2,a,yer}
    const {A0,A1,A2,h1,h2,a}=o,yer=o.yer||3,iz=x=>x-yer;
    const t=coz1(A0,A1,A2,h1,h2,a);
    // iki varsayımla (sadece A0, A1): küçük cisim n=6, büyük cisim n=3
    const ikili=n=>{if(!(A0>A1&&A1>0))return null;const R=Math.pow(A0/A1,2/n);let lo=0.5,hi=2000; // oran(a,d,h1)=R çöz
      if(oran(a,lo,h1)<R)return 0;if(oran(a,hi,h1)>R)return 2000;for(let k=0;k<60;k++){const m=(lo+hi)/2;oran(a,m,h1)>R?lo=m:hi=m;}return (lo+hi)/2;};
    const kucuk=ikili(6),boru=ikili(5),buyuk=ikili(3);
    // gürültü denemesi (sabit tohumlu, her seferinde aynı sonuç)
    let tohum=12345;const rnd=()=>{tohum=(tohum*1103515245+12345)%2147483648;return tohum/2147483648;};
    const gauss=()=>{let u=0,v=0;while(!u)u=rnd();v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};
    const ds=[],ns=[];let bos=0;
    for(let k=0;k<400;k++){const dh=()=>1+gauss()*0.08; // elle kaldırma ±%8
      const r=coz1(A0+gauss()*o.s0,A1+gauss()*o.s1,A2+gauss()*o.s2,h1*dh(),h2*dh(),a);
      if(!r||r.d>=499){bos++;continue;}ds.push(r.d);ns.push(r.n);}
    ds.sort((x,y)=>x-y);ns.sort((x,y)=>x-y);const q=(v,p)=>v.length?v[Math.min(v.length-1,Math.floor(p*v.length))]:NaN;
    const sonuc={tek:t?{d:iz(t.d),n:t.n}:null,kucuk:kucuk==null?null:iz(kucuk),boru:boru==null?null:iz(boru),buyuk:buyuk==null?null:iz(buyuk),
      lo:iz(q(ds,0.16)),orta:iz(q(ds,0.5)),hi:iz(q(ds,0.84)),nOrta:q(ns,0.5),nLo:q(ns,0.16),nHi:q(ns,0.84),basari:ds.length/400};
    // güven: denemelerin çoğu çözüm verdi ve aralık ortanın %60'ından dar
    sonuc.guvenli=sonuc.basari>=0.7&&isFinite(sonuc.orta)&&(sonuc.hi-sonuc.lo)<=Math.max(15,0.6*Math.max(sonuc.orta,10));
    sonuc.boyut=!isFinite(sonuc.nOrta)?null:sonuc.nOrta>=5?'küçük / toplu cisim (para, yüzük, küçük parça)':sonuc.nOrta>=3.5?'orta boy cisim':'BÜYÜK / geniş cisim (küp, levha, yığın, büyük kap)';
    return sonuc;}
  // A1 tamamen söndüyse (gürültü içinde): küçük cisim varsayımıyla derinliğin üst sınırı
  function ustSinir(A0,A1max,h1,a,yer){if(!(A0>A1max&&A1max>0))return null;const R=Math.pow(A0/A1max,2/6);let lo=0.5,hi=2000;
    if(oran(a,lo,h1)<R)return 0;for(let k=0;k<60;k++){const m=(lo+hi)/2;oran(a,m,h1)>R?lo=m:hi=m;}return (lo+hi)/2-(yer||3);}
  window.__bobinMat={egim,derinCoz,coz1,oran,ustSinir};
  if(typeof module!=='undefined')module.exports=window.__bobinMat;
})();
