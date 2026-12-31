s=open('/home/claude/gpr/araclar/test/ld351.py').read(); s=s[:s.index("for f in (sys")]; exec(s)
import random,math,json
random.seed(4)
def h(d): return 500+.12*d+6*math.sin(d/260)+1.2*math.exp(-((d-700)/11)**2)-.8*math.exp(-((d-1400)/11)**2)
def a3(ad,ek=True):
    o=['beam,longitude,latitude,height,confidence code' if ek else 'beam,longitude,latitude,h_ph,confidence']
    for b,off in (('gt1l',0),('gt2l',.004)):
        for i in range(4200):
            d=i*.5; la=LA-.0094+d/111320; lo=LO+off+(d-1000)*.0000012
            z=h(d)+random.gauss(0,.12)
            if random.random()<.12: z=h(d)+random.uniform(-60,200)
            o.append(f'{b},{lo:.7f},{la:.7f},{z:.3f},{random.choice([3,4,4,4]) if ek else "High"}')
        for i in range(400): o.append(f'{b},{LO:.6f},{LA:.6f},{random.uniform(0,900):.1f},{1 if ek else "Noise"}')
    open(ad,'w').write('\n'.join(o))
a3('/tmp/ATL03_2025-12-14_t1385_179.csv'); a3('/tmp/ATL03_2025-09-14_t417_179.csv',False)
open('/tmp/ATL08_2025-12-14_t1385_18.csv','w').write('segment_id_beg,segment_id_end,longitude,latitude,h_te_best_fit,h_te_uncertainty,h_canopy,h_canopy_uncertainty,track_id,beam,file_name\n'+'\n'.join(f'{i},{i+5},{LO-.002+i*1e-5:.6f},{LA-.03+i*.0009:.6f},{505+math.sin(i/4)*3:.3f},0.1,{"3.4028235E38" if i%3 else 4.2},1,1385,gt3r,x.h5' for i in range(66)))
open('/tmp/bos_t1.csv','w').write('beam,longitude,latitude,height,confidence code\n'); open('/tmp/html.csv','w').write('<html>error 500</html>')
CM={'feed':{'entry':[{'producer_granule_id':f'ATL08_{d}055617_{t}_007_01.h5'} for d,t in (('20251214','13852902'),('20250914','04172802'),('20240301','13852202'))]}}
for f in ['uydu_tek','orbitra_gibi']:
  for w,hh in [(1366,700),(412,880)]:
    p=sayfa(f+'.html',w,hh,w<800);p.route('**/*',r5);p.route('**/cmr.earthdata.nasa.gov/**',lambda r:r.fulfill(json=CM,headers={'access-control-allow-origin':'*'}));p.wait_for_timeout(2000);o=[]
    try:
      p.evaluate("()=>{window.__d=Object.defineProperty(window,'LAZER',{configurable:true,set(v){Object.defineProperty(window,'LAZER',{value:v,writable:true})}})}")
      p.evaluate(GIT,[LA,LO]);p.evaluate(SAHTE)
      p.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🛩 Lidar')[0].click()");p.wait_for_function("()=>window.LIDAR&&LIDAR.acik()",timeout=15000);p.wait_for_timeout(1200)
      p.evaluate("()=>{AGAC.toprak=async(B,W,H)=>new Float32Array(W*H).fill(550)}")
      p.evaluate("()=>document.querySelector('#ldP summary').click()");p.wait_for_timeout(700);o.append(p.evaluate("()=>[document.querySelector('#ldP .lb').textContent,document.querySelectorAll('#ldP .gl a').length,document.querySelector('#ldP .gl a').href]"))
      for F in [['/tmp/ATL03_2025-12-14_t1385_179.csv','/tmp/ATL03_2025-09-14_t417_179.csv'],['/tmp/ATL08_2025-12-14_t1385_18.csv'],['/tmp/bos_t1.csv','/tmp/html.csv']]:
        p.set_input_files('#ldP details input',F);p.wait_for_function("()=>!/okunuyor/.test(document.querySelector('#ldP .lb').textContent)",timeout=30000);p.wait_for_timeout(300);o.append(p.evaluate("()=>document.querySelector('#ldP .lb').textContent"))
      o.append(p.evaluate("()=>LAZER.al().filter(y=>y.i).flatMap(y=>Object.values(y.I)).map(P=>{const t=P.reduce((a,b)=>b[4]>a[4]?b:a),c=P.reduce((a,b)=>b[4]<a[4]?b:a);const du=P.filter(p=>Math.abs(p[3]-t[3])>90&&Math.abs(p[3]-c[3])>90).map(p=>Math.abs(p[4]));return [P.length,'tümsek',t[4],t[3],'çukur',c[4],c[3],'düzde en çok',Math.max(...du)]})"))
      p.evaluate("([a,b])=>LIDAR.dokun(a,b)",[LA-.0094+700/111320,LO-300*.0000012]);p.wait_for_timeout(500);o.append(p.evaluate("()=>document.querySelector('#ldP .ok').textContent"))
      p.evaluate("()=>document.querySelector('#ldP .ks').scrollIntoView()");p.wait_for_timeout(500);p.screenshot(path=f'/home/claude/t/lz_{f}_{w}.png')
      o.append(p.evaluate("()=>[(localStorage.ld_lazer.length/1024|0)+' KB']"));p.evaluate("()=>LIDAR.kapat()")
    except Exception as e:o.append('!! '+str(e)[:250])
    print('>',f,w,*(o if w>999 and f=='uydu_tek' else o[1:4]+o[-2:]),'HATA',p.hata,flush=True);p.context.close()
B.close()
