// ===== BOBİN DEDEKTÖRÜ = G-PORTAL "GELİŞMİŞ TARAMA" (Sürüm 26) =====
// G-Portal 2.0.3'ün kendi kodundan (30.11.2026) çıkarıldı:
//   başlat  = 4D 0B   (PI_ADVANCED_START)      durdur = 4D 00 (STOP_MODE)
//   kalibrasyon / toprak dengesi = 52 0B 42 (PI_ADV_GROUND_BALANCE)
//   ayar    = 52 0B 41 kazanç eşik led   (her biri 0-100, 20'şer adım)
//   cihazdan gelen paket: [0x0B, tuş, güç(2 bayt LE, 0-100), ferro(2 bayt LE, işaretli)]
//   ferro > 0 → DEMİRLİ, ferro < 0 → DEMİR DIŞI, 0 → bilinmiyor (G-Portal'ın kendi kuralı)
// Sürüm 27 (gerçek deneme 30.11 16:21): güç 0-1000 geliyor (ekranda /10 → 0-100); ferro güçle birlikte büyüyor →
//   ayrım ölçüsü = oran = ferro / güç (dambıl +0,11…+0,15, kutu/kaşık −0,04…−0,13). 990+ güç = doyma, orana katılmaz.
(function(){
  const bb=document.getElementById('bbKart');if(!bb)return;
  const $a=id=>document.getElementById(id);
  const det=document.createElement('details');det.id='bbEskiDet';det.innerHTML='<summary style="font-weight:700;padding:6px 0">🔧 Araçlar (keşif kaydı, eski bobin)</summary>';
  [...bb.children].filter(e=>e.tagName!=='H2').forEach(e=>det.appendChild(e));
  bb.appendChild(det);
  const p=document.createElement('div');p.id='ayrimPanel';
  p.innerHTML=
   '<div class="satir"><button id="ayrimBtn" class="yesil" style="flex:2;font-size:18px">▶ Bobin dedektörü başlat</button><button id="ayrimDengeBtn" class="ikinci" disabled>⚖ Kalibrasyon</button></div>'+
   '<div class="satir"><button id="demirSusBtn" class="ikinci" style="flex:1;font-size:16px">🔊 Demir sesi: AÇIK</button></div>'+
   '<div id="ayrimId" style="text-align:center;font-weight:800;font-size:22px;min-height:30px;margin-top:6px">—</div>'+'<div id="ayrimTahmin" style="text-align:center;font-weight:700;font-size:15px;color:#e2e8f0;min-height:20px"></div>'+
   '<div style="display:flex;justify-content:space-between;font-weight:700;font-size:12px"><span style="color:#ff6b4a">◀ demirli</span><span style="color:#f2b134">demir dışı ▶</span></div>'+
   '<div style="position:relative;height:30px;border-radius:15px;background:linear-gradient(90deg,#5a1d16,#2a3440 50%,#5a4512);overflow:hidden">'+
     '<div style="position:absolute;left:50%;top:0;bottom:0;width:2px;background:#8da0b3"></div>'+
     '<div id="ayrimCubuk" style="position:absolute;top:3px;bottom:3px;left:50%;width:0;border-radius:12px;background:#ff6b4a"></div></div>'+
   '<div style="display:flex;align-items:center;gap:10px;margin-top:8px">'+
     '<canvas id="ayrimIz" style="flex:1;height:70px;background:#0d141b;border-radius:8px"></canvas>'+
     '<div style="text-align:center;min-width:86px"><div id="ayrimGuc" style="font-size:44px;font-weight:800;line-height:1">0</div><div class="not" style="margin:0">güç</div></div></div>'+
   '<div id="derinSatir" class="satir"><button id="derinOlcBtn" class="sari" style="flex:2" disabled>📏 Derinlik + boyut ölç</button><button id="derinOgretBtn" class="ikinci" style="flex:2" disabled>🧪 Derin ayrım öğret</button></div>'+
   '<div id="derinSonuc" class="not" style="text-align:center;font-weight:700;font-size:15px;min-height:18px"></div>'+
   '<div id="ayrimDurum" class="not" style="text-align:center;font-weight:700;font-size:15px">Bağlan → başlat. Başlarken bobini metalsiz yerde / toprağın üstünde tut, kalibrasyon yapılır.</div>'+
   '<div id="ayrimHam" class="not" style="text-align:center;font-family:monospace;font-size:12px"></div>'+
   '<div class="satir ayarSatir" id="ayrimCihazAyar"><label>Kazanç (cihaz hassasiyeti)<input id="ayrimKazanc" type="range" min="0" max="100" step="20" value="100"></label><label>Eşik (cihazın kendi alt sınırı)<input id="ayrimEsik" type="range" min="0" max="100" step="20" value="0"></label><input id="ayrimLed" type="hidden" value="100"></div>'+
   '<div class="satir ayarSatir"><label>Derinlik<select id="ayrimDerin"><option value="1">DERİN (kazanç tam, eşik oto)</option><option value="0">Normal (elle sınır)</option></select></label></div><div class="satir ayarSatir"><div id="ayrimAyarNot" class="not" style="font-size:13px;margin:0"></div></div><div class="satir ayarSatir"><label>Ses<select id="ayrimSes"><option value="1">Açık (demirli kalın, demir dışı ince)</option><option value="0">Kapalı</option></select></label><label>Bobin çapı (derinlik hesabı)<select id="ayrimBobinCap"><option value="20">20 cm</option><option value="25">25 cm</option><option value="30" selected>30 cm</option><option value="38">38 cm</option><option value="45">45 cm</option><option value="60">60 cm</option><option value="100">1 m çerçeve</option></select></label><label>Derin / büyük kanal<select id="ayrimDerinKanal"><option value="1">Açık (yavaş büyük sinyali de yakalar)</option><option value="0">Kapalı</option></select></label><label>Metal türünü söyle<select id="ayrimKonus"><option value="0">Söyleme (sadece durum)</option><option value="1">Demir / renkli metal de</option></select></label><label id="ayrimSozEt">Algılama sınırı (güç)<input id="ayrimSoz" type="range" min="3" max="60" step="1" value="5"></label></div>'+
   '<div class="not" style="font-size:12px"><b>Sürüm 60:</b> <b>⬇ DERİN / BÜYÜK SİNYAL</b> = normal eşiğin altında kalan yavaş, geniş sinyal (derindeki boru, küp, büyük demir); kalın kesik "bom bom" sesiyle öter. <b>🧪 Derin ayrım öğret</b>: bilinen bir demiri (ör. boru) sonra demir olmayan bir metali zayıf sinyal verecek uzaklıktan 10\'ar sn geçir; cihaz ayırabiliyorsa derinde de “Demir / Renkli metal” der, ayıramıyorsa açıkça söyler ve tür uydurmaz. <b>📏 Derinlik + boyut ölç</b>: sinyalin en güçlü yerinde bobini yerde, sonra 1 karış (20 cm), sonra 2 karış (40 cm) yukarıda sabit tut; program küçük cisim / boru / büyük cisim için ayrı derinlik söyler (tahmindir). Bobin çapını ayarlardan seç.</div>'+
   '<div class="not" style="font-size:12px">Bu, G-Portal\'ın "Gelişmiş Tarama"sının aynısı: komutlar ve paket düzeni G-Portal\'ın kendi kodundan alındı. Güç ve DEMİRLİ / DEMİR DIŞI kararını <b>cihaz</b> veriyor, program gösteriyor. Kazanç / Eşik / Led değiştirilince cihaza gönderilir (⚙). Kalibrasyon = G-Portal\'daki "Kalibrasyon" (toprak dengesi).</div>';
  bb.insertBefore(p,det);
  let acik=false,iz=[],olay=null,sonSoz=0,sonPk=0,ayarGitti=false;
  // DEMİRİ SUSTUR (Sürüm 30): açıkken DEMİRLİ kararlı sinyalde ses yok, konuşma yok; demir dışında öter. Telefonda hatırlanır.
  let demirSus=false;try{demirSus=localStorage.getItem('gr4DemirSus')==='1';}catch(e){}
  function susYaz(){const b=$a('demirSusBtn');b.textContent=demirSus?'🔇 DEMİR SUSTURULDU — sadece demir dışı öter':'🔊 Demir sesi: AÇIK (her metal öter)';b.className=demirSus?'sari':'ikinci';b.style.flex='1';b.style.fontSize='16px';}
  susYaz();$a('demirSusBtn').onclick=()=>{demirSus=!demirSus;try{localStorage.setItem('gr4DemirSus',demirSus?'1':'0');}catch(e){}susYaz();konus(demirSus?'Demir susturuldu.':'Demir sesi açık.');};
  const sus=ms=>new Promise(r=>setTimeout(r,ms));
  let idle=[],idleF=[];
  /* Sürüm 60: DERİN / BÜYÜK HEDEF — boştaki güç (g0), ferro (f0) ve gürültü (s0) kalibrasyonda ölçülür; zemin (base) hedef yokken yavaşça izlenir */
  let g0=null,f0=null,s0=8,pkHiz=20,base=null,fbase=null,sEma=0,sigS=3,tPrev=0,dOlay=null,ciftler=[],kt=null,dSoz=0,ogrD=null;
  const M=()=>window.__bobinMat;
  let DA=null;try{DA=JSON.parse(localStorage.getItem('gr4DerinAyrim')||'null');}catch(e){}
  async function kal(){try{await yaz([0x52,0x0B,0x42]);}catch(e){}try{log('⭕ Kalibrasyon: 52 0B 42');}catch(e){}
    $a('ayrimDurum').textContent='Kalibrasyon… bobini metalsiz yerde sabit tut';$a('ayrimDurum').style.color='#f2b134';
    idle=[];idleF=[];await sus(1600);const n=idle.length;
    if(!n){$a('ayrimDurum').textContent='⚠ Bobin takılı değil ya da veri gelmiyor — kalibrasyon yapılamadı';$a('ayrimDurum').style.color='#ff6b4a';konus('Bobin takılı değil ya da veri gelmiyor. Kalibrasyon yapılamadı.');return false;}
    const so=idle.slice().sort((a,b)=>a-b),m=so[n>>1],p95=so[Math.min(n-1,Math.floor(n*0.95))],sin=+$a('ayrimSoz').value*10;
    // oto eşik: boştaki gürültünün hemen üstü (en az 12 = ekranda ~1)
    { const so2=idleF.slice().sort((a,b)=>a-b),mad=so.map(x=>Math.abs(x-m)).sort((a,b)=>a-b)[n>>1];
      g0=m;f0=so2.length?so2[so2.length>>1]:0;s0=Math.max(2,1.4826*mad);pkHiz=Math.max(4,n/1.6);base=g0;fbase=f0;sEma=0;
      sigS=Math.max(1.5,s0*Math.sqrt(1/(2*0.6*pkHiz)));dOlay=null;try{log(`⭕ Boşta: güç ${g0} · ferro ${f0} · gürültü σ ${s0.toFixed(1)} · ${pkHiz.toFixed(0)} paket/sn`);}catch(e){} }
    otoSinir=Math.max(12,Math.round(p95+Math.max(6,(p95-m)*1.5)));try{log(`⭕ Oto eşik ${otoSinir} (boşta orta ${m}, %95 ${p95})`);}catch(e){}
    if(m<(derin()?Math.max(40,sin*0.6):sin*0.6)){$a('ayrimDurum').textContent=`Kalibrasyon yapıldı · toprak ayarı tuttu (boşta güç ${m}`+(derin()?` · derin eşik ${otoSinir}`:'')+')';$a('ayrimDurum').style.color='#3fb97a';konus('Kalibrasyon yapıldı. Toprak ayarı tuttu.');return true;}
    $a('ayrimDurum').textContent=`⚠ Toprak ayarı tutmadı (boşta güç ${m}) — bobini metalsiz yere tut, tekrar Kalibrasyon`;$a('ayrimDurum').style.color='#ff6b4a';
    konus('Toprak ayarı tutmadı. Bobini metalsiz yerde tutup tekrar kalibrasyon yap.');return false;}
  async function ayarGonder(){const dr=$a('ayrimDerin').value==='1',g=dr?100:+$a('ayrimKazanc').value,t=dr?0:+$a('ayrimEsik').value,l=100;ayarGitti=true;
    if(!acik)return;try{await yaz([0x52,0x0B,0x41,g,t,l]);log(`⭕ Ayar: kazanç ${g} · eşik ${t} · led ${l}`);}catch(e){}}
  // Sürüm 35 DERİN: ayarlar telefonda saklanır ve HER başlatmada cihaza gönderilir (kazanç 100, eşik 0 varsayılan)
  ['ayrimKazanc','ayrimEsik','ayrimLed','ayrimDerin','ayrimSoz','ayrimBobinCap','ayrimDerinKanal'].forEach(id=>{try{const v=localStorage.getItem('gr4A_'+id);if(v!==null)$a(id).value=v;}catch(e){}
    $a(id).addEventListener('change',()=>{try{localStorage.setItem('gr4A_'+id,$a(id).value);}catch(e){}});});
  ['ayrimKazanc','ayrimEsik','ayrimLed'].forEach(id=>$a(id).addEventListener('change',ayarGonder));
  // Sürüm 36: ayarlar sadeleşti. DERİN'de kazanç/eşik/sınır gizli (program en derine kendisi ayarlar); Normal'de görünür. Led = cihazın ışığı, algılamaya etkisi yok → kaldırıldı (100 gider).
  function ayarGorunum(){const d=$a('ayrimDerin').value==='1';$a('ayrimCihazAyar').style.display=d?'none':'';$a('ayrimSozEt').style.display=d?'none':'';
    $a('ayrimAyarNot').innerHTML=d?'<b>DERİN</b>: kazanç en yüksek, eşikler kalibrasyonda kendiliğinden kurulur. Ayarlanacak bir şey yok.'
      :'<b>Normal</b>: <b>Kazanç</b> yüksek = daha derin ama daha çok parazit. <b>Eşik</b> = cihazın zayıf sinyali kestiği yer (düşük = daha derin). <b>Algılama sınırı</b> = programın ötmeye başladığı güç (düşük = daha derin, fazla düşükse boşta öter). Değişiklik bobin çalışırken cihaza gider.';}
  $a('ayrimDerin').addEventListener('change',()=>{ayarGorunum();ayarGonder();});ayarGorunum();
  let otoSinir=0,yum=[];
  const derin=()=>$a('ayrimDerin').value==='1';
  const sinirAl=()=>derin()&&otoSinir?otoSinir:+$a('ayrimSoz').value*10;
  let tusT=0;
  // Sürüm 28 (gerçek deneme 30.11 16:36): güç ~800'ün üstünde DOYUYOR (825-842'de takılıyor) ve doymuşken ferro anlamsız
  //   (kola kutusu yakında +0,3…+0,9 "demirli" görünüyor). Karar = olayın DOYMAMIŞ (güç 50-799) ölçümlerinin oran ortancası;
  //   etiket, çubuk, ses ve konuşma hepsi AYNI karardan. Doyunca "ÇOK YAKIN" yazar.
  // Sürüm 32 (video 25601): dambıl uzakta güç 114 · ferro −12 · oran −0,11 → cihaz ZAYIF sinyalde demiri de EKSİ veriyor (kutu uzakta da −0,11).
  //   Güç 250 altındaki ölçümler türe KATILMAZ; sadece zayıf sinyal varsa 'ZAYIF — tür için yaklaştır' yazar, demir sustur bunu susturmaz.
  const DOYMA=800,ENAZ=250;
  const ortanca=a=>{const t=a.slice().sort((x,y)=>x-y);return t[t.length>>1];};
  function karar(o){if(!o||o.length<3)return null;const m=ortanca(o);return {m,tur:m>0.03?'Demir':m<-0.02?'Renkli metal':'Belirsiz'};}
  let ilkVeri=false,uzunT=-1e9;
  function isle(btn,ham,ferro){
    sonPk=performance.now();idle.push(ham);if(idle.length>200)idle.shift();idleF.push(ferro);if(idleF.length>200)idleF.shift();
    if(!ilkVeri){ilkVeri=true;konus('Bobin bağlı, veri geliyor.');}const guc=Math.min(100,Math.round(ham/10)),oran=ham>0?ferro/ham:0,doy=ham>=DOYMA;
    $a('ayrimHam').textContent=`güç ${ham} · ferro ${ferro} · oran ${oran.toFixed(2)} · tuş ${btn}`+(doy?' · DOYDU':'');
    if(btn===1&&performance.now()-tusT>3000){tusT=performance.now();$a('ayrimDurum').textContent='Cihazın tuşuyla kalibrasyon';$a('ayrimDurum').style.color='#3fb97a';}
    const sinir=sinirAl();yum.push(ham);if(yum.length>3)yum.shift();const hy=derin()?yum.reduce((a,b)=>a+b,0)/yum.length:ham;
    if(olay){olay.h=olay.h||[];olay.h.push([performance.now(),ham]);while(olay.h.length&&performance.now()-olay.h[0][0]>5000)olay.h.shift();}
    // Sürüm 34: 'bozuldu' sadece sinyal 15 sn sürer VE son 5 sn DÜZ ise (kayma); elde gezdirilen metal düz olmaz. En sık 60 sn'de bir.
    const duz=olay&&olay.h&&olay.h.length>5&&(()=>{const v=olay.h.map(x=>x[1]),mx=Math.max(...v),mn=Math.min(...v),ort=v.reduce((a,b)=>a+b,0)/v.length;return mx-mn<Math.max(30,ort*0.25);})();
    if(olay&&duz&&!kt&&!olcuyor&&performance.now()-olay.t0>15000&&performance.now()-uzunT>60000){uzunT=performance.now();$a('ayrimDurum').textContent='⚠ Toprak ayarı bozuldu (sinyal 15 sn düz duruyor — kayma) — metalsiz yerde Kalibrasyon';$a('ayrimDurum').style.color='#ff6b4a';konus('Toprak ayarı bozuldu. Metalsiz yerde kalibrasyon yap.');}
    if(hy>=(olay?sinir*0.6:sinir)){if(!olay)olay={t0:performance.now(),soz:false,f:[],o:[],g:0};olay.f.push(ferro);olay.g=Math.max(olay.g,ham);if(!doy&&ham>=ENAZ)olay.o.push(oran);}
    else if(olay){const k=karar(olay.o);try{log(`⭕ ${k?k.tur:'belirsiz'}${k?' · ID '+Math.round(k.m*100):''} · en yüksek güç ${olay.g} · ${olay.o.length} iyi ölçüm`);}catch(e){}olay=null;}
    // ---- Sürüm 60: yavaş DERİN / BÜYÜK kanal + zayıf sinyal ayrımı ----
    const tN=performance.now(),dt=Math.min(0.5,Math.max(0.005,(tN-(tPrev||tN))/1000));tPrev=tN;
    if(base==null){base=ham;fbase=ferro;}
    const dlt=ham-base;sEma+=(dlt-sEma)*Math.min(1,dt/0.6);
    if(kt)kt.push([dlt,ham]);
    if(ogrD)ogrD.c.push([dlt,ferro-fbase,ham]);
    const sakin=!olay&&!dOlay&&!kt&&!ogrD;
    if(sakin&&Math.abs(sEma)<3*sigS){const a=Math.min(1,dt/20);base+=(ham-base)*a;fbase+=(ferro-fbase)*a;
      const b=Math.min(1,dt/30),e=Math.min(Math.abs(sEma),3*sigS);sigS=Math.max(1.5,Math.sqrt((1-b)*sigS*sigS+b*e*e));}
    const kanal=$a('ayrimDerinKanal').value==='1';
    if(kanal&&!kt&&sEma>Math.max(4*sigS,3)){if(!dOlay)dOlay={t0:tN,mx:0,ok:false,soz:false};dOlay.mx=Math.max(dOlay.mx,sEma);if(tN-dOlay.t0>400)dOlay.ok=true;}
    else if(dOlay&&(sEma<2*sigS||!kanal)){if(dOlay.ok)try{log(`⬇ Derin/büyük sinyal bitti · en yüksek +${dOlay.mx.toFixed(0)} (gürültü ${sigS.toFixed(1)})`);}catch(e){}dOlay=null;}
    if((olay||dOlay)&&!doy&&dlt>Math.max(s0,3)){ciftler.push([dlt,ferro-fbase]);if(ciftler.length>400)ciftler.shift();}
    if(!olay&&!dOlay)ciftler=[];
    // zayıf sinyal türü: öğretilmiş derin ayrıma göre (yoksa söylemez)
    let zt=null;if(DA&&ciftler.length>=10&&M()){const e=M().egim(ciftler);if(e){const z=(e.b-DA.sinir)*DA.yon/Math.max(e.se,1e-4);zt={tur:z>2?'Demir':z<-2?'Renkli metal':'Belirsiz',b:e.b,z};}}
    window.__derin={sEma,sigS,base,g0,f0,s0,dOlay:!!(dOlay&&dOlay.ok),zt,DA};
    const k0=olay?karar(olay.o):null;
    const k=k0?k0:(olay&&zt&&zt.tur!=='Belirsiz'?{m:zt.b,tur:zt.tur,zayif:true}:null);
    /* Sürüm 59: TÜR TAHMİNİ (%) — 🎯 HEDEF ÖĞRET'te öğrettiğin metallerin ID'sine yakınlığa göre; uzaksa 'bilinmeyen' */
    let tah='',tah1='';if(k&&!k.zayif){try{const HL=(JSON.parse(localStorage.getItem('gr4Hedefler3')||'[]')||[]).filter(h=>h&&!h.bos&&isFinite(h.aci));if(HL.length){const id=k.m*100,sg=h=>Math.max(3,(h.tol||6)/1.5);const L=HL.map(h=>({ad:h.ad,l:Math.exp(-0.5*((id-h.aci)/sg(h))**2)/sg(h)}));const s0=HL.reduce((a,h)=>a+sg(h),0)/HL.length,l0=Math.exp(-0.5*2.5*2.5)/s0,T=L.reduce((a,x)=>a+x.l,0)+l0;L.sort((a,b)=>b.l-a.l);const P=L.map(x=>({ad:x.ad,p:Math.round(100*x.l/T)})).filter(x=>x.p>=5).slice(0,3);tah=P.map(x=>`${x.ad} %${x.p}`).concat([`bilinmeyen %${Math.round(100*l0/T)}`]).join(' · ');if(P.length&&P[0].p>=40)tah1=`${P[0].ad} yüzde ${P[0].p}`;window.__tahmin={id:Math.round(id),tah};}}catch(e){}}
    const tur=k?k.tur:null,demir=tur==='Demir',renk=tur==='Renkli metal';
    iz.push(demir?-guc:renk?guc:0);if(iz.length>300)iz.shift();
    $a('ayrimGuc').textContent=guc;
    try{const te=$a('ayrimTahmin');if(te)te.textContent=olay&&k?(tah?'Tahmin: '+tah:'Yüzdeli tahmin için aşağıda 🎯 HEDEF ÖĞRET ile bildiğin metalleri öğret'):'';}catch(e){}
    const cub=$a('ayrimCubuk'),w=Math.min(50,guc/2);
    if(olay&&demir&&demirSus){cub.style.width=w+'%';cub.style.left=(50-w)+'%';cub.style.background='#5a3a36';$a('ayrimId').textContent='demir (susturuldu)';$a('ayrimId').style.color='#8da0b3';}
    else if(olay&&(demir||renk)){cub.style.width=w+'%';cub.style.left=demir?(50-w)+'%':'50%';cub.style.background=demir?'#ff6b4a':'#f2b134';
      $a('ayrimId').textContent=(demir?'DEMİRLİ':'DEMİR DIŞI')+(k.zayif?' (zayıf sinyal)':` · ID ${Math.round(k.m*100)}`)+(doy?' · ÇOK YAKIN':'');$a('ayrimId').style.color=demir?'#ff6b4a':'#f2b134';}
    else if(olay&&!(dOlay&&dOlay.ok&&!k&&olay.g<ENAZ)){cub.style.width=w+'%';cub.style.left='50%';cub.style.background='#8da0b3';$a('ayrimId').textContent=doy?'ÇOK YAKIN — biraz uzaklaştır':(k?`belirsiz · ID ${Math.round(k.m*100)}`:(olay.g<ENAZ?'ZAYIF — tür için yaklaştır':'bakıyor…'));$a('ayrimId').style.color='';}
    else if(dOlay&&dOlay.ok&&(!olay||(!k&&olay.g<ENAZ))){const w2=Math.min(50,8+sEma/Math.max(1,sinir)*40);cub.style.width=w2+'%';cub.style.left=zt&&zt.tur==='Demir'?(50-w2)+'%':'50%';cub.style.background='#7c5cff';
      $a('ayrimId').textContent='⬇ DERİN / BÜYÜK SİNYAL'+(zt?(zt.tur==='Belirsiz'?' · tür belirsiz':' · '+zt.tur.toUpperCase()+'?'):(DA?' · bakıyor…':' · tür için 🧪 öğret'));$a('ayrimId').style.color='#a78bfa';
      if(!dOlay.soz&&tN-dSoz>6000){dOlay.soz=true;dSoz=tN;konus(zt&&zt.tur!=='Belirsiz'?'Derin büyük sinyal. '+zt.tur+' olabilir.':'Derin büyük sinyal.');}}
    else{cub.style.width='0';$a('ayrimId').textContent='—';$a('ayrimId').style.color='';}
    // konuşma: karar çıkar çıkmaz (≥3 iyi ölçüm), olay başına bir kez; tür değişirse beklemeden
    if(olay&&(demir||renk)&&!(demir&&demirSus)&&!olay.soz&&$a('ayrimKonus').value==='1'){const t=performance.now();if(t-sonSoz>2000||tur!==window.__sonTur){olay.soz=true;sonSoz=t;window.__sonTur=tur;konus(tah1?tur+'. '+tah1:tur);}}
    try{if($a('ayrimSes').value==='1'&&kaz&&osc&&olay&&guc>0&&!(demirSus&&(demir||(!k&&olay.g>=ENAZ)))){const v=Math.min(0.5,0.1+guc/220),fr=demir?200+guc*3:renk?600+guc*6:400+guc*2;
        kaz.gain.setTargetAtTime(v,actx.currentTime,0.03);osc.frequency.setTargetAtTime(fr,actx.currentTime,0.05);}
      else if($a('ayrimSes').value==='1'&&kaz&&osc&&!olay&&dOlay&&dOlay.ok&&!(demirSus&&zt&&zt.tur==='Demir')){const on=Math.floor(tN/260)%2===0; // derin: kalın kesik "bom bom"
        osc.frequency.setTargetAtTime(150+Math.min(80,sEma),actx.currentTime,0.03);kaz.gain.setTargetAtTime(on?0.35:0.04,actx.currentTime,0.02);}
      else if(kaz)kaz.gain.setTargetAtTime(0,actx.currentTime,0.03);}catch(e){}
  }
  function ciz(){const c=$a('ayrimIz');if(!c||!acik)return;const W=c.clientWidth||250,H=70;c.width=W;c.height=H;const g=c.getContext('2d');
    g.strokeStyle='#33414f';g.beginPath();g.moveTo(0,H/2);g.lineTo(W,H/2);g.stroke();
    g.beginPath();iz.forEach((v,i)=>{const x=i/299*W,y=H/2-v/100*(H/2-3);i?g.lineTo(x,y):g.moveTo(x,y);});g.strokeStyle='#e8eef4';g.lineWidth=1.5;g.stroke();
    g.fillStyle='#8da0b3';g.font='10px system-ui';g.fillText('↑ demir dışı   ↓ demirli',4,10);}
  setInterval(ciz,120);
  const eski=window.__pkDinle;
  window.__pkDinle=b=>{if(eski)eski(b);if(!acik||b.length<6||b[0]!==0x0B)return;let f=b[4]|(b[5]<<8);if(f>=0x8000)f-=0x10000;isle(b[1],b[2]|(b[3]<<8),f);};
  async function basla(){
    if(acik){acik=false;$a('ayrimBtn').textContent='▶ Bobin dedektörü başlat';$a('ayrimBtn').className=$a('ayrimBtn').className.replace(/\btehlike\b/,'yesil');$a('ayrimDengeBtn').disabled=true;
      $a('derinOlcBtn').disabled=true;$a('derinOgretBtn').disabled=true;kt=null;ogrD=null;
      try{if(kaz)kaz.gain.value=0;await yaz([0x4D,0x00]);}catch(e){}return;}
    if(typeof kKomut==='undefined'||!kKomut||!cihaz||!cihaz.gatt.connected){uyar('Önce GR-4\'e bağlan.');konus('Önce GR-4e bağlan.');return;}
    try{if(dedAcik)dedBasla();if(bbAcik)await bobinBasla();}catch(e){}
    dedSesHazir();try{actx&&actx.resume();}catch(e){}
    acik=true;iz=[];olay=null;ilkVeri=false;$a('ayrimBtn').textContent='■ Durdur';$a('ayrimBtn').className=$a('ayrimBtn').className.replace(/\byesil\b/,'tehlike');$a('ayrimDengeBtn').disabled=false;
    $a('ayrimDurum').textContent='Başlatılıyor… bobini metalsiz yerde tut';$a('ayrimDurum').style.color='#f2b134';
    try{await yaz([0x4D,0x0B]);}catch(e){}
    await sus(600);await ayarGonder();
    await sus(300);await kal();$a('derinOlcBtn').disabled=false;$a('derinOgretBtn').disabled=false;
    sonPk=performance.now();let uy=0;const tok=window.__bbTok=(window.__bbTok||0)+1;
    (async()=>{while(acik&&tok===window.__bbTok){await sus(1000);const t=performance.now();if(acik&&t-sonPk>3000&&t-uy>15000){uy=t;konus(ilkVeri?'Dikkat. Bobinden veri kesildi. Bobin çıktı mı?':'Bobin takılı değil ya da veri gelmiyor.');
      $a('ayrimDurum').textContent='⚠ Bobinden veri gelmiyor — bobin takılı mı?';$a('ayrimDurum').style.color='#ff6b4a';try{await yaz([0x4D,0x0B]);}catch(e){}}}})();
  }
  $a('ayrimBtn').onclick=basla;$a('ayrimDengeBtn').onclick=kal;
  /* ===== Sürüm 60: 📏 DERİNLİK + BOYUT (bobin kaldırma testi: yerde · 20 cm · 40 cm) ===== */
  const ort=a=>{const t=a.slice().sort((x,y)=>x-y);return t.length?t[t.length>>1]:0;};
  const cm=c=>c>=100?(c/100).toFixed(1).replace('.',',')+' m':Math.max(0,Math.round(c/5)*5)+' cm';
  const cmS=c=>c>=100?(c/100).toFixed(1).replace('.',' virgül ')+' metre':Math.max(0,Math.round(c/5)*5)+' santim';
  const dsY=(t,r)=>{$a('derinSonuc').textContent=t;$a('derinSonuc').style.color=r||'#f2b134';try{log('📏 '+t);}catch(e){}};
  async function tut(soz,yazi){dsY(yazi);konus(soz);await sus(2600);kt=[];await sus(2200);const v=kt;kt=null;
    const d=v.map(x=>x[0]),A=ort(d),mad=ort(d.map(x=>Math.abs(x-A)))*1.4826,se=Math.max(s0,mad)/Math.sqrt(Math.max(1,d.length/3));
    return {A,se,n:d.length,doy:v.some(x=>x[1]>=DOYMA)};}
  let olcuyor=false;
  $a('derinOlcBtn').onclick=async()=>{if(!acik||olcuyor)return;olcuyor=true;$a('derinOlcBtn').disabled=true;
    try{const a=(+$a('ayrimBobinCap').value||30)/2;
      const y0=await tut('Bobini sinyalin en güçlü yerinde, yere yakın sabit tut.','1/3: bobini sinyalin EN GÜÇLÜ yerinde, yere yakın sabit tut…');
      if(!acik)return;if(y0.n<5){dsY('⚠ Veri gelmedi, ölçülemedi.','#ff6b4a');konus('Veri gelmedi.');return;}
      if(y0.doy){dsY(`Sinyal DOYDU (çok güçlü) → cisim sığ ya da çok yakın. Bobini 20 cm yukarıdan tutup tekrar dene; doymayan yerde ölçülür.`,'#f2b134');konus('Sinyal doydu. Cisim çok yakın. Bobini biraz yukarıdan tutup tekrar dene.');return;}
      if(y0.A<Math.max(6*y0.se,3*s0)){dsY(`Sinyal çok zayıf (+${y0.A.toFixed(0)}, gürültü ${y0.se.toFixed(1)}) — derinlik ölçülemez. Önce sinyalin en güçlü yerini bul.`,'#ff6b4a');konus('Sinyal çok zayıf, derinlik ölçülemedi.');return;}
      const y1=await tut('Şimdi bobini dümdüz bir karış, yirmi santim yukarı kaldır, sabit tut.','2/3: bobini dümdüz 1 KARIŞ (20 cm) yukarı kaldır, sabit tut…');if(!acik)return;
      const y2=await tut('Şimdi iki karış, kırk santim yukarı kaldır, sabit tut.','3/3: bobini dümdüz 2 KARIŞ (40 cm) yukarı kaldır, sabit tut…');if(!acik)return;
      const B=M();let t,ses;
      if(y1.A>=y0.A*0.95){t=`Kaldırınca sinyal azalmadı (yerde +${y0.A.toFixed(0)}, 20 cm'de +${y1.A.toFixed(0)}) → zemin ayarı kaymış olabilir: metalsiz yerde ⚖ Kalibrasyon yapıp tekrar dene.`;ses='Kaldırınca sinyal azalmadı. Kalibrasyon yapıp tekrar dene.';dsY(t,'#ff6b4a');konus(ses);return;}
      if(y1.A<2*y1.se){const u=B.ustSinir(y0.A,2*y1.se,20,a,3);t=`20 cm kaldırınca sinyal tamamen söndü → cisim SIĞ ve küçük: en çok ≈ ${cm(u)} (yerde +${y0.A.toFixed(0)}).`;ses=`Cisim sığ ve küçük. En çok ${cmS(u)}.`;dsY(t,'#3fb97a');konus(ses);return;}
      const r=B.derinCoz({A0:y0.A,A1:y1.A,A2:Math.max(y2.A,0.01),s0:y0.se,s1:y1.se,s2:y2.se,h1:20,h2:40,a,yer:3});
      const ham=` · ölçüm: yerde +${y0.A.toFixed(0)}, 20 cm +${y1.A.toFixed(0)}, 40 cm +${y2.A.toFixed(0)}`;
      if(r.guvenli&&y2.A>2*y2.se){t=`Tahmini derinlik ≈ ${cm(r.orta)} (aralık ${cm(r.lo)}–${cm(r.hi)}) · ${r.boyut} (düşüş üssü ${r.nOrta.toFixed(1)})`+ham;
        ses=`Tahmini derinlik yaklaşık ${cmS(r.orta)}. ${r.boyut.split(' (')[0]}.`;dsY(t,'#3fb97a');}
      else{t=`Tahmini derinlik (cismin boyuna göre): küçük cisimse ≈ ${cm(r.kucuk)} · BORU / uzun cisimse ≈ ${cm(r.boru)} · çok büyük / geniş cisimse ≈ ${cm(r.buyuk)}`+(r.boyut&&r.basari>=0.5?` · ölçüm en çok "${r.boyut.split(' (')[0]}"e uyuyor`:'')+ham;
        ses=`Küçük cisimse yaklaşık ${cmS(r.kucuk)}. Boru gibi uzun cisimse yaklaşık ${cmS(r.boru)}. Çok büyük cisimse yaklaşık ${cmS(r.buyuk)}.`;dsY(t,'#3fb97a');}
      konus(ses);}
    finally{olcuyor=false;kt=null;uzunT=performance.now();if(olay)olay.t0=performance.now();if(acik)$a('derinOlcBtn').disabled=false;}};
  /* ===== Sürüm 60: 🧪 DERİN AYRIM ÖĞRET — zayıf sinyalde demir / demir dışı ayrımı, bu cihazla ve bu toprakta ölçülerek ===== */
  async function topla(soz,yazi){dsY(yazi);konus(soz);await sus(1500);ogrD={c:[]};await sus(10000);const c=ogrD.c;ogrD=null;
    return c.filter(x=>x[0]>3*s0&&x[2]<DOYMA&&x[2]<ENAZ*2).map(x=>[x[0],x[1]]);}
  $a('derinOgretBtn').onclick=async()=>{if(!acik||olcuyor)return;olcuyor=true;$a('derinOgretBtn').disabled=true;
    try{const c1=await topla('Bilinen bir demiri, mesela boruyu ya da dambılı, sinyal zayıf olacak uzaklıktan on saniye boyunca birkaç kez geçir.','1/2: bilinen DEMİRİ (boru, dambıl) ZAYIF sinyal verecek uzaklıktan 10 sn boyunca birkaç kez geçir…');if(!acik)return;
      const c2=await topla('Şimdi demir olmayan bir metali, mesela alüminyum kutuyu ya da bakırı, aynı şekilde geçir.','2/2: şimdi DEMİR OLMAYAN metali (alüminyum kutu, bakır, pirinç) aynı uzaklıktan 10 sn geçir…');if(!acik)return;
      const B=M(),e1=B.egim(c1),e2=B.egim(c2);
      if(!e1||!e2||e1.n<8||e2.n<8){dsY(`⚠ Yeterli zayıf sinyal toplanmadı (demir ${c1.length}, demir dışı ${c2.length} ölçüm). Metali biraz yaklaştırıp tekrar dene.`,'#ff6b4a');konus('Yeterli sinyal toplanmadı. Tekrar dene.');return;}
      const fark=Math.abs(e1.b-e2.b),ss=Math.sqrt(e1.se**2+e2.se**2);
      if(fark<3*ss){DA=null;try{localStorage.removeItem('gr4DerinAyrim');}catch(e){}
        dsY(`Bu cihaz zayıf sinyalde demiri ayıramıyor (demir ${e1.b.toFixed(3)}, demir dışı ${e2.b.toFixed(3)}, fark gürültü içinde). Derin sinyalde tür SÖYLENMEYECEK — tür için yaklaştır.`,'#ff6b4a');konus('Zayıf sinyalde ayrım yapılamıyor. Derin sinyalde tür söylenmeyecek.');return;}
      DA={bd:e1.b,br:e2.b,sinir:(e1.b+e2.b)/2,yon:Math.sign(e1.b-e2.b),tarih:new Date().toISOString().slice(0,10)};try{localStorage.setItem('gr4DerinAyrim',JSON.stringify(DA));}catch(e){}
      dsY(`✅ Derin ayrım öğrenildi: demir ${e1.b.toFixed(3)} · demir dışı ${e2.b.toFixed(3)} (ayrım güveni ${(fark/ss).toFixed(1)}). Zayıf ve derin sinyalde de tür söylenecek.`,'#3fb97a');konus('Derin ayrım öğrenildi.');}
    finally{olcuyor=false;ogrD=null;if(acik)$a('derinOgretBtn').disabled=false;}};
  ['kesifBtn','kesif2Btn'].forEach(id=>{const b=$a(id);if(b)b.addEventListener('click',()=>{if(acik)basla();},true);});
  document.querySelectorAll('#sekme button[data-s="sensor"]').forEach(b=>b.addEventListener('click',()=>{if(acik)basla();}));
  window.__ayrim=()=>({acik,id:$a('ayrimId').textContent,guc:$a('ayrimGuc').textContent,son:iz[iz.length-1]}); // test için
})();
