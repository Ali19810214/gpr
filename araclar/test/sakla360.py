s=open('/home/claude/w/ag/lid357.py').read(); i=s.index("for m in ['aga'"); s=s[:s.index("p=sayfa(")]; exec(s)
import json,math
la,lo=39.2450,66.8960
def veri():
    G=[]
    for k,(g,t) in enumerate([('2026-01-10',417),('2025-10-11',417),('2025-06-15',1385)]):
        I={} if k==1 else {'gt3l':[[round(39.226+j*4.5e-5,6),round(66.897+j*5e-6+k*.001,6),500+2*math.sin(j/9),j*5,round(math.sin(j/9),2)] for j in range(840)]}
        G.append({'g':g,'t':t,'n':0 if k==1 else 9000,'I':I})
    return {'la':39.244,'lo':66.897,'d':.02,'G':G}
DUR={'var':1}
def r6(r):
    u=r.request.url; H_={'Access-Control-Allow-Origin':'*'}
    if 'lazer_veri/liste.json' in u: return r.fulfill(json=[{'f':'39.244_66.897.json','d':.02,'gec':3,'dolu':2}] if DUR['var'] else [],headers=H_)
    if 'lazer_veri/39.244' in u: return r.fulfill(json=veri(),headers=H_)
    if 'cmr.earthdata' in u: return r.fulfill(json={'feed':{'entry':[{'producer_granule_id':'ATL08_20260110164756_04173006_007_01.h5'}]}},headers=H_)
    return r5(r)
for f,w,h in [('foto_renk',412,880),('foto_renk',1366,700),('orbitra_gibi',412,820)]:
    DUR['var']=1; p=sayfa(f+'.html',w,h,w<800);p.route('**/*',r6);p.wait_for_timeout(2500);o=[]
    try:
        if f=='foto_renk': p.evaluate("([a,b])=>har.setView([a,b],18,{animate:false})",[la,lo])
        else: p.evaluate("([a,b])=>{H.lat=a;H.lon=b;H.z=18;H.yenile()}",[la,lo])
        p.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🛩 Lidar')[0].click()");p.wait_for_function("()=>window.LIDAR&&LIDAR.acik()",timeout=15000)
        p.evaluate("""()=>{LIDAR.kapat();AGAC.surumler=async()=>[];AGAC.altGor=async()=>null;const F=(la,lo)=>940+6*Math.sin(la*9000)+5*Math.cos(lo*8000),lat=y=>Math.atan(Math.sinh(Math.PI*(1-2*y)))*180/Math.PI;const al=g=>async(B,W,H)=>{if(!navigator.onLine)throw new Error('ağ yok');const o=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)o[y*W+x]=g(lat(B.y0+(y+.5)/H*(B.y1-B.y0)),(B.x0+(x+.5)/W*(B.x1-B.x0))*360-180);return o};AGAC.toprak=al(F);AGAC.boy=al(()=>0)}""")
        LAC="()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🛩 Lidar')[0].click()"
        p.evaluate(LAC);p.wait_for_function("()=>{const r=LIDAR.durum().R;return r&&r.bit}",timeout=60000);p.wait_for_timeout(2500)
        p.evaluate("()=>{document.querySelectorAll('#ldP details').forEach(d=>d.open=true)}");p.wait_for_timeout(2500)
        J="()=>[document.querySelector('#ldP .bi').textContent,document.querySelector('#ldP .lb').textContent,[...document.querySelectorAll('#ldP .gl>*')].map(b=>b.textContent+(b.className?'*':'')).join(' '),document.querySelector('#ldP .rb').textContent,[...document.querySelectorAll('#ldP .sl>div')].length,LAZER.al().length]"
        o.append(p.evaluate(J));p.screenshot(path=f'/home/claude/t/sk_{f}_{w}_1.png')
        o.append(p.evaluate("([a,b])=>{LIDAR.dokun(a,b+.0011);return document.querySelector('#ldP .ok').textContent}",[la,lo]))
        # internetsiz
        h0=p.evaluate("()=>{const r=LIDAR.durum().R;window._h=r.h.slice();window._z=r.z.slice();LIDAR.kapat()}")
        p.context.set_offline(True);p.evaluate(LAC);p.wait_for_timeout(3500);o.append(('İNTERNETSİZ',p.evaluate(J)))
        o.append(p.evaluate("()=>{const r=LIDAR.durum().R;if(!r)return 'R yok';let a=0,b=0;for(let i=0;i<r.N;i++){a=Math.max(a,Math.abs(r.h[i]-_h[i]));b=Math.max(b,Math.abs(r.z[i]-_z[i]))}return ['en çok fark h',+a.toFixed(4),'z m',+b.toFixed(5),!!r.d]}"))
        for m in ['tep','yuk','aga','lid']: p.evaluate("m=>LIDAR.mod(m)",m)
        p.wait_for_timeout(1500);p.screenshot(path=f'/home/claude/t/sk_{f}_{w}_2.png')
        # saklı olmayan yer
        if f=='foto_renk': p.evaluate("()=>{har.setView([39.4,66.6],18,{animate:false})}")
        else: p.evaluate("()=>{H.lat=39.4;H.lon=66.6;H.yenile()}")
        p.wait_for_timeout(2500);o.append(('SAKSIZ',p.evaluate(J)))
        p.evaluate("()=>document.querySelector('#ldP .sl button').click()");p.wait_for_timeout(2500);o.append(('LİSTEDEN',p.evaluate(J)))
        p.context.set_offline(False);DUR['var']=0
        if f=='foto_renk': p.evaluate("()=>{har.setView([39.4,66.6],18,{animate:false})}")
        else: p.evaluate("()=>{H.lat=39.4;H.lon=66.6;H.yenile()}")
        p.wait_for_timeout(9000);o.append(('ROBOT',p.evaluate(J),p.evaluate("()=>(document.querySelector('#ldP .rb a')||{}).href")))
        p.evaluate("()=>{window.open=()=>null;const a=document.querySelector('#ldP .rb a');a.removeAttribute('href');a.click()}");p.wait_for_timeout(300);o.append(('TIKLANDI',p.evaluate(J)))
    except Exception as e:o.append('!! '+str(e)[:300])
    print('>',f,w);[print('   ',x) for x in o];print('   HATA',p.hata,flush=True);p.context.close()
B.close()
