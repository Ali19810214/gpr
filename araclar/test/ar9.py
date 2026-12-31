exec(open('/home/claude/gpr/araclar/test/ar.py').read().split("if __name__")[0])
for f,w,h in [('arazi_tarama',1366,640),('akinci_gibi',1366,640),('uydu_analiz_gibi',412,880),('uydu_tek',1366,640),('uzaktan_iz',412,880),('surfer_oto',1366,640),('foto_renk',412,880)]:
  try:
    p=sayfa(f+f'.html?lat={LA}&lon={LO}',w,h,w<800);p.route('**/*',rota3);p.wait_for_timeout(2300)
    p.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🧭 Araçlar')[0].click()");p.wait_for_function("()=>window.ARAC&&ARAC.acik()");bekle(p);p.evaluate("()=>{ARAC.sekme('ara');ARAC.kat('yuk')}");print(f,bekle(p),p.evaluate("()=>[!!ARAC.durum().R,ALS.durum().M,document.querySelector('#arP').getBoundingClientRect().width]"),p.hata,flush=True);p.screenshot(path=f'/home/claude/t/q_{f}.png');p.evaluate("()=>ARAC.kapat()")
  except Exception as e: print(f,'HATA',str(e)[:200],p.hata,flush=True)
  p.context.close()
for s in ['topo','golge','es']:
    p=sayfa(f'foto_renk.html?sade={s}&lat={LA}&lon={LO}&z=15',500,400);p.route('**/*',rota3);p.wait_for_timeout(9000);print(s,p.evaluate(BIT),p.evaluate("()=>[!!ARAC.durum().R,getComputedStyle(document.querySelector('#arP')).height]"),p.hata,flush=True);p.context.close()
B.close()
