s=open('/home/claude/w/dene336.py').read(); s=s[:s.index("F=(sys.argv")]; exec(s); MOD['os']='var'
SAHTE="""()=>{const y=()=>{if(!window.AGAC)return setTimeout(y,10);const A=AGAC,mul=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};A.surumler=async()=>[6,5,4,3,2,1].map(n=>[n,(2012+2*n)+'-03-01']);A.ic.gunu=async n=>n==3?null:'5 Haz '+(2011+2*n);
 const kx=(66.990660+180)/360,ky=.5-Math.log(Math.tan(Math.PI/4+40.26379*Math.PI/360))/(2*Math.PI),M=40075016.7*Math.cos(40.264*Math.PI/180),P=[[0,0,5,3,4],[70,-60,8,1,6],[-90,80,9,4,6]];
 const res=(f,B,W,H)=>{const q=f(18,1,1),n=+((q.match(/tile\\/(\\d+)\\/18/)||[0,6])[1]),o=new Uint8ClampedArray(W*H*4),r=mul(n*7+1);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const X=((B.x0+(i+.5)/W*(B.x1-B.x0))-kx)*M,Y=((B.y0+(j+.5)/H*(B.y1-B.y0))-ky)*M;let v=140+12*Math.sin(X/7)*Math.cos(Y/11)+9*Math.sin(X/3.1+Y/5)+6*Math.sin(Y/2.3)+(r()-.5)*8+(n%3)*6;for(const[a,b,D,s,e]of P)if(n>=s&&n<=e){const d=Math.hypot(X-a,Y-b)/(D/2);v*=1+.28*Math.exp(-(((d-1.4)/.4)**2));v*=1-.55*Math.exp(-((d/.8)**4))}const k=4*(j*W+i);o[k]=v+8;o[k+1]=v;o[k+2]=v-22;o[k+3]=255}return o};
 A.ic.gunC=A.ic.gunu;A.ic.karolar=async(f,B,W,H)=>res(f,B,W,H);A.ic.karoZ=async(f,B,W,H)=>res(f,B,W,H)};y()}"""
for w,h in [(1536,760),(412,880)]:
  p=sayfa('uydu_tek.html',w,h,w<800);p.route('**/*',r5);p.wait_for_timeout(2500)
  p.evaluate(SAHTE);p.evaluate("()=>{window.Worker=undefined}")
  p.evaluate("()=>{const k=document.getElementById('ko');k.value='40.26379, 66.990660';document.getElementById('git').click()}")
  p.wait_for_function("()=>/ayrı çekim|⚠/.test((document.querySelector('#ylP .bi')||{}).textContent||'')",timeout=90000);p.wait_for_timeout(1500)
  print(w,p.evaluate("()=>{const r=e=>{const b=document.querySelector(e).getBoundingClientRect();return [b.left,b.top,b.right,b.bottom].map(Math.round)};return [document.querySelector('#ylP .bi').textContent,r('#har'),r('#harK'),r('#ylP'),document.querySelectorAll('.kzN').length,document.querySelector('#ylP').className]}"))
  p.screenshot(path=f'/home/claude/t/alt_{w}.png')
  p.evaluate("()=>document.querySelector('.kzN').click()")
  p.evaluate("()=>document.querySelector('#ylP [data-i=buy]').click()");p.wait_for_function("()=>/ayrı çekim/.test(document.querySelector('#ylP .bi').textContent)",timeout=90000);p.wait_for_timeout(1500);p.screenshot(path=f'/home/claude/t/buy_{w}.png')
  p.evaluate("()=>document.querySelector('#ylP [data-i=kap]').click()");p.wait_for_timeout(400);print(p.evaluate("()=>[document.querySelector('#har').style.cssText.slice(0,60),getComputedStyle(document.querySelector('#ylP')).display,document.querySelectorAll('.kzN').length]"));print('HATA',p.hata);p.context.close()
B.close()
