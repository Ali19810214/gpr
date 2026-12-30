#!/usr/bin/env python3
# TAM DENETİM (s117, 14.12.2026) — her yüklemeden önce BÜTÜN programları baştan sona tek tek inceler.
# Kullanıcı isteği: "her şeyi baştan sonuna kadar tek tek inceleyecek bir denetim".
# Ne bakar (her sayfa için):
#  1) sürüm numarası var mı; içi değiştiyse numara ARTMIŞ mı (son yüklemeye göre)
#  2) GR-4 ÇEKİM / DEDEKTÖR: güncelleme şeridinde (DEG) bu sürümün satırı var mı
#  3) menüde (index.html) değişiklik listesinde son sürüm var mı, sw.js notu var mı
#  4) sw.js telefona kaydedilecek dosyalar listesinde sayfa var mı, dosyalar gerçekten var mı
#  5) sayfa gerçek tarayıcıda (Chromium) açılıyor mu, JavaScript hatası var mı
#  6) ekrandaki sürüm rozeti dosyadaki numarayla aynı mı
#  7) "güncellendi" yazılarında ESKİ SABİT numara kalmış mı
#  8) güncelleme şeridi gerçekten çıkıyor mu (eski sürüm varsayılıp sayfa açılır)
#  9) <script> bloklarının sözdizimi (node --check)
# 10) İNTERNETSİZ: her program telefona kaydedilmiş kopyadan doğru sürümle açılıyor mu
# 11) değişmeyen sayfa sahte “yeni sürüm indi” deyip kendini yeniden açıyor mu
# 12) GR-4: eski çekim CSV’si açılır → nokta sayısı, 📏 derinlik, ➕ yakınlaştırma
# Kullanım: python3 araclar/tam_denetim.py [karşılaştırılacak commit, varsayılan origin/main]
import re, subprocess, sys, os, glob, tempfile, json
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
TABAN = sys.argv[1] if len(sys.argv) > 1 else 'origin/main'
def rozet(t):
    for p in [r'class="(?:surumNo|surum)"[^>]*>[^<]*?([\d.]+)', r'<title>[^<]*Sürüm\s+([\d.]+)', r'<small>v([\d.]+)', r'\bSURUM\s*=\s*["\']([\d.]+)', r"\bconst VER='([\d.]+)"]:
        m = re.search(p, t or '')
        if m: return m.group(1)
def sayi(s): return tuple(int(p) for p in s.split('.'))
def git(*a): return subprocess.run(['git', *a], capture_output=True, text=True).stdout
hata, uyari, tamam = [], [], []
sayfalar = sorted(glob.glob('*.html'))
sw = open('sw.js', encoding='utf-8').read()
liste = re.search(r'const DOSYALAR = \[([^\]]*)\]', sw)
dosyalar = re.findall(r'"\./([^"]*)"', liste.group(1)) if liste else []
for d in dosyalar:
    if d and not os.path.exists(d): hata.append(f'sw.js listesinde olan "{d}" dosyası yok')
degisen = set(git('diff', '--name-only', TABAN).split()) | set(git('diff', '--name-only', '--cached', TABAN).split())
idx = open('index.html', encoding='utf-8').read()
for f in sayfalar:
    t = open(f, encoding='utf-8').read(); v = rozet(t)
    if not v: hata.append(f'{f}: sürüm numarası yok'); continue
    if f not in dosyalar: hata.append(f'{f}: sw.js listesinde yok (telefonda internetsiz açılmaz)')
    if f in degisen:
        e = rozet(git('show', f'{TABAN}:{f}'))
        if e and sayi(v) <= sayi(e): hata.append(f'{f}: içi değişti ama sürüm {e} → {v} (ARTIRILMAMIŞ)')
        else: tamam.append(f'{f}: {e or "-"} → {v}')
    if 'var DEG={' in t and not re.search(r'var DEG=\{[^}]*?\b' + re.escape(v) + r':', t):
        hata.append(f'{f}: güncelleme şeridinde (DEG) Sürüm {v} satırı yok')
    for s in re.findall(r'Program güncellendi: Sürüm ([\d.]+) açık', t):
        if s != v: hata.append(f'{f}: "Program güncellendi: Sürüm {s}" sabit yazısı eski (rozet {v})')
iv = rozet(idx)
if f'<li><b>Sürüm {iv} (' not in idx: hata.append(f'index.html: değişiklik listesinde Sürüm {iv} yok')
if f'// s{iv} ' not in sw: hata.append(f'sw.js: s{iv} notu yok')
if degisen - {'NOTLAR/TUM_GECMIS.md'} and 'index.html' in sayfalar and 'index.html' not in degisen and any(x.endswith('.html') for x in degisen):
    hata.append('sayfa değişti ama menü (index.html) sürümü artırılmadı')
# 9) sözdizimi
for f in sayfalar:
    t = open(f, encoding='utf-8').read()
    for i, b in enumerate(re.findall(r'<script(?![^>]*\bsrc=)(?![^>]*type="(?:module|text/x|application/json))[^>]*>(.*?)</script>', t, re.S)):
        if not b.strip(): continue
        with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as g: g.write(b)
        r = subprocess.run(['node', '--check', g.name], capture_output=True, text=True); os.unlink(g.name)
        if r.returncode: hata.append(f'{f}: {i+1}. script sözdizimi hatası: ' + (r.stderr.strip().splitlines() or ['?'])[-1][:120])
