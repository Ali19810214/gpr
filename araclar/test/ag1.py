exec(open('/home/claude/t/dene2.py').read())
import numpy as np
from PIL import ImageDraw
LA,LO=38.849055,66.584626
# yapay dünya z19 piksel: zemin dokusu + ağaç diskleri; ağaç A eski çekimde yok (altında duvar izi var), ağaç B hep var
rs=np.random.RandomState(3);N=2048
from PIL import ImageFilter
base=Image.fromarray(np.clip(rs.normal(0,1,(N//8,N//8))*9+128,0,255).astype('uint8')).resize((N,N),3);z=np.asarray(base).astype(float)-128
g=np.stack([165+z*1.5,145+z*1.5,120+z*1.4],-1);im0=Image.fromarray(np.clip(g,0,255).astype('uint8'));dr=ImageDraw.Draw(im0)
for i in range(0,N,310): dr.rectangle([i,0,i+18,N],fill=(205,200,190));dr.rectangle([0,i+90,N,i+104],fill=(200,190,180));dr.rectangle([i+60,i%700+200,i+130,i%700+260],fill=(225,225,228))
A=[(1024-90+0,1024-40),(700,900)];Bb=[(1200,1150),(860,1210)];dr.line([(1024-140,1024-60),(1024-40,1024-20)],fill=(120,85,60),width=8)
def dunya(ag):
    im=im0.copy();d=ImageDraw.Draw(im)
    for x,y in ag:
        for k in range(160):
            a,b=rs.normal(0,18,2);d.ellipse([x+a-7,y+b-7,x+a+7,y+b+7],fill=(50+int(rs.rand()*25),78+int(rs.rand()*30),38))
    return im
simdi=dunya(A+Bb);eski=dunya(Bb)
n=2**19*256;px=(LO+180)/360*n;s=np.sin(np.radians(LA));py=(.5-np.log((1+s)/(1-s))/4/np.pi)*n;X0=int(px)-1024;Y0=int(py)-1024
def kes(im,z,x,y,kx=0,ky=0):
    k=2**(19-z);a=x*256*k-X0+kx;b=y*256*k-Y0+ky;c=im.crop((a,b,a+256*k,b+256*k)).resize((256,256),3);o=io.BytesIO();c.save(o,'JPEG',quality=93);return o.getvalue()
hd={'Access-Control-Allow-Origin':'*'}
def rota9(r):
    u=r.request.url
    if 'virtualearth' in u:
        q=re.search(r'a([0-3]+)\.',u).group(1);x=y=0
        for c in q: x=x*2+(int(c)&1);y=y*2+(int(c)>>1)
        return r.fulfill(body=kes(simdi,len(q),x,y),content_type='image/jpeg',headers=hd)
    if 'waybackconfig' in u: return r.fulfill(json={'11':{'itemTitle':'World Imagery (Wayback 2020-01-30)','metadataLayerUrl':'https://m.test/11'},'22':{'itemTitle':'World Imagery (Wayback 2024-01-30)','metadataLayerUrl':'https://m.test/22'}},headers=hd)
    m=re.search(r'tilemap/(\d+)/',u)
    if m: return r.fulfill(json={'data':[1],'select':[int(m[1])]},headers=hd)
    if 'm.test' in u: return r.fulfill(json={'features':[{'attributes':{'SRC_DATE':20180825}}]},headers=hd)
    m=re.search(r'MapServer/tile/(\d+)/(\d+)/(\d+)/(\d+)',u)
    if m:
        v,z,y,x=map(int,m.groups())
        if z>18: return r.fulfill(status=404,headers=hd)
        return r.fulfill(body=kes(eski if v==11 and ESKI else simdi,z,x,y,14,-9),content_type='image/jpeg',headers=hd)
    return rota(r)
for ESKI in (1,0):
    p=sayfa('leaflet.css',1366,760);p.route('**/*',rota9);p.goto(f'http://127.0.0.1:8899/foto_renk.html?lat={LA}&lon={LO}&z=19');p.wait_for_timeout(1500);p.add_script_tag(url='agac.js');p.wait_for_function('()=>window.AGAC')
    p.evaluate("([X0,Y0,T])=>{AGAC.boy=async(B,W,H)=>{const o=new Float32Array(W*H),n=2**19*256;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=(B.x0+(x+.5)/W*(B.x1-B.x0))*n-X0,Y=(B.y0+(y+.5)/H*(B.y1-B.y0))*n-Y0;for(const[a,b]of T)if(Math.hypot(X-a,Y-b)<52)o[y*W+x]=6}return o}}",[X0,Y0,A+Bb])
    p.goto if 0 else None
    p.evaluate("()=>{kaynak('b')}");p.wait_for_timeout(1500);p.screenshot(path=f'g{ESKI}_once.png');p.click('[data-i=agac]');p.wait_for_function("()=>/görün/.test(document.querySelector('#fotoP .bi').textContent)&&!/aranıyor/.test(document.querySelector('#fotoP .bi').textContent)",timeout=60000);p.wait_for_timeout(1200);print(ESKI,p.evaluate("()=>document.querySelector('#fotoP .bi').textContent+' '+document.querySelector('#fotoP .bi').title"),p.hata);p.screenshot(path=f'g{ESKI}.png');p.context.close()
B.close()
