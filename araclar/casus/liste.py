"""CORONA Atlas (CAST, Univ. of Arkansas / USGS, CC BY-SA 4.0): Özbekistan üstündeki geçişlerin listesi ve dolu yerleri → casus/liste.json"""
import urllib.request,re,json,io,time,sys,os
from PIL import Image
K=(55.9,37.0,73.3,45.7); W="https://geoserve.cast.uark.edu/geoserver/corona/wms"
def al(u,t=180):
    for k in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"GPR-site list builder (github.com/Ali19810214/gpr)"}),timeout=t).read()
        except Exception as e: h=e; time.sleep(4)
    print("!!",u[:160],h); return b""
c=al(W+"?service=WMS&version=1.1.1&request=GetCapabilities",400).decode("utf8","replace"); print("liste",len(c)); L={}
for b in re.findall(r"<Layer[^>]*>(?:(?!<Layer).)*?</Layer>",c,re.S):
    n=re.search(r"<Name>(?:corona:)?([^<]+)</Name>",b); q=re.search(r'<LatLonBoundingBox minx="([^"]+)" miny="([^"]+)" maxx="([^"]+)" maxy="([^"]+)"',b)
    if n and q: L[n.group(1)]=tuple(map(float,q.groups()))
print("katman",len(L)); S={n:b for n,b in L.items() if b[0]<K[2] and b[2]>K[0] and b[1]<K[3] and b[3]>K[1] and b[2]-b[0]<20}; print("Özbekistan",len(S))
for n,b in sorted(S.items()): print(n,[round(v,2) for v in b])
os.makedirs("casus",exist_ok=True); O=[]; h=.02
ESKI={e["n"]:e for e in json.load(open("casus/liste.json"))} if os.path.exists("casus/liste.json") else {}
def kapat(R):  # tek piksellik dikiş boşlukları dolar
    H=len(R); W_=len(R[0]); D=[list(r) for r in R]
    for y in range(H):
        for x in range(W_):
            if R[y][x]=="0" and ((0<y<H-1 and "1" in (R[y-1][x] if y else "0")+(R[y-2][x] if y>1 else "0") and "1" in R[y+1][x]+(R[y+2][x] if y<H-2 else "0")) or (0<x<W_-1 and R[y][x-1]=="1"==R[y][x+1])): D[y][x]="1"
    return ["".join(r) for r in D]
for n,b in sorted(S.items()):
    if not re.search(r"(Fore|Aft)$",n): continue
    if n in ESKI: e=ESKI[n]; e["m"]=["%x"%int("1"+r,2) for r in kapat([bin(int(m,16))[3:] for m in e["m"]])]; O.append(e); continue
    w=max(2,round((b[2]-b[0])/h)); e=max(2,round((b[3]-b[1])/h)); P=25; R=[]; u=(b[3]-b[1])/e; ok=1
    for s in range(0,e,P):  # bant bant: sunucu büyük istekte takılıyor
        k=min(P,e-s); d=al(f"{W}?service=WMS&version=1.1.1&request=GetMap&layers=corona:{n}&styles=&srs=EPSG:4326&bbox={b[0]},{b[3]-(s+k)*u},{b[2]},{b[3]-s*u}&width={w}&height={k}&format=image/png&transparent=true"); time.sleep(1)
        try: p=Image.open(io.BytesIO(d)).convert("RGBA").load()
        except Exception as x: print(n,s,"resim yok",d[:200]); ok=0; break
        R+=["".join("1" if p[x,y][3]>0 and 0<p[x,y][0]<253 else "0" for x in range(w)) for y in range(k)]
    if not ok: continue
    R=kapat(R); print(n,w,e,"dolu",sum(r.count("1") for r in R)); O.append({"n":n,"b":[round(v,5) for v in b],"w":w,"h":e,"m":["%x"%int("1"+r,2) for r in R]})
json.dump(O,open("casus/liste.json","w"),separators=(",",":")); print("yazıldı",len(O))
