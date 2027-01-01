s=open('/home/claude/w/dene336.py').read(); s=s[:s.index("F=(sys.argv")]; exec(s); MOD['os']='var'
import time
SAHTE="""()=>{const y=()=>{if(!window.AGAC)return setTimeout(y,10);const A=AGAC;let k=0;A.toprak=async(B,W,H,bil)=>{if(k++==0){for(let i=1;i<6;i++){await new Promise(o=>setTimeout(o,700));bil&&bil(i,5)}}return new Float32Array(W*H).map((_,i)=>540+4*(i%W)/W)};A.boy=async(B,W,H)=>new Float32Array(W*H)};y()}"""
YIL="""async()=>{const A=AGAC;A.surumler=async()=>[[5,'2026-01-01'],[4,'2024-01-01'],[3,'2022-01-01'],[2,'2020-01-01'],[1,'2014-01-01']];A.ic.gunu=async n=>({5:'3 May 2025',4:'9 Eyl 2024',3:'1 Ara 2018',2:'1 Oca 2018',1:null})[n];A.ic.karolar=async(f,B,W,H)=>{const n=+f(1,1,1).match(/tile\\/(\\d)/)[1],o=new Uint8ClampedArray(W*H*4);for(let i=0;i<W*H;i++){const x=i%W-W/2,y=(i/W|0)-H/2,v=120+20*Math.sin((i%W)/9+(n==5?4:n)*3)-(n==3&&x*x+y*y<900?70:0);o[4*i]=v;o[4*i+1]=v-8;o[4*i+2]=v-25;o[4*i+3]=255}return o}}"""
for w,h in [(1366,700),(412,880)]:
  p=sayfa('uydu_tek.html',w,h,w<800);p.route('**/*',r5);p.wait_for_timeout(2000)
  p.evaluate(GIT,[LA,LO]);p.evaluate("()=>UTEK.har.setZoom(18,{animate:false})");p.evaluate(SAHTE)
  p.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🛩 Lidar')[0].click()");p.wait_for_function("()=>window.LIDAR&&LIDAR.acik()",timeout=15000);t=time.time();L=[]
  for i in range(60):
    q=p.evaluate("()=>[document.querySelector('#ldP .bi').textContent,!!(LIDAR.durum().R||{}).c,!!(LIDAR.durum().R||{}).bit]")
    if not L or L[-1][1:]!=q: L.append([round(time.time()-t,1)]+q)
    if q[2]:break
    p.wait_for_timeout(250)
  print(w,*L,sep='\n   ')
  p.evaluate("()=>{LIDAR.kapat()}");p.wait_for_timeout(1500);t=time.time();p.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🛩 Lidar')[0].click()");p.wait_for_timeout(600);print('ikinci',p.evaluate("()=>document.querySelector('#ldP .bi').textContent"))
  p.evaluate(YIL);p.evaluate("()=>{const b=document.createElement('button');b.id='dd';b.dataset.yil='40.263790,66.990660,1 kapatılmış,#ff3b30;40.264450,66.992140,2 eski iz,#ff9a1f';document.body.appendChild(b);b.click()}")
  p.wait_for_function("()=>window.YIL&&/ayrı çekim/.test(document.querySelector('#ylP .bi').textContent)",timeout=15000);p.screenshot(path=f'/home/claude/t/yil_{w}.png');print(p.evaluate("()=>document.querySelector('#ylP .bi').textContent"))
  p.evaluate("()=>document.querySelector('#ylP canvas[data-k=\"0,2\"]').click()");p.wait_for_timeout(300);p.screenshot(path=f'/home/claude/t/yilb_{w}.png');p.keyboard.press('ArrowRight');print(p.evaluate("()=>document.querySelector('#ylB b').textContent"))
  p.keyboard.press('Escape');p.keyboard.press('Escape');print('acik',p.evaluate("()=>YIL.acik()"));
  p.evaluate("()=>document.querySelector('[data-i=yil]').click()");p.wait_for_timeout(1500);print('panelden',p.evaluate("()=>[YIL.acik(),document.querySelector('#ylP .bi').textContent]"),'HATA',p.hata);p.context.close()
B.close()
