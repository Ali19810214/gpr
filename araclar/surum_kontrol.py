#!/usr/bin/env python3
# SÜRÜM DENETİMİ (s117, 14.12.2026): içi değişen her sayfanın sürüm numarası ARTMALI.
# s116'da GR-4 ÇEKİM / DEDEKTÖR değişti ama numara artmadı → telefonda sürüm değişmedi. Bir daha olmasın diye.
# Kullanım: git commit'ten önce kendiliğinden çalışır (.git/hooks/pre-commit) ya da elle: python3 araclar/surum_kontrol.py
import re, subprocess, sys
def rozet(t):
    m = re.search(r'class="(?:surumNo|surum)"[^>]*>[^<]*?([\d.]+)', t or '')
    if not m: m = re.search(r'<title>[^<]*Sürüm\s+([\d.]+)', t or '')
    if not m: m = re.search(r'<small>v([\d.]+)', t or '')
    if not m: m = re.search(r'\bSURUM\s*=\s*["\']([\d.]+)', t or '')
    return m.group(1) if m else None
def sayi(s): return tuple(int(p) for p in s.split('.'))
deg = subprocess.run(['git','diff','--cached','--name-only','HEAD'], capture_output=True, text=True).stdout.split()
hata = []
for f in deg:
    if not f.endswith('.html') or '/' in f: continue
    try: yeni = open(f, encoding='utf-8').read()
    except FileNotFoundError: continue
    eski = subprocess.run(['git','show','HEAD:'+f], capture_output=True, text=True).stdout
    a, b = rozet(eski), rozet(yeni)
    if a and not b: hata.append(f'{f}: sürüm numarası bulunamadı (rozet silinmiş olabilir)')
    if a and b and sayi(b) <= sayi(a): hata.append(f'{f}: içi değişti ama sürüm {a} → {b} (ARTIR!)')
    ic = re.search(r'const SURUM = "([\d.]+)"', yeni)   # s308: KÜRE+ içi 4.26, rozet 4.27 kalmıştı → bilgisayar yeni sürümü indirmiyordu
    if f == 'tepegoz_birlesik.html' and ic and ic.group(1) != b: hata.append(f'{f}: rozet {b}, içerideki SURUM {ic.group(1)} (AYNI OLMALI)')
    if b and 'var DEG={' in yeni and not re.search(r'var DEG=\{[^}]*?\b' + re.escape(b) + r':', yeni):
        hata.append(f'{f}: DEG (güncelleme şeridi) listesinde Sürüm {b} satırı yok')
    if f == 'index.html' and b and f'<li><b>Sürüm {b} (' not in yeni:
        hata.append(f'index.html: değişiklik listesinde Sürüm {b} yok')
for h in hata: print('❌', h)
if hata: sys.exit(1)
print('✅ sürüm denetimi tamam')
