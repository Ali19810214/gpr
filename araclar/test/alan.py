d=open('/home/claude/gpr/araclar/test/d5.py').read().split("for f,w,h in")[0];exec(d.replace('/home/claude/t/dene.py','/home/claude/gpr/araclar/test/dene.py'))
import sys
LA,LO=38.849894,66.583368
AL="()=>{const a=ALS.al();const m=111319.5*Math.cos(%f*Math.PI/180);return a?[ALS.durum().M,Math.round((a.x1-a.x0)*360*m),Math.round((a.y1-a.y0)*360*m),a.P.length]:'hep'}"%LA
FT="()=>{const s=FOTOR.durum().son;if(!s)return null;const c=s.c,g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)n+=d[i]>128;return [c.width,c.height,'dolu %'+Math.round(400*n/d.length),+s.F.mp.toFixed(3)]}"
IT="()=>{const R=ISI.durum().R;if(!R)return null;return [R.c.width,R.c.height,R.ar.map(v=>+v.toFixed(2)),R.Y.length,[...document.querySelectorAll('div')].filter(e=>/alan|ortalama/.test(e.textContent)&&!e.children.length).map(e=>e.textContent).pop()]}"
bas="a=>{const b=[...document.querySelectorAll('button')].filter(b=>b.textContent.trim().endsWith(a)&&b.offsetParent);b[0].click()}"
for f,w,h in [('uydu_tek',1366,640),('orbitra_gibi',1440,860),('foto_renk',412,880),('surfer_oto',1366,640),('arazi_tarama',1366,640),('akinci_gibi',1366,640),('uydu_iz',412,880),('uzaktan_iz',1366,640),('uydu_analiz_gibi',412,880)]:
  if len(sys.argv)>1 and f not in sys.argv[1:]: continue
  try:
    p=sayfa(f+f'.html?lat={LA}&lon={LO}',w,h,w<800);p.wait_for_timeout(2500)
    p.evaluate("([f,la,lo])=>{const uy=typeof H!=='undefined'&&H&&H.yenile?H:null;if(uy){uy.lat=la;uy.lon=lo;uy.z=17;uy.yenile();return}if(f=='uydu_tek'){UTEK.Y.en=76;UTEK.Y.boy=105;return UTEK.yerKoy(la,lo,true)}const h=f=='surfer_oto'?SOTO.ic.har:f=='foto_renk'||f=='uzaktan_iz'?har:U3O.har;h.setView([la,lo],17,{animate:false})}",[f,LA,LO])
    if f!='foto_renk':p.evaluate(bas,'Foto renk')
    p.wait_for_function("()=>window.FOTOR&&FOTOR.durum().son",timeout=30000);p.wait_for_timeout(1500);print(f,w,'acilis',p.evaluate(AL),p.evaluate(FT))
    p.evaluate("()=>FOTOR.hazir('🛩 Fotoğraf kabartması')");p.click('#fotoP .als [data-a="50"]');p.wait_for_timeout(2500);print('  50',p.evaluate(AL),p.evaluate(FT));p.screenshot(path=f'/home/claude/t/a_{f}_1.png')
    p.click('#fotoP .als [data-a="ciz"]');p.wait_for_timeout(200);b=p.locator('#alsC').bounding_box();P=[(.3,.35),(.7,.3),(.75,.7),(.45,.8)]
    for x,y in P: p.mouse.click(b['x']+b['width']*x,b['y']+b['height']*y)
    p.click('#alsC [data-c=t]');p.wait_for_timeout(2500);print('  ciz',p.evaluate(AL),p.evaluate(FT));p.screenshot(path=f'/home/claude/t/a_{f}_2.png')
    p.evaluate("()=>FOTOR.hazir('⛰ Gerçek yükseklik')");p.evaluate("()=>FOTOR.kapat()")
    p.evaluate(bas,'Termal');p.wait_for_function("()=>window.ISI&&ISI.durum().R",timeout=30000);p.wait_for_timeout(1500);print('  termal ciz',p.evaluate(AL),p.evaluate(IT));p.screenshot(path=f'/home/claude/t/a_{f}_3.png')
    p.click('#isiP .als [data-a="100"]');p.wait_for_timeout(3500);print('  termal 100',p.evaluate(AL),p.evaluate(IT));p.screenshot(path=f'/home/claude/t/a_{f}_4.png')
    p.click('#isiP .als [data-a="hep"]');p.wait_for_timeout(3000);print('  hep',p.evaluate(AL),p.evaluate(IT));p.evaluate("()=>ISI.kapat()");print('  ',p.evaluate("()=>document.querySelectorAll('.als').length"),p.hata)
  except Exception as e: print(f,'HATA',str(e)[:400],p.hata);p.screenshot(path=f'/home/claude/t/a_{f}_h.png')
  p.context.close()
B.close()
