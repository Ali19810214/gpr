# -*- coding: utf-8 -*-
"""
PROTON BIRLESIK - kopru (bilgisayar)
surum B3.10 (30.12.2026): kapaninca Bluetooth bagi da kesilir, oteki bilgisayar hemen baglanir.
surum B3.9 (30.12.2026): KURE+ 4.39.
surum B3.8 (30.12.2026): termal satir 75 sayi.
surum B3.7 (30.12.2026): basla beklemez.
surum B3.6 (30.12.2026): termal cekim kaydedilir; gunluge satir uzunlugu yazilir.
surum B3.5 (30.12.2026): TEPEGOZ BIRLESIK ayri program (ayni kopru, --tepegoz, port 8771); egim isareti duzeldi.
surum B3.4 (30.12.2026): orijinal Kure gorunusu (ic mekan, tam boyama, 5 renk, tasinabilir ayar penceresi), lidar cihazdan okunur.
surum B3.2 (30.12.2026): durdurunca kaydet penceresi kendisi acilir; kure 1 derecelik ince cizim.
surum B3.1 (30.12.2026): PROGRAM KENDISI YENILENIR: internet varsa yeni surum siteden iner (eskisi SURUMLER klasorunde kalir), sonraki acilista gelir.
surum B3.0 (30.12.2026): 3D haritada butun hedefler numarali ve metreli; KURE+ 4.28.
surum B2.9 (29.12.2026): HP B2.8 (termal, uydu karosu) + Alfa B2.8 (KURE+, yapay veri yok) birlesti.
surum B2.8 HP (15.12.2026): baglaninca cihaza "*start\r\n\0*", kapanirken "*stop\r\n\0*" yazilir (orijinal Tepe Goz / Proton Kure gibi; termal akis bununla baslar). 4 sn veri gelmezse *start tekrar.
surum B2.7 (13.12.2026): uydu haritasi yakinlasinca gri "Map data not yet available" yerine ust yakinliktaki gercek resim buyutulur; kayitli gri karolar atlanir.
surum 1.4b (26.11.2026): KAYIT: Klasor Sec ile secilen yolda Rusca harfler (Рабочий стол) kayboluyordu -> "yolu bulamiyor"; duzeldi, bozuk yolda PROTON_CEKIMLER'e kaydeder. Iki kopru ayni portu tutamaz.
surum 1.4 (26.11.2026): pencere kapaninca port 0,5 sn icinde birakilir, program 1,2 sn icinde tamamen kapanir (arkada kalmaz).
surum 1.2 (26.11.2026): Proton Cekim'den TAM AYAR / PUSULA AYARI (kalibrasyon.json'a yazar: /api/kalib_yaz), IZGARA (yuruyerek),
  Kp manyetik firtina (/api/kp), Google Earth KML, Cekim Yerleri'nde izgaralar (konum.json). ACILIS: pencere hemen acilir
  (eski programlari kapatma arkada yapilir), sayfa gec gelirse kopru kapanmaz (60 sn bekler, 15. sn pencereyi tekrar acar).
  Gunluk artik program klasorunde: PROTON_BIRLESIK_GUNLUK.txt (hata olursa oraya yazar).
surum 1.0 (26.11.2026): PROTON PRO 1.25 (kopru 1.6) tabanli; Proton Cekim'den Dedektor, Cekim Yerleri haritasi (/api/yerler),
  Klasik Cekim dugmesi (/api/klasik_ac: portu birakir, PROTON_CEKIM.py'yi acar). Port 8769. PROTON PRO ve Proton Cekim ayri duruyor.
--- asagisi PROTON PRO koprusunun gecmisi ---
Proton'u (COM3, 115200) ve telefon GPS'ini (COM9) okur, PROTON_PRO.html sayfasina canli verir.
Sayfa Edge'de uygulama gibi acilir:  http://127.0.0.1:8766/
Kayitlar: PROTON_CEKIMLER klasorune (Proton Cekim ile ayni CSV duzeni).
surum 1.1 (23.11.2026): masaustu + Baslat menusu simgesi, internetsiz harita onbellegi
surum 1.4 (26.11.2026): pencere kapaninca 2 sn icinde COM portunu birakir, 5 sn icinde tamamen kapanir (her durumda);
  acilista arkada kalmis eski PROTON PRO kopru(ler)ini kapatir; "PROTON PORTU BOSALT" kisayolu (PROTON_KAPAT.pyw)
surum 1.5 (26.11.2026): kaydederken Windows klasor secme penceresi (/api/klasor_sec), istenen klasore kayit,
  disaridaki kayitlar kayit_yerleri.json ile Ac listesinde; baska klasorden ac
surum 1.6 (26.11.2026): port ayirma: Proton yalniz Bluetooth GIDEN portlarda aranir (GPR kablosu/USB, GPS portu,
  gelen portlar ve sanal portlar hic acilmaz); kayitli port kaybolursa/numarasi degisirse kendisi bulur ve kaydeder
"""
SURUM = "B3.10"
CMD_START = b"*start\r\n\x00*"
CMD_STOP = b"*stop\r\n\x00*"

import os, sys, time, json, threading, queue, base64, glob, subprocess, argparse, math, random, shutil, datetime
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs

KLASOR = os.path.dirname(os.path.abspath(__file__))
KAYIT = os.path.join(KLASOR, "PROTON_CEKIMLER")
KALIB = os.path.join(KLASOR, "kalibrasyon.json")
SAYFA = os.path.join(KLASOR, "PROTON_BIRLESIK.html")
KAROLAR = os.path.join(KLASOR, "harita_onbellek", "uydu")
TEPE = "--tepegoz" in sys.argv                       # TEPEGOZ BIRLESIK penceresi
IKON = os.path.join(KLASOR, "tepegoz.ico" if TEPE else "proton_birlesik.ico")
KURE = os.path.join(KLASOR, "KURE_PLUS")            # B2.7: KURE+ (internetsiz kopya)
KURE_SITE = "https://ali19810214.github.io/gpr/"
GUNLUK = os.path.join(KLASOR, "PROTON_BIRLESIK_GUNLUK.txt")

# --- uydu karosu (13.12.2026): Esri o yakinlikta resmi yoksa "Map data not yet available" gri karosu gonderir.
# Gri karo artik kaydedilmez/gosterilmez; bir ust yakinliktaki gercek resim kesilip buyutulur.
ESRI_BOS_MD5 = "f27d9de7f80c13501f470595e327aa6d"
def _karo_bos_mu(b):
    import hashlib
    return (not b) or (len(b) < 3500 and hashlib.md5(b).hexdigest() == ESRI_BOS_MD5)
def _karo_dosyadan(z, y, x):
    for yol in (os.path.join(KAROLAR, str(z), str(y), f"{x}.jpg"),
                os.path.join(KLASOR, "harita_onbellek", str(z), str(x), f"{y}.jpg")):
        try:
            if os.path.isfile(yol):
                with open(yol, "rb") as f:
                    b = f.read()
                if not _karo_bos_mu(b):
                    return b
        except Exception:
            pass
    return None
def _karo_internetten(z, y, x):
    """(resim veya None, internet_var)"""
    import urllib.request, urllib.error
    url = f"https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}?blankTile=false"
    try:
        b = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "ProtonPro/1.1"}), timeout=6).read()
    except urllib.error.HTTPError:
        return None, True            # sunucu cevap verdi: bu yakinlikta resim yok
    except Exception:
        return None, False           # internet yok
    if _karo_bos_mu(b):
        return None, True
    try:
        yol = os.path.join(KAROLAR, str(z), str(y), f"{x}.jpg")
        os.makedirs(os.path.dirname(yol), exist_ok=True)
        with open(yol, "wb") as f:
            f.write(b)
    except Exception:
        pass
    return b, True
