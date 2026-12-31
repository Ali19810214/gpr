s=open('/home/claude/w/dene336.py').read(); s=s[:s.index("F=(sys.argv")]; exec(s); MOD['os']='var'
G="""()=>{const o=[];for(const e of document.querySelectorAll('button,.ekY,.yuv,.cip,select,.dug,[role=button]')){if(!e.offsetParent||e.disabled)continue;const r=e.getBoundingClientRect();if(r.width<8||r.height<8)continue;let k=0;for(let p=e.parentElement;p&&p!==document.documentElement;p=p.parentElement){const c=getComputedStyle(p);if(/auto|scroll/.test(c.overflowY)&&p.scrollHeight>p.clientHeight+2||/auto|scroll/.test(c.overflowX)&&p.scrollWidth>p.clientWidth+2){k=1;break}}if(k)continue;const x=(r.left+r.right)/2,y=(r.top+r.bottom)/2,h=document.elementFromPoint(x,y);if(!h||!(h===e||e.contains(h)))o.push((e.textContent.trim().slice(0,16)||e.id)+'@'+Math.round(x)+','+Math.round(y)+'<'+(h?(h.id||h.className||h.tagName):'dis'))}return o}"""
for f in ['uydu_tek','arazi_tarama','surfer_oto','uydu_iz','uzaktan_iz']:
  for w,h in [(1366,520),(412,760),(760,330)]:
    p=sayfa(f+'.html',w,h,w<800);p.route('**/*',r5);p.wait_for_timeout(2300)
    g=p.evaluate(G);kay=p.evaluate("()=>document.scrollingElement.scrollHeight-innerHeight")
    print('>',f,w,h,'kaydirma',kay,g[:9],p.hata,flush=True);p.evaluate('scrollTo(0,0)');p.screenshot(path=f'/home/claude/t/gn_{f}_{w}.png');p.context.close()
B.close()
