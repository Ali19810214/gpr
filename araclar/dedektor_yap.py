# dedektor.html'i gr4.html'den üretir: aynı bağlantı + DEDEKTÖR (sensör) + BOBİN kartları, çekim kartları gizli.
# gr4.html güncellenince: python3 araclar/dedektor_yap.py
import re, pathlib
kok = pathlib.Path(__file__).resolve().parent.parent
s = (kok / "gr4.html").read_text(encoding="utf-8")

s = s.replace("<title>GR-4 CANLI ÇEKİM</title>", "<title>GR-4 DEDEKTÖR</title>", 1)
s = s.replace("<h1>GR-4 CANLI ÇEKİM<span", "<h1>GR-4 DEDEKTÖR<span", 1)
assert "GR-4 DEDEKTÖR<span" in s
import re as _re
s, n = _re.subn(r'<style id="dedGizle">.*?</style>\n', '', s, flags=_re.S)
assert n == 1, n
s = s.replace('<link rel="manifest" href="manifest.json">', '<link rel="manifest" href="dedektor.webmanifest">', 1)

css = """
<style id="dedektorSayfasi">
/* DEDEKTÖR sayfası: çekim kartları gizli, kaydırmadan sığsın */
.gizliKart{display:none!important}
/* Sürüm 33: eski bobin (4D05) araçları + keşif kaydı + Kayıt kartı kaldırıldı — gereksiz */
#bbEskiDet,.kart:has(> #kayit){display:none!important}
body:not(.yardim) #dedKart .not:not([id]), body:not(.yardim) #bbKart .not:not([id]){display:none}
#sekme{display:flex;gap:8px;margin:8px 0}
#sekme button{flex:1;font-size:17px;padding:12px 6px;border-radius:10px;border:2px solid #2f9be0;background:transparent;color:#e8eef4;font-weight:700}
#sekme button.acik{background:#2f9be0}
#dedGosterge{max-height:150px}
#yardimBtn,#ayarBtn{flex:0 0 auto!important}
#dedKart>h2,#bbKart>h2,.bagKart>h2{display:none}
.bagKart{padding-top:8px;padding-bottom:8px}.bagKart .not{display:none}
body:not(.ayarAcik) .ayarSatir{display:none!important}
#dedIz{height:60px}#dedSayi{font-size:34px!important}
#sekme button{padding:9px 4px;font-size:15px}
</style>
</head>"""
s = s.replace("</head>", css, 1)