def uydu_karo(z, y, x):
    b = _karo_dosyadan(z, y, x)
    if b:
        return b
    b, ag = _karo_internetten(z, y, x)
    if b:
        return b
    for d in range(1, 8):            # bu yakinlikta resim yok: ust yakinliktaki resmi kes-buyut
        if z - d < 0:
            break
        ub = _karo_dosyadan(z - d, y >> d, x >> d)
        if ub is None and ag:
            ub, ag = _karo_internetten(z - d, y >> d, x >> d)
        if ub is None:
            continue
        try:
            import io
            from PIL import Image
            im = Image.open(io.BytesIO(ub)).convert("RGB")
            p = 256 >> d
            ox, oy = (x & ((1 << d) - 1)) * p, (y & ((1 << d) - 1)) * p
            im = im.crop((ox, oy, ox + p, oy + p)).resize((256, 256), Image.BICUBIC)
            o = io.BytesIO(); im.save(o, "JPEG", quality=90)
            return o.getvalue()
        except Exception:
            return None
    return None

ap = argparse.ArgumentParser()
ap.add_argument("--port", type=int, default=8771 if TEPE else 8769)
ap.add_argument("--tepegoz", action="store_true", help="TEPEGOZ BIRLESIK penceresi")
ap.add_argument("--acma", action="store_true", help="tarayiciyi acma")
ARGS = ap.parse_args()

def digerini_birak():
    """PROTON BIRLESIK ile TEPEGOZ BIRLESIK ayni COM portunu ister: oteki aciksa portu biraktirilir."""
    import urllib.request
    if ARGS.port not in (8769, 8771):
        return
    try:
        urllib.request.urlopen(f"http://127.0.0.1:{8769 if TEPE else 8771}/api/kes?devir=1", timeout=1.5).read()
    except Exception:
        pass

try:
    os.makedirs(os.path.dirname(GUNLUK), exist_ok=True)
    if os.path.isfile(GUNLUK) and os.path.getsize(GUNLUK) > 1_000_000:
        os.replace(GUNLUK, GUNLUK[:-4] + "_eski.txt")
    if sys.executable.lower().endswith("pythonw.exe") or sys.stdout is None:
        _g = open(GUNLUK, "a", encoding="utf-8", buffering=1)
        sys.stdout = _g; sys.stderr = _g
except Exception:
    pass


def sanal_cift():
    """com0com sanal ciftini bulur: (bizim uc, Kure'nin ucu) ornek ('COM20','COM21'); yoksa None."""
    if serial is None:
        return None
    import re as _re
    a, b = {}, {}
    try:
        for p in serial.tools.list_ports.comports():
            t = f"{p.description} {p.hwid}".upper()
            m = _re.search(r"CNC([AB])(\d+)", t)
            if m:
                (a if m.group(1) == "A" else b)[m.group(2)] = p.device
            elif "COM0COM" in t:
                a.setdefault("x" + p.device, p.device)
    except Exception as e:
        log("sanal_cift hata", e)
        return None
    for n in sorted(a):
        if n in b:
            return (a[n], b[n])
    return None

def port_turu(p):
    """'usb' (GPR kablosu vb.), 'bt_giden', 'bt_gelen', 'sanal', 'diger'"""
    import re as _re
    t = f"{p.description} {p.hwid}".upper()
    if "CNCA" in t or "CNCB" in t or "COM0COM" in t:
        return "sanal"
    if "BTHENUM" in t or "BLUETOOTH" in t:
        m = _re.search(r"&([0-9A-F]{12})_", t)
        return "bt_gelen" if (m and m.group(1) == "000000000000") else "bt_giden"
    if "USB" in t or "VID:PID" in t or "CH340" in t or "CP210" in t or "FTDI" in t:
        return "usb"
    return "diger"

def proton_adaylari():
    """Proton olabilecek portlar: yalniz Bluetooth giden; GPS portu haric; kayitli Proton portu once."""
    if serial is None:
        return []
    k = kalib_oku()
    gps = str(k.get("gps", "")).upper(); kay = str(k.get("proton_port", "")).upper()
    hepsi = [p.device for p in serial.tools.list_ports.comports() if port_turu(p) == "bt_giden"]
    # 2.6.2: kayitli Proton portu bu bilgisayarda yoksa (yeni bilgisayar) GPS portunu da dene (en sona)
    if kay in [x.upper() for x in hepsi]:
        l = [x for x in hepsi if x.upper() != gps]
    else:
        l = sorted(hepsi, key=lambda x: x.upper() == gps)
    l.sort(key=lambda x: x.upper() != kay)
    return l

def proton_dogrula(port, sure=3.0):
    """Portu kisa acip Proton satiri (12/15 sayi) geliyor mu bakar; (iyi_satir, alan)"""
    try:
        sp = serial.Serial(port, 115200, timeout=0.3)
    except Exception as e:
        log("  ", port, "acilamadi:", str(e)[:90])
        return 0, 0
    iyi, alan, buf, t0 = 0, 0, b"", time.time()
    try:
        while time.time() - t0 < sure and iyi < 3:
            buf += sp.read(2048)
            while b"\n" in buf:
                a, buf = buf.split(b"\n", 1)
                f = a.decode("ascii", "ignore").strip().split(",")
                if len(f) in (12, 15) or len(f) >= 64:
                    try:
                        [float(x) for x in f]; iyi += 1; alan = len(f)
                    except Exception:
                        pass
    finally:
        try: sp.close()
        except Exception: pass
    return iyi, alan

def port_listesi_logla():
    try:
        for q in serial.tools.list_ports.comports():
            log("PORT", q.device, port_turu(q), q.description[:60])
    except Exception as e:
        log("port listesi alinamadi", e)

def gps_bul():
    """1.7: GPS portunu kendisi bulur: yalniz Bluetooth giden portlar, Proton portu ve GPR (USB) HARIC; NMEA ($G..) gelen port."""
    if serial is None:
        return None
    k = kalib_oku(); pp = str(k.get("proton_port", "")).upper(); simdi = str(D.port or "").upper()
    for p in serial.tools.list_ports.comports():
        if port_turu(p) != "bt_giden" or p.device.upper() in (pp, simdi):
            continue
        try:
            sp = serial.Serial(p.device, 9600, timeout=0.5)
        except Exception:
            continue
        ok, buf, t0 = False, b"", time.time()
        try:
            while time.time() - t0 < 3.5 and not ok:
                buf += sp.read(1024)
                ok = b"$GP" in buf or b"$GN" in buf or b"$GL" in buf
        finally:
            try: sp.close()
            except Exception: pass
        if ok:
            log("GPS portu bulundu:", p.device)
            try:
                k = kalib_oku(); k["gps"] = p.device
                with open(KALIB, "w", encoding="utf-8") as f:
                    json.dump(k, f, ensure_ascii=False, indent=1)
            except Exception:
                pass
            return p.device
    return None

def proton_port_kaydet(port):
    try:
        k = kalib_oku(); k["proton_port"] = port
        with open(KALIB, "w", encoding="utf-8") as f:
            json.dump(k, f, ensure_ascii=False, indent=1)
    except Exception as e:
        log("proton_port yazilamadi", e)

def log(*a):
    try:
        print(datetime.datetime.now().strftime("%H:%M:%S"), *a, flush=True)
    except Exception:
        pass

try:
    import serial, serial.tools.list_ports
except Exception:
    serial = None
    # 2.6.1: yeni bilgisayarda pyserial yoksa kendisi kurar (bir kez, internet gerekir)
    try:
        import subprocess
        py = sys.executable.replace("pythonw.exe", "python.exe")
        subprocess.run([py, "-m", "pip", "install", "--user", "pyserial"], timeout=180,
                       creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0), capture_output=True)
        import importlib, site
        try: importlib.invalidate_caches(); sys.path.append(site.getusersitepackages())
        except Exception: pass
        import serial, serial.tools.list_ports
        print("pyserial kendiliginden kuruldu", flush=True)
    except Exception as _e:
        serial = None
        print("pyserial kurulamadi:", _e, flush=True)

