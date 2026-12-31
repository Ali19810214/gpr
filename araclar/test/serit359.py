s=open('/home/claude/w/dene336.py').read(); s=s[:s.index("F=(sys.argv")]; exec(s); MOD['os']='var'
for f in ['uydu_tek','arazi_tarama','uydu_iz','uzaktan_iz','surfer_oto','akinci_gibi','orbitra_gibi','uydu_analiz_gibi','foto_renk','harita']:
    p=sayfa(f+'.html',412,820,True);p.route('**/*',r5);p.wait_for_timeout(4500)
    p.screenshot(path=f'/home/claude/t/s1_{f}.png')
    r=p.evaluate("""()=>[...document.querySelectorAll('.leaflet-top.leaflet-right')].filter(k=>k.offsetWidth).map(k=>{const B=[...k.querySelectorAll('button')].filter(b=>b.offsetHeight);const t=B.map(b=>Math.round(b.getBoundingClientRect().top));k.scrollLeft=9999;return [k.className.includes('serS'),B.length,Math.min(...t),Math.max(...t),k.scrollWidth,k.clientWidth,B.length?Math.round(B[B.length-1].getBoundingClientRect().right):0]})""")
    p.wait_for_timeout(200);z=p.evaluate("()=>{const b=[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🛩 Lidar'&&b.offsetHeight)[0];if(!b)return 'yok';b.scrollIntoView({inline:'center',block:'nearest'});const q=b.getBoundingClientRect(),e=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);if(!(e===b||b.contains(e)))return 'örtülü';b.click();return 'tık'}")
    p.wait_for_timeout(5000);p.screenshot(path=f'/home/claude/t/s2_{f}.png');print('>',f,r,z,p.evaluate("()=>!!(window.LIDAR&&LIDAR.acik())"),p.hata,flush=True);p.context.close()
B.close()
