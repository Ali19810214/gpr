from playwright.sync_api import sync_playwright
import glob
M=open(sorted(glob.glob('/mnt/user-data/uploads/PROTON BIRLESIK/PROTON_CEKIMLER/*2312*/ham_veri_cihazdan.txt'))[0],encoding='utf-8').read()
with sync_playwright() as P:
    b=P.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for ad,u in [('tepegoz','http://127.0.0.1:8771/kure/tepegoz_birlesik.html?tepegoz=1'),('kure','http://127.0.0.1:8769/kure/tepegoz_birlesik.html')]:
        p=b.new_page(viewport={'width':1366,'height':680});h=[];p.on('pageerror',lambda e:h.append(str(e)[:150]))
        try:
            p.goto(u,timeout=8000);p.wait_for_timeout(4000);D=[x.is_visible() for x in p.locator('.lhB').all()];print(ad,'dugmeler gorunur:',D);p.screenshot(path=f'/home/claude/t/pc_{ad}.png')
            [x for x in p.locator('.lhB').all() if x.is_visible()][0].click();n=p.evaluate("m=>LIDARH.metin(m)",M);p.wait_for_timeout(500);print(n);p.evaluate("LIDARH.kaydet()");p.wait_for_timeout(3000);print(p.evaluate("document.querySelector('#lh .li').innerText.slice(0,120)"),h);p.screenshot(path=f'/home/claude/t/pc_{ad}2.png')
        except Exception as e: print(ad,'HATA',str(e)[:300],h)
    b.close()