# ------------------------------------------------------------------ durum
class Durum:
    def __init__(self):
        self.kilit = threading.Lock()
        self.dinleyici = []          # her sayfa icin kuyruk
        self.proton = None
        self.gps = None
        self.bag_mesaj = "baglanti yok"
        self.bagli = False
        self.port = ""
        self.konum = None            # (lat, lon, acc, uydu, t)
        self.gps_mesaj = "GPS yok"
        self.son_nabiz = time.time()
        self.satir_say = 0
        self.sayfa_geldi = False      # 1.2: pencere en az bir kez baglandi mi
        self.basla_t = time.time()
        self.kp = None                # (kp, zaman, hata)
        self.son_baglanti_t = 0.0
        self.kapandi_t = 0.0

D = Durum()

def yayinla(olay):
    with D.kilit:
        for q in list(D.dinleyici):
            try:
                q.put_nowait(olay)
            except Exception:
                pass

def kalib_oku():
    try:
        with open(KALIB, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {}

# ------------------------------------------------------------------ Proton seri port
class Proton(threading.Thread):
    def __init__(self, port):
        super().__init__(daemon=True)
        self.port, self.dur, self.boylar, self.adres = port, False, set(), None
        D.son_proton = self

    def mesaj(self, m, ok):
        D.bag_mesaj, D.bagli = m, ok
        yayinla({"t": "durum", "m": m, "ok": ok, "port": self.port})
        log("PROTON", m)

    def run(self):
        ilk, deneme = True, 0
        while not self.dur:
            try:
                s = serial.Serial(self.port, 115200, timeout=0.2)
            except Exception as e:
                deneme += 1
                # kayitli port yoksa (numarasi degisti / silindi): Bluetooth giden portlar arasinda Proton'u kendisi bulur
                if deneme % 3 == 0 and serial is not None and self.port.upper() not in [p.device.upper() for p in serial.tools.list_ports.comports()]:
                    for aday in proton_adaylari():
                        if aday.upper() == self.port.upper():
                            continue
                        iyi, _ = proton_dogrula(aday, 6.0)
                        log("Proton aranıyor:", aday, "iyi satir", iyi)
                        if iyi >= 3:
                            log("Proton yeni portta bulundu", aday)
                            self.port = aday; D.port = aday; proton_port_kaydet(aday)
                            break
                    if self.dur:
                        break
                if deneme == 1 or deneme % 5 == 0:
                    txt = str(e)
                    if "PermissionError" in txt or "Erisim" in txt or "Access" in txt or "denied" in txt.lower():
                        txt = f"{self.port} baska program tarafindan kullaniliyor (Proton Cekim / orijinal Kure acik mi? kapat)"
                    self.mesaj(f"baglanamadi: {txt[:110]} - tekrar deneniyor", False)
                t = time.time() + 2
                while not self.dur and time.time() < t:
                    time.sleep(0.1)
                continue
            self.mesaj("Bagli: " + self.port if ilk else "YENIDEN BAGLANDI", True)
            self.adres = self.adres or bt_adres(self.port)
            try:
                s.write(CMD_START)
            except Exception as e:
                log("start yazilamadi", e)
            ilk, deneme = False, 0
            buf, son = b"", time.time()
            try:
                while not self.dur:
                    try:
                        p = s.read(4096)
                    except Exception as e:
                        self.mesaj(f"KOPTU ({str(e)[:50]}) - tekrar baglaniyor", False)
                        break
                    if not p:
                        if time.time() - son > 4:
                            self.mesaj("4 sn veri gelmedi - cihaz acik mi? baglanti yenileniyor", False)
                            break
                        continue
                    son = time.time()
                    buf += p
                    satirlar = []
                    while b"\n" in buf:
                        a, buf = buf.split(b"\n", 1)
                        a = a.strip().decode("ascii", "ignore")
                        if a:
                            satirlar.append(a)
                    if len(buf) > 2000:
                        buf = b""
                    for a in satirlar:            # B3.6: cihaz mod degistirince satirin boyu degisir; ilk ornek gunluge yazilir
                        n = a.count(",") + 1
                        if n not in self.boylar and len(self.boylar) < 30:
                            self.boylar.add(n); log("SATIR", n, "sayi:", a[:420])
                    if satirlar:
                        D.satir_say += len(satirlar)
                        yayinla({"t": "s", "l": satirlar, "z": time.time()})
            finally:
                try:
                    s.write(CMD_STOP); s.flush()
                except Exception:
                    pass
                try:
                    s.close()
                except Exception:
                    pass
        D.bagli = False
        yayinla({"t": "durum", "m": "baglanti kesildi", "ok": False, "port": self.port})


class Gps(threading.Thread):
    def __init__(self, port):
        super().__init__(daemon=True); self.port, self.dur = port, False
    def run(self):
        hata_say = 0
        while not self.dur:
            s = None
            try:
                if serial is not None and hata_say >= 3 and hata_say % 8 == 3 and self.port.upper() not in [x.device.upper() for x in serial.tools.list_ports.comports()]:
                    yeni = gps_bul()
                    if yeni:
                        self.port = yeni
                s = serial.Serial(self.port, 9600, timeout=1.0)
                hata_say = 0
                D.gps_mesaj = f"GPS {self.port} acik, uydu bekleniyor"
                buf = b""
                while not self.dur:
                    p = s.read(1024)
                    if not p:
                        continue
                    buf += p
                    while b"\n" in buf:
                        a, buf = buf.split(b"\n", 1)
                        k = nmea_coz(a.decode("ascii", "ignore"))
                        if k:
                            D.konum = (k[0], k[1], k[2], k[3], time.time())
                            D.gps_mesaj = f"GPS {self.port} FIX"
                            try:
                                y = ortak_yol(); os.makedirs(os.path.dirname(y), exist_ok=True)
                                g = y + ".pro.tmp"
                                with open(g, "w", encoding="utf-8") as f:
                                    json.dump({"lat": k[0], "lon": k[1], "acc": k[2], "uydu": k[3], "t": time.time(), "program": "ProtonPro", "port": self.port}, f)
                                os.replace(g, y)
                            except Exception:
                                pass
            except Exception:
                hata_say += 1
                # port baskasinda (GPR / Proton Cekim): ortak dosyadan oku
                try:
                    with open(ortak_yol(), encoding="utf-8") as f:
                        d = json.load(f)
                    if time.time() - float(d.get("t", 0)) < 10:
                        D.konum = (d["lat"], d["lon"], d.get("acc", -1), d.get("uydu", 0), time.time())
                        D.gps_mesaj = f"GPS ortak ({d.get('program', '?')})"
                    else:
                        D.gps_mesaj = "GPS yok (fix yok)"
                except Exception:
                    D.gps_mesaj = "GPS yok"
                time.sleep(2)
            finally:
                try:
                    if s: s.close()
                except Exception:
                    pass

# ------------------------------------------------------------------ HTTP
def json_cevap(h, d, kod=200):
    b = json.dumps(d, ensure_ascii=False).encode("utf-8")
    h.send_response(kod)
    h.send_header("Content-Type", "application/json; charset=utf-8")
    h.send_header("Content-Length", str(len(b)))
    h.send_header("Cache-Control", "no-store")
    h.end_headers(); h.wfile.write(b)

DIS = os.path.join(KLASOR, "kayit_yerleri.json")

def dis_oku():
    try:
        with open(DIS, encoding="utf-8") as f:
            return [p for p in json.load(f) if isinstance(p, str)]
    except Exception:
        return []

def dis_ekle(p):
    l = [x for x in dis_oku() if os.path.normcase(x) != os.path.normcase(p)]
    l.insert(0, p)
    try:
        with open(DIS, "w", encoding="utf-8") as f:
            json.dump(l[:300], f, ensure_ascii=False, indent=1)
    except Exception as e:
        log("kayit_yerleri yazilamadi", e)

def yol_coz(ad):
    """Cekim adi -> klasor yolu. Tam yol ise (kullanicinin sectigi klasor) oldugu gibi."""
    if ad and os.path.isabs(ad) and os.path.isdir(ad):
        return ad
    return os.path.join(KAYIT, guvenli_ad(ad)) if ad else KAYIT

def klasor_sec_penceresi(baslangic):
    kod = ("import tkinter as tk,sys\nfrom tkinter import filedialog\nr=tk.Tk();r.withdraw();r.attributes('-topmost',True)\n"
           "p=filedialog.askdirectory(parent=r,title='PROTON PRO - kaydedilecek KLASORU sec',initialdir=sys.argv[1] or None,mustexist=False)\n"
           "sys.stdout.buffer.write((p or '').encode('utf-8'))")
    try:
        r = subprocess.run([sys.executable, "-c", kod, baslangic or ""], capture_output=True, timeout=600,
                           creationflags=0x08000000 if os.name == "nt" else 0)
        p = (r.stdout or b"").decode("utf-8", "ignore").strip()
        return os.path.normpath(p) if p else ""
    except Exception as e:
        log("klasor_sec", e)
        return ""

def guvenli_ad(s):
    return "".join(c for c in s if c.isalnum() or c in "._- ").strip()[:120] or "cekim"

class H(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def do_GET(self):
        u = urlparse(self.path); q = parse_qs(u.query)
        D.son_nabiz = time.time()
        try:
            if TEPE and u.path in ("/", "/index.html"):
                self.send_response(302); self.send_header("Location", "/kure/tepegoz_birlesik.html?tepegoz=1"); self.send_header("Content-Length", "0"); self.end_headers(); return
            if u.path in ("/", "/index.html"):
                with open(SAYFA, "rb") as f:
                    b = f.read()
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(b)))
                self.send_header("Cache-Control", "no-store")
                self.end_headers(); self.wfile.write(b); return
            if u.path.startswith("/kure/"):
                ad = os.path.basename(u.path) or "tepegoz_birlesik.html"
                yol = os.path.join(KLASOR if ad in ("kopru_pc.js", "tepegoz_pc.js") else KURE, ad)
                tur = KURE_TUR.get(os.path.splitext(ad)[1].lower())
                if not tur or not os.path.isfile(yol):
                    self.send_error(404); return
                with open(yol, "rb") as f:
                    b = f.read()
                if ad == "tepegoz_birlesik.html":
                    b = b.replace(b"</body>", b'<script src="kopru_pc.js"></script>\n' + (b'<script src="tepegoz_pc.js"></script>\n' if "tepegoz" in q else b'') + b'</body>')
                self.send_response(200); self.send_header("Content-Type", tur); self.send_header("Content-Length", str(len(b)))
                self.send_header("Cache-Control", "no-store"); self.end_headers(); self.wfile.write(b); return
            if u.path == "/favicon.ico":
                with open(IKON, "rb") as f:
                    b = f.read()
                self.send_response(200); self.send_header("Content-Type", "image/x-icon"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b); return
            if u.path == "/api/klasor_sec":
                p = klasor_sec_penceresi((q.get("bas") or [""])[0])
                return json_cevap(self, {"ok": bool(p), "yol": p})
            if u.path == "/api/klasor_ac":
                ad = (q.get("ad") or [""])[0]
                yol = yol_coz(ad)
                if not os.path.isdir(yol):
                    yol = KAYIT
                os.makedirs(yol, exist_ok=True)
                if os.name == "nt":
                    os.startfile(yol)
                return json_cevap(self, {"ok": True, "yol": yol})
            if u.path.startswith("/api/karo/"):
                z, y, x = [int(v) for v in u.path.split("/")[3:6]]
                b = uydu_karo(z, y, x)
                if b is None:
                    self.send_error(404); return
                self.send_response(200); self.send_header("Content-Type", "image/jpeg"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b); return
            if u.path == "/api/durum":
                k = D.konum
                return json_cevap(self, {"surum": SURUM, "bagli": D.bagli, "mesaj": D.bag_mesaj, "port": D.port,
                                         "seri": serial is not None, "gps": D.gps_mesaj,
                                         "konum": None if not k or time.time() - k[4] > 15 else {"lat": k[0], "lon": k[1], "acc": k[2], "uydu": k[3]}})
            if u.path == "/api/kalib":
                return json_cevap(self, kalib_oku())
            if u.path == "/api/portlar":
                l = []
                if serial:
                    for p in serial.tools.list_ports.comports():
                        l.append({"port": p.device, "ad": p.description})
                k = kalib_oku()
                return json_cevap(self, {"portlar": l, "proton": k.get("proton_port", "COM3"), "gps": k.get("gps", "COM9")})
            if u.path == "/api/baglan":
                digerini_birak()
                port = (q.get("port") or [""])[0] or kalib_oku().get("proton_port", "COM3")
                if D.proton:
                    D.proton.dur = True
                    time.sleep(0.4)
                if port in ("SIM", "DEMO"): port = ""   # B2.8: yapay veri kaldirildi, yalniz gercek cihaz
                if serial is None:
                    return json_cevap(self, {"ok": False, "m": "pyserial yok: KURULUM.py'yi calistir"})
                port = port or kalib_oku().get("proton_port", "COM3")
                D.proton = Proton(port)
                D.port = port
                D.proton.start()
                if serial and not D.gps:
                    D.gps = Gps(kalib_oku().get("gps", "COM9")); D.gps.start()
                return json_cevap(self, {"ok": True})
            if u.path == "/api/sayfa_kapandi":
                json_cevap(self, {"ok": True})
                portlari_birak("pencere kapandi")
                threading.Timer(0.8, hemen_kapan).start()
                return
            if u.path == "/api/kapat":
                json_cevap(self, {"ok": True})
                threading.Timer(0.3, temiz_cik).start()
                return
            if u.path == "/api/otobul":
                if serial is None:
                    return json_cevap(self, {"port": None})
                digerini_birak()
                # 2.6.1: zaten bagli ve veri akiyorsa baglantiyi KOPARMA, ayni portu dondur
                if D.proton and D.bagli:
                    s0 = D.satir_say; time.sleep(1.2)
                    if D.satir_say > s0:
                        log("otobul: zaten bagli, veri akiyor", D.port)
                        return json_cevap(self, {"port": D.port, "alan": 15})
                eski_port = D.port or kalib_oku().get("proton_port", "COM3")
                if D.proton:
                    t = D.proton; t.dur = True; D.proton = None
                    try: t.join(4)
                    except Exception: pass
                    time.sleep(1.5)   # Bluetooth portu Windows'ta gec birakir
                for port in proton_adaylari():
                    iyi, alan = 0, 0
                    for dene in range(3):   # port hemen acilmazsa 3 kez dene
                        iyi, alan = proton_dogrula(port, 4.0)
                        if iyi >= 3: break
                        time.sleep(1.0)
                    log("otobul", port, iyi)
                    if iyi >= 3:
                        proton_port_kaydet(port)
                        return json_cevap(self, {"port": port, "alan": alan})
                # bulunamadiysa eski baglantiyi geri baslat (kullanici baglantisiz kalmasin)
                if serial and not D.proton and eski_port:
                    D.proton = Proton(eski_port); D.port = eski_port; D.proton.start()
                return json_cevap(self, {"port": None})
            if u.path == "/api/birak":
                # 2.4 ORIJINALE GEC: portu kapat, thread bitene kadar bekle, Bluetooth baglantisi dussun diye biraz daha bekle
                t = D.proton; port = D.port or kalib_oku().get("proton_port", "COM3")
                D.proton = None; D.bagli = False
                if t:
                    try:
                        t.dur = True; t.join(4)
                    except Exception:
                        pass
                    time.sleep(3)
                yayinla({"t": "durum", "m": "ORIJINALE GECILDI - " + str(port) + " bos", "ok": False, "port": port})
                log("ORIJINALE GEC:", port, "birakildi")
                return json_cevap(self, {"ok": True, "port": port})
            if u.path == "/api/kes":
                if D.proton:
                    D.proton.dur = True; D.proton = None
                D.bagli = False
                yayinla({"t": "durum", "m": "baglanti kesildi", "ok": False, "port": D.port})
                if not q.get("devir"):          # B3.10: "Baglantiyi Kes" Bluetooth bagini da birakir
                    threading.Timer(1.5, lambda: None if D.proton else proton_kapat_bekle()).start()
                return json_cevap(self, {"ok": True})
            if u.path == "/api/akis":
                self.send_response(200)
                self.send_header("Content-Type", "text/event-stream")
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                kq = queue.Queue(maxsize=5000)
                with D.kilit:
                    D.dinleyici.append(kq)
                D.sayfa_geldi = True
                D.son_baglanti_t = time.time()
                try:
                    self.wfile.write(("data: " + json.dumps({"t": "durum", "m": D.bag_mesaj, "ok": D.bagli, "port": D.port}) + "\n\n").encode()); self.wfile.flush()
                    while True:
                        try:
                            o = kq.get(timeout=1)
                            self.wfile.write(("data: " + json.dumps(o) + "\n\n").encode())
                        except queue.Empty:
                            self.wfile.write(b": nabiz\n\n")
                        self.wfile.flush()
                        D.son_nabiz = time.time()
                except Exception:
                    pass
                finally:
                    with D.kilit:
                        if kq in D.dinleyici:
                            D.dinleyici.remove(kq)
                return
            if u.path == "/api/liste":
                l = []
                for d in dis_oku():
                    if os.path.isfile(os.path.join(d, "veri_tum_olcumler.csv")):
                        l.append({"ad": d, "zaman": os.path.getmtime(d), "dis": True})
                for d in glob.glob(os.path.join(KAYIT, "*")):
                    if os.path.isfile(os.path.join(d, "veri_tum_olcumler.csv")):
                        l.append({"ad": os.path.basename(d), "zaman": os.path.getmtime(d)})
                l.sort(key=lambda x: x["zaman"], reverse=True)
                return json_cevap(self, {"liste": l[:300]})
            if u.path == "/api/oku":
                ad = (q.get("ad") or [""])[0]
                y = os.path.join(yol_coz(ad), "veri_tum_olcumler.csv")
                if os.path.isabs(ad) and os.path.isfile(y):
                    dis_ekle(os.path.normpath(ad))
                with open(y, "rb") as f:
                    b = f.read()
                self.send_response(200)
                self.send_header("Content-Type", "text/plain; charset=utf-8")
                self.send_header("Content-Length", str(len(b)))
                self.end_headers(); self.wfile.write(b); return
            if u.path == "/api/klasorac":
                ad = (q.get("ad") or [""])[0]
                y = yol_coz(ad)
                os.makedirs(y, exist_ok=True)
                try:
                    os.startfile(y)
                except Exception:
                    pass
                return json_cevap(self, {"ok": True})
            if u.path == "/api/kureye_ac":
                ad = (q.get("ad") or [""])[0]
                ad = ad if os.path.isabs(ad) else guvenli_ad(ad)
                betik = os.path.join(KLASOR, "PROTON_KUREYE_OYNAT.pyw")
                if not os.path.isfile(betik):
                    return json_cevap(self, {"ok": False, "m": "PROTON_KUREYE_OYNAT.pyw yok"})
                py = sys.executable
                if py.lower().endswith("python.exe") and os.path.isfile(py[:-10] + "pythonw.exe"):
                    py = py[:-10] + "pythonw.exe"
                cift = sanal_cift()
                if not cift:
                    kur = os.path.join(KLASOR, "KURE_KURULUM.pyw")
                    try:
                        subprocess.Popen([py, kur], cwd=KLASOR)
                    except Exception as e:
                        return json_cevap(self, {"ok": False, "m": "Sanal port yok ve kurulum acilamadi: " + str(e)})
                    return json_cevap(self, {"ok": True, "kurulum": True})
                try:
                    subprocess.Popen([py, betik, ad, cift[0], cift[1]], cwd=KLASOR)
                except Exception as e:
                    return json_cevap(self, {"ok": False, "m": str(e)})
                return json_cevap(self, {"ok": True, "oynat": cift[0], "kure": cift[1]})
            if u.path == "/api/yerler":
                return json_cevap(self, {"liste": yerler_oku()})
            if u.path == "/api/klasik_ac":
                if D.proton:
                    D.proton.dur = True; D.proton = None
                D.bagli = False
                if getattr(D, "gps", None):
                    try:
                        D.gps.dur = True
                    except Exception:
                        pass
                json_cevap(self, {"ok": True})
                def _ac():
                    try:
                        pyw = sys.executable
                        if pyw.lower().endswith("python.exe") and os.path.isfile(pyw[:-10] + "pythonw.exe"):
                            pyw = pyw[:-10] + "pythonw.exe"
                        subprocess.Popen([pyw, os.path.join(KLASOR, "PROTON_CEKIM.py")], cwd=KLASOR,
                                         creationflags=(0x00000008 | 0x00000200) if os.name == "nt" else 0)
                        log("klasik Proton Cekim acildi")
                    except Exception as e:
                        log("klasik acilamadi", e)
                    time.sleep(2.0)
                    os._exit(0)
                threading.Timer(1.5, _ac).start()
                return
            if u.path == "/api/kp":
                zorla = (q.get("zorla") or ["0"])[0] == "1"
                if zorla or not D.kp or time.time() - D.kp[1] > 1800:
                    kp, hata = kp_al()
                    D.kp = (kp, time.time(), hata)
                return json_cevap(self, {"kp": D.kp[0], "hata": D.kp[2], "yas": int(time.time() - D.kp[1])})
            if u.path == "/api/nabiz":
                return json_cevap(self, {"ok": True})
            self.send_error(404)
        except Exception as e:
            log("HATA GET", self.path, e)
            try:
                json_cevap(self, {"ok": False, "m": str(e)}, 500)
            except Exception:
                pass

    def do_POST(self):
        u = urlparse(self.path)
        D.son_nabiz = time.time()
        if u.path == "/api/sayfa_kapandi":
            json_cevap(self, {"ok": True})
            portlari_birak("pencere kapandi")
            threading.Timer(0.8, hemen_kapan).start()
            return
        try:
            n = int(self.headers.get("Content-Length", "0"))
            d = json.loads(self.rfile.read(n).decode("utf-8"))
            if u.path == "/api/kalib_yaz":
                k = kalib_oku()
                if isinstance(d.get("katsayi"), dict):
                    k["katsayi"] = {str(a): [float(x) for x in b][:3] for a, b in d["katsayi"].items()}
                    k["tarih"] = datetime.datetime.now().isoformat()
                if isinstance(d.get("ayar"), dict):
                    a = k.get("ayar") or {}
                    a.update(d["ayar"]); k["ayar"] = a
                yedek = KALIB[:-5] + "_yedek.json"
                try:
                    if os.path.isfile(KALIB):
                        shutil.copy2(KALIB, yedek)
                except Exception:
                    pass
                g = KALIB + ".tmp"
                with open(g, "w", encoding="utf-8") as f:
                    json.dump(k, f, ensure_ascii=False, indent=1)
                os.replace(g, KALIB)
                log("kalibrasyon.json yazildi", list(d.keys()))
                return json_cevap(self, {"ok": True})
            if u.path == "/api/kaydet":
                hedef = (d.get("hedef") or "").strip()
                uyari = ""
                if hedef and not os.path.isdir(os.path.normpath(hedef)):
                    uyari = f"Secilen klasor bulunamadi ({hedef}). Cekim PROTON_CEKIMLER klasorune kaydedildi. Klasor Sec ile klasoru yeniden sec."
                    log("hedef klasor yok:", hedef)
                    hedef = ""
                if hedef:
                    hedef = os.path.normpath(hedef)
                    kok = os.path.join(hedef, guvenli_ad(d.get("klasor", "")))
                    kl, n = kok, 2
                    while os.path.exists(kl):
                        kl = f"{kok}_{n}"; n += 1
                else:
                    kl = os.path.join(KAYIT, guvenli_ad(d.get("klasor", "")))
                    if uyari:
                        kok, n = kl, 2
                        while os.path.exists(kl):
                            kl = f"{kok}_{n}"; n += 1
                os.makedirs(kl, exist_ok=True)
                for x in d.get("dosyalar", []):
                    ad = guvenli_ad(x["ad"])
                    veri = base64.b64decode(x["b64"]) if "b64" in x else x.get("metin", "").encode("utf-8-sig" if ad.endswith(".csv") else "utf-8")
                    with open(os.path.join(kl, ad), "wb") as f:
                        f.write(veri)
                log("KAYIT", kl)
                if hedef:
                    dis_ekle(kl)
                return json_cevap(self, {"ok": True, "yol": kl, "ad": kl if hedef else os.path.basename(kl), "uyari": uyari})
            self.send_error(404)
        except Exception as e:
            log("HATA POST", e)
            json_cevap(self, {"ok": False, "m": str(e)}, 500)

