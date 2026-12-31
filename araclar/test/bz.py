exec(open('/home/claude/gpr/araclar/test/dene.py').read())
import numpy as np,zstandard,struct
P0=0.00008983111749910169;LA,LO=38.849894,66.583368;CX=int((LO+180)/P0);CY=int((83.68570533713473-LA)/P0)
rs=np.random.RandomState(1);zem=rs.normal(0,1,64);hed=rs.normal(0,1,64);yeni=rs.normal(0,1,64);birim=lambda v:v/np.linalg.norm(v)
# hedef A: (0,0) (40,-30) (-50,35) 5x5 höyük; hedef B: yalnız 2025'te değişen yer (60,40)
def parca(yil,cx,cy):
    yy,xx=np.mgrid[cy*256:cy*256+256,cx*256:cx*256+256];r=np.random.RandomState((cx*31+cy*7+yil)%9999)
    v=np.tile(birim(zem)[:,None,None],(1,256,256))
    for dx,dy in [(0,0),(40,-30),(-50,35)]: v[:,(abs(xx-CX-dx)<=2)&(abs(yy-CY-dy)<=2)]=birim(zem*.4+hed)[:,None]
    if yil==2025: v[:,(abs(xx-CX-60)<=2)&(abs(yy-CY-40)<=2)]=birim(zem*.3+yeni)[:,None]
    v=v+r.normal(0,.015,v.shape);v/=np.linalg.norm(v,axis=0);q=np.clip(np.round(np.sign(v)*np.sqrt(abs(v))*127.5),-127,127).astype('int8')
    return zstandard.ZstdCompressor(level=3).compress(q.tobytes())
SH={}
def rota2(r):
    u=r.request.url;m=re.search(r'embeddings/c/(\d)/0/(\d+)/(\d+)',u)
    if not m: return rota(r)
    y,sy,sx=map(int,m.groups());hd={'Access-Control-Allow-Origin':'*'};a,b=re.match(r'bytes=(\d*)-(\d*)',r.request.headers['range']).groups()
    if a=='':
        d=b''.join(struct.pack('<QQ',i*4000000,SH.setdefault((y,sy,sx,i),len(parca(2017+y,sx*16+i%16,sy*16+i//16))) if abs(sx*16+i%16-CX//256)<=2 and abs(sy*16+i//16-CY//256)<=2 else 2**64-1) for i in range(256))+b'\0'*4
        return r.fulfill(status=206,body=d,headers=hd)
    i=int(a)//4000000;return r.fulfill(status=206,body=parca(2017+y,sx*16+i%16,sy*16+i//16),headers=hd)
D="()=>{const d=BENZER.durum();return {m:d.MOD,o:d.OR.length,say:d.R&&d.R.say,Y:d.R&&d.R.Y.map(y=>[Math.round((y.lo+180)/%r-%d),Math.round((83.68570533713473-y.la)/%r-%d),+y.p.toFixed(2),Math.round(y.g),Math.round(y.al)]),bi:document.querySelector('#bzP .bi').innerText}}"%(P0,CX,P0,CY)
def bekle(p):
    p.wait_for_timeout(300);p.wait_for_function("()=>!/indi$|iniyor/.test(document.querySelector('#bzP .bi').innerText)",timeout=60000);p.wait_for_timeout(500);return p.evaluate(D)
if __name__=='__main__':
  for f,w,h in [('uydu_iz',1440,860),('orbitra_gibi',1440,860),('surfer_oto',1366,640),('foto_renk',412,880),('arazi_tarama',412,880),('akinci_gibi',1366,640),('uydu_analiz_gibi',1366,640),('uydu_tek',1366,640),('uzaktan_iz',1366,640)]:
    try:
      p=sayfa(f+f'.html?lat={LA}&lon={LO}&z=16',w,h,w<800);p.route('**/data.source.coop/**',rota2);p.wait_for_timeout(2500)
      p.evaluate("([f,la,lo])=>{const uy=typeof H!=='undefined'&&H&&H.yenile?H:null;if(uy){uy.lat=la;uy.lon=lo;uy.z=16;uy.yenile();return}const h=f=='surfer_oto'?SOTO.ic.har:f=='foto_renk'||f=='uzaktan_iz'?har:f=='uydu_tek'?UTEK.har:U3O.har;h.setView([la,lo],16,{animate:false})}",[f,LA,LO])
      p.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🧬 Benzer yer'&&b.id!='x'&&!b.dataset.m)[0].click()");p.wait_for_timeout(500)
      p.click('#bzP [data-m=ben]');print(f,w,bekle(p)['bi'][:40]);p.evaluate(f"BENZER.dokun({LA},{LO})");print('  ben',bekle(p));p.screenshot(path=f'/home/claude/t/b_{f}.png')
      p.click('#bzP [data-m=deg]');print('  deg',bekle(p));p.click('#bzP [data-m=far]');print('  far',bekle(p))
      p.click('#bzP [data-i=kap]');print('  kapali',p.evaluate("!BENZER.acik()"),p.hata)
    except Exception as e: print(f,'HATA',str(e)[:300])
    p.context.close()
  B.close()
