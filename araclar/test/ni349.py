s=open('/home/claude/w/dene336.py').read(); s=s[:s.index("F=(sys.argv")]; exec(s); MOD['os']='var'
import io,datetime as dt
from urllib.parse import urlparse,parse_qs
from PIL import Image as Im, ImageDraw as Id
HD={'access-control-allow-origin':'*'}
def ni(r):
    u=r.request.url
    if 'granules' in u: return r.fulfill(body='UR\n'+'\n'.join(f'NISAR_L2_PR_GCOV_0{33-k}_121_D_069_2005_DHDH_M_{(dt.date(2026,12,19)-dt.timedelta(days=12*k)):%Y%m%d}T142657_x,x' for k in range(14)),headers=HD,content_type='text/csv')
    q=parse_qs(urlparse(u).query);w,h=int(q['WIDTH'][0]),int(q['HEIGHT'][0]);i=Im.new('RGBA',(w,h),(0,0,0,0))
    if q['TIME'][0]!='2026-12-07':
        i=Im.linear_gradient('L').resize((w,h)).convert('RGBA');Id.Draw(i).ellipse((w*.4,h*.4,w*.6,h*.6),fill=(240,120,60,255))
    b=io.BytesIO();i.save(b,'PNG');r.fulfill(body=b.getvalue(),content_type='image/png',headers=HD)
for f,w,hh in [('uydu_tek',1366,760),('uydu_tek',412,880),('orbitra_gibi',412,880),('harita',1366,760)]:
    p=sayfa(f+'.html',w,hh,w<800);p.route('**/*',r5);p.route('**/*.earthdata.nasa.gov/**',ni);p.wait_for_timeout(2500);p.evaluate(GIT,[LA,LO]);p.wait_for_timeout(400)
    p.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🧭 Araçlar')[0].click()");p.wait_for_function("()=>window.ARAC&&ARAC.acik()",timeout=15000);p.evaluate("()=>document.querySelector('#arP [data-s=uyd]').click()");p.wait_for_timeout(700)
    b=lambda:p.evaluate(BIT)[:110]
    p.select_option('#arP [data-q=kay]','ni');p.wait_for_timeout(5000);print(f,w,'renk:',b(),p.evaluate(R),p.evaluate("()=>document.querySelector('#arP .ta').options.length"))
    p.evaluate("()=>document.querySelector('#arP [data-k=hh]').click()");p.wait_for_timeout(2500);print('  ana:',b(),p.evaluate(R))
    p.evaluate("()=>document.querySelector('#arP [data-b=pin]').click()");p.select_option('#arP .ta',index=1);p.wait_for_timeout(2500);print('  tek+karş:',b())
    p.select_option('#arP .ta',index=2);p.wait_for_timeout(2500);print('  boş tarih:',b())
    p.evaluate("()=>document.querySelector('#arP [data-b=oyn]').click()");p.wait_for_timeout(6000);print('  akış:',b(),'HATA',p.hata);p.context.close()
B.close()
