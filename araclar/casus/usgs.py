"""USGS arşivinde Özbekistan üstündeki casus uydu kareleri: hangileri taranmış ve ücretsiz iniyor → casus/usgs.json
Hesap bilgisi yalnız GitHub Secrets'tan gelir (M2M_USERNAME, M2M_TOKEN); hiçbir yere yazdırılmaz."""
import os,json,urllib.request,time,collections,sys
U="https://m2m.cr.usgs.gov/api/api/json/stable/"; A=None
def p(e,d=None):
    for k in range(4):
        q=urllib.request.Request(U+e,json.dumps(d or {}).encode(),{"Content-Type":"application/json",**({"X-Auth-Token":A} if A else {})})
        try: j=json.loads(urllib.request.urlopen(q,timeout=180).read())
        except urllib.error.HTTPError as x:
            try: j=json.loads(x.read())
            except Exception: j={"errorCode":x.code,"errorMessage":"HTTP"}
            if x.code in (429,502,503,504): time.sleep(8*(k+1)); continue
        except Exception as x: j={"errorCode":"AG","errorMessage":type(x).__name__}; time.sleep(5); continue
        break
    if j.get("errorCode"): print("USGS cevabı:",e,j["errorCode"],j.get("errorMessage")); return None
    return j.get("data")
# Tek kutu yeter: M2M_TOKEN içine e-posta ve anahtar birlikte yazılabilir (sıra ve satır önemli değil)
def ayir(u,t):
    p=t.split(); e=[x for x in p if "@" in x]; k=[x for x in p if "@" not in x]
    return (u.strip() or (e[0] if e else "")),(max(k,key=len) if k else "")
u,t=ayir(os.environ.get("M2M_USERNAME",""),os.environ.get("M2M_TOKEN",""))
if t and not u: print("DURUM: anahtar var, e-posta yok"); sys.exit(0)
if u and not t: print("DURUM: e-posta var, anahtar yok"); sys.exit(0)
if not u or not t: print("DURUM: anahtar yok (M2M_USERNAME ve M2M_TOKEN GitHub Secrets'a eklenmemiş)"); sys.exit(0)
A=p("login-token",{"username":u,"token":t})
if not A: print("DURUM: giriş olmadı"); sys.exit(1)
print("DURUM: giriş oldu · izinler",p("permissions")); O=[]
for ds in ["corona2","declassii","declassiii"]:
    s=1; n=0
    while True:
        d=p("scene-search",{"datasetName":ds,"maxResults":100,"startingNumber":s,"metadataType":"summary","sceneFilter":{"spatialFilter":{"filterType":"mbr","lowerLeft":{"latitude":37.1,"longitude":56.0},"upperRight":{"latitude":45.6,"longitude":73.2}}}})
        if not d: break
        for r in d.get("results") or []:
            o=r.get("options") or {}; g=(r.get("spatialCoverage") or {}).get("coordinates") or [[]]; n+=1
            O.append([ds,r.get("entityId"),str((r.get("temporalCoverage") or {}).get("startDate") or "")[:10],1 if o.get("download") else 0,[[round(c[0],3),round(c[1],3)] for c in g[0][:4]]])
        x=d.get("nextRecord"); T=d.get("totalHits") or 0
        if not d.get("results") or not x or x>T or x<=s: break
        s=x; time.sleep(.3)
    print(ds,"kare",n,"indirilebilir",sum(1 for q in O if q[0]==ds and q[3]))
p("logout"); print("yıllar",sorted(collections.Counter(q[2][:4] for q in O if q[3]).items()))
if O: os.makedirs("casus",exist_ok=True); json.dump(O,open("casus/usgs.json","w"),separators=(",",":")); print("yazıldı",len(O))
