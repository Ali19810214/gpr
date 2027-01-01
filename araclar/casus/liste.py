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
for n,b in sorted(S.items()):
    if not re.search(r"(Fore|Aft)$",n): continue
    w=max(2,round((b[2]-b[0])/h)); e=max(2,round((b[3]-b[1])/h)); d=al(f"{W}?service=WMS&version=1.1.1&request=GetMap&layers=corona:{n}&styles=&srs=EPSG:4326&bbox={b[0]},{b[1]},{b[2]},{b[3]}&width={w}&height={e}&format=image/png&transparent=true"); time.sleep(1)
    try: i=Image.open(io.BytesIO(d)).convert("RGBA")
    except Exception as x: print(n,"resim yok",d[:200]); continue
    p=i.load(); R=["".join("1" if p[x,y][3]>0 and not (p[x,y][0]>252 or p[x,y][0]<1) else "0" for x in range(w)) for y in range(e)]; do=sum(r.count("1") for r in R); T=sum(p[x,y][3]>0 for x in range(w) for y in range(e)); print(n,w,e,"dolu",do,"saydam değil",T)
    i.save(f"casus/_{n}.png") if "--resim" in sys.argv else 0
    O.append({"n":n,"b":[round(v,5) for v in b],"w":w,"h":e,"m":["%x"%int("1"+r,2) for r in R]})
json.dump(O,open("casus/liste.json","w"),separators=(",",":")); print("yazıldı",len(O))