# ------------------------------------------------------------------ KURE+ (B2.7)
KURE_TUR = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".png": "image/png", ".webmanifest": "application/manifest+json"}

def kure_surum(metin):
    import re
    m = re.search(r'const SURUM = "([\d.]+)"', metin)
    return tuple(int(x) for x in m.group(1).split(".")) if m else (0,)

PROGRAM_SITE = KURE_SITE + "PC_PROGRAMLAR/PROTON_BIRLESIK/"
PROGRAM_DOSYALAR = ("PROTON_KAPAT.pyw", "kopru_pc.js", "tepegoz_pc.js", "tepegoz.ico", "PROTON_BIRLESIK.html", "PROTON_BIRLESIK.pyw")   # ana dosya en son degisir

def program_surum(metin):
    import re
    m = re.search(r'^SURUM = "B([\d.]+)"', metin, re.M)
    return tuple(int(x) for x in m.group(1).split(".")) if m else (0,)

def program_guncelle():
    """B3.1: sitede yeni PROTON BIRLESIK varsa indirir. Hepsi saglam inmeden eskisine dokunmaz; kalibrasyon ve cekimlere hic dokunmaz."""
    import ast, urllib.request
    try:
        def indir(ad):
            q = urllib.request.Request(PROGRAM_SITE + ad + "?t=" + str(int(time.time())), headers={"User-Agent": "ProtonBirlesik"})
            return urllib.request.urlopen(q, timeout=40).read()
        ana = indir("PROTON_BIRLESIK.pyw"); yeni = program_surum(ana.decode("utf-8"))
        eski = program_surum(open(os.path.join(KLASOR, "PROTON_BIRLESIK.pyw"), encoding="utf-8").read())
        eksik = [ad for ad in PROGRAM_DOSYALAR if not os.path.isfile(os.path.join(KLASOR, ad))]
        if yeni == eski and eksik:            # eski surumden gelen kurulumda yeni dosyalar yoktur
            for ad in eksik:
                v = indir(ad)
                with open(os.path.join(KLASOR, ad), "wb") as f:
                    f.write(v)
            log("eksik dosyalar indi", eksik); return
        if yeni <= eski:
            return
        ad_yeni, ad_eski = ("B" + ".".join(map(str, s)) for s in (yeni, eski))
        paket = {ad: ana if ad == "PROTON_BIRLESIK.pyw" else indir(ad) for ad in PROGRAM_DOSYALAR}
        for ad, v in paket.items():
            m = "" if ad.endswith(".ico") else v.decode("utf-8")
            if ad.endswith(".pyw"):
                ast.parse(m)
            elif ad.endswith(".html") and not (m.rstrip().endswith("</html>") and "PROTON BİRLEŞİK " + ad_yeni in m):
                raise ValueError("sayfa eksik indi")
            elif len(v) < 500:
                raise ValueError("eksik indi: " + ad)
        yedek = os.path.join(KLASOR, "SURUMLER", ad_eski); os.makedirs(yedek, exist_ok=True)
        for ad, v in paket.items():
            y = os.path.join(KLASOR, ad)
            if os.path.isfile(y):
                shutil.copy2(y, os.path.join(yedek, ad))
            with open(y + ".yeni", "wb") as f:
                f.write(v)
        for ad in PROGRAM_DOSYALAR:
            os.replace(os.path.join(KLASOR, ad + ".yeni"), os.path.join(KLASOR, ad))
        log("PROGRAM guncellendi", ad_eski, "->", ad_yeni)
        yayinla({"t": "program", "s": ad_yeni})
    except Exception as e:
        log("program guncelleme yok:", str(e)[:120])

