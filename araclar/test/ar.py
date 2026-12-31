import sys
exec(open('/home/claude/gpr/araclar/test/dene.py').read())
import numpy as np
LA,LO=38.849894,66.583368
MLA=111319.5;mlo=MLA*np.cos(np.radians(LA))
def Z(la,lo): # tepe: 60 m, 300 m doğuda; uzak dağ 8 km kuzeyde 900 m; genel eğim yok
    x=(lo-LO)*mlo;y=(la-LA)*MLA
    return 500+60*np.exp(-((x-300)**2+y**2)/2/120**2)+900*np.exp(-(x**2+(y-8000)**2)/2/900**2)
def ter(z,x,y):
    n=2**z;xs=(x+(np.arange(256)+.5)/256)/n*360-180;yy=(y+(np.arange(256)+.5)/256)/n;ys=np.degrees(np.arctan(np.sinh(np.pi*(1-2*yy))))
    h=Z(ys[:,None],xs[None,:])+32768;a=np.zeros((256,256,3),'uint8');a[...,0]=h//256;a[...,1]=h%256;a[...,2]=(h%1)*256
    b=io.BytesIO();Image.fromarray(a).save(b,'PNG');return b.getvalue()
def rota3(r):
    m=re.search(r'terrarium/(\d+)/(\d+)/(\d+)',r.request.url)
    if m: return r.fulfill(body=ter(*map(int,m.groups())),content_type='image/png',headers={'Access-Control-Allow-Origin':'*'})
    return rota(r)
KL=sys.argv[1].split(',') if len(sys.argv)>1 else ['egim','egimR','baki','kab','yuk','es','gun','gunS','gor','kur']
BIT="()=>document.querySelector('#arP .bi').innerText"
def bekle(p,s=60):
    p.wait_for_timeout(250);p.wait_for_function("()=>!/iniyor|hesaplanıyor|aranıyor/.test(document.querySelector('#arP .bi').innerText)",timeout=s*1000);p.wait_for_timeout(400);return p.evaluate(BIT)
if __name__=='__main__':
  for f,w,h in [('uydu_iz',1440,860),('orbitra_gibi',412,880)]:
    p=sayfa(f+'.html',w,h,w<800);p.route('**/*',rota3);p.wait_for_timeout(2500)
    p.evaluate("([f,la,lo])=>{const uy=typeof H!=='undefined'&&H&&H.yenile?H:null;if(uy){uy.lat=la;uy.lon=lo;uy.z=15;uy.yenile();return}U3O.har.setView([la,lo],15,{animate:false})}",[f,LA,LO]);p.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🧭 Araçlar')[0].click()");p.wait_for_function("()=>window.ARAC&&ARAC.acik()");bekle(p)
    for k in (KL if f=='uydu_iz' else ['egimR','gunS','gor']):
        p.evaluate("k=>ARAC.kat(k)",k);print(f,k,'|',bekle(p));p.screenshot(path=f'/home/claude/t/r_{f}_{k}.png')
    p.evaluate("k=>ARAC.kat(k)",'kes');bekle(p);p.evaluate(f"()=>{{ARAC.dokun({LA},{LO});ARAC.dokun({LA},{LO+.0069})}}");p.wait_for_timeout(1500);print(f,'kes',bekle(p));p.screenshot(path=f'/home/claude/t/r_{f}_kes.png')
    p.evaluate("()=>ARAC.sekme('kam')");p.wait_for_timeout(300);p.evaluate(f"()=>ARAC.dokun({LA},{LO})");p.click('#arP [data-g=pan]');p.wait_for_function("()=>(document.querySelector('#arK')||{style:{}}).style.display=='block'",timeout=60000);p.wait_for_timeout(1500);print(p.evaluate("()=>{const p=ARAC.durum().KM.p;return [p.uf[0].toFixed(2),p.uf[900].toFixed(2),p.uf[1800].toFixed(2),p.T]}"));p.screenshot(path=f'/home/claude/t/r_{f}_ufuk.png')
    print('hata',p.hata);p.context.close()
  B.close()
