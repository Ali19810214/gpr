import sys
T='/home/claude/gpr/araclar/test/'
s=open(T+'dene.py').read()
import re
s=re.sub(r"im=Image.open\(.*?\n","src=Image.open('/home/claude/w/m120ham.jpg').convert('RGB').crop((330,225,785,680)).resize((768,768))\n",s,count=1)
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

F=(sys.argv[1].split(',') if len(sys.argv)>1 else ['uydu_tek','harita','orbitra_gibi','arazi_tarama','uydu_iz','uzaktan_iz','surfer_oto','akinci_gibi','uydu_analiz_gibi','foto_renk'])
MOD['os']='bekle'
for f in F:
  for w,hh in [(1366,760),(412,880)]:
    p=sayfa(f+'.html',w,hh,w<800);p.route('**/*',r5);p.wait_for_timeout(1800);p.evaluate(GIT,[LA,LO]);p.wait_for_timeout(300)
    try:
      p.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🧭 Araçlar')[0].click()");p.wait_for_function("()=>window.ARAC&&ARAC.acik()",timeout=15000);p.evaluate("()=>document.querySelector('#arP [data-s=har]').click()");p.wait_for_function("()=>{const r=ARAC.durum().R;return r&&r.c}",timeout=20000)
      hep=p.query_selector('#arP .als [data-a=hep]'); hep and hep.evaluate('e=>e.click()')
      p.evaluate("()=>{for(const u of ['par','kul','ort','orm','cig','gps','mez','mzd','kap'])document.querySelector(`#arP [data-u=${u}]`).click()}")
      p.wait_for_function("()=>!/iniyor|hesaplanıyor|aranıyor|okunuyor|Arşiv çek/.test(document.querySelector('#arP .bi').innerText)",timeout=90000);p.wait_for_timeout(300)
      if f=='uydu_tek': p.screenshot(path=f'/home/claude/t/y_{f}_{w}.png')
      print(f,w,p.evaluate(R),p.evaluate(BIT)[:520].replace('\n',' '),'HATA',p.hata,flush=True)
    except Exception as e: print(f,w,'!!',str(e)[:200],p.evaluate(BIT)[:200],p.hata,flush=True)
    p.context.close()
B.close()
