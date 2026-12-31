s=open('/home/claude/w/dene336.py').read(); s=s[:s.index("F=(sys.argv")]; exec(s); MOD['os']='var'
for f in ['orbitra_gibi','uydu_analiz_gibi']:
  for w,h in [(1366,520),(412,760)]:
    p=sayfa(f+'.html',w,h,w<800);p.route('**/*',r5);p.on('dialog',lambda d:(print('   soru:',d.message[:40]),d.dismiss()));p.wait_for_timeout(2500);r=[]
    for b in ['bCiz','bKare','bGeri','bSil','ekDon','ekDon','ekAraB','ekArtiB','spB','ekAdB','ekAPB','ekAPB','bAra','bKaydet','ekYilB']:
      if not p.query_selector('#'+b): continue
      try: p.click('#'+b,timeout=2500);p.wait_for_timeout(350)
      except Exception as e: r.append(b+' BASILMADI');continue
      r.append(b+':'+p.evaluate("(b)=>{const k=document.getElementById('ekPan'),v=k.style.display==='block'?k.innerText.split('\\n')[0].slice(0,24):document.getElementById(b).className;const x=document.getElementById('ekPanX');if(x&&k.style.display==='block')x.click();return v}",b))
    p.wait_for_timeout(1500);print('>',f,w,r,p.evaluate("()=>{const y=document.getElementById('ekYil').getBoundingClientRect(),c=[...document.querySelectorAll('#ekB>*,#ekL>*')].filter(e=>{const r=e.getBoundingClientRect();return y.width&&Math.min(r.right,y.right)-Math.max(r.left,y.left)>2&&Math.min(r.bottom,y.bottom)-Math.max(r.top,y.top)>2}).map(e=>e.id);return ['yil',y.width|0,c]}"),p.hata);p.screenshot(path=f'/home/claude/t/bas_{f[:4]}_{w}.png')
    if f[0]=='o' and w>999:
      p.click('#ekYilX');p.click('#bBitir');p.wait_for_timeout(15000);p.screenshot(path='/home/claude/t/bas_analiz.png')
    p.context.close()
B.close()
