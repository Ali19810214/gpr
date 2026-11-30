// ===== HEDEF ÖĞRET / SADECE O HEDEFİ ARA (Sürüm 23) =====
// 4D06 sorulunca GR-4 iki bobin kanalını sırayla yollar (A, B, A, B...). Keşif 2'de:
//   boşta A≈1520 B≈1529; bıçak: A −25, B −22 (ikisi de düşer); alüminyum kutu: A +4, B −8.
// İki kanalın farklarının oranı (açı) uzaklıkla pek değişmez → metalin "parmak izi".
// Öğret: hedef bobinden birkaç kez geçirilir, açısı kaydedilir. Ara: sadece açısı tutan hedefte öter.
(function(){
  const bb=document.getElementById('bbKart');if(!bb)return;
  const $h=id=>document.getElementById(id);
  const SLOT=5,ANAHTAR='gr4Hedefler';
  let hedefler=[];try{hedefler=JSON.parse(localStorage.getItem(ANAHTAR)||'[]');}catch(e){}
  while(hedefler.length<SLOT)hedefler.push(null);
  const kaydet=()=>{try{localStorage.setItem(ANAHTAR,JSON.stringify(hedefler));}catch(e){}};
  const p=document.createElement('div');p.id='hedefPanel';p.style.cssText='margin-top:8px;padding:8px;border:2px solid #2f9be0;border-radius:10px';
  p.innerHTML='<div style="font-weight:800;text-align:center;font-size:16px">🎯 HEDEF ÖĞRET → SADECE ONU ARA</div>'+
    '<div id="hedefListe"></div>'+
    '<div class="satir"><button id="hedefAraBtn" class="yesil" style="flex:2">▶ Seçili hedefleri ara</button><button id="hedefDengeBtn" class="ikinci" disabled>⚖ Dengele</button></div>'+
    '<div id="hedefDurum" style="text-align:center;font-weight:800;font-size:22px;min-height:30px"></div>'+
    '<div id="hedefAlt" class="not" style="text-align:center"></div>'+
    '<div class="not" style="font-size:12px">Öğretmek: <b>✎</b> ile ad ver (ör. "Altın yüzük") → <b>Öğret</b> → program "geçir" deyince hedefi bobinin 5-10 cm üstünden 8 sn boyunca birkaç kez geçir. '+
    'Aramada sadece işaretli hedeflerde öter ve adını söyler, diğer metallerde susar. Parmak izi = bobinin iki kanalının oranı (açı); uzaklık değişse de pek değişmez. '+
    '<b>Sınır:</b> birbirine çok benzeyen metaller (ör. alüminyum ile bazı altınlar) karışabilir; toprak tuzlu/mineralliyse açı kayar — sahada yeniden öğret.</div>';
  const ayrimP=$h('ayrimPanel');(ayrimP?ayrimP.parentNode:bb).insertBefore(p,ayrimP?ayrimP.nextSibling:null);
  function liste(){$h('hedefListe').innerHTML=hedefler.map((h,i)=>`<div style="display:flex;align-items:center;gap:6px;margin:4px 0">
      <input type="checkbox" id="hSec${i}" ${h&&h.sec!==false?'checked':''} ${h?'':'disabled'} style="width:22px;height:22px">
      <span style="flex:1;font-weight:700">${i+1}. ${h?h.ad:'<span style="color:#8da0b3">— boş —</span>'}${h?` <small style="color:#8da0b3">(açı ${h.aci.toFixed(0)}° ±${h.tol.toFixed(0)}°)</small>`:''}</span>
      <button class="ikinci" data-ad="${i}" style="padding:6px 10px">✎</button><button class="sari" data-og="${i}" style="padding:6px 10px">Öğret</button>${h?`<button class="ikinci" data-sil="${i}" style="padding:6px 8px">🗑</button>`:''}</div>`).join('');
    hedefler.forEach((h,i)=>{const c=$h('hSec'+i);if(c)c.onchange=()=>{if(hedefler[i]){hedefler[i].sec=c.checked;kaydet();}};});
    p.querySelectorAll('[data-ad]').forEach(b=>b.onclick=()=>{const i=+b.dataset.ad;const a=prompt('Hedefin adı (ör. Altın yüzük, Bakır para):',(hedefler[i]&&hedefler[i].ad)||'');
      if(a==null)return;if(hedefler[i])hedefler[i].ad=a.trim()||hedefler[i].ad;else hedefler[i]={ad:a.trim()||('Hedef '+(i+1)),aci:0,tol:0,bos:true};kaydet();liste();});
    p.querySelectorAll('[data-og]').forEach(b=>b.onclick=()=>ogret(+b.dataset.og));
    p.querySelectorAll('[data-sil]').forEach(b=>b.onclick=()=>{if(confirm('Bu hedef silinsin mi?')){hedefler[+b.dataset.sil]=null;kaydet();liste();}});}
  // ---- veri: 4D06 yoklama, A/B ayırma ----
  let vA=0,vB=0,acik=false,mod=null,tA=null,tB=null,sA=1.5,sB=1.5,ogr=null,sonA=null,sira=0,sonPk=0,olay=null,sonSoz=0,ogrIdx=-1,ogrOrnek=[],denge=null;
  const sus=ms=>new Promise(r=>setTimeout(r,ms));
  const eski=window.__pkDinle;
  window.__pkDinle=b=>{if(eski)eski(b);if(!acik||b.length<4||b[0]!==0x06)return;const t=performance.now();
    if(t-sonPk>120)sira=0; // yeni patlama: ilk paket A
    sonPk=t;const v=b[2]|(b[3]<<8);if(sira%2===0)sonA=v;else if(sonA!=null)cift(sonA,v);sira++;};
  function cift(a,b){
    if(denge){denge.a.push(a);denge.b.push(b);if(performance.now()-denge.t0>3000&&denge.a.length>=12){const m=x=>{const s=x.slice(-Math.max(8,x.length>>1)).sort((p,q)=>p-q);return s[s.length>>1];};
        const md=(x,mm)=>Math.max(1,1.4826*m(x.map(v=>Math.abs(v-mm))));tA=m(denge.a);tB=m(denge.b);vA=vB=0;sA=md(denge.a,tA);sB=md(denge.b,tB);denge=null;
        $h('hedefAlt').textContent=`Dengelendi · A ${tA} B ${tB} · gürültü ±${Math.max(sA,sB).toFixed(1)}`;
        if(mod==='ogret'){$h('hedefDurum').textContent='Şimdi GEÇİR';$h('hedefDurum').style.color='#f2b134';konus('Şimdi hedefi bobinin üstünden birkaç kez geçir.');ogr={t0:performance.now()};}
        else{$h('hedefDurum').textContent='Arıyor…';$h('hedefDurum').style.color='#3fb97a';konus('Dengeleme bitti. Arıyor.');}}
      return;}
    if(tA==null)return;
    const pA=tA+vA,pB=tB+vB,dA=a-pA,dB=b-pB,g=Math.hypot(dA,dB),es=Math.max(6,4*Math.max(sA,sB));
    {const y=g<0.6*es,al=y?0.06:0,be=y?0.003:0;tA=pA+al*dA;vA+=be*dA;tB=pB+al*dB;vB+=be*dB;} // hareket modu: taban + eğim takibi (değer kendi kendine kayabiliyor)
    const aci=Math.atan2(dB,dA)*180/Math.PI;
    if(mod==='ara'&&olay&&performance.now()-olay.t0>4000){tA=a;tB=b;vA=vB=0;olay=null;konus('Denge kaydı, yeniden dengelendi.');return;} // 4 sn'den uzun = kayma
    if(mod==='ogret'&&ogr){if(g>es)ogrOrnek.push([dA,dB,g]);const k=8-(performance.now()-ogr.t0)/1000;$h('hedefAlt').textContent=`Öğreniyor · ${Math.max(0,k).toFixed(1)} sn · ${ogrOrnek.length} güçlü ölçüm`;
      if(k<=0)ogretBitir();return;}
    if(mod!=='ara')return;
    if(g>(olay?0.7*es:es)){if(!olay)olay={t0:performance.now(),v:[],soz:false};olay.v.push([dA,dB,g]);
      // olay açısı: en güçlü ölçümlerin ağırlıklı ortalaması
      const en=olay.v.slice().sort((x,y)=>y[2]-x[2]).slice(0,6);const sa=en.reduce((s,x)=>s+x[0],0),sb=en.reduce((s,x)=>s+x[1],0);const oa=Math.atan2(sb,sa)*180/Math.PI;
      let best=null;hedefler.forEach((h,i)=>{if(!h||h.bos||h.sec===false)return;let fark=Math.abs(((oa-h.aci+540)%360)-180);if(fark<=h.tol&&(!best||fark<best.f))best={i,f:fark,h};});
      const guc=Math.min(99,Math.round(g/es*20));
      if(best){$h('hedefDurum').textContent=`🎯 ${best.h.ad}  ${guc}`;$h('hedefDurum').style.color='#3fb97a';
        try{if(kaz&&osc){kaz.gain.setTargetAtTime(Math.min(0.5,0.15+guc/250),actx.currentTime,0.03);osc.frequency.setTargetAtTime(500+guc*6,actx.currentTime,0.03);}}catch(e){}
        const t=performance.now();if(!olay.soz&&t-olay.t0>350&&t-sonSoz>2500){olay.soz=true;sonSoz=t;konus(best.h.ad);}}
      else{$h('hedefDurum').textContent=`başka metal (sessiz) · açı ${oa.toFixed(0)}°`;$h('hedefDurum').style.color='#8da0b3';try{if(kaz)kaz.gain.setTargetAtTime(0,actx.currentTime,0.03);}catch(e){}}
      $h('hedefAlt').textContent=`açı ${oa.toFixed(0)}° · güç ${guc}`;window.__hedefSon={aci:oa,eslesme:best?best.h.ad:null};
    }else{if(olay){olay=null;$h('hedefDurum').textContent='Arıyor…';$h('hedefDurum').style.color='#3fb97a';}try{if(kaz)kaz.gain.setTargetAtTime(0,actx.currentTime,0.03);}catch(e){}}
  }
  function ogretBitir(){const n=ogrOrnek.length;mod=null;ogr=null;
    if(n<5){$h('hedefDurum').textContent='Öğrenilemedi';$h('hedefDurum').style.color='#ff6b4a';konus('Öğrenilemedi. Hedef sinyal vermedi, daha yakından geçir.');}
    else{const sa=ogrOrnek.reduce((s,x)=>s+x[0]*x[2],0),sb=ogrOrnek.reduce((s,x)=>s+x[1]*x[2],0),aci=Math.atan2(sb,sa)*180/Math.PI;
      const fs=ogrOrnek.map(x=>Math.abs(((Math.atan2(x[1],x[0])*180/Math.PI-aci+540)%360)-180)).sort((a,b)=>a-b);
      const tol=Math.max(12,Math.min(40,fs[Math.floor(fs.length*0.8)]*1.3));
      const h=hedefler[ogrIdx]||{ad:'Hedef '+(ogrIdx+1)};Object.assign(h,{aci,tol,n,bos:false,sec:true,tarih:new Date().toISOString().slice(0,10)});hedefler[ogrIdx]=h;kaydet();liste();
      // başka kayıtlı hedefle çakışma uyarısı
      const cak=hedefler.filter((x,i)=>x&&!x.bos&&i!==ogrIdx&&Math.abs(((x.aci-aci+540)%360)-180)<Math.max(x.tol,tol)).map(x=>x.ad);
      $h('hedefDurum').textContent=`✅ ${h.ad} öğrenildi`;$h('hedefDurum').style.color='#3fb97a';
      $h('hedefAlt').textContent=`açı ${aci.toFixed(0)}° ±${tol.toFixed(0)}° · ${n} ölçüm`+(cak.length?` · ⚠ ${cak.join(', ')} ile karışabilir`:'');
      konus(h.ad+' öğrenildi.'+(cak.length?' Dikkat, '+cak.join(' ve ')+' ile karışabilir.':''));}
    durdur();}
  async function dongu(){while(acik){try{await yaz([0x4D,0x06]);}catch(e){}await sus(280);}}
  async function baslat(m){if(typeof kKomut==='undefined'||!kKomut||!cihaz||!cihaz.gatt.connected){uyar('Önce GR-4\'e bağlan.');konus('Önce GR-4e bağlan.');return false;}
    try{if(window.__ayrim&&window.__ayrim().acik)$h('ayrimBtn').click();if(dedAcik)dedBasla();if(bbAcik)await bobinBasla();}catch(e){}
    dedSesHazir();try{actx&&actx.resume();}catch(e){}
    acik=true;mod=m;tA=tB=null;olay=null;denge={t0:performance.now(),a:[],b:[]};$h('hedefDengeBtn').disabled=false;
    $h('hedefDurum').textContent='Dengeleniyor…';$h('hedefDurum').style.color='#f2b134';konus('Bobini metalsiz yerde sabit tut.');dongu();return true;}
  async function durdur(){acik=false;mod=null;$h('hedefAraBtn').textContent='▶ Seçili hedefleri ara';$h('hedefAraBtn').className=$h('hedefAraBtn').className.replace(/\btehlike\b/,'yesil');
    $h('hedefDengeBtn').disabled=true;try{if(kaz)kaz.gain.value=0;await yaz([0x4D,0x00]);}catch(e){}}
  async function ogret(i){if(acik)await durdur();if(!hedefler[i]){const a=prompt('Hedefin adı (ör. Altın yüzük):','Hedef '+(i+1));if(a==null)return;hedefler[i]={ad:a.trim()||('Hedef '+(i+1)),aci:0,tol:0,bos:true};kaydet();liste();}
    ogrIdx=i;ogrOrnek=[];await baslat('ogret');}
  $h('hedefAraBtn').onclick=async()=>{if(acik){durdur();return;}
    if(!hedefler.some(h=>h&&!h.bos&&h.sec!==false)){uyar('Önce en az bir hedef öğret ve işaretle.');konus('Önce bir hedef öğret.');return;}
    if(await baslat('ara')){$h('hedefAraBtn').textContent='■ Durdur';$h('hedefAraBtn').className=$h('hedefAraBtn').className.replace(/\byesil\b/,'tehlike');}};
  $h('hedefDengeBtn').onclick=()=>{denge={t0:performance.now(),a:[],b:[]};tA=null;$h('hedefDurum').textContent='Dengeleniyor…';};
  // diğer modlar başlarsa bu dursun
  ['ayrimBtn','kesifBtn','kesif2Btn'].forEach(id=>{const b=$h(id);if(b)b.addEventListener('click',()=>{if(acik)durdur();},true);});
  document.querySelectorAll('#sekme button[data-s="sensor"]').forEach(b=>b.addEventListener('click',()=>{if(acik)durdur();}));
  liste();
  window.__hedef=()=>({acik,mod,tA,tB,hedefler,son:window.__hedefSon||null}); // test için
})();
