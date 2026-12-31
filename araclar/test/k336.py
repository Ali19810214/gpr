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
F=(sys.argv[1].split(',') if len(sys.argv)>1 else ['uydu_tek','arazi_tarama','uydu_iz','uzaktan_iz','surfer_oto','akinci_gibi','orbitra_gibi','uydu_analiz_gibi','foto_renk','harita'])
for f in F:
  for w,hh in [(1366,760),(412,880)]:
    MOD['os']='bekle';p=sayfa(f+'.html',w,hh,w<800);p.route('**/*',r5);p.wait_for_timeout(2000)
    try:
      p.evaluate(GIT,[LA,LO]);p.wait_for_timeout(300)
      p.evaluate("()=>{const L=[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🧭 Araçlar');L[0].click()}");p.wait_for_function("()=>window.ARAC&&ARAC.acik()",timeout=15000)
      p.evaluate("()=>document.querySelector('#arP [data-s=har]').click()")
      t=time.time();p.wait_for_function("()=>{const r=ARAC.durum().R;return r&&r.c}",timeout=20000);dt=time.time()-t
      o=[f,w,'ilk %.1fs'%dt,p.evaluate(R)]
      MOD['os']='var'
      p.evaluate("()=>{const b=document.querySelector('#arP [data-u=yol].on');if(b)b.click()}");bekle(p)
      if f in('uydu_tek','harita','orbitra_gibi'): 
        hep=p.query_selector('#arP .als [data-a=hep]'); hep and hep.evaluate('e=>e.click()')
        for kb in ['guc','ara','ren','nor']:
          p.evaluate("k=>document.querySelector(`#arP [data-kb=${k}]`).click()",kb);bekle(p);o.append((kb,p.evaluate(R)[2:]))
          p.screenshot(path=f'/home/claude/t/s_{f}_{w}_{kb}.png')
        p.evaluate("()=>{document.querySelector('#arP [data-kb=ara]').click();const i=document.querySelector('#arP [data-r=kg]');i.value=61;i.oninput()}");p.wait_for_timeout(400);bekle(p);o.append(('61',p.evaluate(R)[2:]));p.screenshot(path=f'/home/claude/t/s_{f}_{w}_61.png')
        p.evaluate("()=>document.querySelector('#arP [data-u=pat]').click()");bekle(p)
        for pt in ['bis','kay']: p.evaluate("k=>document.querySelector(`#arP [data-pt=${k}]`).click()",pt);o.append((pt,bekle(p)))
        p.screenshot(path=f'/home/claude/t/s_{f}_{w}_kay.png')
        p.evaluate("()=>{document.querySelector('#arP [data-u=pat]').click()}");bekle(p)
        for a in ['10','1000','5000']: p.evaluate("k=>document.querySelector(`#arP .als [data-a='${k}']`).click()",a);p.wait_for_timeout(900);bekle(p);o.append((a,p.evaluate(R)))
        p.screenshot(path=f'/home/claude/t/s_{f}_{w}_5km.png')
      p.evaluate("()=>ARAC.kapat()")
      if f=='harita':
        for u,k in [('renk','FOTOR'),('isi','ISI')]:
          p.evaluate("u=>document.querySelector(`#uyduB [data-u=${u}]`).click()",u)
          p.wait_for_function("k=>window[k]&&window[k].acik()",arg=k,timeout=15000);p.wait_for_timeout(2500);p.screenshot(path=f'/home/claude/t/s_{f}_{w}_{u}.png');o.append(k)
          p.evaluate("k=>window[k].kapat()",k)
      print(*o,'HATA',p.hata,flush=True)
    except Exception as e: print(f,w,'!!',str(e)[:250],p.hata,flush=True);p.screenshot(path=f'/home/claude/t/x_{f}_{w}.png')
    p.context.close()
B.close()
