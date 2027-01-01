import numpy as np,json,os
from PIL import Image
rg=np.random.default_rng(5)
n=0
for d in ['n_K3_kaya','n_K6_bozkir','n_K4_tarla','n_B1_bag']:
  J=json.load(open(d+'/a.json'));w,h,mp=J['w'],J['h'],J['mp'];o=d.replace('n_','p_');os.makedirs(o,exist_ok=True);json.dump(J,open(o+'/a.json','w'))
  P=[(150,150,5),(300,160,8),(160,300,4)]
  for k,y in enumerate(J['k']):
    a=np.frombuffer(open(f'{d}/{y}.raw','rb').read(),np.uint8).reshape(h,w,4).astype(float).copy()
    Y,X=np.mgrid[:h,:w]
    if 2<=k<=4:
      for (x,yy,D) in P:
        r=D/2/mp;an=rg.uniform(0,6.28);dx,dy=np.cos(an)*r*.3,np.sin(an)*r*.3
        R=np.hypot(X-x,Y-yy);a[...,:3]*=(1+.25*np.exp(-((R-r*1.5)/(r*.4))**2))[...,None];a[...,:3]*=(1-.5*np.exp(-(np.hypot(X-x-dx,Y-yy-dy)/(r*.8))**4))[...,None]
    open(f'{o}/{y}.raw','wb').write(np.clip(a,0,255).astype(np.uint8).tobytes())