def kure_guncelle():
    """Sitede yeni KURE+ varsa indirir (internet yoksa sessizce gecer). Hepsi saglam inmeden eskisine dokunmaz."""
    import re, urllib.request
    try:
        def indir(ad):
            q = urllib.request.Request(KURE_SITE + ad + "?t=" + str(int(time.time())), headers={"User-Agent": "ProtonBirlesik"})
            return urllib.request.urlopen(q, timeout=25).read()
        y = os.path.join(KURE, "tepegoz_birlesik.html")
        eski = kure_surum(open(y, encoding="utf-8").read()) if os.path.isfile(y) else (0,)
        b = indir("tepegoz_birlesik.html"); m = b.decode("utf-8"); yeni = kure_surum(m)
        if yeni <= eski or not m.rstrip().endswith("</html>"):
            return
        paket = {"tepegoz_birlesik.html": b}
        for ad in sorted(set(re.findall(r'<script src="([\w.-]+\.js)', m)) | {"kure-192.png", "kure.webmanifest"}):
            paket[ad] = indir(ad)
            if len(paket[ad]) < 50:
                raise ValueError("eksik indi: " + ad)
        os.makedirs(KURE, exist_ok=True)
        for ad, v in paket.items():
            with open(os.path.join(KURE, ad + ".yeni"), "wb") as f:
                f.write(v)
        for ad in sorted(paket, key=lambda a: a.endswith(".html")):
            os.replace(os.path.join(KURE, ad + ".yeni"), os.path.join(KURE, ad))
        log("KURE+ guncellendi", ".".join(map(str, yeni)))
        yayinla({"t": "kure", "s": ".".join(map(str, yeni))})
    except Exception as e:
        log("KURE+ guncelleme yok:", str(e)[:120])