# 5,6,8) gerçek tarayıcı
try:
    from playwright.sync_api import sync_playwright
    import http.server, threading, functools
    class Sessiz(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Sessiz, directory=os.getcwd()))
    threading.Thread(target=sv.serve_forever, daemon=True).start(); ADR = f'http://127.0.0.1:{sv.server_port}/'
    with sync_playwright() as p:
        br = p.chromium.launch()
        for f in sayfalar:
            t = open(f, encoding='utf-8').read(); v = rozet(t)
            pg = br.new_page(viewport={'width': 400, 'height': 900}); err = []
            pg.on('pageerror', lambda e: err.append(str(e)[:150]))
            pg.goto(ADR + f); pg.wait_for_timeout(1500)
            ek = pg.evaluate("(()=>{const e=document.querySelector('.surumNo,.surum');return e?e.textContent:''})()")
            if v and ek and v not in ek: hata.append(f'{f}: ekrandaki rozet "{ek.strip()}" ≠ {v}')
            if 'var DEG={' in t:
                k = 'surumGor_' + f
                pg.evaluate(f"localStorage.setItem({json.dumps(k)},'{int(v)-1}')"); pg.reload(); pg.wait_for_timeout(1500)
                s = pg.evaluate("(()=>{const d=[...document.querySelectorAll('div')].find(d=>d.textContent.includes('GÜNCELLENDİ')&&d.querySelector('button'));return d?d.textContent:''})()")
                if f'→ {v}' not in s and f'→ {v}' not in s.replace('\xa0', ' '): hata.append(f'{f}: güncelleme şeridi çıkmadı (Sürüm {int(v)-1} → {v})')
            for e in err: hata.append(f'{f}: tarayıcıda JS hatası: {e}')
            pg.close()
        # 10) İNTERNETSİZ: her sayfa telefona kaydedilmiş kopyadan açılıyor mu (arazide internet yok)
        # 11) SAHTE “yeni sürüm” yok: değişmeyen sayfa kendini yeniden açmamalı (açık dosya kaybolur)
        cx = br.new_context(viewport={'width': 412, 'height': 900}); pg = cx.new_page(); msj = []
        pg.add_init_script("navigator.serviceWorker&&navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.tip==='yeniHazir')console.log('YENIHAZIR '+e.data.sayfa)})")
        pg.on('console', lambda m: msj.append(m.text) if m.text.startswith('YENIHAZIR') else None)
        pg.goto(ADR + 'index.html'); pg.wait_for_timeout(4000)
        for f in sayfalar:
            if f not in dosyalar: continue
            pg.goto(ADR + f); pg.wait_for_timeout(1200)
        if msj: hata.append('değişmeyen sayfada sahte “yeni sürüm indi” haberi: ' + ', '.join(sorted(set(msj))))
        cx.set_offline(True)
        for f in sayfalar:
            if f not in dosyalar: continue
            try:
                pg.goto(ADR + f, timeout=8000); pg.wait_for_timeout(600)
                if rozet(pg.content()) != rozet(open(f, encoding='utf-8').read()): hata.append(f'{f}: İNTERNETSİZ açılınca doğru sürüm gelmedi')
            except Exception as e: hata.append(f'{f}: İNTERNETSİZ AÇILMADI ({str(e)[:60]})')
        cx.close()
        # 12) GR-4 ÖZEL: eski CSV dosyası açılır → harita, sayılar, ▲, 📏 derinlik, yakınlaştırma (canlıda da aynı fonksiyonlar)
        if os.path.exists('araclar/test/ESKI_CEKIM_20CM.csv'):
            cx = br.new_context(viewport={'width': 412, 'height': 900}, has_touch=True, is_mobile=True); pg = cx.new_page(); err = []
            pg.on('pageerror', lambda e: err.append(str(e)[:150]))
            pg.goto(ADR + 'gr4.html'); pg.wait_for_timeout(2500)
            pg.set_input_files('input[type=file][accept^=".csv"]', 'araclar/test/ESKI_CEKIM_20CM.csv'); pg.wait_for_timeout(1500)
            n = pg.evaluate('noktalar.length')
            if n != 100: hata.append(f'gr4.html: eski CSV açılınca {n} nokta (100 olmalı)')
            if pg.query_selector('#derinGosterBtn'):
                pg.click('#derinGosterBtn'); pg.wait_for_timeout(500)
                L = pg.inner_text('#derinListe')
                if 'hat 4 / nokta 1' not in L or 'cm' not in L: hata.append('gr4.html: 📏 Derinliği göster eski dosyada boş/eksik: ' + L[:80])
                pg.click('#derinGosterBtn')
            else: hata.append('gr4.html: Derinliği göster düğmesi yok')
            if pg.query_selector('#zoomArti'):
                pg.click('#zoomArti'); z = pg.evaluate('window.izZoom'); w = pg.evaluate("document.getElementById('izgara').clientWidth")
                if not (z > 1.4 and w > 450): hata.append(f'gr4.html: ➕ yakınlaştırma çalışmadı (zoom {z}, genişlik {w})')
                pg.click('#zoomSigdir')
            else: hata.append('gr4.html: yakınlaştırma düğmeleri yok')
            for e in err: hata.append('gr4.html (eski dosya testi): JS hatası: ' + e)
            tamam.append('gr4.html: eski CSV aç + derinlik + yakınlaştırma denendi')
            cx.close()
        br.close()
    sv.shutdown()
except ImportError:
    uyari.append('playwright yok: tarayıcı denetimi yapılamadı (pip install playwright && playwright install chromium)')
print('=== TAM DENETİM ===')
for x in tamam: print('🔼', x)
for x in uyari: print('⚠', x)
for x in hata: print('❌', x)
print(f'{len(sayfalar)} sayfa incelendi · {len(hata)} hata')
sys.exit(1 if hata else 0)
