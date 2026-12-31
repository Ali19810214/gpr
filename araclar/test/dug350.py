s=open('/home/claude/w/dene336.py').read(); s=s[:s.index("F=(sys.argv")]; exec(s); MOD['os']='var'
import sys
ad=sys.argv[1]
O="""()=>{const L=[...document.querySelectorAll('#ekB>*,#ekL>*,.yuz button,.yuz select,.alt button,.durum')].filter(e=>e.offsetParent!==null).map(e=>{const r=e.getBoundingClientRect();return{a:(e.id||e.textContent.trim().slice(0,12)),l:r.left,t:r.top,r:r.right,b:r.bottom,g:(()=>{const x=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);return !!x&&(x===e||e.contains(x))})()}});const k=[];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const p=L[i],q=L[j];if(Math.min(p.r,q.r)-Math.max(p.l,q.l)>3&&Math.min(p.b,q.b)-Math.max(p.t,q.t)>3)k.push(p.a+'×'+q.a)}return{n:L.length,gizli:L.filter(e=>!e.g).map(e=>e.a),carp:k}}"""
for f in ['orbitra_gibi','uydu_analiz_gibi']:
  for w,h in [(1366,560),(1000,600),(360,600),(1366,520),(1366,620),(1600,800),(412,760),(760,330)]:
    p=sayfa(f+'.html',w,h,w<800);p.route('**/*',r5);p.wait_for_timeout(3500)
    print(f,w,h,p.evaluate(O),p.hata);p.screenshot(path=f'/home/claude/t/dug_{ad}_{f[:4]}_{w}x{h}.png');p.context.close()
B.close()
