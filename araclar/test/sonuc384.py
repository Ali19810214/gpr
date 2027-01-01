s=open('/home/claude/gpr/araclar/test/alt378.py').read(); s=s[:s.index("for w,h in [(1536")].replace("40.26379","39.279444").replace("66.990660","66.593841").replace("40.264*","39.279*"); exec(s)
for w,h in [(1400,800),(412,880)]:
  p=sayfa('uydu_tek.html',w,h,w<800);p.route('**/*',r5);p.on("pageerror",lambda e:print("YIGIN",(e.stack or "")[:400]));p.wait_for_timeout(2500);p.evaluate(SAHTE);p.evaluate("()=>{window.Worker=undefined;localStorage.setItem('utek_enAz','4')}")
  p.evaluate("""()=>{UTEK.yerKoy(39.279444,66.593841,true);UTEK.olcu(400,400);const P=[[0,0],[60,-40],[-90,70],[120,100],[-50,-110],[30,140]],m=111319.5,c=m*Math.cos(39.279444*Math.PI/180),g=(n,k)=>async()=>{const L=P.slice(n,n+k).map(([x,y],i)=>({la:39.279444+y/m,lo:66.593841+x/c,w:6,h:5,g:100-i}));return L};
   ac=async()=>window;YON.foto.f=g(0,3);YON.yil.f=g(1,3);YON.renk.f=g(4,2);YON.uzak.f=g(5,1);YON.yuk.f=g(3,2);YON.arazi.f=async()=>{const L=await g(0,1)();L.not='4 okuma bitti';return L}}""")
  p.evaluate("()=>hepsi()");p.wait_for_function("()=>/^Bitti/.test(document.getElementById('dur').textContent)",timeout=60000);p.wait_for_function("()=>/ayrı çekim|⚠/.test((document.querySelector('#ylP .bi')||{}).textContent||'')",timeout=60000);p.wait_for_timeout(1500)
  D="()=>[document.getElementById('dur').textContent,document.getElementById('enAz').value,document.querySelectorAll('#lis button').length,document.querySelectorAll('.no').length,document.querySelectorAll('#ylP tr').length-1,document.querySelector('#sonF legend').textContent]"
  print(w,p.evaluate(D));p.screenshot(path=f'/home/claude/t/s_{w}_1.png')
  p.evaluate("()=>document.querySelector('[data-g=renk]').click()");p.wait_for_timeout(4000);print('renk',p.evaluate(D));p.screenshot(path=f'/home/claude/t/s_{w}_2.png')
  p.evaluate("()=>document.querySelector('[data-g=renk]').click()");p.wait_for_timeout(1500);print('geri',p.evaluate(D),[x[:90] for x in p.evaluate("()=>[...document.querySelectorAll('#kay label')].map(e=>e.innerText.replace(/\\n/g,' '))")]);p.evaluate("()=>document.querySelector('#lis button').click()");p.wait_for_timeout(700);print('HATA',p.hata);p.context.close()
B.close()
