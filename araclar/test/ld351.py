s=open('/home/claude/w/dene336.py').read(); s=s[:s.index("F=(sys.argv")]; exec(s); MOD['os']='var'
# yapay yer: yükseklik + ağaç yerine geçen işlevler (geotiff sunucusu yok)
SAHTE="""()=>{const y=()=>{if(!window.AGAC)return setTimeout(y,30);AGAC.toprak=async(B,W,H)=>{const o=new Float32Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const u=(i/W-.6)*6,v=(j/H-.4)*6;o[j*W+i]=540+4*i/W+6*Math.exp(-u*u-v*v)}return o};AGAC.boy=async(B,W,H)=>{const o=new Float32Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++)if((i-W*.2)**2+(j-H*.7)**2<(W*.06)**2)o[j*W+i]=7;return o}};y()}"""
D="()=>{const r=LIDAR.durum().R;return r?[r.W,r.H,r.say,+(r.ag||0).toFixed(3),r.bit,!!r.c]:null}"
for f in (sys.argv[1].split(',') if len(sys.argv)>1 else ['uydu_tek','arazi_tarama','uydu_iz','uzaktan_iz','surfer_oto','akinci_gibi','orbitra_gibi','uydu_analiz_gibi','foto_renk','harita']):
  for w,h in [(1366,600),(412,880)]:
    p=sayfa(f+'.html',w,h,w<800);p.route('**/*',r5);p.wait_for_timeout(2000);o=[]
    try:
      p.evaluate(GIT,[LA,LO]);p.evaluate("([la,lo])=>{const uy=(typeof UYH!=='undefined'&&UYH)||(typeof H!=='undefined'&&H&&H.yenile?H:null);if(uy){uy.z=18;uy.yenile()}else ((window.UTEK&&UTEK.har)||(window.U3O&&U3O.har)||(window.SOTO&&SOTO.ic.har)||har).setZoom(18,{animate:false})}",[LA,LO])
      p.evaluate(SAHTE);p.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🛩 Lidar')[0].click()")
      p.wait_for_function("()=>window.LIDAR&&LIDAR.acik()",timeout=15000);t=time.time()
      p.wait_for_function("()=>{const r=LIDAR.durum().R;return r&&r.c}",timeout=30000);o.append('ilk %.1f'%(time.time()-t))
      p.wait_for_function("()=>{const r=LIDAR.durum().R;return r&&r.bit}",timeout=90000);o.append('bitti %.1f'%(time.time()-t))
      o.append(p.evaluate(D));p.wait_for_timeout(700);p.screenshot(path=f'/home/claude/t/ld_{f}_{w}.png');o.append(p.evaluate("()=>document.querySelector('#ldP .bi').textContent"))
      for m in ['yuk','tep','aga','lid']:
        p.evaluate("m=>LIDAR.mod(m)",m);p.wait_for_timeout(500);o.append(p.evaluate("()=>document.querySelector('#ldP .cy').innerText.replace(/\\n/g,'…')"))
        if f=='uydu_tek' and w>999:p.screenshot(path=f'/home/claude/t/ld_{f}_{m}.png')
      p.evaluate("([a,b])=>LIDAR.dokun(a,b)",[LA,LO]);o.append(p.evaluate("()=>document.querySelector('#ldP .ok').textContent"))
      p.evaluate("()=>LIDAR.kapat()");o.append('kapandı' if not p.evaluate("()=>LIDAR.acik()") else 'AÇIK KALDI')
    except Exception as e:o.append('!! '+str(e)[:200]);p.screenshot(path=f'/home/claude/t/ld_{f}_{w}.png')
    print('>',f,w,*o,'HATA',p.hata,flush=True);p.context.close()
B.close()
