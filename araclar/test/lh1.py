exec(open('/home/claude/t/dene.py').read())
import glob
p=sayfa('tepegoz_birlesik.html?lidar=1',1366,700);p.wait_for_timeout(3500);print('hata',p.hata)
GEN="""(o)=>{let sd=o.seed;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},G=()=>Math.sqrt(-2*Math.log(R()+1e-9))*Math.cos(6.283*R());LIDARH.yeni();const H=1.2;
const z=(x,y)=>{let h=-H+o.eg*y;if(o.cuk){const a=Math.hypot(x-.3,y-1.8);if(a<.25)h-=.14;const b=Math.hypot(x+.7,y-1.4);if(b<.2)h+=.08}return h};
const n=o.n;for(let i=0;i<n;i++){const s=i/n*o.tur,k=Math.floor(s),f=s-k,yaw=(k%2?1-f:f)*80-40+G()*.5,tl=-62+ (s/o.tur)*o.acik+G()*.3,E=tl*Math.PI/180,a=yaw*Math.PI/180;let d=0;for(d=.3;d<6;d+=.004){const r=d*Math.cos(E);if(d*Math.sin(E)<=z(r*Math.sin(a),r*Math.cos(a)))break}
LIDARH.ekle({t:i/20,yon:(130+yaw+G()*.4+360)%360,e:tl+17.43+G()*.25+o.by,d:Math.round((d+G()*.008)*100)/100,g:o.isi?[0,1,2,3,4,5,6,7].map(()=>G()*5+(o.isi>1&&Math.hypot(d*Math.cos(E)*Math.sin(a)-.3,d*Math.cos(E)*Math.cos(a)-1.8)<.3?25:0)):null},0)}LIDARH.hesapla();const S=LIDARH.durum().S;return {T:S.T.map(t=>[t.no,+t.h.toFixed(1),+t.en.toFixed(2),+t.bo.toFixed(2),+t.x.toFixed(2),+t.y.toFixed(2),t.n]),sg:+S.sg.toFixed(2),esk:+S.esk.toFixed(1),egA:+S.egA.toFixed(0),yonA:+S.yonA.toFixed(0),isi:S.IT&&S.IT.B.filter(o=>o.ok).length,metin:document.querySelector('#lh .li').innerText.replace(/\\n/g,' | ').slice(0,300)}}"""
B=dict(seed=7,n=1800,tur=22,acik=40,eg=0,cuk=1,by=0,isi=0)
def d(**k):return p.evaluate(GEN,{**B,**k})
print('cukur+tumsek',d());p.wait_for_timeout(500);p.screenshot(path='/home/claude/t/lh_ust.png');p.evaluate("LIDARH.mod('uc')");p.wait_for_timeout(500);p.screenshot(path='/home/claude/t/lh_uc.png');p.evaluate("LIDARH.mod('ust')")
print('egimli yer',d(eg=.12,seed=11));print('kisa 40sn',d(n=800,tur=14,seed=5));print('egim payi +3 yanlis',d(by=3,seed=9))
f=[len(d(cuk=0,seed=100+i,by=[0,0,2][i%3])['T']) for i in range(24)];print('duz yer sahte hedef (24):',f)
print('tek cizgi',d(tur=1,acik=1,cuk=0));print('isi yok',d(isi=1,cuk=0));print('isi var',d(isi=2))
print(d(by=4,cuk=0));p.evaluate("LIDARH.ayarla()");print('ayar',p.evaluate("[LIDARH.durum().eo,document.querySelector('#lh .li').innerText.slice(0,120)]"));p.evaluate("localStorage.removeItem('lh_eo')")
for f in sorted(glob.glob('/mnt/user-data/uploads/PROTON BIRLESIK/PROTON_CEKIMLER/*/ham_veri_cihazdan.txt')):
    n=p.evaluate("m=>LIDARH.metin(m)",open(f,encoding='utf-8').read());p.wait_for_timeout(300);print(f.split('/')[-2],n,p.evaluate("document.querySelector('#lh .bi').innerText+' || '+document.querySelector('#lh .li').innerText.replace(/\\n/g,' | ')")[:420])
p.screenshot(path='/home/claude/t/lh_ger.png');print(p.hata)
