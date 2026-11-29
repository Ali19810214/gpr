# dedektor.html'i gr4.html'den üretir: aynı bağlantı + DEDEKTÖR (sensör) + BOBİN kartları, çekim kartları gizli.
# gr4.html güncellenince: python3 araclar/dedektor_yap.py
import re, pathlib
kok = pathlib.Path(__file__).resolve().parent.parent
s = (kok / "gr4.html").read_text(encoding="utf-8")

s = s.replace("<title>GR-4 CANLI ÇEKİM</title>", "<title>GR-4 DEDEKTÖR</title>", 1)
s = s.replace("<h1>GR-4 CANLI ÇEKİM<span", "<h1>GR-4 DEDEKTÖR<span", 1)
assert "GR-4 DEDEKTÖR<span" in s
import re as _re
s, n = _re.subn(r'<div class="kart" id="dedYonlendir".*?</div>\n<style id="dedGizle">.*?</style>\n', '', s, flags=_re.S)
assert n == 1, n
s = s.replace('<link rel="manifest" href="manifest.json">', '<link rel="manifest" href="dedektor.webmanifest">', 1)

css = """
<style id="dedektorSayfasi">
/* DEDEKTÖR sayfası: çekim kartları gizli, kaydırmadan sığsın */
.gizliKart{display:none!important}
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
    if(ilk)return;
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
s = s[:i] + js + s[i + len("</body>"):]
(kok / "dedektor.html").write_text(s, encoding="utf-8")
print("dedektor.html yazıldı", len(s))
