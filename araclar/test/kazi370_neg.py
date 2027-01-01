# yanlış alarm: gerçek dokudan, kazısız yapay arşiv
import numpy as np,json,os,sys
from PIL import Image
from scipy import ndimage as nd
rg=np.random.default_rng(3)
for ad in ['K2_yol','K3_kaya','K4_tarla','K6_bozkir','K1_tepe','B1_bag']:
  a=np.frombuffer(open(f'/home/claude/w/kz/{ad}.raw','rb').read(),np.uint8).reshape(900,900,4)[...,:3].astype(float)
  o='n_'+ad;os.makedirs(o,exist_ok=True)
  for k in range(7):
    b=nd.shift(a,(rg.integers(-6,7),rg.integers(-6,7),0),order=1,mode='nearest'); f=nd.gaussian_filter(rg.normal(size=(900,900)),30);b=b*(rg.uniform(.8,1.1))+f[...,None]/f.std()*9+rg.normal(size=b.shape)*5
    b=np.clip(nd.zoom(b,(.5,.5,1),order=1),0,255).astype(np.uint8);h,w=b.shape[:2];open(f'{o}/{2014+k}.raw','wb').write(np.dstack([b,np.full((h,w),255,np.uint8)]).tobytes())
  json.dump(dict(k=[str(2014+k) for k in range(7)],w=w,h=h,mp=.46),open(o+'/a.json','w'))