# ------------------------------------------------------------------ acilis
def _sayi(v):
    try:
        x = float(str(v).replace(",", "."))
        return x if math.isfinite(x) and x != 0 else None
    except Exception:
        return None

def yerler_oku():
    """Butun cekim yerleri: CEKIM_YERLERI_ARSIV.csv + cekim_listesi.csv (izler dahil) + PROTON PRO kayitlari (enlem/boylam sutunu)."""
    import csv
    l, gor = [], set()
    def ekle(ad, la, lo, zaman="", anomali=False):
        la, lo = _sayi(la), _sayi(lo)
        if la is None or lo is None or abs(la) > 90 or abs(lo) > 180:
            return
        a = (ad, round(la, 6), round(lo, 6), anomali)
        if a in gor:
            return
        gor.add(a); l.append({"ad": ad, "lat": la, "lon": lo, "zaman": zaman, "anomali": anomali})
    for yol in (os.path.join(KLASOR, "CEKIM_YERLERI_ARSIV.csv"), os.path.join(KAYIT, "cekim_listesi.csv")):
        try:
            with open(yol, encoding="utf-8-sig", newline="") as f:
                for r in csv.DictReader(f, delimiter=";"):
                    ekle(r.get("cekim", ""), r.get("enlem"), r.get("boylam"), r.get("zaman", ""))
                    if r.get("anomali_enlem"):
                        ekle(r.get("cekim", ""), r.get("anomali_enlem"), r.get("anomali_boylam"), r.get("zaman", ""), True)
        except Exception:
            pass
    # 1.2: izgara ve yeni kayitlar konum.json yazar
    for d in dis_oku() + glob.glob(os.path.join(KAYIT, "*")):
        try:
            with open(os.path.join(d, "konum.json"), encoding="utf-8") as f:
                kj = json.load(f)
            ekle(os.path.basename(d.rstrip("\\/")), kj.get("lat"), kj.get("lon"),
                 datetime.datetime.fromtimestamp(os.path.getmtime(d)).strftime("%Y-%m-%d %H:%M"))
        except Exception:
            pass
    adlar = {o["ad"] for o in l}
    for d in dis_oku() + glob.glob(os.path.join(KAYIT, "*")):
        ad = os.path.basename(d.rstrip("\\/"))
        v = os.path.join(d, "veri_tum_olcumler.csv")
        if ad in adlar or not os.path.isfile(v):
            continue
        try:
            with open(v, encoding="utf-8-sig") as f:
                bas = f.readline().strip().split(";")
                if "enlem" not in bas:
                    continue
                ie, ib = bas.index("enlem"), bas.index("boylam")
                for n, s in enumerate(f):
                    a = s.strip().split(";")
                    if len(a) > max(ie, ib) and _sayi(a[ie]) is not None:
                        ekle(ad, a[ie], a[ib], datetime.datetime.fromtimestamp(os.path.getmtime(d)).strftime("%Y-%m-%d %H:%M"))
                        break
                    if n > 3000:
                        break
        except Exception:
            pass
    return l