ek3d = """
<script id="anomali3dJs">
// ===== ANOMALİ 3D (Sürüm 18): dedektör bir anomali yakalayınca o geçişin gerçek sinyalinden 3D kabartma =====
(function(){
  const ded=document.getElementById('dedKart');
  // pinpoint düğmeleri bu programda yok
  ['pinBtn','bbPinBtn'].forEach(id=>{const b=document.getElementById(id);if(b)b.style.display='none';});
  const bbK=document.getElementById('bbKart');
  if(bbK){const a=document.createElement('div');a.className='not';a.id='ayrimNot';a.style.cssText='text-align:center;font-weight:600;color:#f2b134';
    a.textContent='Demir / renkli metal ayrımı: bobin Bluetooth kaydı gelince eklenecek (şu an yok).';bbK.insertBefore(a,bbK.children[1]||null);}
  const kutu=document.createElement('div');kutu.id='an3dKutu';kutu.style.cssText='display:none;margin-top:6px;position:relative';
  kutu.innerHTML='<canvas id="an3d" style="width:100%;height:200px;background:#0d141b;border-radius:10px;touch-action:none"></canvas>'+
    '<div id="an3dYazi" class="not" style="text-align:center;font-weight:600"></div>'+
    '<button id="an3dKapat" class="ikinci" style="position:absolute;top:6px;right:6px;padding:4px 10px">✕</button>';
  const iz=document.getElementById('dedIz');iz.after(kutu);
  document.getElementById('an3dKapat').onclick=()=>{kutu.style.display='none';iz.style.display='';document.getElementById('dedGosterge').style.display='';};
  const renk3=t=>{t=Math.max(0,Math.min(1,t));const k=[[0,0,255],[0,255,255],[0,200,0],[255,255,0],[255,0,0]];const f=t*4,i=Math.min(3,Math.floor(f)),u=f-i;return k[i].map((c,j)=>Math.round(c+(k[i+1][j]-c)*u));};
  let son=null,aci=0.6,egim=0.9;
  function ciz(){if(!son)return;const cv=document.getElementById('an3d'),W=cv.clientWidth||340,H=200;cv.width=W*devicePixelRatio;cv.height=H*devicePixelRatio;
    const g=cv.getContext('2d');g.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);g.clearRect(0,0,W,H);
    const p=son.p,n=p.length,tep=son.tepe,N=25,zmax=Math.abs(tep)||1;
    // tek geçişin profili; yuvarlak (nokta) cisim varsayımıyla merkezden uzaklığa göre döndürülür
    const f=r=>{const x=r*(n-1)/2;const i=Math.floor(x),u=x-i;const sol=(q)=>p[Math.max(0,Math.min(n-1,son.ti-q))],sag=(q)=>p[Math.max(0,Math.min(n-1,son.ti+q))];
      const a=(sol(i)+sag(i))/2,b=(sol(i+1)+sag(i+1))/2;return a+(b-a)*u;};
    const Z=[];for(let j=0;j<N;j++){Z.push([]);for(let i=0;i<N;i++){const x=i/(N-1)*2-1,y=j/(N-1)*2-1;Z[j].push(f(Math.min(1,Math.hypot(x,y))));}}
    const ca=Math.cos(aci),sa=Math.sin(aci),ce=Math.cos(egim),se=Math.sin(egim),S=Math.min(W,H*1.6)*0.36;
    const pr=(x,y,z)=>{const X=x*ca-y*sa,Y=x*sa+y*ca;return [W/2+X*S,H*0.62+(Y*ce)*S*0.55-(z/zmax)*S*0.75*se];};
    const yuz=[];for(let j=0;j<N-1;j++)for(let i=0;i<N-1;i++){const x=i/(N-1)*2-1,y=j/(N-1)*2-1,d=2/(N-1);
      const v=(Z[j][i]+Z[j][i+1]+Z[j+1][i]+Z[j+1][i+1])/4;const Y=(x+d/2)*sa+(y+d/2)*ca;
      yuz.push({Y,v,P:[pr(x,y,Z[j][i]),pr(x+d,y,Z[j][i+1]),pr(x+d,y+d,Z[j+1][i+1]),pr(x,y+d,Z[j+1][i])]});}
    yuz.sort((a,b)=>a.Y-b.Y);
    for(const q of yuz){const c=renk3(0.5+0.5*q.v/zmax);g.fillStyle=`rgb(${c})`;g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=0.5;g.beginPath();q.P.forEach((t,k)=>k?g.lineTo(t[0],t[1]):g.moveTo(t[0],t[1]));g.closePath();g.fill();g.stroke();}
    g.fillStyle='#8da0b3';g.font='11px system-ui';g.fillText('3D: tek geçişin gerçek sinyali · yuvarlak cisim varsayımı · parmakla çevir',8,14);}
  // parmakla çevir
  (()=>{const cv=document.getElementById('an3d');let x0=null,y0=0;cv.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;cv.setPointerCapture(e.pointerId);});
    cv.addEventListener('pointermove',e=>{if(x0==null)return;aci+=(e.clientX-x0)*0.01;egim=Math.max(0.2,Math.min(1.5,egim+(e.clientY-y0)*0.01));x0=e.clientX;y0=e.clientY;ciz();});
    cv.addEventListener('pointerup',()=>x0=null);})();
  // olay yakalama: eşiği aşıp geri dönen her geçiş bir anomali
  let tampon=[],olay=null,sakin=0;
  setInterval(()=>{let s;try{s=window.__ded&&window.__ded();}catch(e){return;}
    if(!s||!dedAcik||s.ogren||dedDerin){tampon=[];olay=null;return;}
    const d=s.dedSon,es=s.esik;tampon.push(d);if(tampon.length>30)tampon.shift();
    if(!olay){if(Math.abs(d)>es)olay={v:tampon.slice(),tepe:d};return;}
    olay.v.push(d);if(Math.abs(d)>Math.abs(olay.tepe))olay.tepe=d;
    if(Math.abs(d)<es*0.5)sakin++;else sakin=0;
    if(sakin>=10||olay.v.length>400){const v=olay.v,ti=v.reduce((b,x,i)=>Math.abs(x)>Math.abs(v[b])?i:b,0);
      if(v.length>=8){son={p:v,ti,tepe:v[ti]};const gen=v.filter(x=>Math.abs(x)>Math.abs(v[ti])/2).length*0.05;
        document.getElementById('an3dYazi').textContent=`ANOMALİ ${v[ti]>0?'+':'−'} · tepe ${v[ti]>0?'+':''}${v[ti].toFixed(1)} · yarı genişlik ${gen.toFixed(1)} sn · derinlik için 📏 Derinlik ölç`;
        document.getElementById('an3dYazi').style.color=v[ti]>0?'#ff6b4a':'#4aa3ff';
        kutu.style.display='';iz.style.display='none';document.getElementById('dedGosterge').style.display='none';ciz();try{log(`🧊 Anomali yakalandı: tepe ${v[ti].toFixed(1)}`);}catch(e){}}
      olay=null;sakin=0;tampon=[];}},50);
  window.__an3d=()=>son; // test için
})();
</script>
</body>"""
tani = """
<script id="veriTaniJs">
// ===== VERİ GÖSTERGESİ (Sürüm 19): cihazdan veri geliyor mu, ekranda ve sesli =====
(function(){
  const sat=document.createElement('div');sat.id='veriSat';sat.className='not';sat.style.cssText='text-align:center;font-weight:700;font-size:15px';
  const bag=document.querySelector('.bagKart')||document.getElementById('baglanBtn').parentElement;bag.appendChild(sat);
  let onceki=0,uyT=-1e9,bos=0,hex=b=>Array.from(b||[]).slice(0,8).map(x=>x.toString(16).padStart(2,'0')).join(' ');
  setInterval(()=>{const n=window.__pk||0,hz=n-onceki;onceki=n;const bagli=!document.getElementById('baglanBtn').disabled?false:true;
    if(!bagli){sat.textContent='';return;}
    const ham=(typeof sonDeger==='number')?(sonDeger/16).toFixed(1):'—';
    sat.textContent=hz>0?`📶 veri geliyor: ${hz} paket/sn · anlık ${ham} · son paket [${hex(window.__pkSon)}]`:'⚠ GR-4\\'ten VERİ GELMİYOR';
    sat.style.color=hz>0?'#3fb97a':'#ff6b4a';
    const t=performance.now();bos=hz>0?0:bos+1;
    if(bos>=3&&t-uyT>15000&&((typeof dedAcik!=='undefined'&&dedAcik)||(typeof bbAcik!=='undefined'&&bbAcik))){uyT=t;
      konus('Dikkat. GR-4ten veri gelmiyor. Sensör takılı mı, cihaz açık mı? Bağlantıyı kesip yeniden bağlan.');try{log('⚠ veri gelmiyor (3D akış 4D04 başlatıldı ama paket yok)');}catch(e){}}},1000);
})();
</script>
</body>"""
js = """
<script id="dedektorSayfasiJs">
// ===== GR-4 DEDEKTÖR sayfası (Sürüm 17): sadece dedektör (sensör) ve bobin =====
(function(){
  const kartlar=[...document.querySelectorAll('.kart')];
  kartlar.forEach(k=>{const h=k.querySelector('h2');const t=h?h.textContent:'';
    if(/ÇEKİM AYARI|KONUM \\/ HARİTA|3\\. ÇEKİM|4\\. KAYDET/.test(t))k.classList.add('gizliKart');
    if(/^Kayıt$/.test(t.trim())){k.style.opacity='.8';}});
  const bag=kartlar.find(k=>/BAĞLAN/.test((k.querySelector('h2')||{}).textContent||''));
  if(bag){const h=bag.querySelector('h2');h.textContent='BAĞLAN';}
  const sek=document.createElement('div');sek.id='sekme';
  sek.innerHTML='<button data-s="sensor">🧲 SENSÖR (3D sonda)</button><button data-s="bobin">⭕ BOBİN (PI)</button><button id="ayarBtn">⚙</button><button id="yardimBtn">❓</button>';
  bag.after(sek);
  const ded=document.getElementById('dedKart'),bb=document.getElementById('bbKart');
  function sec(s,ilk){try{localStorage.setItem('dedSekme',s);}catch(e){}
    ded.classList.toggle('gizliKart',s!=='sensor');bb.classList.toggle('gizliKart',s!=='bobin');
    sek.querySelectorAll('button[data-s]').forEach(b=>b.classList.toggle('acik',b.dataset.s===s));
    window.DED_3D_YOK=(s==='bobin'); // bobin sekmesinde cihaz kendi dedektör modunda kalsın
    if(ilk)return;
    try{if(s==='sensor'&&kKomut&&cihaz&&cihaz.gatt.connected)yaz(K_3D);}catch(e){}
    // sekme değişince öbür modu kapat
    try{if(s==='bobin'&&dedAcik)dedBasla();}catch(e){}
    try{if(s==='sensor'&&bbAcik)bobinBasla();}catch(e){}}
  sek.querySelectorAll('button[data-s]').forEach(b=>b.onclick=()=>sec(b.dataset.s));
  document.getElementById('yardimBtn').onclick=()=>document.body.classList.toggle('yardim');
  document.getElementById('ayarBtn').onclick=()=>document.body.classList.toggle('ayarAcik');
  bag.classList.add('bagKart');
  // düğmesiz satırlar (sürgüler, seçimler) = ayar: ⚙ ile açılır, ekran kaydırmasız kalsın
  [ded,bb].forEach(k=>k.querySelectorAll('.satir').forEach(r=>{if(!r.querySelector('button'))r.classList.add('ayarSatir');}));
  let ilk='sensor';try{ilk=localStorage.getItem('dedSekme')||'sensor';}catch(e){}
  sec(ilk,true);
  // bağlanınca sensör sekmesindeyse dedektör kendiliğinden başlar (zemini öğrenir)
  const db=document.getElementById('dedBtn');
  new MutationObserver(()=>{try{if(!db.disabled&&!dedAcik&&localStorage.getItem('dedSekme')!=='bobin')setTimeout(()=>{if(!dedAcik)db.click();},600);}catch(e){}})
    .observe(db,{attributes:true,attributeFilter:['disabled']});
})();
</script>
</body>"""
i = s.rfind("</body>")
s = s[:i] + js.replace("</body>", "") + ek3d.replace("</body>", "") + tani + s[i + len("</body>"):]
kesif = (kok / "araclar" / "kesif.js").read_text(encoding="utf-8")
i = s.rfind("</body>")
ayrim = (kok / "araclar" / "ayrim.js").read_text(encoding="utf-8") + "\n</script>\n<script id=\"hedefJs\">\n" + (kok / "araclar" / "hedef.js").read_text(encoding="utf-8")
mat = (kok / "araclar" / "bobin_mat.js").read_text(encoding="utf-8")       # Sürüm 60: bobin derinlik / zayıf sinyal hesapları
s = s[:i] + '<script id="kesifJs">\n' + kesif + '\n</script>\n<script id="bobinMatJs">\n' + mat + '\n</script>\n<script id="ayrimJs">\n' + ayrim + '\n</script>\n' + s[i:]
parca = (kok / "araclar" / "parca.js").read_text(encoding="utf-8")          # Sürüm 49: takılı parça (sensör / bobin)
i = s.rfind("</body>")
s = s[:i] + '<script id="parcaJs">\n' + parca + '\n</script>\n' + s[i:]
(kok / "dedektor.html").write_text(s, encoding="utf-8")
print("dedektor.html yazıldı", len(s))
