"""İndirme izni var mı: bir ücretsiz kare için indirme seçeneklerini sorar. Adres ve anahtar yazdırılmaz."""
import json,sys,re
src=open("araclar/casus/usgs.py").read().split("; O=[]")[0]
exec(src)
O=json.load(open("casus/usgs.json"))
for ds in ["corona2","declassii","declassiii"]:
    ids=[q[1] for q in O if q[0]==ds and q[3]][:2]
    d=p("download-options",{"datasetName":ds,"entityIds":ids}) 
    print(ds,"seçenek",[(x.get("entityId"),x.get("productName"),x.get("available"),x.get("filesize")) for x in (d or [])][:8])
p("logout")
