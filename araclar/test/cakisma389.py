# depo kökünde "python3 -m http.server 8765" açıkken çalışır
import base64,sys
from playwright.sync_api import sync_playwright
PNG=base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkqPpfDwADhQGAWjR9awAAAABJRU5ErkJggg==")
U="http://localhost:8765/"
OV="""()=>{const v=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);if(r.width<8||r.height<8||c.visibility=='hidden'||c.display=='none'||+c.opacity==0)return null;const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>innerWidth||y>innerHeight)return null;return r};
const B=[...document.querySelectorAll('button,select,input,a.leaflet-control-zoom-in,a.leaflet-control-zoom-out,.leaflet-control-scale-line')].map(e=>[e,v(e)]).filter(q=>q[1]&&(()=>{const r=q[1],t=document.elementsFromPoint(r.left+r.width/2,r.top+r.height/2);return t.includes(q[0])})());const o=[];
for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i][1],b=B[j][1],w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>3&&h>3&&!B[i][0].contains(B[j][0]))o.push((B[i][0].textContent||B[i][0].id).trim().slice(0,16)+' × '+(B[j][0].textContent||B[j][0].id).trim().slice(0,16))}return [B.length,o]}"""
P=[("surfer_oto.html?mod=terra&ko=39.278909,66.592432","surfer"),("arazi_tarama.html?lat=39.278909&lon=66.592432","arazi"),("uzaktan_iz.html","uzak"),("akinci_gibi.html","akinci"),("uydu_iz.html","uiz"),("uydu_tek.html?lat=39.278909&lon=66.592432","tek"),("orbitra_gibi.html","orb"),("uydu_analiz_gibi.html","uan"),("foto_renk.html","foto"),("harita.html","harita")]
with sync_playwright() as q:
    b=q.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for w,h in [(1536,730),(1280,620),(412,880)]:
        for u,n in P:
            c=b.new_context(viewport={"width":w,"height":h},service_workers="block"); p=c.new_page(); H=[]; p.on("pageerror",lambda e:H.append(str(e)[:120]))
            p.route("**/*",lambda x:x.continue_() if x.request.url.startswith(U) else x.fulfill(body=PNG,content_type="image/png",headers={"access-control-allow-origin":"*"}))
            p.goto(U+u); p.wait_for_timeout(3500); r=p.evaluate(OV); print(w,n,r[0],len(r[1]),r[1][:8],H[:2]); p.screenshot(path=f"/home/claude/t/o_{n}_{w}.png"); c.close()
    b.close()