def kp_al():
    """NOAA'dan son Kp. (kp ya da None, hata yazisi)"""
    import urllib.request
    hata = ""
    for adr in ("https://services.swpc.noaa.gov/json/planetary_k_index_1m.json",
                "https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json"):
        try:
            req = urllib.request.Request(adr, headers={"User-Agent": "ProtonBirlesik"})
            with urllib.request.urlopen(req, timeout=8) as f:
                v = json.loads(f.read().decode("utf-8", "ignore"))
            for row in reversed(v):
                x = None
                if isinstance(row, dict):
                    x = row.get("kp_index", row.get("estimated_kp", row.get("Kp", row.get("kp"))))
                elif isinstance(row, (list, tuple)) and len(row) > 1:
                    x = row[1]
                try:
                    return float(x), ""
                except (TypeError, ValueError):
                    continue
        except Exception as e:
            hata = str(e)[:80]
    return None, hata or "veri yok"

def tarayici_ac(url):
    adaylar = [os.path.join(os.environ.get(v, ""), r"Microsoft\Edge\Application\msedge.exe") for v in ("PROGRAMFILES(X86)", "PROGRAMFILES", "LOCALAPPDATA")]
    adaylar += [os.path.join(os.environ.get(v, ""), r"Google\Chrome\Application\chrome.exe") for v in ("PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA")]
    for a in adaylar:
        if a and os.path.isfile(a):
            try:
                subprocess.Popen([a, f"--app={url}", "--start-maximized"]); return
            except Exception:
                pass
    import webbrowser
    webbrowser.open(url)

def bt_adres(port):
    """COM portunun ardindaki Bluetooth cihazinin adresi (12 hane) ya da None."""
    import re
    try:
        import serial.tools.list_ports as lp
        for p in lp.comports():
            if p.device.upper() == str(port).upper():
                m = re.search(r"&([0-9A-F]{12})_", (p.hwid or "").upper())
                if m and m.group(1) != "0" * 12:
                    return m.group(1)
    except Exception:
        pass
    return None

def bt_kopar(adres):
    """Windows, port kapandiktan sonra da Proton'a bagli kalabiliyor; Proton tek bilgisayara baglandigi icin oteki
    bilgisayar baglanamiyor. Yalniz bu cihazin Bluetooth bagini keser (eslesme silinmez). Donus: sonuc yazisi."""
    if os.name != "nt" or not adres:
        return "adres yok"
    import ctypes
    from ctypes import wintypes as w
    class PRM(ctypes.Structure):
        _fields_ = [("dwSize", w.DWORD)]
    bt = ctypes.WinDLL("bthprops.cpl", use_last_error=True); k = ctypes.WinDLL("kernel32", use_last_error=True)
    bt.BluetoothFindFirstRadio.restype = w.HANDLE; bt.BluetoothFindFirstRadio.argtypes = [ctypes.POINTER(PRM), ctypes.POINTER(w.HANDLE)]
    bt.BluetoothFindRadioClose.argtypes = [w.HANDLE]; k.CloseHandle.argtypes = [w.HANDLE]
    k.DeviceIoControl.argtypes = [w.HANDLE, w.DWORD, ctypes.c_void_p, w.DWORD, ctypes.c_void_p, w.DWORD, ctypes.POINTER(w.DWORD), ctypes.c_void_p]
    radyo = w.HANDLE(); ara = bt.BluetoothFindFirstRadio(ctypes.byref(PRM(ctypes.sizeof(PRM))), ctypes.byref(radyo))
    if not ara:
        return "Bluetooth kapali"
    try:
        a = ctypes.c_ulonglong(int(adres, 16)); n = w.DWORD()
        ok = k.DeviceIoControl(radyo, 0x41000C, ctypes.byref(a), 8, None, 0, ctypes.byref(n), None)   # IOCTL_BTH_DISCONNECT_DEVICE
        return "koparildi" if ok else "zaten bagli degil / kod %d" % ctypes.get_last_error()
    finally:
        k.CloseHandle(radyo); bt.BluetoothFindRadioClose(ara)

def proton_kapat_bekle(bekle=3.0):
    """B3.10: portun gercekten kapanmasini bekler, sonra Bluetooth bagini keser."""
    t = getattr(D, "son_proton", None)
    try:
        if t:
            t.dur = True; t.join(bekle)
            if t.is_alive():
                log("port", t.port, "daha kapanmadi")
            if t.adres:
                log("BLUETOOTH", t.port, bt_kopar(t.adres))
            D.son_proton = None
    except Exception as e:
        log("bluetooth koparilamadi", e)

def temiz_cik():
    threading.Timer(6.0, lambda: os._exit(0)).start()      # ne olursa olsun arkada kalmaz
    proton_kapat_bekle()
    log("program tamamen kapandi")
    os._exit(0)

def portlari_birak(neden=""):
    """1.3: Proton ve GPS portunu HEMEN birakir (orijinal Kure / Proton Cekim aninda baglanabilsin)."""
    if D.proton:
        try:
            D.proton.dur = True
        except Exception:
            pass
        D.proton = None
    D.bagli = False
    if getattr(D, "gps", None):
        try:
            D.gps.dur = True
        except Exception:
            pass
        D.gps = None
    D.kapandi_t = time.time()
    if neden:
        log("portlar birakildi:", neden)

def hemen_kapan():
    # pencere kapandi sinyalinden sonra YENI bir pencere baglanmadiysa hemen kapan (eski baglanti kopmayi bekletmez)
    if not D.dinleyici or D.son_baglanti_t < D.kapandi_t:
        log("pencere kapandi, kopru tamamen kapaniyor")
        temiz_cik()

def bekci():
    """Pencere kapaninca (X ile de) Proton portunu 2 sn icinde birakir, 5 sn icinde kopruyu kapatir,
    boylece orijinal Kure programi COM portuna hemen baglanabilir. Her zaman calisir."""
    bos = None
    tekrar = False
    while True:
        time.sleep(0.5)
        if D.dinleyici:
            bos = None
            continue
        if not D.sayfa_geldi:
            # 1.2: pencere henuz hic gelmedi (Edge yavas acildi): hemen kapanma
            gec = time.time() - D.basla_t
            if gec > 15 and not tekrar and not ARGS.acma:
                tekrar = True
                log("15 sn'de pencere gelmedi, tekrar aciliyor")
                try:
                    tarayici_ac(f"http://127.0.0.1:{ARGS.port}/")
                except Exception as e:
                    log("tekrar acilamadi", e)
            if gec > 90:
                log("90 sn'de pencere hic baglanmadi, kopru kapaniyor")
                os._exit(0)
            continue
        if bos is None:
            bos = time.time()
        if time.time() - bos > 0.5 and D.proton:
            log("sayfa yok: Proton portu birakiliyor")
            try:
                D.proton.dur = True
            except Exception:
                pass
            D.proton = None; D.bagli = False
        if time.time() - bos > 0.5 and getattr(D, "gps", None):
            try:
                D.gps.dur = True
            except Exception:
                pass
        if time.time() - bos > 1.2:
            log("sayfa kapandi, kopru kapaniyor")
            temiz_cik()

