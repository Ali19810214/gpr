# s387 sınaması: depo kökünde "python3 -m http.server 8765" açıkken çalışır; dış adresler sahte karo ile cevaplanır
import base64
from playwright.sync_api import sync_playwright
PNG=base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkqPpfDwADhQGAWjR9awAAAABJRU5ErkJggg==")
U="http://localhost:8765/"
with sync_playwright() as q:
    b=q.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for w,h in [(412,880),(1400,800)]:
        p=b.new_page(viewport={"width":w,"height":h}); H=[]; W=[]
        p.on("pageerror",lambda e:H.append(str(e)[:200]))
        def r(x):
            u=x.request.url
            if u.startswith(U): return x.continue_()
            if "corona/wms" in u: W.append(u)
            if "waybackconfig" in u: return x.fulfill(json={"1":{"itemTitle":"World Imagery (Wayback 2014-02-20)"}})
            return x.fulfill(body=PNG,content_type="image/png",headers={"access-control-allow-origin":"*"})
        p.route("**/*",r)
        p.goto(U+"orbitra_gibi.html"); p.wait_for_timeout(1500)
        L="()=>{const s=document.getElementById('ekYilS'),o=[],v=s.value;for(let i=0;i<=+s.max;i++){s.value=i;s.oninput({target:s});if(/Casus/.test(document.getElementById('ekYilK').textContent))o.push(document.getElementById('ekYilAd').textContent)}s.value=v;s.oninput({target:s});return o}"; M="k=>document.getElementById(k).textContent"
        p.evaluate("()=>{H.lat=38.862306;H.lon=66.569553;H.z=16;H.yenile();document.getElementById('ekYilB').click()}"); p.wait_for_timeout(800); print(w,"Şehrisebz",p.evaluate(L))
        p.evaluate("()=>{H.lat=39.279444;H.lon=66.593841;H.oynadi();H.yenile()}"); p.wait_for_timeout(1200); print("39.279 (boş olmalı)",p.evaluate(L))
        p.evaluate("()=>{document.getElementById('ekYilB').click();document.querySelector('[data-yk=casus]').click()}"); p.wait_for_timeout(600); print(p.evaluate(M,"ekYilK"))
        p.evaluate("()=>{H.lat=39.65;H.lon=66.97;H.oynadi();H.yenile()}"); p.wait_for_timeout(1200); print("Semerkant",p.evaluate(L),p.evaluate(M,"ekYilAd"))
        p.goto(U+"foto_renk.html?sade=casus&lat=38.862306&lon=66.569553&z=17"); p.wait_for_timeout(2500)
        B="()=>[...document.querySelectorAll('#g > div:last-child button')].map(e=>e.textContent)"
        D="()=>document.querySelector('#g > div:last-child').innerText"
        print("pencere",p.evaluate(D).replace("\n"," | "),len(W))
        p.evaluate("()=>SADE.git(39.279444,66.593841,17)"); p.wait_for_timeout(900); print("39.279:",p.evaluate(D))
        p.evaluate("()=>SADE.git(38.862306,66.569553,17)"); p.wait_for_timeout(900); print("geri:",p.evaluate(D).replace("\n"," | "))
        p.screenshot(path=f"/home/claude/t/c_{w}.png")
        p.goto(U+"hepsi.html"); p.wait_for_timeout(1500); p.click("text=Casus 1964–71"); p.wait_for_timeout(6000); print([f.url[22:80] for f in p.frames]); p.screenshot(path=f"/home/claude/t/h_{w}.png")
        print("HATA",H); p.close()
    b.close()
