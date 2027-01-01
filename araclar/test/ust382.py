s=open('/home/claude/gpr/araclar/test/alt378.py').read(); s=s[:s.index("for w,h in [(1536")].replace("40.26379","39.2150").replace("66.990660","66.7505").replace("40.264*","39.215*"); exec(s)
import os
def rb(r):
  u=r.request.url
  if '/lazer_veri/' in u:
    f='/home/claude/gpr/lazer_veri/'+u.split('/lazer_veri/')[1].split('?')[0]; return r.fulfill(body=open(f,'rb').read(),content_type='application/json',headers={'Access-Control-Allow-Origin':'*'})
  return r5(r)
for w,h in [(1400,800),(412,880)]:
  p=sayfa('uydu_tek.html',w,h,w<800);p.route('**/*',rb);p.on("pageerror",lambda e:print("YIGIN",(e.stack or "")[:500]));p.wait_for_timeout(2500);p.evaluate(SAHTE);p.evaluate("()=>{window.Worker=undefined}")
  p.evaluate("()=>{const k=document.getElementById('ko');k.value='39.2150, 66.7505';document.getElementById('git').click()}")
  p.wait_for_function("()=>/ayrı çekim|⚠/.test((document.querySelector('#ylP .bi')||{}).textContent||'')",timeout=90000);p.wait_for_timeout(2500)
  print(w,p.evaluate("()=>[document.querySelector('#ylP .bi').textContent,document.querySelector('#ylP [data-i=laz]').textContent,document.querySelectorAll('.yoY').length,document.querySelectorAll('.kzN').length]"));p.screenshot(path=f'/home/claude/t/u_{w}_1.png')
  p.evaluate("()=>document.querySelector('#ylP [data-k=\"0,1\"]').click()");p.wait_for_timeout(2500);print(p.evaluate("()=>[document.querySelector('.ylE').textContent,document.querySelectorAll('.leaflet-yilkat-pane img').length,document.querySelector('#ylB').className,UTEK.har.getZoom()]"));p.screenshot(path=f'/home/claude/t/u_{w}_2.png')
  p.evaluate("()=>document.querySelector('.ylE').click()");p.wait_for_timeout(300);print('kalktı',p.evaluate("()=>[document.querySelectorAll('.leaflet-yilkat-pane img').length,document.querySelectorAll('.ylE').length]"))
  p.evaluate("()=>{UTEK.har.setZoom(15,{animate:false});AGAC.toprak=async(B,W,H)=>{const o=new Float32Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const X=(B.x0+(i+.5)/W*(B.x1-B.x0)-.6854)*3e7,Y=(B.y0+(j+.5)/H*(B.y1-B.y0)-.38)*3e7;o[j*W+i]=700+25*Math.sin(X/300)*Math.cos(Y/420)}return o};UCA.lidar({har:UTEK.har})}");p.wait_for_timeout(9000)
  print('lr',p.evaluate("()=>[document.querySelector('#ldP .lr').innerText,document.querySelector('#ldP .lb').textContent,document.querySelector('#ldP .bi').textContent]"));p.wait_for_timeout(9000);p.evaluate("()=>{const c=document.querySelector('#ldP .lr canvas');(c||document.querySelector('[data-m=laz]')).click()}");p.wait_for_timeout(5000);print(p.evaluate("()=>[document.querySelector('#ldP .bi').textContent,document.querySelectorAll('.leaflet-ulidar-pane img').length,document.querySelector('#ldP .lb').textContent]"));p.screenshot(path=f'/home/claude/t/u_{w}_3.png')
  p.evaluate("()=>{LIDAR.kapat()}");p.wait_for_timeout(300);print(p.evaluate("()=>document.querySelectorAll('.yoY').length"));p.evaluate("()=>YIL.kapat()");p.wait_for_timeout(300);print('kapali',p.evaluate("()=>[document.querySelectorAll('.yoY').length,document.querySelectorAll('.leaflet-ulidar-pane img').length]"));print('HATA',p.hata);p.context.close()
B.close()
