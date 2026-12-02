// ===== TAKILI PARÇA (Sürüm 49): 3D görüntüleme sensörü mü, bobin mi? =====
// GR-4'ün takılı parçayı Bluetooth'ta nasıl bildirdiği henüz bilinmiyor (gerçek bobinle kayıt yok).
// Bu yüzden iki şey yapar:
//  1) CANLI UYARI: gelen veriye bakar. Sensör sekmesinde 3D akış (4D-04) istendiği hâlde 0x04 paketi gelmiyor ya da değer donmuşsa
//     "görüntüleme sensörü takılı değil gibi (bobin takılı olabilir)" der. Bobin sekmesinde 0x04 sensör paketleri akıyorsa "bobin değil, sensör takılı" der.
//  2) PARÇA TANIMA TESTİ: sesli adımlarla sensör takılıyken ve bobin takılıyken cihazın gönderdiği HER paketi kaydeder → CSV → 📤 Claude'a gönder.
(function(){
  const bag=[...document.querySelectorAll('.kart')].find(k=>/BAĞLAN/.test((k.querySelector('h2')||{}).textContent||''));
  if(!bag||typeof yaz!=='function')return;
  const kutu=document.createElement('div');kutu.id='parcaKutu';
  kutu.innerHTML='<div id="parcaDurum" style="font-weight:800;font-size:15px;padding:8px 10px;border-radius:10px;background:#1b2633;margin-top:8px">🔌 Takılı parça: bağlanınca bakılır</div>'+
    '<div class="satir" style="margin-top:6px"><button id="parcaTestBtn" class="ikinci" disabled>🔬 Parça tanıma testi (Claude\'a gönder)</button></div>'+
    '<div id="parcaTestYazi" class="not" style="display:none"></div>';
  bag.appendChild(kutu);
  const $q=id=>document.getElementById(id);
  // --- paketleri dinle (paketGeldi her paketi önce buraya verir) ---
  const halka=[];let testKayit=null;
  const eskiDinle=window.__pkDinle;
  window.__pkDinle=b=>{try{eskiDinle&&eskiDinle(b);}catch(e){}const t=performance.now();halka.push([t,b[0],b.length>=4?(b[2]|(b[3]<<8)):null]);while(halka.length&&t-halka[0][0]>3000)halka.shift();
    if(testKayit)testKayit.p.push([Math.round(t-testKayit.t0),testKayit.adim,'←',Array.from(b)]);};
  // --- gönderilen komutları da kaydet (yaz'ı sar) ---
  let son3D=0;const eskiYaz=yaz;
  yaz=async function(k){try{if(k&&k[0]===0x4D&&k[1]===0x04)son3D=performance.now();if(testKayit)testKayit.p.push([Math.round(performance.now()-testKayit.t0),testKayit.adim,'→',Array.from(k)]);}catch(e){}return eskiYaz.apply(this,arguments);};
  const bagli=()=>{try{return !!(cihaz&&cihaz.gatt&&cihaz.gatt.connected&&kKomut);}catch(e){return false;}};
  const sekme=()=>{try{return localStorage.getItem('dedSekme')||'sensor';}catch(e){return 'sensor';}};
  let sonKarar='',sonKonus=0;
  function karar(){const d=$q('parcaDurum');$q('parcaTestBtn').disabled=!bagli()||!!testKayit;
    if(!bagli()){d.textContent='🔌 Takılı parça: bağlı değil';d.style.background='#1b2633';sonKarar='';return;}
    if(testKayit)return;
    const t=performance.now(),s=halka.filter(p=>t-p[0]<2000);const s04=s.filter(p=>p[1]===0x04&&p[2]!=null).map(p=>p[2]);
    const bb=(typeof bbBas!=='undefined'&&bbBas!=null)?s.filter(p=>p[1]===bbBas&&bbBas!==0x04).length:0;
    const ort=s04.length?s04.reduce((a,b)=>a+b,0)/s04.length:0,sd=s04.length>1?Math.sqrt(s04.reduce((a,b)=>a+(b-ort)**2,0)/s04.length):0;
    const uc=s04.length&&(s04.every(v=>v===0)||s04.every(v=>v>=65000));
    let k,metin,renk;
    if(sekme()==='bobin'){
      if(bb>=3){k='bobin';metin=`⭕ Takılı parça: BOBİN (bobin verisi geliyor, ${Math.round(bb/2)} paket/sn)`;renk='#1f5f3a';}
      else if(s04.length>=4&&sd>0.5){k='sensor_bobinde';metin='⚠ Bobin sekmesindesin ama 3D SENSÖR verisi geliyor → takılı olan BOBİN DEĞİL, görüntüleme sensörü. Sensör sekmesine geç.';renk='#7a3a10';}
      else{k='bobin_yok';metin='❓ Bobin verisi yok: bobin takılı mı? Bobin modu bulunmadıysa "Bobin modunu bul" — ya da 🔬 testi yapıp bana gönder.';renk='#5a4a10';}
    }else{
      if(t-son3D<3000){d.textContent='🔌 Takılı parça: bakılıyor…';d.style.background='#1b2633';return;}
      if(s04.length>=4&&sd>0.5&&!uc){k='sensor';metin=`🧲 Takılı parça: 3D GÖRÜNTÜLEME SENSÖRÜ (veri akıyor, ${Math.round(s04.length/2)} paket/sn)`;renk='#1f5f3a';}
      else if(s04.length>=4){k='donuk';metin=`⚠ Sensör verisi DONMUŞ (hep ${(ort/16).toFixed(0)}${uc?', uçta':''}) → görüntüleme sensörü takılı değil ya da bozuk; BOBİN takılı olabilir. Bobin sekmesine geç ya da 🔬 testi yap.`;renk='#7a3a10';}
      else if(s.length>0){k='baska';metin='⚠ Cihazdan veri geliyor ama sensör verisi değil → GÖRÜNTÜLEME SENSÖRÜ TAKILI DEĞİL gibi (bobin takılı olabilir). Bobin sekmesine geç ya da 🔬 testi yap.';renk='#7a3a10';}
      else{k='hic';metin='⚠ GR-4\'ten hiç veri gelmiyor: parça takılı mı, cihaz açık mı? Takılı parçayı çıkarıp yeniden tak.';renk='#7a1f1f';}}
    d.textContent=metin;d.style.background=renk;
    if(k!==sonKarar){const once=sonKarar;sonKarar=k;if(once&&t-sonKonus>2500){sonKonus=t;
      const s2={sensor:'Görüntüleme sensörü takılı.',bobin:'Bobin takılı.',sensor_bobinde:'Dikkat. Bobin değil, görüntüleme sensörü takılı.',donuk:'Dikkat. Sensör verisi donmuş. Bobin takılı olabilir.',baska:'Dikkat. Görüntüleme sensörü takılı değil gibi.',bobin_yok:'Bobin verisi yok.',hic:'Dikkat. G R 4ten veri gelmiyor.'}[k];
      if(s2)konus(s2);log('🔌 '+metin);}}}
  setInterval(karar,1000);
  // --- 🔬 PARÇA TANIMA TESTİ ---
  const yazT=m=>{$q('parcaTestYazi').style.display='block';$q('parcaTestYazi').innerHTML=m;};
  let devam=null;const dugmeBekle=(metin)=>new Promise(ok=>{yazT(metin+'<br><button id="parcaDevam" class="yesil" style="margin-top:6px;width:100%;padding:12px">✔ Tamam, taktım → devam</button>');
    $q('parcaDevam').onclick=()=>ok();devam=ok;});
  async function adim(ad,sn,komutlar){testKayit.adim=ad;for(const k of komutlar){await yaz(k);await bekle(Math.round(sn*1000/komutlar.length));}}
  async function test(){if(!bagli()){uyar('Önce GR-4\'e bağlan.');return;}
    try{if(typeof dedAcik!=='undefined'&&dedAcik)dedBasla();if(typeof bbAcik!=='undefined'&&bbAcik)await bobinBasla();}catch(e){}
    testKayit={t0:performance.now(),adim:'0',p:[]};karar();$q('parcaDurum').textContent='🔬 Parça tanıma testi sürüyor…';
    try{
      konus('Parça tanıma testi. Önce görüntüleme sensörünü tak.');await dugmeBekle('1/3 · <b>Görüntüleme sensörünü (3D sonda) tak</b>, metalden uzak tut.');
      yazT('1/3 · Sensör kaydediliyor (8 sn)…');konus('Sensör kaydediliyor. Sabit tut.');
      await adim('1_SENSOR_bilgi',1,[K_BILGI]);await adim('1_SENSOR_3D',4,[K_3D]);await adim('1_SENSOR_dur',0.5,[K_DUR]);
      await adim('1_SENSOR_bilgi2',1,[K_BILGI]);
      konus('Şimdi sensörü çıkar, bobini tak.');await dugmeBekle('2/3 · <b>Sensörü çıkar, BOBİNİ tak.</b> Bobini metalden uzak, yerden yukarıda tut.');
      testKayit.adim='2_TAKMA_SONRASI';await bekle(1500);
      yazT('2/3 · Bobin kaydediliyor (~15 sn)…');konus('Bobin kaydediliyor. Sabit tut.');
      await adim('2_BOBIN_bilgi',1,[K_BILGI]);await adim('2_BOBIN_3D',3,[K_3D]);await adim('2_BOBIN_dur',0.5,[K_DUR]);
      for(const m of (typeof BB_ADAY!=='undefined'?BB_ADAY:[2,3,5,6,7,8])){await adim('2_BOBIN_4D'+m.toString(16).padStart(2,'0'),1.4,[[0x4D,m]]);await adim('2_BOBIN_dur',0.35,[K_DUR]);}
      konus('Şimdi bobinin altına bir demir parçası getir, sonra uzaklaştır.');yazT('3/3 · <b>Bobinin altına bir demir (anahtar, çivi) getir, uzaklaştır</b> — 6 sn…');
      await adim('3_BOBIN_METAL_3D',3,[K_3D]);
      if(typeof bbMod!=='undefined'&&bbMod!=null&&bbMod!==4){await adim('3_BOBIN_METAL_kayitliMod',3,[[0x4D,bbMod]]);}else await bekle(3000);
      await adim('3_son',0.5,[K_DUR]);
    }catch(e){log('Parça testi hatası: '+e);}
    const T=testKayit;testKayit=null;devam=null;
    const satir=T.p.map(([ms,ad,yon,b])=>{const s=String.fromCharCode(...b.filter(x=>x>=32&&x<127));return `${ms},${ad},${yon},${b.length},${b.map(x=>x.toString(16).padStart(2,'0')).join(' ')},"${s.replace(/"/g,"'")}"`;});
    const ozet={};T.p.forEach(([ms,ad,yon,b])=>{if(yon!=='←')return;const k=ad.split('_').slice(0,2).join('_')+' bas '+b[0].toString(16).padStart(2,'0');ozet[k]=(ozet[k]||0)+1;});
    const metin='zaman_ms,adim,yon,uzunluk,hex,ascii\n'+satir.join('\n')+'\n\n# ozet (adim, paket basi: sayi)\n'+Object.entries(ozet).map(([k,v])=>'# '+k+': '+v).join('\n')+'\n';
    const d=new Date(),p=n=>String(n).padStart(2,'0');const ad=`${p(d.getDate())}.${p(d.getMonth()+1)}.${d.getFullYear()} ${p(d.getHours())}.${p(d.getMinutes())} GR4 PARCA TANIMA TESTI.csv`;
    const f=new File([metin],ad,{type:'text/csv'});
    yazT(`✔ Test bitti: ${T.p.length} satır. <b>📤 Gönder</b>'e bas, Claude'u seç.<br><button id="parcaGonder" class="yesil" style="margin-top:6px;width:100%;padding:12px">📤 Gönder (Claude / Telegram)</button>`);
    konus('Test bitti. Gönder düğmesine bas, Claudeu seç.');log('🔬 Parça tanıma testi bitti: '+T.p.length+' satır');
    $q('parcaGonder').onclick=async()=>{try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'GR-4 parça tanıma testi'});return;}}catch(e){if(e&&e.name==='AbortError')return;}
      const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=ad;document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),800);yazT('Dosya İndirilenler\'e kaydedildi: '+ad);};
    window.__parcaSon=metin;karar();
    try{if(sekme()==='sensor')await yaz(K_3D);}catch(e){}}
  $q('parcaTestBtn').onclick=test;
  window.__parca={karar,durum:()=>({sonKarar,metin:$q('parcaDurum').textContent}),test,devam:()=>devam&&devam()};
})();
