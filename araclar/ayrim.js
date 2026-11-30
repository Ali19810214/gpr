// ===== BOBİN AYRIM DEDEKTÖRÜ (Sürüm 22) =====
// Keşif 2 (30.11.2026, bıçak + alüminyum kutu) bulgusu: GR-4'e 4D05 sorulunca bobin değeri döner ("05 00 LL HH").
// Komut tekrar tekrar sorulunca sürekli akar (~25/sn). Boşta ~1519; DEMİR (bıçak) → değer DÜŞER (−30);
// RENKLİ (alüminyum) → değer YÜKSELİR (+11). Ayrım = sapmanın yönü. (Altın/bakır ve derin hedef henüz denenmedi.)
(function(){
  const bb=document.getElementById('bbKart');if(!bb)return;
  const $a=id=>document.getElementById(id);
  // eski bobin araçlarını + keşfi katlanır kutuya al
  const det=document.createElement('details');det.id='bbEskiDet';det.innerHTML='<summary style="font-weight:700;padding:6px 0">🔧 Araçlar (keşif kaydı, eski bobin)</summary>';
  [...bb.children].filter(e=>e.tagName!=='H2').forEach(e=>det.appendChild(e));
  bb.appendChild(det);
  const p=document.createElement('div');p.id='ayrimPanel';
  p.innerHTML=
   '<div style="background:#5a1d16;border:1px solid #ff6b4a;border-radius:8px;padding:6px;font-size:13px;font-weight:700;text-align:center;margin-bottom:6px">⚠ DENEYSEL: GR-4 telefona bağlanınca kendi dedektör modundan çıkıyor (ekranında "Telefona bağlandı"). Bobin değeri metale çok zayıf tepki veriyor ve kendi kendine kayıyor. Ayrım için şimdilik GR-4\'ün kendi ekranını kullan.</div>'+
   '<div class="satir"><button id="ayrimBtn" class="yesil" style="flex:2;font-size:18px">▶ Bobin dedektörü başlat</button><button id="ayrimDengeBtn" class="ikinci" disabled>⚖ Dengele</button></div>'+
   '<div style="display:flex;justify-content:space-between;font-weight:700;margin-top:6px"><span style="color:#ff6b4a">◀ DEMİR</span><span id="ayrimId" style="font-size:15px">—</span><span style="color:#f2b134">RENKLİ ▶</span></div>'+
   '<div style="position:relative;height:30px;border-radius:15px;background:linear-gradient(90deg,#5a1d16,#2a3440 50%,#5a4512);overflow:hidden">'+
     '<div style="position:absolute;left:50%;top:0;bottom:0;width:2px;background:#8da0b3"></div>'+
     '<div id="ayrimCubuk" style="position:absolute;top:3px;bottom:3px;left:50%;width:0;border-radius:12px;background:#ff6b4a"></div></div>'+
   '<div style="display:flex;align-items:center;gap:10px;margin-top:8px">'+
     '<canvas id="ayrimIz" style="flex:1;height:70px;background:#0d141b;border-radius:8px"></canvas>'+
     '<div style="text-align:center;min-width:86px"><div id="ayrimGuc" style="font-size:44px;font-weight:800;line-height:1">0</div><div class="not" style="margin:0">güç</div></div></div>'+
   '<div id="ayrimDurum" class="not" style="text-align:center;font-weight:700;font-size:15px">Bağlan → başlat. Bobini metalsiz yerde tut, 3 sn dengeler.</div>'+
   '<div class="satir ayarSatir"><label>Hassasiyet<input id="ayrimHass" type="range" min="1" max="10" value="6"></label><label>Ses<select id="ayrimSes"><option value="1">Açık (demir kalın, renkli ince)</option><option value="0">Kapalı</option></select></label><label>Sesli söyle<select id="ayrimKonus"><option value="1">Demir / renkli metal de</option><option value="0">Söyleme</option></select></label></div>'+
   '<div class="not" style="font-size:12px"><b>Not:</b> GR-4 bu değeri kendi kendine kayabiliyor; program hedef yokken kaymayı izler, 4 sn’den uzun süren sinyali kayma sayıp yeniden dengeler. Bobini ya da hedefi hareket ettirerek dene. Ayrım, GR-4 bobininden 4D05 ile okunan değerin <b>yönüne</b> göre: düşerse DEMİR (kırmızı), yükselirse RENKLİ (sarı). Bıçak ve alüminyum kutuyla bulundu; altın, bakır, büyük/derin hedeflerde henüz denenmedi — ilk sahada cihazın kendi ekranıyla karşılaştır.</div>';
  bb.insertBefore(p,det);
  let hiz=0,acik=false,dongu=null,taban=null,sig=null,ogren=null,iz=[],tepe=0,olay=null,sonSoz=0,sonPk=0;
  const sus=ms=>new Promise(r=>setTimeout(r,ms));
  function esik(){const h=+$a('ayrimHass').value;return Math.max(5,(6-4*(h-1)/9)*(sig||2));}
  function dengele(){ogren={t0:performance.now(),v:[]};taban=null;tepe=0;$a('ayrimDurum').textContent='Dengeleniyor… bobini metalsiz yerde sabit tut (3 sn)';$a('ayrimDurum').style.color='#f2b134';}
  function isle(v){
    if(ogren){ogren.v.push(v);if(performance.now()-ogren.t0>3000&&ogren.v.length>=15){const s=ogren.v.slice(-Math.max(10,ogren.v.length>>1)).sort((a,b)=>a-b),m=s[s.length>>1]; // son yarı: başlangıçtaki kıpırtı karışmasın
        const sap=s.map(x=>Math.abs(x-m)).sort((a,b)=>a-b);taban=m;sig=Math.max(1,1.4826*sap[sap.length>>1]);ogren=null;hiz=0;
        $a('ayrimDurum').textContent=`Dengelendi: taban ${m} · gürültü ±${sig.toFixed(1)} · eşik ±${esik().toFixed(0)}`;$a('ayrimDurum').style.color='#3fb97a';
        konus(sig<4?'Dengeleme bitti, denge iyi. Arayabilirsin.':'Dengeleme bitti ama oynama fazla. Bobini sabit tut.');}
      return;}
    if(taban==null)return dengele();
    const tahmin=taban+(hiz||0),d=v-tahmin,es=esik();
    // HAREKET MODU (Sürüm 24): cihazın değeri kendi kendine yüzlerce birim kayabiliyor (30.11 denemesi: 1066→1839).
    // Taban her zaman takip eder (~1,5 sn); hedef ancak bobin ya da hedef hareket edince görünür (gerçek dedektörler gibi).
    // alfa-beta takip: taban + eğim; düzgün kayma (rampa) da sıfır hatayla izlenir
    {const hedefYok=Math.abs(d)<0.6*es,al=hedefYok?0.06:0,be=hedefYok?0.003:0;taban=tahmin+al*d;hiz=(hiz||0)+be*d;}
    if(Math.abs(d)<0.6*es){const e=Math.min(Math.abs(d),4*sig);sig=Math.max(1,Math.sqrt(0.995*sig*sig+0.005*e*e));} // hedef yokken yavaş zemin takibi
    iz.push(d);if(iz.length>300)iz.shift();
    // 4 sn'den uzun süren 'hedef' = denge kaymıştır (cihaz değeri kendi kendine kayabiliyor) → kendiliğinden yeniden dengele
    const son=iz.slice(-100);if(son.length>=100&&son.every(x=>Math.abs(x)>0.7*es)){
      {taban=v;hiz=0;iz=iz.map(()=>0);olay=null;try{log('⭕ Denge kaymıştı, kendiliğinden yeniden dengelendi (taban '+v+')');}catch(e){}
        const t=performance.now();if(t-sonSoz>2500){sonSoz=t;konus('Denge kaydı, yeniden dengelendi.');}return;}}
    const guc=Math.min(99,Math.round(Math.max(0,Math.abs(d)-es)/(es*3)*99+(Math.abs(d)>es?8:0)));
    $a('ayrimGuc').textContent=Math.abs(d)>(olay?0.7*es:es)?Math.max(1,guc):0;
    const cub=$a('ayrimCubuk'),w=Math.min(50,Math.abs(d)/(es*4)*50);
    if(Math.abs(d)>(olay?0.7*es:es)){if(!olay)olay={tepe:d,t0:performance.now(),soz:false};if(Math.abs(d)>Math.abs(olay.tepe))olay.tepe=d;
      const demir=olay.tepe<0; // olayın en güçlü noktasının yönü (geçişin başındaki kısa ters sapma yanıltmasın)
      cub.style.width=w+'%';cub.style.left=demir?(50-w)+'%':'50%';cub.style.background=demir?'#ff6b4a':'#f2b134';
      $a('ayrimId').textContent=demir?'DEMİR':'RENKLİ METAL';$a('ayrimId').style.color=demir?'#ff6b4a':'#f2b134';
      olay.demir=demir;const t=performance.now();
      if(!olay.soz&&t-olay.t0>400&&$a('ayrimKonus').value==='1'&&t-sonSoz>2500){olay.soz=true;sonSoz=t;konus(demir?'Demir':'Renkli metal');}
    }else{cub.style.width='0';$a('ayrimId').textContent='—';$a('ayrimId').style.color='';if(olay){try{log(`⭕ ${olay.demir?'DEMİR':'RENKLİ'} · tepe ${olay.tepe>0?'+':''}${olay.tepe.toFixed(0)}`);}catch(e){}olay=null;}}
    // ses: demir kalın, renkli ince; güçle ses açılır
    try{if($a('ayrimSes').value==='1'&&kaz&&osc){const a=Math.abs(d)>es?Math.min(0.5,0.12+guc/200):0;kaz.gain.setTargetAtTime(a,actx.currentTime,0.03);
      osc.frequency.setTargetAtTime(d<0?220+guc*2:700+guc*6,actx.currentTime,0.03);}else if(kaz)kaz.gain.setTargetAtTime(0,actx.currentTime,0.03);}catch(e){}
  }
  function ciz(){const c=$a('ayrimIz');if(!c||!acik)return;const W=c.clientWidth||250,H=70;c.width=W;c.height=H;const g=c.getContext('2d');
    const es=esik(),olc=Math.max(es*4,...iz.map(Math.abs));g.strokeStyle='#33414f';g.setLineDash([3,3]);
    [es,-es].forEach(e=>{const y=H/2-e/olc*(H/2-3);g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();});g.setLineDash([]);
    g.beginPath();iz.forEach((v,i)=>{const x=i/299*W,y=H/2-v/olc*(H/2-3);i?g.lineTo(x,y):g.moveTo(x,y);});g.strokeStyle='#e8eef4';g.lineWidth=1.5;g.stroke();}
  setInterval(ciz,120);
  const eski=window.__pkDinle;
  window.__pkDinle=b=>{if(eski)eski(b);if(!acik||b.length<4||b[0]!==0x05)return;sonPk=performance.now();isle(b[2]|(b[3]<<8));};
  async function basla(){
    if(acik){acik=false;$a('ayrimBtn').textContent='▶ Bobin dedektörü başlat';$a('ayrimBtn').className=$a('ayrimBtn').className.replace(/\btehlike\b/,'yesil');$a('ayrimDengeBtn').disabled=true;
      try{if(kaz)kaz.gain.value=0;await yaz([0x4D,0x00]);}catch(e){}return;}
    if(typeof kKomut==='undefined'||!kKomut||!cihaz||!cihaz.gatt.connected){uyar('Önce GR-4\'e bağlan.');konus('Önce GR-4e bağlan.');return;}
    try{if(dedAcik)dedBasla();if(bbAcik)await bobinBasla();}catch(e){}
    dedSesHazir();try{actx&&actx.resume();}catch(e){}
    acik=true;iz=[];sig=null;$a('ayrimBtn').textContent='■ Durdur';$a('ayrimBtn').className=$a('ayrimBtn').className.replace(/\byesil\b/,'tehlike');$a('ayrimDengeBtn').disabled=false;
    dengele();konus('Bobin dedektörü açık. Bobini metalsiz yerde sabit tut, dengeleniyor.');
    sonPk=performance.now();let uy=0;
    (async()=>{while(acik){try{await yaz([0x4D,0x05]);}catch(e){}await sus(280);
      const t=performance.now();if(t-sonPk>3000&&t-uy>15000){uy=t;konus('Dikkat. Bobinden veri gelmiyor. Bobin takılı mı?');$a('ayrimDurum').textContent='⚠ Bobinden veri gelmiyor';$a('ayrimDurum').style.color='#ff6b4a';}}})();
  }
  $a('ayrimBtn').onclick=basla;$a('ayrimDengeBtn').onclick=dengele;
  // keşif başlarsa bu dursun
  ['kesifBtn','kesif2Btn'].forEach(id=>{const b=$a(id);if(b)b.addEventListener('click',()=>{if(acik)basla();},true);});
  // sekme değişince / bağlantı kopunca dur
  document.querySelectorAll('#sekme button[data-s="sensor"]').forEach(b=>b.addEventListener('click',()=>{if(acik)basla();}));
  window.__ayrim=()=>({acik,taban,sig,esik:esik(),son:iz[iz.length-1],id:$a('ayrimId').textContent,guc:$a('ayrimGuc').textContent}); // test için
})();
