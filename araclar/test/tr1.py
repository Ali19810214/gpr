exec(open('/home/claude/t/dene2.py').read())
LA,LO=39.245473,66.896091
# 1) foto renk: kendi fotoğrafı, telefon boyu
p=sayfa(f'foto_renk.html?lat={LA}&lon={LO}&z=18',412,880,True);p.wait_for_timeout(1500)
p.set_input_files('#dos','/home/claude/t/foto.png');p.wait_for_timeout(1500)
p.evaluate("()=>FOTOR.hazir('🌈 Termal renk')");p.wait_for_timeout(1500);p.screenshot(path='a1.png')
for k in ['gok','avci']:
    p.click(f'#fotoP .trS [data-p={k}]');p.wait_for_timeout(1200);p.screenshot(path=f'a_{k}.png')
p.evaluate("()=>{const l=document.querySelector('#fotoP label[data-k=s] input');l.value=90;l.dispatchEvent(new Event('input'))}");p.wait_for_timeout(900);p.screenshot(path='a_kay.png')
p.click('#fotoP [data-o="1"]');p.wait_for_timeout(1500);print('tarama s',p.evaluate("()=>FOTOR.durum().C.p.s"));p.click('#fotoP [data-o="0"]')
p.click('#fotoP .trS [data-p="+"]');p.wait_for_timeout(300);p.click('#trD [data-a="+"]');p.screenshot(path='a_ed.png');p.click('#trD [data-a=k]');p.wait_for_timeout(900);print('kendi',p.evaluate("()=>JSON.stringify(FOTOR.durum().C.p)"))
with p.expect_download() as dl: p.click('#fotoP [data-i=png]')
dl.value.save_as('a_kayit.png');print(dl.value.suggested_filename)
# kamera
p.click('#mK');p.wait_for_timeout(3000);print('kam',p.evaluate("()=>{const d=TKAM.durum();return [d.v.videoWidth,d.ar,document.querySelector('#tkP .ha').textContent]}"));p.click('#tkP [data-p=gok]');p.wait_for_timeout(800);p.screenshot(path='k1.png')
p.click('#tkP [data-a=bol]');p.click('#tkP [data-a=par]');p.wait_for_timeout(500);p.screenshot(path='k2.png');p.click('#tkP [data-a=bol]');p.click('#tkP [data-a=vr]');p.wait_for_timeout(400);p.screenshot(path='k3.png');p.click('#tkP [data-a=vr]')
p.click('#tkP [data-a=kay]');p.wait_for_timeout(2500)
with p.expect_download() as dl: p.click('#tkP [data-a=kay]')
dl.value.save_as('kayit.bin');print(dl.value.suggested_filename)
with p.expect_download() as dl: p.click('#tkP [data-a=cek]')
dl.value.save_as('k_foto.png');p.click('#tkP [data-a=don]');p.wait_for_timeout(1500);p.click('#tkP [data-a=dur]');p.wait_for_timeout(300);p.click('#tkP [data-a=kap]');print('birakti',p.evaluate("()=>TKAM.durum().v.srcObject===null"))
p.set_input_files('#dosV','/home/claude/t/cam.webm');p.wait_for_timeout(2500);p.screenshot(path='v1.png');print('video',p.evaluate("()=>[TKAM.durum().v.currentTime,TKAM.durum().v.videoWidth]"));p.click('#tkP [data-a=kap]');print('hata',p.hata);p.context.close()
# 2) bütün programlar: Termal → fotoğrafı boya
for f,w,h in [('uydu_iz',1440,860),('orbitra_gibi',412,880),('surfer_oto',1366,700),('foto_renk',1366,700),('arazi_tarama',412,880),('akinci_gibi',1366,700),('uydu_analiz_gibi',1366,700),('uydu_tek',1366,700),('uzaktan_iz',1366,700)]:
  try:
    p=sayfa(f+f'.html?lat={LA}&lon={LO}&z=17',w,h,w<800);p.wait_for_timeout(2500)
    p.evaluate("([f,la,lo])=>{const uy=typeof H!=='undefined'&&H&&H.yenile?H:null;if(uy){uy.lat=la;uy.lon=lo;uy.z=17;uy.yenile();return}const h=f=='surfer_oto'?SOTO.ic.har:f=='foto_renk'||f=='uzaktan_iz'?har:f=='uydu_tek'?UTEK.har:U3O.har;h.setView([la,lo],17,{animate:false})}",[f,LA,LO])
    p.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🌡 Termal')[0].click()");p.wait_for_timeout(1200);n=p.evaluate("()=>document.querySelectorAll('#isiP .trS button').length")
    p.evaluate("()=>document.querySelector('#isiP .rn').click()");p.wait_for_timeout(3000);r=p.evaluate("()=>{const d=FOTOR.durum();const x=d.son&&d.son.c.getContext('2d').getImageData(0,0,d.son.c.width,d.son.c.height).data;const s=new Set();if(x)for(let i=0;i<x.length;i+=4001*4)s.add((x[i]>>5)+','+(x[i+1]>>5)+','+(x[i+2]>>5));return [FOTOR.acik(),d.C.id,!!d.son,s.size,!!d.kat]}")
    p.screenshot(path=f'p_{f}.png');print(f,n,r,p.hata)
  except Exception as e: print(f,'!!',str(e)[:300])
  p.context.close()
# 3) hepsi
p=sayfa(f'hepsi.html?lat={LA}&lon={LO}',1440,860);p.wait_for_timeout(1500);p.evaluate("()=>[...document.querySelectorAll('#hz button')].find(b=>b.textContent=='🌡 Termal').click()");p.wait_for_timeout(14000);p.screenshot(path='h.png');print('hepsi',p.hata);B.close()
