# 3D VISUALIZER düğmesi: her program kendi verisini veriyor mu (tarayıcı denemesi)
exec(open('/home/claude/gpr/araclar/test/viz_ortak.py').read());D='/home/claude/t/'
BEK="()=>{const w=window.VIZ_AC&&VIZ_AC.pencere();return w&&w.VIZ&&w.VIZ.durum()}"
OZ="()=>{const w=VIZ_AC.pencere(),S=w.VIZ.durum();return [S.ad,S.tur,S.w+'x'+S.h,w.document.querySelector('#dur').innerText.replace(/\\n/g,' | '),w.VIZ.hedL().slice(0,3).map(h=>[h.X.toFixed(2),h.Y.toFixed(2),h.derin&&h.derin.m.toFixed(2)].join('/')),document.querySelectorAll('.vizB').length]}"
def dene(ad,u,hz,w=412,h=880,m=True,tik=True):
    p=sayfa(u,w,h,m,2 if m else 1)
    try:
        n=hz(p);p.wait_for_timeout(600)
        if tik: p.evaluate("()=>document.querySelector('.vizB').click()")
        else: p.evaluate("()=>{VIZ_AC.ac()}")
        p.wait_for_function(BEK,timeout=40000);p.wait_for_timeout(1800);print('✅',ad,p.evaluate(OZ),[x for x in p.hata if 'ERR_' not in x][:4]);p.screenshot(path=D+'b_'+ad+'.png')
    except Exception as e: print('❌',ad,str(e)[:300],p.hata[:4]);p.screenshot(path=D+'b_'+ad+'.png')
    p.context.close()
def gr4(p): p.evaluate("""async()=>{const t=await(await fetch('/x_gr4.csv')).text();document.querySelector('#hatSay').value=14;document.querySelector('#noktaSay').value=16;document.querySelector('#aralik').value=30;noktalar=t.trim().split('\\n').slice(1).map((s,i)=>{const r=s.split(',').map(Number);return {i,x:r[0],y:r[1],ham:Math.round(r[3]*16),t:i}});cizIzgara()}""")
def gpr(p):
    p.set_input_files('#dosya',[D+f'y{i}.sgy' for i in range(1,8)]);p.wait_for_timeout(1500);p.evaluate("()=>document.querySelector('#analizBtn').click()");p.wait_for_selector('.vizB',timeout=90000,state='attached');p.wait_for_function("()=>/Bitti/.test(document.querySelector('#durum').textContent)",timeout=90000)
def kure(p): p.evaluate("async()=>{const t=await(await fetch('/x_proton.dat')).text();xyzAc(t,'deneme')}")
def portal(p): p.evaluate("""async()=>{const t=await(await fetch('/x_gr4.csv')).text();const T3=VIZ_KAYNAK.T3();T3.w=14;T3.h=16;T3.aralik=30;T3.nok=t.trim().split('\\n').slice(1).map(s=>{const r=s.split(',').map(Number);return {x:r[0],y:r[1],ham:Math.round(r[3]*16)}})}""")
def surfer(p): p.set_input_files('#dos',[D+'gr4.csv'])
def radar(p): p.evaluate("""async()=>{const {dbIs,NS,CIHAZ_PEN,A}=VIZ_KAYNAK;for(let h=0;h<5;h++){const n=120,b=new Uint8Array(n*NS);for(let i=0;i<n;i++)for(let k=0;k<NS;k++)b[i*NS+k]=128+(k>15&&k<22?60:0)+Math.round(6*Math.random());await dbIs('readwrite',s=>s.put({id:Date.now()+h,ad:'h'+h,dosya:'h'+h,t:Date.now()+h*1000,pencere:A.pencere,cihazPen:CIHAZ_PEN[A.pencere],ns:NS,n,veri:b.buffer,gps:[],zemin:A.zemin,izAralik:4,filtre:A.filtre,tvg:A.tvg.slice(),kaz:A.kaz,gen:A.gen}))}}""")
def mag(p): p.evaluate("()=>{const v=[];for(let y=0;y<10;y++)for(let x=0;x<8;x++)v.push(48+30*Math.exp(-((x-4)**2+(y-5)**2)/2)+Math.random());G={ad:'deneme',nx:8,ny:10,dx:.5,dy:.5,v}}")
import shutil,os
for a in ('gr4.csv','proton.dat'): shutil.copy(D+a,'/home/claude/gpr/x_'+a)
try:
    if len(sys.argv)<2: dene('gr4','gr4.html',gr4);dene('gpr','gpr.html',gpr);dene('kure','tepegoz_birlesik.html',kure)
    dene('portal','gportal_birlesik.html',portal);dene('surfer','surfer_oto.html',surfer,1366,768,False);dene('radar','tork_birlesik.html',radar);dene('magpro','magpro_gibi.html',mag)
    p=sayfa('hepsi.html');p.evaluate("()=>{[...document.querySelectorAll('button')].find(b=>/Visualizer/.test(b.textContent)).click()}");p.wait_for_timeout(9000);print(p.evaluate('()=>P'));f=[x for x in p.frames if 'visualizer' in x.url];print('hepsi',len(f),[x for x in p.hata if 'ERR_' not in x]);p.set_input_files('#dIn',[D+'gr4.csv']);p.evaluate("()=>gonder('viz',DOS)");p.wait_for_timeout(2500);print(f and f[0].evaluate("()=>VIZ.durum()&&VIZ.durum().ad"));p.screenshot(path=D+'b_hepsi.png')
    p=sayfa('index.html',412,880,True);print('menü',p.evaluate("()=>!!document.querySelector('a[href=\"visualizer.html\"]')"))
finally:
    for a in ('gr4.csv','proton.dat'): os.remove('/home/claude/gpr/x_'+a)
B.close()