def eskileri_kapat():
    """Arkada kalmis baska PROTON PRO kopru(ler)ini (eski surumler, baska port) kapatir."""
    if os.name != "nt":
        return
    ps = ("Get-CimInstance Win32_Process | Where-Object { $_.Name -like 'python*' -and $_.CommandLine -match 'PROTON_PRO\\.pyw|PROTON_CEKIM\\.py' -and $_.ProcessId -ne %d } "
          "| ForEach-Object { try { Stop-Process -Id $_.ProcessId -Force } catch {} }") % os.getpid()
    try:
        kod = base64.b64encode(ps.encode("utf-16-le")).decode("ascii")
        subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", kod],
                       capture_output=True, creationflags=0x08000000, timeout=30)
    except Exception as e:
        log("eskileri_kapat", e)

def kisayol_yap():
    """Masaustune ve Baslat menusune simgeli PROTON PRO kisayolu (her acilista yenilenir, internet gerekmez)."""
    if os.name != "nt":
        return
    rapor = os.path.join(KLASOR, "PROTON_BIRLESIK_KISAYOL.txt")
    try:
        pyw = sys.executable
        if pyw.lower().endswith("python.exe"):
            aday = pyw[:-10] + "pythonw.exe"
            if os.path.isfile(aday):
                pyw = aday
        betik = os.path.join(KLASOR, "PROTON_BIRLESIK.pyw")
        def q(x):
            return x.replace("'", "''")
        ps = ("$ErrorActionPreference='Stop';$w=New-Object -ComObject WScript.Shell;$sonuc=@();"
              "foreach($d in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){"
              "$l=Join-Path $d 'PROTON BIRLESIK.lnk';$s=$w.CreateShortcut($l);"
              f"$s.TargetPath='{q(pyw)}';$s.Arguments=[char]34+'{q(betik)}'+[char]34;$s.WorkingDirectory='{q(KLASOR)}';"
              f"$s.IconLocation='{q(os.path.join(KLASOR, 'proton_birlesik.ico'))},0';$s.Description='PROTON BIRLESIK - PROTON PRO + Proton Cekim bir arada';$s.Save();$sonuc+=$l;"
              "$l=Join-Path $d 'TEPEGOZ BIRLESIK.lnk';$s=$w.CreateShortcut($l);"
              f"$s.TargetPath='{q(pyw)}';$s.Arguments=[char]34+'{q(betik)}'+[char]34+' --tepegoz';$s.WorkingDirectory='{q(KLASOR)}';"
              f"$s.IconLocation='{q(os.path.join(KLASOR, 'tepegoz.ico'))},0';$s.Description='TEPEGOZ BIRLESIK - manyetik ve termal tarama';$s.Save();$sonuc+=$l;"
              "$l=Join-Path $d 'PROTON PORTU BOSALT.lnk';$s=$w.CreateShortcut($l);"
              f"$s.TargetPath='{q(pyw)}';$s.Arguments=[char]34+'{q(os.path.join(KLASOR, 'PROTON_KAPAT.pyw'))}'+[char]34;$s.WorkingDirectory='{q(KLASOR)}';"
              f"$s.IconLocation='{q(IKON)},0';$s.Description='Arkada kalan Proton programlarini kapatir, COM portunu bosaltir';$s.Save();$sonuc+=$l}};"
              "$sonuc -join [Environment]::NewLine")
        kod = base64.b64encode(ps.encode("utf-16-le")).decode("ascii")
        r = subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", kod],
                           capture_output=True, creationflags=0x08000000, timeout=90)
        cik = (r.stdout or b"").decode("utf-8", "ignore") + (r.stderr or b"").decode("utf-8", "ignore")
        with open(rapor, "w", encoding="utf-8") as f:
            f.write(f"{datetime.datetime.now():%Y-%m-%d %H:%M:%S}  kod={r.returncode}\npythonw: {pyw}\n{cik}\n")
        log("kisayol", r.returncode, cik[:300])
    except Exception as e:
        try:
            with open(rapor, "w", encoding="utf-8") as f:
                f.write(f"{datetime.datetime.now():%Y-%m-%d %H:%M:%S}  HATA: {e!r}\n")
        except Exception:
            pass
        log("kisayol yazilamadi", e)

def main():
    url = f"http://127.0.0.1:{ARGS.port}/"
    srv = None
    # 1.5: Windows'ta SO_REUSEADDR yuzunden iki kopru ayni portu tutabiliyordu: once calisan kopru var mi bak
    try:
        import urllib.request
        with urllib.request.urlopen(url + "api/durum", timeout=1.5) as r:
            eski = json.loads(r.read().decode("utf-8")).get("surum")
        if eski == SURUM:
            log("ayni surum kopru zaten calisiyor, sadece pencere aciliyor")
            if not ARGS.acma:
                tarayici_ac(url)
            return
        log("arkada eski kopru var", eski, "-> kapatiliyor")
        try:
            urllib.request.urlopen(url + "api/kapat", timeout=2).read()
        except Exception:
            pass
        for _ in range(30):
            time.sleep(0.2)
            try:
                urllib.request.urlopen(url + "api/durum", timeout=0.5).read()
            except Exception:
                break
    except Exception:
        pass
    for deneme in range(2):
        try:
            srv = ThreadingHTTPServer(("127.0.0.1", ARGS.port), H)
            break
        except OSError:
            if deneme:
                break
            # arkada ESKI surum kopru kaliyorsa kapat, yenisini baslat
            try:
                import urllib.request
                with urllib.request.urlopen(url + "api/durum", timeout=3) as r:
                    eski = json.loads(r.read().decode("utf-8")).get("surum")
            except Exception:
                eski = None
            if eski == SURUM:
                break
            log("arkada eski kopru var", eski, "-> kapatiliyor")
            try:
                urllib.request.urlopen(url + "api/kapat", timeout=3).read()
            except Exception:
                pass
            time.sleep(2.5)
    if srv is None:
        log("kopru zaten calisiyor, sadece pencere aciliyor")
        if not ARGS.acma:
            tarayici_ac(url)
            kisayol_yap()
        return
    srv.daemon_threads = True
    log(f"PROTON BIRLESIK kopru {SURUM} basladi {url}  (python {sys.version.split()[0]}, pyserial {'var' if serial else 'YOK'})")
    if serial is not None:
        threading.Thread(target=port_listesi_logla, daemon=True).start()
    threading.Thread(target=bekci, daemon=True).start()
    if not ARGS.acma:
        threading.Timer(0.3, tarayici_ac, args=(url,)).start()
        threading.Timer(4.0, kisayol_yap).start()
    # 1.7: GPS kendi portunda (ornek COM9) HEMEN baslar; Proton'a / GPR'a dokunmaz
    if serial is not None and not D.gps:
        D.gps = Gps(kalib_oku().get("gps", "COM9")); D.gps.start()
    # eski PROTON PRO / Proton Cekim (COM3'u tutuyorsa) arkada kapatilir; pencere beklemez
    threading.Thread(target=eskileri_kapat, daemon=True).start()
    threading.Timer(6.0, kure_guncelle).start()
    threading.Timer(9.0, program_guncelle).start()
    srv.serve_forever()

if __name__ == "__main__":
    try:
        main()
    except Exception:
        import traceback
        try:
            with open(GUNLUK, "a", encoding="utf-8") as f:
                f.write(datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S") + "  ACILISTA HATA:\n" + traceback.format_exc() + "\n")
        except Exception:
            pass
        raise
