exec(open('/home/claude/t/dene.py').read())
import numpy as np,urllib.parse
def tiff(q):
    w,h=map(int,q['size'][0].split(','));x0,y0,x1,y1=map(float,q['bbox'][0].split(','));X=np.linspace(x0,x1,w)[None,:];Y=np.linspace(y1,y0,h)[:,None]
    i=json.loads(q['mosaicRule'][0])['lockRasterIds'][0];rs=np.random.RandomState(i)
    cx,cy=7412026.6,4700192.926994746
    v=20+i%7*3+.4*np.sin(X/900)+rs.normal(0,.25,(h,w))+5*np.exp(-((X-cx-200)**2+(Y-cy-100)**2)/2/90**2)-4*np.exp(-((X-cx+300)**2+(Y-cy+150)**2)/2/90**2)
    b=io.BytesIO();Image.fromarray(v.astype('float32'),mode='F').save(b,'TIFF');return b.getvalue()
e0=rota
def rota(r):
    u=r.request.url;hd={'Access-Control-Allow-Origin':'*'}
    if 'Landsat/MS' in u:
        q=urllib.parse.parse_qs(urllib.parse.urlparse(u).query)
        if '/query' in u: return r.fulfill(json={'features':[{'attributes':{'OBJECTID':100+k,'AcquisitionDate':1792735903000-k*16*86400000,'CloudCover':.01,'Name':'LC08_x%d'%k}} for k in range(40)]},headers=hd)
        return r.fulfill(body=tiff(q),content_type='image/tiff',headers=hd)
    return e0(r)
for f,w,h in [('uydu_iz',1440,860),('orbitra_gibi',1440,860),('foto_renk',412,900),('surfer_oto',1440,860)]:
    p=sayfa(f+'.html',w,h,w<800);p.wait_for_timeout(2500)
    p.evaluate("f=>{const la=38.849894,lo=66.583368;if(f=='uydu_iz')U3O.har.setView([la,lo],16);if(f=='foto_renk'){har.setView([la,lo],15)}if(f=='orbitra_gibi'){H.lat=la;H.lon=lo;H.z=16;H.yenile()}if(f=='surfer_oto')SOTO.ic.har.setView([la,lo],16)}",f)
    p.locator('button:has-text("Termal")').first.click();p.wait_for_timeout(3500)
    A="(()=>{const R=ISI.durum().R;return R?JSON.stringify([R.mod,R.n,R.ar.map(v=>+v.toFixed(1)),R.Y.map(y=>[y.n,+y.f.toFixed(1),y.la.toFixed(5),y.lo.toFixed(5)])]):null})()"
    print(f,p.evaluate(A),p.locator('#is .bi').inner_text());p.screenshot(path=f'/home/claude/t/i_{f}.png')
    p.locator('[data-m=hep]').click();p.wait_for_timeout(5000);print('  hep',p.evaluate(A),p.locator('#is .bi').inner_text(),p.evaluate("ISI.durum().deger(38.849894,66.583368)"),p.hata)
    if f=='uydu_iz':
        with p.expect_download() as d:p.locator('#is [data-i=png]').click()
        d.value.save_as('/home/claude/t/kayit_isi.png')
    p.context.close()
