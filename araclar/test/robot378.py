s=open('/home/claude/w/dene336.py').read(); s=s[:s.index("F=(sys.argv")]; exec(s); MOD['os']='var'
import json
LA2,LO2=40.2373,66.9966;AS={'n':0}
def yer(n): return {'la':LA2,'lo':LO2,'d':.02,'G':[{'g':f'2025-0{k+1}-10','t':400+k,'n':900,'I':{'gt1l':[[LA2-.002+j*5e-5,LO2+k*1e-4,750+j*.01,j*5,0] for j in range(80)]}} for k in range(n)],**({'bek':5-n} if n<5 else {})}
def rb(r):
  u=r.request.url;h={'Access-Control-Allow-Origin':'*'}
  if 'cmr.earthdata' in u: return r.fulfill(json={'feed':{'entry':[{'producer_granule_id':f'ATL08_20250{k}10010203_04{k}00101_007_01.h5'} for k in range(1,6)]}},headers=h)
  if 'liste.json' in u:
    n=AS['n'];return r.fulfill(json=[{'f':'40.2373_66.9966.json','la':LA2,'lo':LO2,'d':.02,'gec':n,'dolu':n,**({'bek':5-n} if n<5 else {})}] if n else [],headers=h)
  if '40.2373_66.9966.json' in u: return r.fulfill(json=yer(AS['n']),headers=h)
  if 'workflows/lazer.yml/runs' in u: return r.fulfill(json={'workflow_runs':[{'display_title':'lazer 40.2373, 66.9966','status':'in_progress','conclusion':None}]},headers=h)
  return r5(r)
p=sayfa('uydu_tek.html',1400,800,False);p.route('**/*',rb);p.wait_for_timeout(2500);p.evaluate("()=>{window.open=()=>null}")
p.evaluate("()=>{UTEK.yerKoy(40.2373,66.9966,true);UTEK.har.setView([40.2373,66.9966],18,{animate:false})}")
p.evaluate("()=>UCA.lidar({har:UTEK.har})");p.wait_for_timeout(2500);T="()=>document.querySelector('#ldP .lb').textContent+' || '+document.querySelector('#ldP .rb').textContent+' || tarih '+document.querySelectorAll('#ldP .gl button').length"
p.evaluate("()=>{document.querySelector('#ldP .lb').closest('details').open=true}");p.wait_for_timeout(4000);print('1',p.evaluate(T))
p.evaluate("()=>{const a=document.querySelector('#ldP .rb a');a.addEventListener('click',e=>e.preventDefault());a.click()}");p.wait_for_timeout(33000);print('2',p.evaluate(T))
AS['n']=2;p.wait_for_timeout(17000);print('3',p.evaluate(T));AS['n']=4;p.wait_for_timeout(16000);print('4',p.evaluate(T));AS['n']=5;p.wait_for_timeout(16000);print('5',p.evaluate(T),p.evaluate("()=>localStorage.getItem('ld_rob')"))
p.wait_for_timeout(2500);print('6',p.evaluate("()=>document.querySelector('#ldP .lr').innerText+' tuval '+document.querySelectorAll('#ldP .lr canvas').length"));p.evaluate("()=>{const c=document.querySelector('#ldP .lr canvas');c&&c.click()}");p.wait_for_timeout(600);p.screenshot(path='/home/claude/t/rob.png');print('HATA',p.hata);B.close()
