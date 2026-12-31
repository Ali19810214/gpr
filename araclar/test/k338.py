import sys
T='/home/claude/gpr/araclar/test/'
s=open(T+'dene.py').read()
import re
s=re.sub(r"im=Image.open\(.*?\n","src=Image.open('m120ham.jpg').convert('RGB').crop((330,225,785,680)).resize((768,768))\n",s,count=1)
exec(s)
a=open(T+'ar.py').read().split("if __name__")[0].replace("exec(open('/home/claude/gpr/araclar/test/dene.py').read())","").replace("KL=sys.argv[1].split(',') if len(sys.argv)>1 else","KL=")
exec(a)
h=open(T+'hr.py').read().split('\n',1)[1].split("if __name__")[0]; exec(h)
import time,urllib.parse
MOD={'os':'bekle'}
def r5(r):
    u=r.request.url
    if 'overpass' in u:
        if MOD['os']=='bekle': return   # hiç cevap yok
        q=urllib.parse.unquote(u)
        if 'piste' in q: return r.fulfill(json={'elements':[{'type':'way','tags':{'piste:type':'downhill','piste:difficulty':'easy','name':'Pist 1'},'geometry':[{'lat':LA,'lon':LO-.004},{'lat':LA+.003,'lon':LO+.004}]}]},headers={'Access-Control-Allow-Origin':'*'})
        if 'mtb' in q: return r.fulfill(json={'elements':[{'type':'way','tags':{'highway':'path','mtb:scale':'2','name':'Bisiklet yolu'},'geometry':[{'lat':LA-.002,'lon':LO-.004},{'lat':LA+.001,'lon':LO+.004}]}]},headers={'Access-Control-Allow-Origin':'*'})
    if 'Reference/World_' in u:
        from PIL import ImageDraw
        i=Image.new('RGBA',(256,256),(0,0,0,0));ImageDraw.Draw(i).line((0,128,256,128),fill=(255,255,255,255),width=5);b=io.BytesIO();i.save(b,'PNG');return r.fulfill(body=b.getvalue(),content_type='image/png',headers={'Access-Control-Allow-Origin':'*'})
    return rota4(r)
R="()=>{const r=ARAC.durum().R;if(!r||!r.c)return null;const g=r.c.getContext('2d'),d=g.getImageData(0,0,r.c.width,r.c.height).data;let a=0,mn=255,mx=0,n=0;for(let i=0;i<d.length;i+=404){a+=d[i+3];if(d[i+3]>9){mn=Math.min(mn,d[i]);mx=Math.max(mx,d[i])}n++}return [r.c.width,r.c.height,Math.round(a/n),mn,mx]}"
GIT="([la,lo])=>{const uy=(typeof UYH!=='undefined'&&UYH)||(typeof H!=='undefined'&&H&&H.yenile?H:null);if(uy){uy.lat=la;uy.lon=lo;uy.z=15;uy.yenile();return}const h=(window.UTEK&&UTEK.har)||(window.U3O&&U3O.har)||(window.SOTO&&SOTO.ic.har)||har;h.setView([la,lo],15,{animate:false})}"

def r6(r):
    u=r.request.url
    if 'opengeohub' in u or 'overpass' in u: return
    m=re.search(r'terrarium/(\d+)/(\d+)/(\d+)',u)
    if m: # düz yer: 565 m, 1 m'lik hafif dalga
        z,x,y=map(int,m.groups());n=2**z;xs=(x+(np.arange(256)+.5)/256)/n*360-180;yy=(y+(np.arange(256)+.5)/256)/n;ys=np.degrees(np.arctan(np.sinh(np.pi*(1-2*yy))))
        h=565+1.0*np.sin(xs[None,:]*mlo/60)*np.cos(ys[:,None]*MLA/60)+32768;a=np.zeros((256,256,3),'uint8');a[...,0]=h//256;a[...,1]=h%256;a[...,2]=(h%1)*256;b=io.BytesIO();Image.fromarray(a).save(b,'PNG');return r.fulfill(body=b.getvalue(),content_type='image/png',headers={'Access-Control-Allow-Origin':'*'})
    return r5(r)
for w,hh in [(1366,760),(412,880)]:
    p=sayfa('uydu_tek.html?lat=38.849055&lon=66.584626',w,hh,w<800);p.route('**/*',r6);p.wait_for_timeout(1500)
    p.evaluate("()=>UTEK.har.setView([38.849055,66.584626],17,{animate:false})")
    p.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🧭 Araçlar')[0].click()");p.wait_for_function("()=>window.ARAC&&ARAC.acik()");p.evaluate("()=>document.querySelector('#arP [data-s=har]').click()");p.wait_for_timeout(1500)
    t=time.time()
    p.evaluate("()=>{for(const q of ['[data-kb=ara]','[data-cp]','[data-t=hyb]'])document.querySelector('#arP '+q).click();for(const u of ['es','egim','egimR','pat','bina','su','tar','kor','hava','ruz','gunS'])document.querySelector(`#arP [data-u=${u}]`).click();const i=document.querySelector('#arP [data-r=kg]');i.value=98;i.oninput()}")
    for s in [2,4,8,16,30]:
        p.wait_for_timeout(max(0,int((t+s-time.time())*1000)));print(w,s,'sn',p.evaluate("()=>{const r=ARAC.durum().R;return r&&r.c?1:0}"),p.evaluate(BIT)[:170].replace('\n',' '));p.screenshot(path=f'/home/claude/t/z_{w}_{s}.png')
    p.evaluate("()=>{for(const u of ['es','egim','egimR','pat','bina','su','tar','kor','hava','ruz','gunS'])document.querySelector(`#arP [data-u=${u}]`).click()}");p.wait_for_timeout(3000);p.screenshot(path=f'/home/claude/t/z_{w}_sade.png')
    print(p.hata);p.context.close()
B.close()
