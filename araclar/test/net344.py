exec(open('/home/claude/t/dene2.py').read())
import base64
b=base64.b64encode(open('/home/claude/t/ham.png','rb').read()).decode()
p=sayfa('foto_renk.html',1000,700);p.wait_for_timeout(800)
for ad,Z in (('eski',"[{id:'gurultu',p:{m:22}},{id:'netmas',p:{r:3,m:170,e:2}},{id:'yerel',p:{m:28,k:8}}]"),('yeni',"[{id:'netles',p:{m:85,ol:3}}]"),('ynet',"[{id:'netles',p:{m:100,ol:3}},{id:'yerel',p:{m:14,k:8}}]"),('ham',"[{id:'yok',p:{}}]")):
    r=p.evaluate("""async([b,Z])=>{const im=new Image();im.src='data:image/png;base64,'+b;await im.decode();const W=1500,H=1140,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,400,190,500,380,0,0,W,H);const d=g.getImageData(0,0,W,H).data,t=performance.now(),r=FMOTOR.uygula(d,W,H,eval(Z)).d;const s=performance.now()-t;g.putImageData(new ImageData(new Uint8ClampedArray(r),W,H),0,0);return [s,c.toDataURL()]}""",[b,Z]);print(ad,round(r[0]),'ms');open(f'/home/claude/t/n_{ad}.png','wb').write(base64.b64decode(r[1].split(',')[1]))
B.close()
