exec(open('/home/claude/t/d5.py').read().split("for f,w,h in")[0])
import math
e9=rota
def rota(r):
    u=r.request.url;m=re.search(r'terrarium/(\d+)/(\d+)/(\d+)\.png',u)
    if m:
        z,x,y=map(int,m.groups());n=256*2**z;X=(x*256+np.arange(256)+.5)/n;Y=(y*256+np.arange(256)+.5)/n;X,Y=np.meshgrid(X,Y)
        cx=(66.6025+180)/360;s=math.sin(math.radians(40.8837));cy=.5-math.log((1+s)/(1-s))/(4*math.pi);k=40075016*math.cos(math.radians(40.88))
        a=(X-cx)*k;b=(Y-cy)*k;h=300+60*np.exp(-((a-600)**2+(b+200)**2)/2/250**2)-25*np.exp(-((a+700)**2+(b-200)**2)/2/200**2)+np.where(b>600,(b-600)*.15,0)
        v=h+32768;R=(v//256);G=np.floor(v%256);B2=np.floor((v%1)*256);im=Image.fromarray(np.dstack([R,G,B2]).astype('uint8'));q=io.BytesIO();im.save(q,'PNG');return r.fulfill(body=q.getvalue(),content_type='image/png',headers={'Access-Control-Allow-Origin':'*'})
    return e9(r)
p=sayfa('foto_renk.html?lat=40.8837&lon=66.6025&z=15',1366,700);p.wait_for_timeout(3000)
for a,n in [('⛰ Gerçek yükseklik','a'),('⛰ Tepe / çukur','b'),('🔍 Yakın net','c')]:
    p.evaluate("a=>FOTOR.hazir(a)",a);p.wait_for_timeout(5000);print(a,p.evaluate("document.querySelector('#fotoP .bi').textContent"),p.hata);p.screenshot(path=f'/home/claude/t/yk_{n}.png')
p.evaluate("har.setView([40.8837,66.5920],19)");p.evaluate("FOTOR.hazir('⛰ Gerçek yükseklik')");p.wait_for_timeout(5000);print(p.evaluate("document.querySelector('#fotoP .bi').textContent"))
