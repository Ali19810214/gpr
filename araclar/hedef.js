// ===== HEDEF ÖĞRET / SADECE O HEDEFİ ARA (Sürüm 26) =====
// Veri: G-Portal "Gelişmiş Tarama" akışı (4D 0B; kalibrasyon 52 0B 42); paket [0x0B, tuş, güç LE16, ferro int16].
// Parmak izi = olayın en güçlü anlarındaki ferro değeri (ID). Öğret: hedef birkaç kez geçirilir; Ara: sadece ID'si tutan hedefte öter.
(function(){
  const bb=document.getElementById('bbKart');if(!bb)return;
  const $h=id=>document.getElementById(id);
  const SLOT=30,ANAHTAR='gr4Hedefler3'; /* Sürüm 59: 5 → 10 hedef · Sürüm 72: 10 → 30 hedef (eski kayıtlar aynen kalır) */
  let hedefler=[];try{hedefler=JSON.parse(localStorage.getItem(ANAHTAR)||'[]');}catch(e){}
  while(hedefler.length<SLOT)hedefler.push(null);
  const kaydet=()=>{try{localStorage.setItem(ANAHTAR,JSON.stringify(hedefler));}catch(e){}};
  const p=document.createElement('div');p.id='hedefPanel';p.style.cssText='margin-top:8px;padding:8px;border:2px solid #2f9be0;border-radius:10px';
  p.innerHTML='<div style="font-weight:800;text-align:center;font-size:16px">🎯 HEDEF ÖĞRET → SADECE ONU ARA</div>'+
    '<div id="hedefListe"></div>'+
    '<button id="hedefTumBtn" class="ikinci" style="width:100%;margin:4px 0;font-size:15px">📋 Bütün hedefler ▴</button>'+
    '<div id="hedefSayfa" style="position:fixed;left:0;right:0;bottom:0;z-index:2147483000;background:#141c25;border-top:3px solid #2f9be0;border-radius:16px 16px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.7);max-height:78vh;display:flex;flex-direction:column;transform:translateY(105%);transition:transform .28s ease;visibility:hidden">'+
      '<div style="display:flex;align-items:center;gap:8px;padding:10px 12px"><b style="flex:1;font-size:17px">🎯 BÜTÜN HEDEFLER (<span id="hedefSayi"></span>)</b><button id="hedefTumKapat" class="ikinci" style="padding:8px 14px;font-size:16px">✕ Kapat</button></div>'+
      '<div id="hedefTumListe" style="overflow:auto;padding:0 12px 14px;-webkit-overflow-scrolling:touch"></div></div>'+
    '<div class="satir"><button id="hedefAraBtn" class="yesil" style="flex:2">▶ Seçili hedefleri ara</button><button id="hedefDengeBtn" class="ikinci" disabled>⚖ Dengele</button></div>'+
    '<div class="satir"><label style="flex:1">🔍 Ne arasın?<select id="hedefBenzer"><option value="1">Sadece öğrettiğimin aynısı</option><option value="2" selected>Benzerleri de (aynı tür, başka boy/ayar/eskilik)</option><option value="3">Geniş benzer (daha çok öter)</option></select></label></div>'+
    '<div id="hedefDurum" style="text-align:center;font-weight:800;font-size:22px;min-height:30px"></div>'+
    '<div id="hedefAlt" class="not" style="text-align:center"></div>'+
    '<div class="not" style="font-size:12px">Öğretmek: <b>✎</b> ile ad ver (ör. "Altın yüzük") → <b>Öğret</b> → program "geçir" deyince hedefi bobinin 5-10 cm üstünden 8 sn boyunca birkaç kez geçir. '+
    'Aramada sadece işaretli hedeflerde öter ve adını söyler, diğer metallerde susar. Parmak izi = cihazın her metal için verdiği ferro (ID) değeri. '+
    '<b>Ne öğretebilirsin (Sürüm 59):</b> demir çivi, altın yüzük/küpe, gümüş, bakır ya da pirinç para, alüminyum kutu, folyo, kurşun; tuğla, kerpiç, sıcak taş bobinde sinyal veriyorsa onlar da. Öğrettiklerin BOBİN dedektöründe <b>yüzdeli tahmin</b> olarak çıkar (ör. “Altın yüzük %62 · Alüminyum %25 · bilinmeyen %13”). '+
    '<b>🔇 KES (Sürüm 68):</b> öğrettiğin hedefin yanındaki 🔊 düğmesine basınca 🔇 olur: bobin dedektörü onu tanıyınca ötmez (folyo, kapak, alüminyum gibi). Dikkat: altın folyoya çok yakın çıkabilir — folyoyu kesersen küçük altın da susabilir; öğretirken “karışabilir” uyarısına bak. '+
    '<b>Sınır:</b> birbirine çok benzeyen metaller (ör. alüminyum ile bazı altınlar) karışabilir; toprak tuzlu/mineralliyse açı kayar — sahada yeniden öğret.</div>';
  setTimeout(()=>{try{$h('hedefTumBtn').onclick=()=>sayfaAc(true);$h('hedefTumKapat').onclick=()=>sayfaAc(false);}catch(e){}},0);
  setTimeout(()=>{try{const e=$h('hedefBenzer'),v=localStorage.getItem('gr4HedefBenzer');if(v)e.value=v;e.onchange=()=>{try{localStorage.setItem('gr4HedefBenzer',e.value);}catch(x){}konus(e.value==='1'?'Sadece aynısını arar.':'Benzerlerini de arar.');};}catch(e){}},0); /* Sürüm 73 */
  const ayrimP=$h('ayrimPanel');(ayrimP?ayrimP.parentNode:bb).insertBefore(p,ayrimP?ayrimP.nextSibling:null);
  /* Sürüm 72: 30 hedef ama liste TOPLU — kartta sadece öğrettiklerin + 1 boş yer; “📋 Bütün hedefler” aşağıdan yukarı açılan sayfada 30’un hepsi */
  function satir(h,i){return `<div style="display:flex;align-items:center;gap:6px;margin:4px 0">
      <input type="checkbox" data-sec="${i}" ${h&&h.sec!==false?'checked':''} ${h?'':'disabled'} style="width:22px;height:22px">
      <span style="flex:1;font-weight:700">${i+1}. ${h?h.ad:'<span style="color:#8da0b3">— boş —</span>'}${h?` <small style="color:#8da0b3">(ID ${Math.round(h.aci)} ±${h.tol.toFixed(0)})</small>`:''}</span>
      <button class="ikinci" data-ad="${i}" style="padding:6px 10px">✎</button><button class="sari" data-og="${i}" style="padding:6px 10px">Öğret</button>${h&&!h.bos?`<button class="${h.sus?'tehlike':'ikinci'}" data-sus="${i}" style="padding:6px 8px" title="Tanınınca ötmesin (KES)">${h.sus?'🔇':'🔊'}</button>`:''}${h?`<button class="ikinci" data-sil="${i}" style="padding:6px 8px">🗑</button>`:''}</div>`;}
  function sayfaAc(ac){const s=$h('hedefSayfa');if(!s)return;if(ac){s.style.visibility='visible';requestAnimationFrame(()=>{s.style.transform='translateY(0)';});}else{s.style.transform='translateY(105%)';setTimeout(()=>{if(s.style.transform!=='translateY(0)')s.style.visibility='hidden';},300);}}
  function liste(){const dolu=hedefler.map((h,i)=>h?i:-1).filter(i=>i>=0),bos=hedefler.findIndex(h=>!h),kisa=dolu.slice();if(bos>=0)kisa.push(bos);kisa.sort((x,y)=>x-y);
    $h('hedefListe').innerHTML=kisa.map(i=>satir(hedefler[i],i)).join('')||'<div class="not">30 yerin hepsi dolu.</div>';
    $h('hedefTumListe').innerHTML=hedefler.map((h,i)=>satir(h,i)).join('');
    $h('hedefSayi').textContent=dolu.length+' / '+SLOT+' dolu';$h('hedefTumBtn').textContent='📋 Bütün hedefler ('+dolu.length+' / '+SLOT+') ▴';
    p.querySelectorAll('[data-sec]').forEach(c=>c.onchange=()=>{const i=+c.dataset.sec;if(hedefler[i]){hedefler[i].sec=c.checked;kaydet();p.querySelectorAll('[data-sec="'+i+'"]').forEach(x=>x.checked=c.checked);}});
    p.querySelectorAll('[data-ad]').forEach(b=>b.onclick=()=>{const i=+b.dataset.ad;const a=prompt('Hedefin adı (ör. Altın yüzük, Bakır para):',(hedefler[i]&&hedefler[i].ad)||'');
      if(a==null)return;if(hedefler[i])hedefler[i].ad=a.trim()||hedefler[i].ad;else hedefler[i]={ad:a.trim()||('Hedef '+(i+1)),aci:0,tol:0,bos:true};kaydet();liste();});
    p.querySelectorAll('[data-og]').forEach(b=>b.onclick=()=>{sayfaAc(false);ogret(+b.dataset.og);});
    /* Sürüm 68: KES (notch, Nokta Legend'deki gibi): öğretilen hedef 🔇 yapılırsa bobin dedektöründe tanınınca ötmez */
    p.querySelectorAll('[data-sus]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sus;if(!hedefler[i])return;hedefler[i].sus=!hedefler[i].sus;kaydet();liste();try{konus(hedefler[i].sus?hedefler[i].ad+' kesildi, ötmeyecek.':hedefler[i].ad+' tekrar ötecek.');}catch(e){}});
    p.querySelectorAll('[data-sil]').forEach(b=>b.onclick=()=>{if(confirm('Bu hedef silinsin mi?')){hedefler[+b.dataset.sil]=null;kaydet();liste();}});}
  // ---- veri: G-Portal Gelişmiş Tarama akışı (4D 0B) → [0x0B, tuş, güç LE16, ferro int16] ----
  // Parmak izi (Sürüm 27) = ID = 100 × ferro / güç (oran). Gerçek denemede ferro güçle büyüyordu; oran uzaklıktan daha az etkilenir. 990+ güç (doyma) katılmaz.
  let acik=false,mod=null,ogr=null,sonPk=0,olay=null,sonSoz=0,ogrIdx=-1,ogrOrnek=[];
  const sus=ms=>new Promise(r=>setTimeout(r,ms));
  const SINIR=()=>{const e=document.getElementById('ayrimSoz');return (e?+e.value:5)*10;}; // ham güç (0-1000)
  const eski=window.__pkDinle;
  window.__pkDinle=b=>{if(eski)eski(b);if(!acik||b.length<6||b[0]!==0x0B)return;let f=b[4]|(b[5]<<8);if(f>=0x8000)f-=0x10000;sonPk=performance.now();ornek(b[2]|(b[3]<<8),f);};
  const ortanca=a=>{const s=a.slice().sort((x,y)=>x-y);return s.length?s[s.length>>1]:0;};
  const idOf=x=>Math.round(100*x[1]/x[0]);
  function olayId(v){const iyi=v.filter(x=>x[0]<800&&x[0]>=50);const en=(iyi.length?iyi:v).slice().sort((x,y)=>y[0]-x[0]).slice(0,6);return ortanca(en.map(idOf));}
  function ornek(guc,ferro){
    if(mod==='ogret'&&ogr){if(guc>=SINIR()&&ferro!==0)ogrOrnek.push([guc,ferro]);const k=8-(performance.now()-ogr.t0)/1000;
      $h('hedefAlt').textContent=`Öğreniyor · ${Math.max(0,k).toFixed(1)} sn · ${ogrOrnek.length} güçlü ölçüm · ID ${guc>0?Math.round(100*ferro/guc):0}`;if(k<=0)ogretBitir();return;}
    if(mod!=='ara')return;
    if(guc>=(olay?SINIR()*0.6:SINIR())&&ferro!==0){if(!olay)olay={t0:performance.now(),v:[],soz:false};olay.v.push([guc,ferro]);
      const id=olayId(olay.v);let best=null;
      hedefler.forEach((h,i)=>{if(!h||h.bos||h.sec===false)return;if(id===0||Math.sign(id)!==Math.sign(h.aci))return;const f=Math.abs(id-h.aci);if(f<=h.tol&&(!best||f<best.f))best={i,f,h};});
      /* Sürüm 73: BENZERLERİ DE ARA — aynı türün (adın ilk kelimesi: “Altın yüzük”, “Altın sikke” → Altın) öğretilen bütün örneklerinin ID aralığı, seçilen kat kadar genişletilir.
         Aynı metalin başka boyu, ayarı (karatı), şekli, eskiliği ID'yi biraz kaydırır; bu aralık onları da yakalar. Öğretilmiş BAŞKA bir hedef (ör. alüminyum, folyo) daha yakınsa ötmez. */
      if(!best&&id!==0){const kat=+(($h('hedefBenzer')||{}).value||1);if(kat>1){const tur=h=>String(h.ad||'').trim().split(/\s+/)[0].toLocaleLowerCase('tr');const dolu=hedefler.filter(h=>h&&!h.bos&&isFinite(h.aci));
        let yak=null;dolu.forEach(h=>{if(Math.sign(h.aci)!==Math.sign(id))return;const f=Math.abs(id-h.aci)/Math.max(3,h.tol);if(!yak||f<yak.f)yak={f,h};});
        const gr={};dolu.forEach(h=>{if(h.sec===false||h.sus)return;const k=tur(h);(gr[k]=gr[k]||[]).push(h);});
        let bb=null;for(const k in gr){const G=gr[k].filter(h=>Math.sign(h.aci)===Math.sign(id));if(!G.length)continue;const t=Math.max(...G.map(h=>h.tol))*kat,lo=Math.min(...G.map(h=>h.aci))-t,hi=Math.max(...G.map(h=>h.aci))+t;
          if(id>=lo&&id<=hi){const f=Math.min(...G.map(h=>Math.abs(id-h.aci)/Math.max(3,h.tol)));if(!bb||f<bb.f)bb={f,k,h:G.reduce((p,q)=>Math.abs(id-q.aci)<Math.abs(id-p.aci)?q:p)};}}
        if(bb&&!(yak&&yak.f<bb.f&&tur(yak.h)!==bb.k&&yak.f<=1)){const ad=bb.k.charAt(0).toLocaleUpperCase('tr')+bb.k.slice(1);best={i:hedefler.indexOf(bb.h),f:bb.f,h:{ad:ad+' benzeri'},benzer:true};}}}
      if(best){$h('hedefDurum').textContent=`🎯 ${best.h.ad}  ${Math.round(guc/10)}`;$h('hedefDurum').style.color='#3fb97a';
        try{if(kaz&&osc){kaz.gain.setTargetAtTime(Math.min(0.5,0.15+guc/2500),actx.currentTime,0.03);osc.frequency.setTargetAtTime(500+guc*0.6,actx.currentTime,0.03);}}catch(e){}
        const t=performance.now();if(!olay.soz&&t-olay.t0>350&&t-sonSoz>2500){olay.soz=true;sonSoz=t;konus(best.h.ad);}}
      else{$h('hedefDurum').textContent=`başka metal (sessiz) · ID ${id}`;$h('hedefDurum').style.color='#8da0b3';try{if(kaz)kaz.gain.setTargetAtTime(0,actx.currentTime,0.03);}catch(e){}}
      $h('hedefAlt').textContent=`ID ${id} · güç ${Math.round(guc/10)}`;window.__hedefSon={aci:id,eslesme:best?best.h.ad:null};
    }else{if(olay){olay=null;$h('hedefDurum').textContent='Arıyor…';$h('hedefDurum').style.color='#3fb97a';}try{if(kaz)kaz.gain.setTargetAtTime(0,actx.currentTime,0.03);}catch(e){}}
  }
  function ogretBitir(){const n=ogrOrnek.length;mod=null;ogr=null;
    if(n<5){$h('hedefDurum').textContent='Öğrenilemedi';$h('hedefDurum').style.color='#ff6b4a';konus('Öğrenilemedi. Hedef sinyal vermedi, daha yakından geçir.');}
    else{const iyi=ogrOrnek.filter(x=>x[0]<800&&x[0]>=50);const en=(iyi.length>=5?iyi:ogrOrnek).slice().sort((x,y)=>y[0]-x[0]).slice(0,Math.max(5,Math.ceil(n/2)));const ids=en.map(idOf);const id=ortanca(ids);
      const sap=ortanca(ids.map(x=>Math.abs(x-id)));const tol=Math.min(Math.max(4,Math.abs(id)*0.3,1.5*1.4826*sap),Math.max(6,Math.abs(id)*0.6));
      const h=hedefler[ogrIdx]||{ad:'Hedef '+(ogrIdx+1)};const amp7=(()=>{const g=ogrOrnek.map(x=>x[0]).filter(x=>x<800).sort((x,y)=>y-x).slice(0,3);return g.length?g[g.length>>1]:0;})(); /* Sürüm 61: ~7 cm'deki güç → otomatik derinlik */
      Object.assign(h,{amp7,aci:id,tol,n,bos:false,sec:true,tarih:new Date().toISOString().slice(0,10),tur:'ferro'});hedefler[ogrIdx]=h;kaydet();liste();
      const cak=hedefler.filter((x,i)=>x&&!x.bos&&i!==ogrIdx&&Math.sign(x.aci)===Math.sign(id)&&Math.abs(x.aci-id)<Math.max(x.tol,tol)).map(x=>x.ad);
      $h('hedefDurum').textContent=`✅ ${h.ad} öğrenildi`;$h('hedefDurum').style.color='#3fb97a';
      $h('hedefAlt').textContent=`ID ${id} ±${tol.toFixed(0)} · ${n} ölçüm`+(cak.length?` · ⚠ ${cak.join(', ')} ile karışabilir`:'');
      konus(h.ad+' öğrenildi.'+(cak.length?' Dikkat, '+cak.join(' ve ')+' ile karışabilir.':''));}
    durdur();}
  async function baslat(m){if(typeof kKomut==='undefined'||!kKomut||!cihaz||!cihaz.gatt.connected){uyar('Önce GR-4\'e bağlan.');konus('Önce GR-4e bağlan.');return false;}
    try{if(window.__ayrim&&window.__ayrim().acik)$h('ayrimBtn').click();if(dedAcik)dedBasla();if(bbAcik)await bobinBasla();}catch(e){}
    dedSesHazir();try{actx&&actx.resume();}catch(e){}
    acik=true;mod=null;olay=null;$h('hedefDengeBtn').disabled=false;
    $h('hedefDurum').textContent='Kalibrasyon… bobini metalsiz yerde tut';$h('hedefDurum').style.color='#f2b134';konus('Bobini metalsiz yerde tut.');
    try{await yaz([0x4D,0x0B]);await sus(800);await yaz([0x52,0x0B,0x42]);}catch(e){}await sus(1200);
    mod=m;if(m==='ogret'){$h('hedefDurum').textContent='Şimdi GEÇİR';$h('hedefDurum').style.color='#f2b134';konus('Şimdi hedefi bobinin üstünden birkaç kez geçir.');ogr={t0:performance.now()};}
    else{$h('hedefDurum').textContent='Arıyor…';$h('hedefDurum').style.color='#3fb97a';konus('Arıyor.');}
    return true;}
  async function durdur(){acik=false;mod=null;$h('hedefAraBtn').textContent='▶ Seçili hedefleri ara';$h('hedefAraBtn').className=$h('hedefAraBtn').className.replace(/\btehlike\b/,'yesil');
    $h('hedefDengeBtn').disabled=true;try{if(kaz)kaz.gain.value=0;await yaz([0x4D,0x00]);}catch(e){}}
  async function ogret(i){if(acik)await durdur();if(!hedefler[i]){const a=prompt('Ne öğreteceksin? (Demir, Soy metal, Tuğla, Taş …)',['Demir','Soy metal','Tuğla','Taş'][i]||('Hedef '+(i+1)));if(a==null)return;hedefler[i]={ad:a.trim()||('Hedef '+(i+1)),aci:0,tol:0,bos:true};kaydet();liste();}
    ogrIdx=i;ogrOrnek=[];await baslat('ogret');}
  $h('hedefAraBtn').onclick=async()=>{if(acik){durdur();return;}
    if(!hedefler.some(h=>h&&!h.bos&&h.sec!==false)){uyar('Önce en az bir hedef öğret ve işaretle.');konus('Önce bir hedef öğret.');return;}
    if(await baslat('ara')){$h('hedefAraBtn').textContent='■ Durdur';$h('hedefAraBtn').className=$h('hedefAraBtn').className.replace(/\byesil\b/,'tehlike');}};
  $h('hedefDengeBtn').onclick=async()=>{try{await yaz([0x52,0x0B,0x42]);}catch(e){}konus('Kalibrasyon yapıldı.');};
  // diğer modlar başlarsa bu dursun
  ['ayrimBtn','kesifBtn','kesif2Btn'].forEach(id=>{const b=$h(id);if(b)b.addEventListener('click',()=>{if(acik)durdur();},true);});
  document.querySelectorAll('#sekme button[data-s="sensor"]').forEach(b=>b.addEventListener('click',()=>{if(acik)durdur();}));
  liste();
  window.__hedef=()=>({acik,mod,hedefler,son:window.__hedefSon||null}); // test için
})();

