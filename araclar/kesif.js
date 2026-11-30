// ===== BOBİN KEŞİF KAYDI (Sürüm 20) =====
// GR-4 kendi DEDEKTÖR (Gelişmiş) modundayken Bluetooth'tan ne geldiğini sesli rehberle kaydeder.
// nRF Connect gerekmez. Sonuç: telefona JSON dosyası (Telegram'dan Claude'a gönderilir).
(function(){
  const bb=document.getElementById('bbKart');if(!bb)return;
  const kutu=document.createElement('div');kutu.id='kesifKutu';kutu.style.cssText='margin:8px 0;padding:10px;border:2px solid #f2b134;border-radius:10px';
  kutu.innerHTML='<div style="font-weight:700;font-size:16px;text-align:center">🔬 BOBİN KEŞİF KAYDI (ayrım için)</div>'+
    '<div class="not" style="text-align:center">GR-4\'te <b>DEDEKTÖR → GELİŞMİŞ</b>\'i aç, bobin takılı olsun. Bir <b>demir</b> (çivi, anahtar) ve bir <b>renkli metal</b> (bakır, pirinç, para, alüminyum kutu) hazırla. Program sesle ne zaman ne geçireceğini söyler (~2 dk).</div>'+
    '<div class="satir"><button id="kesifBtn" class="yesil">▶ Keşfi başlat</button><button id="kesifIndir" class="ikinci" disabled>💾 Kaydı telefona al</button></div>'+
    '<div id="kesifDurum" style="text-align:center;font-weight:700;font-size:20px;margin-top:6px"></div>'+
    '<div id="kesifCanli" class="not" style="text-align:center;font-family:monospace"></div>'+
    '<div id="kesifOzet" class="not" style="font-family:monospace;white-space:pre-wrap"></div>';
  bb.insertBefore(kutu,bb.children[1]||null);
  const $k=id=>document.getElementById(id);
  const hexs=b=>Array.from(b).map(x=>x.toString(16).padStart(2,'0')).join(' ');
  let kayit=null,etiket='-',calisiyor=false,dur=false;
  window.__pkDinle=b=>{if(!kayit||!calisiyor)return;const t=Math.round(performance.now()-kayit.t0);kayit.p.push([t,etiket,hexs(b)]);
    $k('kesifCanli').textContent=`${kayit.p.length} paket · son: [${hexs(b).slice(0,47)}]`;};
  const sus=ms=>new Promise(r=>setTimeout(r,ms));
  async function adim(ad,metin,sn){if(dur)throw new Error('durduruldu');etiket=ad;kayit.adimlar.push([Math.round(performance.now()-kayit.t0),ad]);
    $k('kesifDurum').textContent=metin;$k('kesifDurum').style.color=/DEMİR/.test(metin)?'#ff6b4a':/RENKLİ/.test(metin)?'#f2b134':'#3fb97a';
    konus(metin.replace(/[^\wçğıöşüÇĞİÖŞÜ ,.]/g,''));await sus(sn*1000);}
  async function kom(b){try{await yaz(b);kayit.komutlar.push([Math.round(performance.now()-kayit.t0),hexs(b)]);}catch(e){kayit.komutlar.push([Math.round(performance.now()-kayit.t0),hexs(b)+' HATA '+e.message]);}}
  async function basla(){
    if(calisiyor){dur=true;return;}
    if(typeof kKomut==='undefined'||!kKomut||!cihaz||!cihaz.gatt.connected){uyar('Önce GR-4\'e bağlan (yukarıdaki BAĞLAN).');konus('Önce GR-4e bağlan.');return;}
    try{if(dedAcik)dedBasla();if(bbAcik)await bobinBasla();}catch(e){}
    calisiyor=true;dur=false;$k('kesifBtn').textContent='■ Durdur';$k('kesifIndir').disabled=true;$k('kesifOzet').textContent='';
    kayit={surum:20,tarih:new Date().toISOString(),cihaz:($k('cihazBilgi')||{}).textContent||'',t0:performance.now(),p:[],adimlar:[],komutlar:[]};
    try{
      // 1) hiçbir komut göndermeden: cihaz kendi dedektör modunda bir şey yolluyor mu?
      await kom([0x4D,0x00]);await sus(400);
      await adim('dinle-bos','Komut yok. Bobini BOŞTA tut',5);
      await adim('dinle-demir','Şimdi DEMİRİ bobinin üstünden geçir',6);
      await adim('dinle-bos2','Bobini BOŞTA tut',3);
      await adim('dinle-renkli','Şimdi RENKLİ metali geçir',6);
      // 2) bilgi komutu sonrası
      await kom([0x4D,0x01]);await adim('bilgi','Bekle',2);
      // 3) mod komutları tek tek
      for(const m of [0x02,0x03,0x05,0x06,0x07,0x08,0x09,0x0A,0x04]){
        const h='4D'+m.toString(16).padStart(2,'0').toUpperCase();
        await kom([0x4D,m]);
        await adim(h+'-bos',`Komut ${h}. Bobini BOŞTA tut`,3);
        await adim(h+'-demir','DEMİRİ geçir',4);
        await adim(h+'-renkli','RENKLİ metali geçir',4);
        await kom([0x4D,0x00]);await sus(400);
      }
      $k('kesifDurum').textContent='✅ Bitti';$k('kesifDurum').style.color='#3fb97a';konus('Keşif bitti. Kaydı telefona al düğmesine bas ve dosyayı bana gönder.');
    }catch(e){$k('kesifDurum').textContent='Durduruldu';log('Keşif: '+e.message);}
    etiket='-';calisiyor=false;$k('kesifBtn').textContent='▶ Keşfi başlat';
    // özet: adım başına paket sayısı ve ilk bayt
    const oz={};kayit.p.forEach(([t,e,h])=>{const k=e+' · baş '+h.slice(0,2);oz[k]=(oz[k]||0)+1;});
    kayit.ozet=oz;$k('kesifOzet').textContent=Object.entries(oz).map(([k,n])=>k+' ×'+n).join('\n')||'Hiç paket gelmedi.';
    $k('kesifIndir').disabled=false;
    try{localStorage.setItem('gr4KesifSon',JSON.stringify(kayit));}catch(e){}
    try{await yaz([0x4D,0x04]);}catch(e){}
  }
  async function indir(){if(!kayit)return;const ad='GR4_KESIF_'+kayit.tarih.slice(0,16).replace(/[-:T]/g,'')+'.json';
    const blob=new Blob([JSON.stringify(kayit)],{type:'application/json'});
    const f=new File([blob],ad,{type:'application/json'});
    try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:ad});return;}}catch(e){if(/abort/i.test(e.name))return;}
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ad;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);}
  $k('kesifBtn').onclick=basla;$k('kesifIndir').onclick=indir;
  try{const s=localStorage.getItem('gr4KesifSon');if(s){kayit=JSON.parse(s);$k('kesifIndir').disabled=false;$k('kesifOzet').textContent='Son keşif: '+kayit.tarih.slice(0,16)+' · '+kayit.p.length+' paket';}}catch(e){}
})();
