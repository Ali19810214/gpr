# -*- coding: utf-8 -*-
"""
GPR_OTOMATIK.py  -  v1.0  (28-11-2026)
=====================================
Diger programlardan AYRI, bagimsiz GPR analiz programi.

Ne yapar?
  * Klasordeki butun .sgy / .segy dosyalarini kendisi bulur (hat sayisi = dosya sayisi).
  * Cihazin dosyaya yazdigi ayarlari kendisi okur:
      ornekleme araligi (dt), ornek sayisi, trace sayisi, zaman penceresi,
      (varsa) dosyadaki koordinat/mesafe bilgisi.
  * Klasor adindan ayarlari okur:  "... ZIGZAG 8 HAT 5 M"  ->  zigzag, 8 hat, 5 metre
  * Zigzag mi paralel mi hatirlamiyorsan: komsu hatlari karsilastirip kendisi tahmin eder.
  * Filtreleri kendisi ayarlar: DC/dewow, sifir zamani, bant geciren (anten frekansi
    spektrumdan bulunur), otomatik kazanc (sinyal sonumune gore), arka plan kaldirma.
  * Hizi kendisi bulur: hiperbollere egri uydurur + Stolt goc odaklama testi.
  * Sinyalin bittigi (gorulebilen en derin) derinligi hesaplar.
  * BUTUN anomalileri tek tek listeler (guclu / orta / zayif), derinligi metre olarak.
  * Hatlar arasi ayni hedefi birlestirir (H1, H2 ...), derinlik dilimleri cizer.
  * Sonuclari "OTOMATIK_SONUC" klasorune koyar ve raporu tarayicida acar.
  * Voxler icin x,y,z,deger CSV verir.

Sadece SORAR (istersen): hat uzunlugu, hat araligi, desen, zemin.
Enter'a basarsan hepsi otomatik.

Kullanim:
  - Bu dosyayi .sgy dosyalarinin oldugu klasore koy ve VS Code'da Run'a bas
    (ya da baska yerde calistir, klasor secme penceresi acilir).
  - Komut satirindan:  python GPR_OTOMATIK.py "C:\\klasor"   [--oto]  (--oto: hic soru sorma)

Gerekenler: numpy, matplotlib  (scipy varsa daha hizli, yoksa da calisir)
"""

import os
import re
import sys
import json
import math
import struct
import html
import datetime
import webbrowser

import numpy as np

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap

try:
    from scipy import ndimage as _ndi
except Exception:  # scipy yoksa kendi yedek fonksiyonlarimiz calisir
    _ndi = None

VERSIYON = "1.0"
AYAR_DOSYASI = "otomatik_ayarlar.json"
SONUC_KLASORU = "OTOMATIK_SONUC"

# Zemin turune gore tipik radar hizlari (m/ns)
ZEMIN_HIZLARI = {
    "1": ("Kuru toprak", 0.12),
    "2": ("Nemli toprak", 0.09),
    "3": ("Islak / killi toprak", 0.07),
    "4": ("Kuru kum", 0.15),
    "5": ("Beton / asfalt", 0.11),
    "6": ("Tasli zemin", 0.11),
}

# Yuzey katmanlari: kod -> (ad, radar hizi m/ns, derinlige sayilir mi)
KATMAN_TIPLERI = {
    "HAVA": ("Cihaz yerden yuksekligi (hava)", 0.30, False), "HALI": ("Hali / kilim", 0.21, True),
    "TAHTA": ("Tahta / parke", 0.17, True), "BOSLUK": ("Bosluk (hava, doseme alti)", 0.30, True),
    "BETON": ("Beton", 0.11, True), "ASFALT": ("Asfalt", 0.12, True), "TUGLA": ("Tugla", 0.13, True),
    "FAYANS": ("Fayans / seramik / mermer", 0.13, True), "SAP": ("Sap / harc", 0.10, True),
    "TAS": ("Tas / kaya", 0.115, True), "CAKIL": ("Cakil / micir", 0.14, True), "KUM": ("Kuru kum", 0.15, True),
    "TOPRAK": ("Dolgu toprak (ayri katman)", 0.10, True), "SU": ("Su / cok islak kil", 0.035, True),
}


def tr_sade(s):
    return (str(s or "").replace("İ", "I").replace("ı", "i").upper().replace("Ş", "S").replace("Ğ", "G")
            .replace("Ç", "C").replace("Ö", "O").replace("Ü", "U"))


def katman_coz(metin):
    """'HAVA5 HALI1 TAHTA3 BOSLUK10 BETON15' (cm, ustten asagi) -> [(kod, ad, v, h_m, sayilir)]"""
    out = []
    for kod_, sayi in re.findall(r"([A-Z]+)\s*[:=]?\s*(\d+(?:[.,]\d+)?)", tr_sade(metin)):
        kod = next((k for k in KATMAN_TIPLERI if kod_.startswith(k) or k.startswith(kod_)), None)
        h = float(sayi.replace(",", ".")) / 100
        if kod and h > 0:
            ad, v, say = KATMAN_TIPLERI[kod]
            out.append((kod, ad, v, h, say))
    return out


class DerinlikModeli:
    """Iki yonlu zaman (ns, sifir = direkt dalga) <-> yuzeyden derinlik (m), katmanli."""

    def __init__(self, katmanlar, v_toprak):
        tb, db = [0.0], [0.0]
        t = d = 0.0
        for _, _, v, h, say in katmanlar:
            t += 2 * h / v
            if say:
                d += h
            tb.append(t)
            db.append(d)
        self.tb, self.db, self.tS, self.dS, self.v = np.array(tb), np.array(db), t, d, v_toprak
        self.katmanlar = katmanlar
        self.sinirlar = []
        dd = 0.0
        for _, ad, _, h, say in katmanlar:
            if say:
                dd += h
                self.sinirlar.append((dd, ad))

    def t2d(self, t):
        t = np.asarray(t, float)
        icte = np.interp(np.minimum(t, self.tS), self.tb, self.db)
        return np.where(t > self.tS, self.dS + (t - self.tS) * self.v / 2, icte)

    def d2t(self, d):
        d = np.asarray(d, float)
        db = self.db + np.arange(len(self.db)) * 1e-9  # hava katmani icin kesin artan
        icte = np.interp(np.minimum(d, self.dS), db, self.tb)
        return np.where(d > self.dS, self.tS + (d - self.dS) * 2 / self.v, icte)


MODEL = DerinlikModeli([], 0.1)


def derinlige_cevir(img, dt, ny=None):
    """(zaman ornegi, trace) goruntuyu (derinlik, trace) yap; katmanli modelde dogrusal degil."""
    nt = img.shape[0]
    ny = ny or nt
    dmax = float(MODEL.t2d(nt * dt))
    q = np.clip(MODEL.d2t(np.linspace(0, dmax, ny)) / dt, 0, nt - 1.001)
    i = np.floor(q).astype(int)
    f = (q - i)[:, None]
    return img[i] * (1 - f) + img[i + 1] * f, dmax


GPR_CMAP = LinearSegmentedColormap.from_list(
    "gpr_sicak",
    ["#000010", "#101060", "#1f5fbf", "#21b5c9", "#7be05a", "#f4e23b", "#ff8c1a", "#e8231c", "#ffffff"],
)


# ---------------------------------------------------------------------------
#  Kucuk yardimcilar
# ---------------------------------------------------------------------------

def yaz(msg=""):
    print(msg, flush=True)


def dogal_sira(s):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", s)]


def kayan_ortalama(a, w, axis=0):
    """Hizli kayan ortalama (kenarlar yansitmali)."""
    w = int(max(1, w))
    if w % 2 == 0:
        w += 1  # tek pencere -> goruntu kaymaz
    if w <= 1:
        return a.copy()
    a = np.moveaxis(a, axis, 0)
    pad = w // 2
    ap = np.concatenate([a[pad:0:-1], a, a[-2:-pad - 2:-1]], axis=0) if pad > 0 else a
    c = np.cumsum(ap, axis=0, dtype=float)
    c = np.concatenate([np.zeros((1,) + c.shape[1:]), c], axis=0)
    out = (c[w:] - c[:-w]) / w
    out = out[: a.shape[0]]
    return np.moveaxis(out, 0, axis)


def yumusat2d(a, wt, wx):
    b = kayan_ortalama(a, wt, axis=0)
    b = kayan_ortalama(b, wt, axis=0)
    b = kayan_ortalama(b, wx, axis=1)
    return kayan_ortalama(b, wx, axis=1)


def zarf(D, axis=0):
    """Hilbert zarfi (sadece numpy)."""
    n0 = D.shape[axis]
    n = 2 * n0  # sifir dolgu: bastaki guclu dalga sona sarmasin
    F = np.fft.fft(D, n=n, axis=axis)
    h = np.zeros(n)
    if n % 2 == 0:
        h[0] = h[n // 2] = 1
        h[1:n // 2] = 2
    else:
        h[0] = 1
        h[1:(n + 1) // 2] = 2
    shp = [1] * D.ndim
    shp[axis] = n
    out = np.abs(np.fft.ifft(F * h.reshape(shp), axis=axis))
    return np.take(out, np.arange(n0), axis=axis)


def etiketle(mask):
    """Bagli bilesen etiketleme (8-komsu)."""
    if _ndi is not None:
        lab, n = _ndi.label(mask, structure=np.ones((3, 3)))
        return lab, n
    lab = np.zeros(mask.shape, dtype=np.int32)
    n = 0
    H, W = mask.shape
    pts = np.argwhere(mask)
    for (i0, j0) in pts:
        if lab[i0, j0]:
            continue
        n += 1
        stack = [(i0, j0)]
        lab[i0, j0] = n
        while stack:
            i, j = stack.pop()
            for di in (-1, 0, 1):
                for dj in (-1, 0, 1):
                    a, b = i + di, j + dj
                    if 0 <= a < H and 0 <= b < W and mask[a, b] and not lab[a, b]:
                        lab[a, b] = n
                        stack.append((a, b))
    return lab, n


def sor(soru, varsayilan=""):
    try:
        cevap = input(soru).strip()
    except EOFError:
        cevap = ""
    return cevap if cevap else varsayilan


def sayi_oku(s):
    try:
        return float(str(s).replace(",", "."))
    except Exception:
        return None


# ---------------------------------------------------------------------------
#  SEG-Y okuyucu (segyio gerekmez; big/little endian, IBM/IEEE/int otomatik)
# ---------------------------------------------------------------------------

_BPS = {1: 4, 2: 4, 3: 2, 5: 4, 8: 1}


def _ibm2ieee(u):
    u = u.astype(np.uint32)
    sign = ((u >> 31) & 1).astype(float)
    exp = ((u >> 24) & 0x7F).astype(float)
    frac = (u & 0x00FFFFFF).astype(float) / 16777216.0
    return (1 - 2 * sign) * frac * np.power(16.0, exp - 64)


def _metin_baslik(raw):
    t = raw[:3200]
    yuksek = sum(1 for b in t if b > 127)
    try:
        s = t.decode("cp500") if yuksek > 400 else t.decode("ascii", errors="replace")
    except Exception:
        s = t.decode("latin-1", errors="replace")
    s = "".join(ch if (ch.isprintable() or ch == " ") else " " for ch in s)
    satirlar = [s[i:i + 80].rstrip() for i in range(0, len(s), 80)]
    return "\n".join(x for x in satirlar if x.strip())


def segy_oku(yol):
    raw = open(yol, "rb").read()
    boyut = len(raw)
    if boyut < 3600 + 240:
        raise ValueError("Dosya cok kucuk, SEG-Y degil gibi")
    bh = raw[3200:3600]
    adaylar = []
    for e in (">", "<"):
        dt_b = struct.unpack(e + "H", bh[16:18])[0]
        ns_b = struct.unpack(e + "H", bh[20:22])[0]
        fmt_b = struct.unpack(e + "h", bh[24:26])[0]
        next_b = struct.unpack(e + "h", bh[304:306])[0]
        th = raw[3600:3840]
        ns_t = struct.unpack(e + "H", th[114:116])[0]
        dt_t = struct.unpack(e + "H", th[116:118])[0]
        ext = next_b if 0 < next_b < 100 else 0
        bas = 3600 + ext * 3200
        fmts = [fmt_b] + [f for f in (5, 1, 3, 2, 8) if f != fmt_b]
        for ns in {ns_b, ns_t}:
            if not (8 <= ns <= 65535):
                continue
            for f in fmts:
                if f not in _BPS:
                    continue
                tsz = 240 + ns * _BPS[f]
                if (boyut - bas) % tsz == 0 and (boyut - bas) // tsz >= 2:
                    puan = 0
                    puan += 3 if f == fmt_b else 0
                    puan += 2 if ns == ns_b else 0
                    puan += 1 if ns == ns_t else 0
                    adaylar.append((puan, e, ns, f, bas, tsz, dt_b, dt_t))
    if not adaylar:
        raise ValueError("SEG-Y yapisi cozulemedi (boyut/format uyusmuyor)")
    adaylar.sort(key=lambda a: -a[0])
    # ayni puanlilar arasinda veriyi en makul gorunen (NaN/inf olmayan) secilir
    en_iyi = None
    for ad in adaylar[:6]:
        _, e, ns, f, bas, tsz, dt_b, dt_t = ad
        ntr = (boyut - bas) // tsz
        arr = np.frombuffer(raw, dtype=np.uint8, offset=bas, count=ntr * tsz).reshape(ntr, tsz)
        smp = arr[:, 240:].copy()
        if f == 1:
            veri = _ibm2ieee(smp.view(e + "u4").reshape(ntr, ns))
        elif f == 2:
            veri = smp.view(e + "i4").reshape(ntr, ns).astype(float)
        elif f == 3:
            veri = smp.view(e + "i2").reshape(ntr, ns).astype(float)
        elif f == 5:
            veri = smp.view(e + "f4").reshape(ntr, ns).astype(float)
        else:
            veri = smp.view("i1").reshape(ntr, ns).astype(float)
        if not np.all(np.isfinite(veri)) or np.nanmax(np.abs(veri)) > 1e15 or np.nanmax(np.abs(veri)) == 0:
            continue
        en_iyi = (ad, arr, veri)
        break
    if en_iyi is None:
        raise ValueError("Ornekler okunamadi")
    (_, e, ns, f, bas, tsz, dt_b, dt_t), arr, veri = en_iyi
    hdr = arr[:, :240].copy()

    def alan(off, tip):
        n = struct.calcsize(tip)
        return hdr[:, off:off + n].copy().view(e + tip).ravel()

    bilgi = {
        "dosya": os.path.basename(yol),
        "endian": "big" if e == ">" else "little",
        "format": {1: "IBM float", 2: "int32", 3: "int16", 5: "IEEE float", 8: "int8"}[f],
        "ns": ns,
        "ntr": veri.shape[0],
        "dt_ham_binary": dt_b,
        "dt_ham_trace": dt_t,
        "metin": _metin_baslik(raw),
        "scalco": alan(70, "h"),
        "sx": alan(72, "i").astype(float),
        "sy": alan(76, "i").astype(float),
        "cdpx": alan(180, "i").astype(float),
        "cdpy": alan(184, "i").astype(float),
    }
    return veri.T.copy(), bilgi  # (ornek, trace)


def dt_yorumla(bilgi):
    """Ham dt degerini ns'ye cevirir. GPR'de genelde pikosaniye yazilir."""
    ns = bilgi["ns"]
    for ham in (bilgi["dt_ham_binary"], bilgi["dt_ham_trace"]):
        if not ham:
            continue
        for carpan, birim in ((1e-3, "ps"), (1.0, "ns"), (1e-6, "fs")):
            dt = ham * carpan
            pencere = dt * ns
            if 5 <= pencere <= 2000 and 0.005 <= dt <= 5:
                return dt, "dosya basligindan (%d %s)" % (ham, birim)
    # metin basliginda "xxx ns" ara
    m = re.search(r"(?:WINDOW|RANGE|TIME|PENCERE)[^0-9]{0,20}(\d+(?:\.\d+)?)\s*NS", bilgi["metin"].upper())
    if m:
        pencere = float(m.group(1))
        if 5 <= pencere <= 2000:
            return pencere / ns, "metin basligindan (pencere %.0f ns)" % pencere
    return None, "bulunamadi"


def mesafe_yorumla(bilgi):
    """Trace basliklarindaki koordinatlardan hat uzunlugu (m) cikarmaya calisir."""
    sc = bilgi["scalco"]
    for xk, yk in (("sx", "sy"), ("cdpx", "cdpy")):
        x = bilgi[xk].copy()
        y = bilgi[yk].copy()
        if np.allclose(x, x[0]) and np.allclose(y, y[0]):
            continue
        s = np.where(sc < 0, -1.0 / np.where(sc == 0, 1, sc), np.where(sc == 0, 1.0, sc))
        x = x * s
        y = y * s
        if np.nanmax(np.abs(x)) <= 180 and np.nanmax(np.abs(y)) <= 90 and np.ptp(x) < 0.05:
            # derece (GPS) -> metre
            lat = np.radians(y)
            dx = np.radians(np.diff(x)) * 6371000 * np.cos(lat[1:])
            dy = np.radians(np.diff(y)) * 6371000
        else:
            dx = np.diff(x)
            dy = np.diff(y)
        adim = np.hypot(dx, dy)
        toplam = float(np.sum(adim))
        for bolen, birim in ((1.0, "m"), (100.0, "cm"), (1000.0, "mm")):
            L = toplam / bolen
            ort_adim = L / max(1, len(adim))
            if 0.5 <= L <= 300 and 0.002 <= ort_adim <= 0.5:
                return L, "dosyadaki koordinatlardan (%s)" % birim
    m = re.search(r"(?:LENGTH|DISTANCE|UZUNLUK|MESAFE)[^0-9]{0,20}(\d+(?:\.\d+)?)\s*M\b", bilgi["metin"].upper())
    if m:
        return float(m.group(1)), "metin basligindan"
    return None, "dosyada yok (tekerlek/odometre yok)"


# ---------------------------------------------------------------------------
#  Klasor adi ve kayitli ayarlar
# ---------------------------------------------------------------------------

def klasor_adindan(ad):
    u = ad.upper().replace(",", ".")
    s = {}
    if "ZIGZAG" in u or "ZİGZAG" in u or "ZIK" in u:
        s["desen"] = "zigzag"
    elif "PARALEL" in u or "PARALLEL" in u:
        s["desen"] = "paralel"
    m = re.search(r"(\d+)\s*HAT", u)
    if m:
        s["hat_sayisi"] = int(m.group(1))
    m = re.search(r"HAT\s*(\d+(?:\.\d+)?)\s*M(?:T|ETRE)?\b", u) or re.search(r"(\d+(?:\.\d+)?)\s*M(?:T|ETRE)?\b", u)
    if m:
        s["uzunluk"] = float(m.group(1))
    m = re.search(r"(\d+(?:\.\d+)?)\s*CM\b", u)
    if m:
        s["aralik"] = float(m.group(1)) / 100.0
    if "KURU" in u:
        s["zemin"] = "1"
    elif "NEMLI" in u or "NEMLİ" in u:
        s["zemin"] = "2"
    elif "BETON" in u or "ASFALT" in u:
        s["zemin"] = "5"
    return s


def ayar_oku(klasor):
    for yol in (os.path.join(klasor, AYAR_DOSYASI),
                os.path.join(os.path.dirname(os.path.abspath(__file__)), AYAR_DOSYASI)):
        try:
            with open(yol, "r", encoding="utf-8") as f:
                return json.load(f), yol
        except Exception:
            pass
    return {}, None


def ayar_yaz(klasor, ayar):
    for yol in (os.path.join(klasor, AYAR_DOSYASI),
                os.path.join(os.path.dirname(os.path.abspath(__file__)), AYAR_DOSYASI)):
        try:
            with open(yol, "w", encoding="utf-8") as f:
                json.dump(ayar, f, ensure_ascii=False, indent=2)
        except Exception:
            pass


# ---------------------------------------------------------------------------
#  Isleme (filtreler hep otomatik)
# ---------------------------------------------------------------------------

def bant_geciren(D, dt, f1, f2):
    nt = D.shape[0]
    F = np.fft.rfft(D, n=2 * nt, axis=0)
    f = np.fft.rfftfreq(2 * nt, dt)
    w = np.ones_like(f)
    t1 = max(f1 * 0.5, 1e-6)
    w[f < t1] = 0
    sec = (f >= t1) & (f < f1)
    w[sec] = 0.5 - 0.5 * np.cos(np.pi * (f[sec] - t1) / (f1 - t1))
    t2 = f2 * 1.5
    sec = (f > f2) & (f <= t2)
    w[sec] = 0.5 + 0.5 * np.cos(np.pi * (f[sec] - f2) / (t2 - f2))
    w[f > t2] = 0
    return np.fft.irfft(F * w[:, None], n=2 * nt, axis=0)[:nt]


def hat_isle(ham, dt):
    """Bir hatti otomatik filtrelerden gecirir."""
    D = ham.astype(float).copy()
    nt, ntr = D.shape
    D -= D.mean(axis=0, keepdims=True)

    # baskin frekans (anten merkez frekansi)
    spek = np.abs(np.fft.rfft(D, axis=0)).mean(axis=1)
    f = np.fft.rfftfreq(nt, dt)
    gecerli = (f > 0.03) & (f < 0.5 / dt * 0.9)
    fpk = float(f[gecerli][np.argmax(spek[gecerli])]) if np.any(gecerli) else 0.3
    periyot = 1.0 / max(fpk, 1e-3)

    # dewow
    w = max(3, int(round(2.0 * periyot / dt)))
    D -= kayan_ortalama(D, w, axis=0)

    # sifir zamani = direkt dalganin (yuzey) zarf tepesi
    ma = zarf(D).mean(axis=1)
    ust = max(5, nt // 3)
    i0 = int(np.argmax(ma[:ust]))
    D = D[i0:]
    nt = D.shape[0]
    i_pk = 0

    # bant geciren
    D = bant_geciren(D, dt, 0.35 * fpk, 2.2 * fpk)

    # otomatik kazanc: sinyal sonum egrisini (ust %10 trace zarfi) tersle
    E = zarf(D)
    sonum = kayan_ortalama(np.percentile(E, 90, axis=1), max(3, int(4 * periyot / dt)), axis=0)
    bas = min(nt - 1, int(2 * periyot / dt))
    son = max(bas + 5, nt - max(3, nt // 30))  # kenar etkisini at
    gurultu = float(min(np.median(sonum[max(bas, son - nt // 10):son]),
                        np.percentile(sonum[bas:son], 10))) + 1e-12
    # sinyalin bittigi yer: en guclu trace'lerde gurultunun 2 katinin uzerindeki SON nokta
    tepe_egri = kayan_ortalama(np.percentile(E, 99, axis=1), max(3, int(4 * periyot / dt)), axis=0)
    tepe_gur = float(min(np.median(tepe_egri[max(bas, son - nt // 10):son]),
                         np.percentile(tepe_egri[bas:son], 10))) + 1e-12
    ust_ = np.where(tepe_egri[bas:son] > 2.0 * tepe_gur)[0]
    pen = int(bas + ust_[-1]) if len(ust_) else nt - 1
    pen = max(pen, min(nt - 1, bas + 5))
    return {
        "D": D, "sonum": sonum, "bas": bas, "fpk": fpk, "periyot": periyot, "i0": i0,
        "i_pk": i_pk, "pen_idx": pen, "nt": nt, "ntr": ntr,
        "t_min_idx": min(nt - 1, i_pk + int(1.5 * periyot / dt)),
    }


def ortak_kazanc(hatlar):
    """Butun hatlara AYNI kazanc egrisi -> hatlarin genlikleri birbiriyle karsilastirilabilir."""
    nmax = max(h["isl"]["nt"] for h in hatlar)
    egriler = []
    for h in hatlar:
        c = h["isl"]["sonum"]
        egriler.append(np.concatenate([c, np.full(nmax - len(c), c[-1])]))
    sonum = np.median(np.array(egriler), axis=0)
    bas = int(np.median([h["isl"]["bas"] for h in hatlar]))
    son = max(bas + 5, nmax - max(3, nmax // 30))
    gurultu = float(min(np.median(sonum[max(bas, son - nmax // 10):son]),
                        np.percentile(sonum[bas:son], 10))) + 1e-12
    pen = int(np.median([h["isl"]["pen_idx"] for h in hatlar]))
    mono = sonum.copy()
    mono[bas:] = np.minimum.accumulate(sonum[bas:])
    g = 1.0 / np.maximum(mono, gurultu)
    g[:bas] = g[bas]
    g[pen:] = g[pen]
    g /= np.median(g[: max(pen, 2)])
    for h in hatlar:
        isl = h["isl"]
        Dg = isl["D"] * g[: isl["nt"], None]
        Dg[:1] *= 0.3
        isl["Dg"] = Dg
        isl["Dbg"] = Dg - np.median(Dg, axis=1, keepdims=True)  # arka plan kaldirma
        # duz katman bulma: yigin (ortalama trace) zarfi / trace zarflari ortalamasi = sureklilik
        isl["yigin"] = zarf(Dg.mean(axis=1)[:, None])[:, 0]
        adim = max(1, Dg.shape[1] // 48)
        isl["uyum"] = isl["yigin"] / (zarf(Dg[:, ::adim]).mean(axis=1) + 1e-12)


def zarflari_hazirla(hatlar):
    """Zarf + ortak (butun hatlar) gurultu istatistigi -> Z haritasi."""
    parcalar = []
    for h in hatlar:
        isl = h["isl"]
        E = zarf(isl["Dbg"])
        wt = max(2, int(0.5 * isl["periyot"] / h["dt"]))
        wx = max(2, int(round(0.06 / max(h["dx"], 1e-4))))
        h["zarf"] = yumusat2d(E, wt, wx)
        t0 = isl["t_min_idx"]
        parcalar.append(h["zarf"][t0:max(t0 + 5, isl["nt"] - 2)].ravel())
    hep = np.concatenate(parcalar)
    med = float(np.median(hep))
    mad = float(np.median(np.abs(hep - med))) * 1.4826 + 1e-12
    for h in hatlar:
        isl = h["isl"]
        t0 = isl["t_min_idx"]
        t1 = max(t0 + 5, isl["nt"] - 2)
        Z = (h["zarf"] - med) / mad
        Z[:t0] = 0
        Z[t1:] = 0
        h["Z"] = Z
    hepZ = np.concatenate([h["Z"][h["isl"]["t_min_idx"]:].ravel() for h in hatlar])
    return max(4.0, float(np.percentile(hepZ, 96)))


# ---------------------------------------------------------------------------
#  Hiz bulma
# ---------------------------------------------------------------------------

def stolt(D, dt, dx, v):
    nt, nx = D.shape
    ntp = int(2 ** math.ceil(math.log2(2 * nt)))
    nxp = int(2 ** math.ceil(math.log2(2 * nx)))
    P = np.fft.fftshift(np.fft.fft2(D, s=(ntp, nxp)))
    w = np.fft.fftshift(np.fft.fftfreq(ntp, dt)) * 2 * np.pi
    kx = np.fft.fftshift(np.fft.fftfreq(nxp, dx)) * 2 * np.pi
    ve = v / 2.0
    kz = w / ve
    out = np.zeros_like(P)
    for j, k in enumerate(kx):
        wq = np.sign(kz) * ve * np.sqrt(kz ** 2 + k ** 2)
        col = P[:, j]
        re_ = np.interp(wq, w, col.real, left=0, right=0)
        im_ = np.interp(wq, w, col.imag, left=0, right=0)
        olc = np.abs(w) / np.maximum(np.abs(wq), 1e-9)
        out[:, j] = (re_ + 1j * im_) * olc
    M = np.real(np.fft.ifft2(np.fft.ifftshift(out)))
    return M[:nt, :nx]


def odak_olcusu(M, t0, t1):
    E = zarf(M)[t0:t1]
    e2 = E ** 2
    return float(np.sum(e2 ** 2) / (np.sum(e2) ** 2 + 1e-30) * e2.size)


def stolt_hiz(hatlar):
    """Stolt goc odaklama: en keskin goruntuyu veren hiz."""
    hizlar = np.arange(0.05, 0.1751, 0.005)
    # en enerjik 4 hat
    sirali = sorted(hatlar, key=lambda h: -float(np.sum(h["isl"]["Dbg"] ** 2)))[:4]
    toplam = np.zeros(len(hizlar))
    for h in sirali:
        D = h["isl"]["Dbg"]
        t0 = h["isl"]["t_min_idx"]
        t1 = max(t0 + 10, h["isl"]["pen_idx"])
        # hiz hesabi icin kucult (hiz icin yeterli)
        adim = max(1, D.shape[1] // 300)
        Dk = D[:, ::adim]
        dx = h["dx"] * adim
        for i, v in enumerate(hizlar):
            toplam[i] += odak_olcusu(stolt(Dk, h["dt"], dx, v), t0, t1)
    toplam /= max(1, len(sirali))
    i = int(np.argmax(toplam))
    netlik = (toplam.max() - np.median(toplam)) / (toplam.max() + 1e-12)
    kenarda = i in (0, len(hizlar) - 1)
    return float(hizlar[i]), float(netlik), kenarda, hizlar, toplam


def hiperbol_hizi(sirt_x, sirt_t, x0, t0):
    """Hiperbol uydurma, tepe noktasi serbest:
       t^2 = (4/v^2) x^2 + b x + c   ->  v, tepe x0, tepe zamani t0, R2"""
    x = np.asarray(sirt_x, float)
    T = np.asarray(sirt_t, float) ** 2
    if len(x) < 5 or np.ptp(x) <= 0:
        return None, 0.0, x0, t0
    A = np.vstack([x ** 2, x, np.ones_like(x)]).T
    (a, b, c), *_ = np.linalg.lstsq(A, T, rcond=None)
    if a <= 0:
        return None, 0.0, x0, t0
    v = 2.0 / math.sqrt(a)
    xt = -b / (2 * a)
    t02 = c - b * b / (4 * a)
    tahmin = A @ np.array([a, b, c])
    ss = np.sum((T - T.mean()) ** 2) + 1e-12
    r2 = float(1 - np.sum((T - tahmin) ** 2) / ss)
    if not (x.min() <= xt <= x.max()) or t02 <= 0:
        return v, r2 * 0.5, x0, t0
    return v, r2, float(xt), float(math.sqrt(t02))


# ---------------------------------------------------------------------------
#  Anomali bulma (her hat)
# ---------------------------------------------------------------------------

def anomali_bul(h, v):
    isl = h["isl"]
    dt, dx = h["dt"], h["dx"]
    Z = h["Z"]
    nt, ntr = Z.shape
    esik = h.get("esik", 5.0)
    lab, n = etiketle(Z > esik)
    sonuc = []
    min_tr = max(3, int(round(0.08 / max(dx, 1e-4))))
    for k in range(1, n + 1):
        idx = np.argwhere(lab == k)
        if len(idx) < 6:
            continue
        ti, xi = idx[:, 0], idx[:, 1]
        genislik_tr = xi.max() - xi.min() + 1
        if genislik_tr < min_tr:
            continue
        zz = Z[ti, xi]
        p = int(np.argmax(zz))
        tp, xp = int(ti[p]), int(xi[p])
        zmax = float(zz[p])

        # sirt (her trace'te en guclu nokta) -> sekil ve hiz
        sx, st = [], []
        for x in range(xi.min(), xi.max() + 1):
            sec = np.sort(ti[xi == x])
            if len(sec) == 0:
                continue
            col = Z[sec, x]
            ilk = np.where(col >= 0.7 * col.max())[0][0]  # en ust guclu lob
            while ilk + 1 < len(col) and sec[ilk + 1] == sec[ilk] + 1 and col[ilk + 1] >= col[ilk]:
                ilk += 1  # lobun tepesine kadar in (dalga merkezi = gercek varis)
            sx.append(x * dx)
            st.append(sec[ilk] * dt)
        sx = np.array(sx)
        st = np.array(st)
        gen_m = genislik_tr * dx
        sekil = "duzensiz"
        v_h, r2 = None, 0.0
        if gen_m < 0.25:
            sekil = "kucuk nokta"
        elif len(sx) >= 5:
            a2 = np.polyfit(sx - xp * dx, st, 2)[0]
            egim = np.polyfit(sx, st, 1)[0]
            kenar_dusus = a2 * (gen_m / 2) ** 2
            ortada = (xp - xi.min()) > 0.2 * genislik_tr and (xi.max() - xp) > 0.2 * genislik_tr
            if a2 > 0 and ortada and kenar_dusus > 0.5 * isl["periyot"]:
                sekil = "hiperbol (nokta hedef)"
                v_h, r2, x_tepe, t_tepe = hiperbol_hizi(sx, st, xp * dx, tp * dt)
                if r2 >= 0.85:  # tepe noktasini egriden al (doygun/genis tepede daha dogru)
                    xp = int(round(min(max(x_tepe / dx, xi.min()), xi.max())))
                    tp = int(round(t_tepe / dt))
            elif abs(kenar_dusus) < 0.5 * isl["periyot"] and abs(egim) * gen_m < 1.0 * isl["periyot"] and gen_m > 0.8:
                sekil = "yatay yansima"
            elif gen_m > 0.8:
                sekil = "egimli yansima"

        # cinlama (ayni trace'te apeks altinda tekrar eden guclu yansimalar) -> metal ipucu
        kol = Z[:, xp]
        alt = kol[tp + 1: min(nt, tp + int(12 * isl["periyot"] / dt))]
        tepe = 0
        for i in range(1, len(alt) - 1):
            if alt[i] > alt[i - 1] and alt[i] >= alt[i + 1] and alt[i] > 0.45 * zmax:
                tepe += 1
        sonuc.append({
            "x_tr": xp, "t_idx": tp, "x_m": xp * dx, "t_ns": tp * dt,
            "z": zmax, "genislik_m": gen_m,
            "yukseklik_ns": (ti.max() - ti.min() + 1) * dt,
            "sekil": sekil, "v_h": v_h, "r2": r2, "cinlama": tepe,
            "x1_m": xi.min() * dx, "x2_m": xi.max() * dx,
            "t1_ns": ti.min() * dt, "t2_ns": ti.max() * dt,
        })
    sonuc.sort(key=lambda a: -a["z"])
    # ayni hedefin hemen altindaki tekrar yansimalari (cinlama) ayri anomali sayma
    temiz = []
    for a in sonuc:
        ana = None
        komsu = None
        for b in temiz:
            if b["x1_m"] - 0.1 <= a["x_m"] <= b["x2_m"] + 0.1 and \
               b["t_ns"] < a["t_ns"] <= b["t2_ns"] + 4 * isl["periyot"] and a["z"] < b["z"]:
                ana = b
                break
            if abs(a["t_ns"] - b["t_ns"]) <= 1.5 * isl["periyot"] and \
               (b["x1_m"] - 0.3 <= a["x_m"] <= b["x2_m"] + 0.3):
                komsu = b
                break
        if komsu is not None:  # ayni hedefin parcalari -> birlestir
            komsu["x1_m"] = min(komsu["x1_m"], a["x1_m"])
            komsu["x2_m"] = max(komsu["x2_m"], a["x2_m"])
            komsu["genislik_m"] = komsu["x2_m"] - komsu["x1_m"]
            komsu["parca"] = komsu.get("parca", 1) + 1
        elif ana is not None:
            ana["cinlama"] += 1
            ana["t2_ns"] = max(ana["t2_ns"], a["t2_ns"])
        else:
            temiz.append(a)
    return temiz


def zemin_adi(v):
    """Radar hizindan toprak tahmini."""
    if v >= 0.15:
        return "cok kuru kum / cakil gibi"
    if v >= 0.12:
        return "kuru toprak / kuru kum gibi"
    if v >= 0.10:
        return "normal kuru-az nemli toprak gibi"
    if v >= 0.085:
        return "nemli toprak gibi"
    if v >= 0.065:
        return "islak / killi toprak gibi"
    return "cok islak kil / su dolu gibi"


def guc_sinifi(z, z_ref):
    if z >= max(15.0, 0.6 * z_ref):
        return "GUCLU"
    if z >= max(8.0, 0.3 * z_ref):
        return "ORTA"
    return "ZAYIF"


def tip_tahmini(a, z_ref):
    """Kural tabanli kaba tahmin - kesin degildir."""
    s = a["sekil"]
    guclu = a["z"] >= max(15.0, 0.6 * z_ref)
    if s == "yatay yansima":
        return "katman / eski yuzey / dolgu tabani", 60
    if s == "egimli yansima":
        return "egimli katman / cukur kenari / boru (capraz)", 45
    if s.startswith("hiperbol"):
        if guclu and a["cinlama"] >= 2:
            return "METAL olabilir (guclu + cinlama)", 60
        if guclu:
            return "metal veya buyuk sert cisim", 50
        if a["cinlama"] >= 2:
            return "metal olabilir (zayif ama cinlamali)", 40
        return "metal disi nokta hedef (tas, kup, bosluk, kok)", 50
    if s == "kucuk nokta":
        return "kucuk cisim / tas / gurultu", 35
    return "belirsiz (karisik toprak, tas, kok)", 30


# ---------------------------------------------------------------------------
#  Desen tahmini (zigzag mi paralel mi?)
# ---------------------------------------------------------------------------

def desen_tahmin(hatlar):
    if len(hatlar) < 2:
        return None, 0.0
    prof = []
    for h in hatlar:
        D = h["isl"]["Dbg"]
        t0, t1 = h["isl"]["t_min_idx"], max(h["isl"]["t_min_idx"] + 5, h["isl"]["pen_idx"])
        p = zarf(D)[t0:t1].mean(axis=0)
        p = np.interp(np.linspace(0, 1, 200), np.linspace(0, 1, len(p)), p)
        p = (p - p.mean()) / (p.std() + 1e-12)
        prof.append(p)
    duz, ters = [], []
    for a, b in zip(prof[:-1], prof[1:]):
        duz.append(float(np.mean(a * b)))
        ters.append(float(np.mean(a * b[::-1])))
    fark = float(np.mean(ters) - np.mean(duz))
    oy = sum(1 for d, t in zip(duz, ters) if t > d) / len(duz)
    if abs(fark) < 0.08:
        return None, oy
    return ("zigzag" if fark > 0 else "paralel"), (oy if fark > 0 else 1 - oy)


# ---------------------------------------------------------------------------
#  Cizimler
# ---------------------------------------------------------------------------

def hat_ciz(h, v, anomaliler, yol, z_ref):
    isl = h["isl"]
    D = isl["Dbg"]
    Z = h["Z"]
    nt, ntr = D.shape
    L = ntr * h["dx"]
    D, dmax = derinlige_cevir(D, h["dt"])
    Z, _ = derinlige_cevir(Z, h["dt"])
    fig, ax = plt.subplots(2, 1, figsize=(12, 8.5), sharex=True)
    lim = np.percentile(np.abs(D), 99)
    ext = [0, L, dmax, 0]
    ax[0].imshow(D, cmap="gray", aspect="auto", extent=ext, vmin=-lim, vmax=lim)
    ax[0].set_title("%s  -  islenmis (siyah-beyaz)" % h["ad"])
    ax[0].set_ylabel("Derinlik (m)")
    zg = np.clip(Z, 0, None)
    ax[1].imshow(zg, cmap=GPR_CMAP, aspect="auto", extent=ext, vmin=0, vmax=max(10, np.percentile(zg, 99.8)))
    ax[1].set_title("%s  -  anomali haritasi (renkli)" % h["ad"])
    ax[1].set_ylabel("Derinlik (m)")
    ax[1].set_xlabel("Hat boyunca mesafe (m)  -  soldan saga")
    pen_d = float(MODEL.t2d(isl["pen_idx"] * h["dt"]))
    for a_ in ax:
        a_.axhline(pen_d, color="#ff4fd8", ls="--", lw=1)
        for d_s, ad_s in MODEL.sinirlar:
            a_.axhline(d_s, color="w", ls=":", lw=1)
    for d_s, ad_s in MODEL.sinirlar:
        ax[1].text(L * 0.005, d_s, " %s alti" % ad_s, color="w", fontsize=7, va="bottom")
    ax[1].text(L * 0.995, pen_d, " sinyal bitisi ~%.2f m" % pen_d, color="#ff4fd8", ha="right", va="bottom", fontsize=8)
    renk = {"GUCLU": "#ff2a2a", "ORTA": "#ffd400", "ZAYIF": "#7fffff"}
    for a in anomaliler:
        sinif = guc_sinifi(a["z"], z_ref)
        d = a["d"]
        for a_ in ax:
            a_.plot(a["x_m"], d, "o", mfc="none", mec=renk[sinif], mew=1.6, ms=12)
        ax[1].text(a["x_m"], d - 0.03 * dmax, a["no"], color=renk[sinif], fontsize=9, ha="center", va="bottom",
                   fontweight="bold")
    plt.tight_layout()
    fig.savefig(yol, dpi=120)
    plt.close(fig)


def hepsi_ciz(hatlar, v, yol):
    n = len(hatlar)
    sut = 2 if n > 1 else 1
    sat = int(math.ceil(n / sut))
    fig, axs = plt.subplots(sat, sut, figsize=(7 * sut, 2.6 * sat + 0.6), squeeze=False)
    for i, h in enumerate(hatlar):
        ax = axs[i // sut][i % sut]
        Z = np.clip(h["Z"], 0, None)
        nt, ntr = Z.shape
        Z, dmax = derinlige_cevir(Z, h["dt"])
        ax.imshow(Z, cmap=GPR_CMAP, aspect="auto", extent=[0, ntr * h["dx"], dmax, 0],
                  vmin=0, vmax=max(10, np.percentile(Z, 99.8)))
        for a in h["anomaliler"]:
            ax.plot(a["x_m"], a["d"], "o", mfc="none", mec="w", ms=7, mew=1)
        ax.set_title(h["ad"] + ("  (cevrildi)" if h["cevrildi"] else ""), fontsize=9)
        ax.set_ylabel("m", fontsize=8)
        ax.tick_params(labelsize=7)
    for j in range(n, sat * sut):
        axs[j // sut][j % sut].axis("off")
    plt.tight_layout()
    fig.savefig(yol, dpi=110)
    plt.close(fig)


# ---------------------------------------------------------------------------
#  3B hacim, dilimler, hatlar arasi birlestirme
# ---------------------------------------------------------------------------

def hacim_kur(set_hatlari, v, L_eks, aralik, dz, zmax, nx=200):
    """Bir hat setinden (hepsi ayni yonde) hacim: (hat, x, z)."""
    xg = np.linspace(0, L_eks, nx)
    zg = np.arange(0, zmax + 1e-9, dz)
    V = np.zeros((len(set_hatlari), nx, len(zg)))
    for i, h in enumerate(set_hatlari):
        Z = np.clip(h["Z"], 0, None)
        if h["cevrildi"]:
            Z = Z[:, ::-1]
        nt, ntr = Z.shape
        x_h = (np.arange(ntr) + 0.5) * h["dx"]
        z_h = MODEL.t2d(np.arange(nt) * h["dt"]) + np.arange(nt) * 1e-9
        # once derinlik, sonra x yonunde yeniden ornekle
        A = np.empty((len(zg), ntr))
        for j in range(ntr):
            A[:, j] = np.interp(zg, z_h, Z[:, j], right=0)
        for k in range(len(zg)):
            V[i, :, k] = np.interp(xg, x_h, A[k], left=0, right=0)
    return xg, zg, V


def hatlar_arasi_doldur(V, y_hat, yg):
    out = np.zeros((len(yg),) + V.shape[1:])
    if len(y_hat) == 1:
        out[:] = V[0]
        return out
    for j in range(V.shape[1]):
        for k in range(V.shape[2]):
            out[:, j, k] = np.interp(yg, y_hat, V[:, j, k])
    return out


def gruplar_olustur(tum, aralik):
    """En guclu anomali hedefin tam ustundeki hattir (tepe). Yan hatlar ayni hedefi
    egik mesafeden gorur: derinlik = kok(tepe^2 + yan^2). Buna uyanlar ayni hedefe baglanir."""
    gr = []
    for a in sorted(tum, key=lambda u: -u["z"]):
        en, en_fark = None, 1e9
        for g in gr:
            t = g[0]
            if any(u["hat_idx"] == a["hat_idx"] and u["set"] == a["set"] for u in g):
                continue
            yan = math.hypot(a["X"] - t["X"], a["Y"] - t["Y"])
            if yan > max(2.0, 1.6 * aralik):
                continue
            fark = abs(a["d"] - math.sqrt(t["d"] ** 2 + yan ** 2))
            if fark <= 0.2 + 0.15 * yan and fark < en_fark:
                en, en_fark = g, fark
        if en is not None:
            en.append(a)
        else:
            gr.append([a])
    gruplar = []
    for uyeler in gr:
        e = uyeler[0]
        gruplar.append({"uyeler": uyeler, "X": float(e["X"]), "Y": float(e["Y"]), "d": float(e["d"]),
                        "z": float(e["z"]), "hatlar": sorted({u["hat_ad"] for u in uyeler}, key=dogal_sira),
                        "tip": e["tip"], "olasilik": e["olasilik"], "sekil": e["sekil"]})
    gruplar.sort(key=lambda g: -(g["z"] * (1 + 0.15 * (len(g["hatlar"]) - 1))))
    for i, g in enumerate(gruplar, 1):
        g["no"] = "H%d" % i
    return gruplar


def dilim_ciz(xg, yg, zg, Vg, gruplar, yol, baslik):
    zmax = zg[-1]
    n_d = 12 if zmax > 1.2 else 8
    derinlikler = np.linspace(0.1, zmax * 0.95, n_d)
    sut = 4
    sat = int(math.ceil(n_d / sut))
    fig, axs = plt.subplots(sat, sut, figsize=(4.2 * sut, 3.6 * sat + 0.5), squeeze=False)
    kal = max(0.06, (derinlikler[1] - derinlikler[0]) / 2) if n_d > 1 else 0.1
    vmax = np.percentile(Vg, 99.7) + 1e-9
    for i, d in enumerate(derinlikler):
        ax = axs[i // sut][i % sut]
        sec = (zg >= d - kal) & (zg <= d + kal)
        S = Vg[:, :, sec].max(axis=2) if np.any(sec) else Vg[:, :, np.argmin(abs(zg - d))]
        ax.imshow(np.sqrt(S), origin="lower", cmap=GPR_CMAP, extent=[xg[0], xg[-1], yg[0], yg[-1]],
                  vmin=0, vmax=np.sqrt(vmax), aspect="equal")
        for g in gruplar[:30]:
            if abs(g["d"] - d) <= kal + 0.1:
                ax.plot(g["X"], g["Y"], "o", mfc="none", mec="w", ms=10, mew=1.4)
                ax.text(g["X"], g["Y"], " " + g["no"], color="w", fontsize=8, va="center")
        ax.set_title("%.2f m (+-%.2f)" % (d, kal), fontsize=9)
        ax.tick_params(labelsize=7)
    for j in range(n_d, sat * sut):
        axs[j // sut][j % sut].axis("off")
    fig.suptitle(baslik + "   (sol alt kose = baslangic, X saga, Y yukari, metre)", fontsize=11)
    plt.tight_layout()
    fig.savefig(yol, dpi=110)
    plt.close(fig)


def harita_ciz(xg, yg, Vg, gruplar, yol, z_ref):
    S = Vg.max(axis=2)
    fig, ax = plt.subplots(figsize=(9, 9 * max(0.35, min(2.0, (yg[-1] - yg[0] + 1e-6) / (xg[-1] - xg[0] + 1e-6)))))
    ax.imshow(np.sqrt(S), origin="lower", cmap=GPR_CMAP, extent=[xg[0], xg[-1], yg[0], yg[-1]],
              vmin=0, vmax=np.sqrt(np.percentile(S, 99.7)) + 1e-9, aspect="equal")
    renk = {"GUCLU": "#ff2a2a", "ORTA": "#ffd400", "ZAYIF": "#7fffff"}
    for g in gruplar:
        r = renk[guc_sinifi(g["z"], z_ref)]
        ax.plot(g["X"], g["Y"], "o", mfc="none", mec=r, ms=14, mew=2)
        ax.text(g["X"], g["Y"], "  %s %.2fm" % (g["no"], g["d"]), color=r, fontsize=9, va="center", fontweight="bold")
    ax.set_xlabel("X (m)")
    ax.set_ylabel("Y (m)")
    ax.set_title("Tum derinliklerin birlesik haritasi + hedefler (kirmizi=guclu, sari=orta, mavi=zayif)")
    plt.tight_layout()
    fig.savefig(yol, dpi=120)
    plt.close(fig)


# ---------------------------------------------------------------------------
#  Ana akis
# ---------------------------------------------------------------------------

def klasor_sec():
    argumanlar = [a for a in sys.argv[1:] if not a.startswith("--")]
    if argumanlar and os.path.isdir(argumanlar[0]):
        return argumanlar[0]
    burasi = os.path.dirname(os.path.abspath(__file__))
    uzantilar = (".sgy", ".segy", ".csv", ".dat")
    if any(f.lower().endswith(uzantilar) for f in os.listdir(burasi)):
        return burasi
    try:
        import tkinter as tk
        from tkinter import filedialog
        r = tk.Tk()
        r.withdraw()
        r.attributes("-topmost", True)
        k = filedialog.askdirectory(title="Cekim klasorunu sec (.sgy / GR-4 / Proton dosyalari)")
        r.destroy()
        if k:
            return k
    except Exception:
        pass
    return sor("Cekim klasorunun yolu: ").strip('"')


def gpr_main(klasor, oto):
    dosyalar = sorted([f for f in os.listdir(klasor) if f.lower().endswith((".sgy", ".segy"))], key=dogal_sira)
    if not dosyalar:
        return
    yaz("")
    yaz("#" * 70)
    yaz("#  GPR (.sgy)  -  %d dosya" % len(dosyalar))
    yaz("#" * 70)

    # --- dosyalari oku ---
    hatlar = []
    for f in dosyalar:
        try:
            veri, bilgi = segy_oku(os.path.join(klasor, f))
        except Exception as ex:
            yaz("  ! %s okunamadi: %s" % (f, ex))
            continue
        dt, dt_kay = dt_yorumla(bilgi)
        L, L_kay = mesafe_yorumla(bilgi)
        hatlar.append({"ad": os.path.splitext(f)[0], "veri": veri, "bilgi": bilgi,
                       "dt": dt, "dt_kay": dt_kay, "L_dosya": L, "L_kay": L_kay})
    if not hatlar:
        yaz("Hic dosya okunamadi.")
        return

    # --- izgara mi? (x.. ve y.. adlari) ---
    xs = [h for h in hatlar if re.match(r"^x\d", h["ad"].lower())]
    ys = [h for h in hatlar if re.match(r"^y\d", h["ad"].lower())]
    izgara = bool(xs) and bool(ys)

    # --- otomatik bilgiler ---
    kad = klasor_adindan(os.path.basename(os.path.normpath(klasor)))
    kayitli, kayit_yolu = ayar_oku(klasor)
    b0 = hatlar[0]["bilgi"]
    yaz("")
    yaz("CIHAZDAN / DOSYADAN OKUNANLAR")
    yaz("-" * 70)
    yaz("  Hat sayisi (dosya)     : %d%s" % (len(hatlar), "   (IZGARA: %d X + %d Y)" % (len(xs), len(ys)) if izgara else ""))
    if "hat_sayisi" in kad and kad["hat_sayisi"] != len(hatlar):
        yaz("  ! Klasor adinda %d HAT yaziyor ama %d dosya var" % (kad["hat_sayisi"], len(hatlar)))
    yaz("  Dosya formati          : %s, %s endian" % (b0["format"], b0["endian"]))
    for h in hatlar:
        b = h["bilgi"]
        yaz("  %-10s  trace: %5d   ornek: %5d   dt: %s   uzunluk: %s" % (
            h["ad"], b["ntr"], b["ns"],
            ("%.4f ns" % h["dt"]) if h["dt"] else "?",
            ("%.2f m" % h["L_dosya"]) if h["L_dosya"] else "dosyada yok"))
    dt_ok = [h["dt"] for h in hatlar if h["dt"]]
    dt_ort = float(np.median(dt_ok)) if dt_ok else None
    if dt_ort:
        yaz("  Zaman penceresi        : %.1f ns   (%s)" % (dt_ort * b0["ns"], hatlar[0]["dt_kay"]))
    yaz("  Klasor adindan         : %s" % (kad if kad else "-"))
    if kayit_yolu:
        yaz("  Son kayitli ayar       : %s" % kayitli)

    # --- varsayilanlar ---
    L_dosya = [h["L_dosya"] for h in hatlar if h["L_dosya"]]
    if L_dosya and len(L_dosya) == len(hatlar):
        uz_kay, uz = "dosyadan", None
    elif "uzunluk" in kad:
        uz_kay, uz = "klasor adindan", kad["uzunluk"]
    elif "uzunluk" in kayitli and kayit_yolu and os.path.dirname(os.path.abspath(kayit_yolu)) == os.path.abspath(klasor):
        uz_kay, uz = "bu klasorun son kaydindan", kayitli["uzunluk"]
    else:
        uz_kay, uz = "tahmin (bilinmiyor!)", 5.0
    desen = kad.get("desen") or None
    desen_kay = "klasor adindan" if desen else ""
    aralik = kad.get("aralik", kayitli.get("aralik", 0.40))
    aralik_kay = "klasor adindan" if "aralik" in kad else ("son kayittan" if "aralik" in kayitli else "varsayilan (ip arasi 40 cm)")
    zemin = kad.get("zemin", "oto")
    hiz_elle = None
    katman_metin = kayitli.get("katmanlar", "") if kayit_yolu and os.path.dirname(os.path.abspath(kayit_yolu)) == os.path.abspath(klasor) else ""
    zemin_kay = "klasor adindan" if "zemin" in kad else "otomatik (hiperbol uydurma)"

    if not dt_ort:
        yaz("")
        yaz("  ! Dosyada ornekleme araligi yok. Zaman penceresini girmen lazim.")
        p = sayi_oku(sor("    Zaman penceresi kac ns? [Enter = 100]: ", "100")) or 100.0
        dt_ort = p / b0["ns"]
    for h in hatlar:
        if not h["dt"]:
            h["dt"] = dt_ort

    yaz("")
    yaz("AYARLAR (Enter = hepsi otomatik)")
    yaz("-" * 70)
    yaz("  1) Hat uzunlugu : %s  [%s]" % ("dosyadan, her hat ayri" if uz is None else ("%.2f m" % uz), uz_kay))
    yaz("  2) Hat araligi  : %.2f m  [%s]" % (aralik, aralik_kay))
    yaz("  3) Desen        : %s  [%s]" % (desen or "verilerden otomatik bulunacak", desen_kay or "otomatik"))
    yaz("     (baslangic hep SOL ALT kose: 1. hat soldan saga, hatlar yukari dogru)")
    yaz("  4) Zemin / hiz  : %s  [%s]" % (ZEMIN_HIZLARI[zemin][0] if zemin in ZEMIN_HIZLARI else "otomatik", zemin_kay))
    yaz("     (otomatik: hiz cekimdeki hiperbollerden olculur; net hiperbol yoksa toprak tipini 4 ile sec)")
    yaz("  5) Yuzey katmani: %s" % (katman_metin or "yok (dogrudan toprak)"))

    if not oto:
        # Sadece araliklari sen yaziyorsun; gerisi otomatik
        yaz("")
        s = sor("  Hatlar arasi kac metre? [Enter = %.2f]: " % aralik)
        if sayi_oku(s):
            aralik, aralik_kay = sayi_oku(s), "elle"
        if uz is not None and not isinstance(uz, list):
            if uz_kay.startswith("tahmin"):
                yaz("  ! Hat uzunlugu bilinmiyor (dosyada yok, tekerlek yok).")
            yaz("  Hat uzunlugu: metre yaz (ornek 5)  ya da  trace araligi yaz, T ile (ornek T0.01)")
            yaz("  (T yazarsan her hat icin uzunluk = trace sayisi x aralik)")
            s = sor("  [Enter = %.2f m, %s]: " % (uz, uz_kay)).strip().upper()
            if s.startswith("T") and sayi_oku(s[1:]):
                ta = sayi_oku(s[1:])
                uz = [h["veri"].shape[1] * ta for h in hatlar]
                uz_kay = "trace sayisi x %.3f m" % ta
            elif sayi_oku(s):
                uz, uz_kay = sayi_oku(s), "elle"
        yaz("  Yuzey katmani var mi? Ustten asagi, cm ile yaz. Ornek: HALI1 TAHTA3 BOSLUK10 BETON15")
        yaz("    (HAVA = cihaz yerden yuksekligi, HALI, TAHTA, BOSLUK, BETON, ASFALT, TUGLA, FAYANS, SAP, TAS, CAKIL, KUM)")
        s = sor("  [Enter = %s]: " % (katman_metin or "yok"))
        if s.strip() in ("0", "-", "yok", "YOK"):
            katman_metin = ""
        elif s.strip():
            if katman_coz(s):
                katman_metin = " ".join("%s%g" % (k[0], k[3] * 100) for k in katman_coz(s))
            else:
                yaz("    ! anlasilmadi, katman yok sayildi")
        c = sor("\n  Baska degistirmek istedigin numara (1 uzunluk, 2 toplam genislik, 3 desen, 4 zemin), yoksa Enter: ")
        if "1" in c:
            yaz("    Tum hatlar ayni ise tek sayi yaz (5). Farkliysa virgulle/bosluk ile sirayla (8 9.5 13).")
            s = sor("    Hat uzunlugu (m): ")
            parca = [sayi_oku(t) for t in re.split(r"[;\s]+", s.replace(",", " ").strip()) if t]
            parca = [p for p in parca if p]
            if len(parca) == 1:
                uz, uz_kay = parca[0], "elle"
            elif len(parca) == len(hatlar):
                uz, uz_kay = parca, "elle (hat hat)"
        if "2" in c:
            s = sor("    Hat araligi (m) ya da toplam genislik icin G yaz (ornek 0.4 veya G3.2): ")
            if s.upper().startswith("G"):
                G = sayi_oku(s[1:])
                n_set = max(len(xs), 2) if izgara else len(hatlar)
                if G and n_set > 1:
                    aralik, aralik_kay = G / (n_set - 1), "toplam genislikten"
            elif sayi_oku(s):
                aralik, aralik_kay = sayi_oku(s), "elle"
        if "3" in c:
            s = sor("    Desen: Z = zigzag, P = paralel, Enter = otomatik bul: ").upper()
            desen = "zigzag" if s.startswith("Z") else ("paralel" if s.startswith("P") else None)
            desen_kay = "elle" if desen else ""
        if "4" in c:
            for k, (ad, vv) in ZEMIN_HIZLARI.items():
                yaz("      %s) %-22s %.2f m/ns" % (k, ad, vv))
            yaz("      ya da hizi dogrudan yaz (ornek 0.10)")
            s = sor("    Zemin numarasi / hiz (Enter = otomatik hiz bul): ")
            if s in ZEMIN_HIZLARI:
                zemin, zemin_kay = s, "elle"
            elif sayi_oku(s) and 0.03 <= sayi_oku(s) <= 0.3:
                hiz_elle, zemin_kay = sayi_oku(s), "elle hiz"
            else:
                zemin, zemin_kay = "oto", "otomatik (hiperbol uydurma)"

    # --- hat uzunluklari ve dx ---
    for i, h in enumerate(hatlar):
        if uz is None:
            h["L"] = h["L_dosya"]
        elif isinstance(uz, list):
            h["L"] = uz[i]
        else:
            h["L"] = float(uz)
        h["dx"] = h["L"] / h["veri"].shape[1]

    # --- isleme ---
    yaz("")
    yaz("Filtreler uygulaniyor (otomatik)...")
    for h in hatlar:
        h["isl"] = hat_isle(h["veri"], h["dt"])
    ortak_kazanc(hatlar)
    esik = zarflari_hazirla(hatlar)
    for h in hatlar:
        h["esik"] = esik
    fpk = float(np.median([h["isl"]["fpk"] for h in hatlar]))
    yaz("  Olculen anten frekansi : ~%.0f MHz" % (fpk * 1000))

    # --- desen ---
    setler = [("X", xs), ("Y", ys)] if izgara else [("", hatlar)]
    if desen is None:
        oylar = []
        for _, sh in setler:
            d, guven = desen_tahmin(sh)
            if d:
                oylar.append((d, guven))
        if oylar:
            desen = max(set(o[0] for o in oylar), key=lambda d: sum(1 for o in oylar if o[0] == d))
            desen_kay = "verilerden tahmin (komsu hat benzerligi %%%d)" % int(100 * np.mean([o[1] for o in oylar]))
        else:
            desen = kayitli.get("desen", "zigzag")
            desen_kay = "veriden anlasilmadi -> %s" % ("son kayit" if "desen" in kayitli else "varsayilan zigzag")
    yaz("  Desen                  : %s  (%s)" % (desen, desen_kay))
    for _, sh in setler:
        for j, h in enumerate(sh):
            h["cevrildi"] = (desen == "zigzag" and j % 2 == 1)
            h["sira"] = j

    # --- hiz ---
    yaz("  Hiz hesaplaniyor...")
    v_kay = ""
    hiz_uyari = ""
    katmanlar = katman_coz(katman_metin)
    t_l = sum(2 * k[3] / k[2] for k in katmanlar)
    s_l = sum(2 * k[3] * k[2] for k in katmanlar)

    def dix(vr, t0):
        """Yuzey katmanlari varsa hiperbol hizi ortalama (RMS) hizdir -> topragin kendi hizi."""
        if t_l > 0 and t0 > t_l * 1.05:
            return math.sqrt(max(0.0012, (vr * vr * t0 - s_l) / (t0 - t_l)))
        return vr

    if zemin in ZEMIN_HIZLARI or hiz_elle:
        v = hiz_elle or ZEMIN_HIZLARI[zemin][1]
        v_kay = "elle girilen hiz" if hiz_elle else "zemin secimi: %s" % ZEMIN_HIZLARI[zemin][0]
        for h in hatlar:
            h["anomaliler"] = anomali_bul(h, v)
        fitler = [dix(a["v_h"], a["t_ns"]) for h in hatlar for a in h["anomaliler"]
                  if a["v_h"] and 0.04 <= a["v_h"] <= 0.30 and a["r2"] >= 0.85]
        fitler = [f for f in fitler if 0.03 <= f <= 0.20]
        if len(fitler) >= 2:
            fm = float(np.median(fitler))
            if abs(fm - v) / v > 0.12:
                hiz_uyari = ("Sectigin hiz %.3f m/ns ama bu cekimdeki %d hiperbol %.3f m/ns gosteriyor (%s). "
                             "Derinlikler yaklasik %%%d %s olabilir. Toprak tipini kontrol et ya da otomatik birak." % (
                                 v, len(fitler), fm, zemin_adi(fm), round(abs(fm / v - 1) * 100),
                                 "daha derin" if fm > v else "daha sig"))
    else:
        v_on = 0.11
        for h in hatlar:
            h["anomaliler"] = anomali_bul(h, v_on)
        fitler = [(dix(a["v_h"], a["t_ns"]), a["z"]) for h in hatlar for a in h["anomaliler"]
                  if a["v_h"] and 0.04 <= a["v_h"] <= 0.30 and a["r2"] >= 0.85]
        fitler = [f for f in fitler if 0.03 <= f[0] <= 0.20]
        v_st, netlik, kenarda, hz, odak = stolt_hiz(hatlar)
        stolt_net = netlik > 0.05 and not kenarda
        tek_ok = len(fitler) == 1 and (fitler[0][0] and stolt_net and abs(fitler[0][0] - v_st) / v_st < 0.25)
        if len(fitler) >= 2 or tek_ok:
            vv = np.array([f[0] for f in fitler])
            ww = np.array([f[1] for f in fitler])
            sira = np.argsort(vv)
            kum = np.cumsum(ww[sira]) / ww.sum()
            v = float(vv[sira][np.searchsorted(kum, 0.5)])
            v_kay = "%d hiperbole egri uyduruldu (agirlikli medyan)" % len(fitler)
            if t_l > 0:
                v_kay += ", yuzey katmanlari icin Dix duzeltmesi"
            if netlik > 0.05 and not kenarda:
                v_kay += ", Stolt odak testi %.3f m/ns" % v_st
        elif netlik > 0.05 and not kenarda:
            v = v_st
            v_kay = "Stolt goc odak testi (net hiperbol az)"
        else:
            v = 0.12 if uz_kay.startswith("tahmin") else 0.11
            v_kay = "net hiperbol bulunamadi -> ortalama toprak hizi varsayildi"
        if uz_kay.startswith("tahmin") and "varsay" not in v_kay:
            v_kay += "  [DIKKAT: hat uzunlugu bilinmedigi icin hiz guvenilmez]"
        if "varsay" in v_kay:
            hiz_uyari = "Net hiperbol yok, hiz ortalama toprak degeri. Toprak tipini biliyorsan 4 (zemin) ile sec: derinlikler daha dogru olur."
    v_kay += " -> " + zemin_adi(v)
    global MODEL
    MODEL = DerinlikModeli(katmanlar, v)
    yaz("  Hiz                    : %.3f m/ns  (%s)" % (v, v_kay))
    if hiz_uyari:
        yaz("  ! " + hiz_uyari)

    # --- anomaliler (kesin hizla) ---
    for h in hatlar:
        h["anomaliler"] = anomali_bul(h, v)
    z_ref = max([a["z"] for h in hatlar for a in h["anomaliler"]] + [10.0])
    for h in hatlar:
        for k, a in enumerate(h["anomaliler"], 1):
            a["no"] = "%s-%d" % (h["ad"], k)
            a["d"] = float(MODEL.t2d(a["t_ns"]))
            a["sinif"] = guc_sinifi(a["z"], z_ref)
            a["tip"], a["olasilik"] = tip_tahmini(a, z_ref)
            a["x_gercek"] = (h["L"] - a["x_m"]) if h["cevrildi"] else a["x_m"]
    pen_d = float(np.median([MODEL.t2d(h["isl"]["pen_idx"] * h["dt"]) for h in hatlar]))
    # otomatik duz katman / yuzey yansimasi bulma
    aday = []
    for li, h in enumerate(hatlar):
        y, u, nt_, per = h["isl"]["yigin"], h["isl"]["uyum"], h["isl"]["nt"], h["isl"]["periyot"] / h["dt"]
        ref = float(np.median(y[int(1.5 * per):])) + 1e-12
        w = int(round(3 * per))
        for i in range(int(round(1.2 * per)), min(nt_ - 1, int(nt_ * 0.6))):
            if y[i] > y[i - 1] and y[i] >= y[i + 1] and y[i] > 3 * ref and u[i] > 0.5 and \
                    y[i] > 1.6 * np.median(y[max(0, i - w):i + w + 1]):
                aday.append((i * h["dt"], li, y[i] / ref, h["isl"]["periyot"]))
    aday.sort()
    kumeler = []
    for t_, li, g_, per_ in aday:
        k = next((q for q in kumeler if abs(q["t"] - t_) <= per_), None)
        if k:
            k["hat"].add(li)
            k["g"] = max(k["g"], g_)
        else:
            kumeler.append({"t": t_, "hat": {li}, "g": g_})
    yuzeyler = [(float(MODEL.t2d(k["t"])), len(k["hat"]) / len(hatlar), k["g"]) for k in kumeler
                if len(k["hat"]) >= max(1, math.ceil(len(hatlar) * 0.4))][:8]
    if katmanlar:
        yaz("  Yuzey katmanlari       : " + " -> ".join("%s %.0f cm" % (k[1], k[3] * 100) for k in katmanlar))
    if yuzeyler:
        yaz("  Bulunan duz katmanlar  : " + ", ".join("%.2f m (%%%d hat)" % (d_, 100 * o_) for d_, o_, _ in yuzeyler))
    yaz("  Sinyalin gorulebildigi en derin nokta : ~%.2f m" % pen_d)

    # --- sonuc klasoru ---
    out = os.path.join(klasor, SONUC_KLASORU)
    os.makedirs(out, exist_ok=True)

    # Cizimlerde hepsi soldan saga: zigzag'da donuk hatlari cevir
    for h in hatlar:
        if h["cevrildi"]:
            h["isl"]["Dbg"] = h["isl"]["Dbg"][:, ::-1]
            h["Z"] = h["Z"][:, ::-1]
            ntr = h["Z"].shape[1]
            for a in h["anomaliler"]:
                a["x_m"] = h["L"] - a["x_m"]
                a["x_tr"] = ntr - 1 - a["x_tr"]
                a["x1_m"], a["x2_m"] = h["L"] - a["x2_m"], h["L"] - a["x1_m"]
            h["cevrildi_cizim"] = True
    yaz("Goruntuler ciziliyor...")
    for h in hatlar:
        hat_ciz(h, v, h["anomaliler"], os.path.join(out, "hat_%s.png" % h["ad"]), z_ref)
    # hepsi_ciz zaten cevrilmis Z kullaniyor -> etiket icin bayrak
    hepsi_ciz(hatlar, v, os.path.join(out, "tum_hatlar.png"))

    # --- 3B: koordinatlar, hacim, gruplar ---
    dz = 0.02
    zmax = min(max(float(MODEL.t2d(h["isl"]["nt"] * h["dt"])) for h in hatlar), max(0.5, pen_d * 1.2))
    tum = []
    if izgara:
        Lx = float(np.median([h["L"] for h in xs]))
        Ly = float(np.median([h["L"] for h in ys]))
        Lx = max(Lx, (len(ys) - 1) * aralik)
        Ly = max(Ly, (len(xs) - 1) * aralik)
        for h in xs:
            h["Z_orj_cevrik"] = False
        xg, zg, VX = hacim_kur_cevrik(xs, v, Lx, dz, zmax)
        _, _, VY = hacim_kur_cevrik(ys, v, Ly, dz, zmax, nx=200)
        yg = np.linspace(0, Ly, 200)
        y_x = np.array([j * aralik for j in range(len(xs))])
        x_y = np.array([j * aralik for j in range(len(ys))])
        G1 = hatlar_arasi_doldur(VX, y_x, yg)                # (y, x, z)
        G2 = hatlar_arasi_doldur(VY, x_y, xg)                # (x, y, z)
        G2 = np.transpose(G2, (1, 0, 2))
        Vg = 0.5 * (G1 + G2)
        for j, h in enumerate(xs):
            for a in h["anomaliler"]:
                tum.append(dict(a, X=a["x_m"], Y=j * aralik, set="X", hat_idx=j, hat_ad=h["ad"]))
        for j, h in enumerate(ys):
            for a in h["anomaliler"]:
                tum.append(dict(a, X=j * aralik, Y=a["x_m"], set="Y", hat_idx=j, hat_ad=h["ad"]))
    else:
        L_max = max(h["L"] for h in hatlar)
        xg, zg, V = hacim_kur_cevrik(hatlar, v, L_max, dz, zmax)
        y_h = np.array([j * aralik for j in range(len(hatlar))])
        yg = np.linspace(0, max(y_h[-1], 1e-3), max(2, int(round(max(y_h[-1], 0.01) / 0.05)) + 1))
        Vg = hatlar_arasi_doldur(V, y_h, yg)
        for j, h in enumerate(hatlar):
            for a in h["anomaliler"]:
                tum.append(dict(a, X=a["x_m"], Y=j * aralik, set="", hat_idx=j, hat_ad=h["ad"]))
    gruplar = gruplar_olustur(tum, aralik)

    if izgara or len(hatlar) >= 2:
        dilim_ciz(xg, yg, zg, Vg, gruplar, os.path.join(out, "derinlik_dilimleri.png"), "Derinlik dilimleri")
        harita_ciz(xg, yg, Vg, gruplar, os.path.join(out, "hedef_haritasi.png"), z_ref)

    # Voxler CSV (seyreltilmis)
    try:
        sx = max(1, len(xg) // 100)
        sy = max(1, len(yg) // 100)
        sz = max(1, len(zg) // 60)
        with open(os.path.join(out, "voxler_hacim.csv"), "w", encoding="utf-8") as f:
            f.write("x,y,z,deger\n")
            for iy in range(0, len(yg), sy):
                for ix in range(0, len(xg), sx):
                    for iz in range(0, len(zg), sz):
                        f.write("%.3f,%.3f,%.3f,%.3f\n" % (xg[ix], yg[iy], -zg[iz], Vg[iy, ix, iz]))
    except Exception as ex:
        yaz("  ! Voxler CSV yazilamadi: %s" % ex)

    # --- metin rapor ---
    sat = []
    sat.append("GPR OTOMATIK v%s  -  %s" % (VERSIYON, datetime.datetime.now().strftime("%d-%m-%Y %H:%M")))
    sat.append("Klasor: %s" % klasor)
    sat.append("Hat: %d   Desen: %s (%s)   Aralik: %.2f m (%s)" % (len(hatlar), desen, desen_kay, aralik, aralik_kay))
    sat.append("Hat uzunlugu: %s (%s)" % (
        ", ".join("%s=%.2f m" % (h["ad"], h["L"]) for h in hatlar), uz_kay))
    sat.append("dt: %.4f ns   pencere: %.1f ns   anten: ~%.0f MHz" % (dt_ort, dt_ort * b0["ns"], fpk * 1000))
    sat.append("Hiz: %.3f m/ns (%s)" % (v, v_kay))
    if hiz_uyari:
        sat.append("UYARI: " + hiz_uyari)
    sat.append("Yuzey katmanlari: " + (" -> ".join("%s %.0f cm (%.2f m/ns)" % (k[1], k[3] * 100, k[2]) for k in katmanlar)
                                           if katmanlar else "yok (dogrudan toprak)"))
    sat.append("Bulunan duz katmanlar (katman siniri ya da anten cinlamasi olabilir): " +
               (", ".join("%.2f m" % y_[0] for y_ in yuzeyler) if yuzeyler else "yok"))
    sat.append("Sinyalin gorulebildigi en derin nokta: ~%.2f m" % pen_d)
    sat.append("")
    sat.append("HEDEFLER (hatlar arasi birlestirilmis) - en onemliden baslayarak")
    sat.append("No   X(m)   Y(m)   Derinlik  Guc    Hat sayisi  Tip tahmini")
    for g in gruplar:
        sat.append("%-4s %5.2f  %5.2f  %6.2f m  %-6s %2d (%s)  %s  ~%%%d" % (
            g["no"], g["X"], g["Y"], g["d"], guc_sinifi(g["z"], z_ref), len(g["hatlar"]),
            ",".join(g["hatlar"]), g["tip"], g["olasilik"]))
    sat.append("")
    sat.append("HAT HAT BUTUN ANOMALILER (zayiflar dahil)")
    for h in hatlar:
        sat.append("--- %s  (%d anomali)%s" % (h["ad"], len(h["anomaliler"]), "  [zigzag: cevrildi]" if h["cevrildi"] else ""))
        for a in h["anomaliler"]:
            sat.append("  %-10s x=%5.2f m  derinlik=%5.2f m  %-6s  genislik=%.2f m  sekil=%s  %s%s" % (
                a["no"], a["x_m"], a["d"], a["sinif"], a["genislik_m"], a["sekil"], a["tip"],
                ("  [hiperbol hizi %.3f, R2 %.2f]" % (a["v_h"], a["r2"]) if a["v_h"] else "")))
    sat.append("")
    sat.append("NOT: Tip tahminleri kural tabanli kaba tahmindir (yuzde = kabaca olasilik), kesin degildir.")
    sat.append("     Derinlik, hiz dogruysa gecerlidir. Hat uzunlugu yanlissa yatay konum da kayar.")
    with open(os.path.join(out, "rapor.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(sat))

    # --- HTML rapor ---
    html_rapor(out, hatlar, gruplar, sat, z_ref, izgara)

    # --- ayarlari kaydet ---
    ayar = {"katmanlar": katman_metin,
            "uzunluk": uz if not isinstance(uz, list) and uz is not None else kayitli.get("uzunluk"),
            "aralik": aralik, "desen": desen, "son_klasor": klasor,
            "tarih": datetime.datetime.now().strftime("%d-%m-%Y %H:%M")}
    ayar_yaz(klasor, ayar)

    yaz("")
    yaz("=" * 70)
    yaz("  BITTI.  %d hedef, toplam %d anomali." % (len(gruplar), sum(len(h["anomaliler"]) for h in hatlar)))
    for g in gruplar[:8]:
        yaz("   %-4s X=%.2f Y=%.2f  derinlik %.2f m  %-6s  %d hatta  %s" % (
            g["no"], g["X"], g["Y"], g["d"], guc_sinifi(g["z"], z_ref), len(g["hatlar"]), g["tip"]))
    yaz("  Sonuclar: " + out)
    yaz("=" * 70)
    return os.path.join(out, "rapor.html")


def hacim_kur_cevrik(set_hatlari, v, L_eks, dz, zmax, nx=200):
    """Cizim icin zaten cevrilmis Z'leri kullanir (tekrar cevirmez)."""
    yedek = [h["cevrildi"] for h in set_hatlari]
    for h in set_hatlari:
        h["cevrildi"] = False
    try:
        return hacim_kur(set_hatlari, v, L_eks, 0, dz, zmax, nx)
    finally:
        for h, c in zip(set_hatlari, yedek):
            h["cevrildi"] = c


def html_rapor(out, hatlar, gruplar, sat, z_ref, izgara):
    e = html.escape
    renk = {"GUCLU": "#e8231c", "ORTA": "#d9a400", "ZAYIF": "#2a9fb5"}
    p = []
    p.append("<!doctype html><html lang='tr'><head><meta charset='utf-8'>"
             "<meta name='viewport' content='width=device-width,initial-scale=1'>"
             "<title>GPR Otomatik Rapor</title><style>"
             "body{font-family:Segoe UI,Arial,sans-serif;background:#0f1218;color:#e8eaef;margin:0;padding:16px}"
             "h1{font-size:22px;margin:4px 0 12px}h2{font-size:17px;margin:26px 0 8px;color:#9fd3ff}"
             "pre{background:#171c25;padding:12px;border-radius:8px;white-space:pre-wrap;font-size:13px}"
             "table{border-collapse:collapse;width:100%;font-size:13px}td,th{border-bottom:1px solid #2a3140;padding:6px;text-align:left}"
             "th{color:#9fb0c8}img{max-width:100%;border-radius:6px;margin:6px 0;background:#000}"
             ".etk{padding:2px 7px;border-radius:5px;color:#fff;font-weight:600;font-size:12px}"
             "</style></head><body>")
    p.append("<h1>GPR Otomatik Rapor</h1><pre>%s</pre>" % e("\n".join(sat[:7])))
    p.append("<h2>Hedefler (hatlar arasi birlestirilmis)</h2><table><tr><th>No</th><th>X (m)</th><th>Y (m)</th>"
             "<th>Derinlik</th><th>Guc</th><th>Hatlar</th><th>Sekil</th><th>Tip tahmini</th></tr>")
    for g in gruplar:
        s = guc_sinifi(g["z"], z_ref)
        p.append("<tr><td><b>%s</b></td><td>%.2f</td><td>%.2f</td><td><b>%.2f m</b></td>"
                 "<td><span class='etk' style='background:%s'>%s</span></td><td>%d (%s)</td><td>%s</td><td>%s ~%%%d</td></tr>" % (
                     g["no"], g["X"], g["Y"], g["d"], renk[s], s, len(g["hatlar"]), e(", ".join(g["hatlar"])),
                     e(g["sekil"]), e(g["tip"]), g["olasilik"]))
    p.append("</table>")
    if os.path.exists(os.path.join(out, "hedef_haritasi.png")):
        p.append("<h2>Hedef haritasi</h2><img src='hedef_haritasi.png'>")
        p.append("<h2>Derinlik dilimleri</h2><img src='derinlik_dilimleri.png'>")
    p.append("<h2>Butun hatlar</h2><img src='tum_hatlar.png'>")
    for h in hatlar:
        p.append("<h2>%s  -  %d anomali%s</h2><img src='hat_%s.png'>" % (
            e(h["ad"]), len(h["anomaliler"]), " (zigzag: soldan saga cevrildi)" if h["cevrildi"] else "", e(h["ad"])))
        if h["anomaliler"]:
            p.append("<table><tr><th>No</th><th>x (m)</th><th>Derinlik</th><th>Guc</th><th>Genislik</th><th>Sekil</th><th>Tip tahmini</th></tr>")
            for a in h["anomaliler"]:
                p.append("<tr><td>%s</td><td>%.2f</td><td><b>%.2f m</b></td><td><span class='etk' style='background:%s'>%s</span></td>"
                         "<td>%.2f m</td><td>%s</td><td>%s ~%%%d</td></tr>" % (
                             e(a["no"]), a["x_m"], a["d"], renk[a["sinif"]], a["sinif"], a["genislik_m"],
                             e(a["sekil"]), e(a["tip"]), a["olasilik"]))
            p.append("</table>")
    p.append("<pre>%s</pre></body></html>" % e("\n".join(sat[-2:])))
    with open(os.path.join(out, "rapor.html"), "w", encoding="utf-8") as f:
        f.write("\n".join(p))


# ===========================================================================
#  NOKTA VERILERI: GR-4 (2B tarama) ve PROTON (.dat X,Y,Z,Data kure noktalari)
# ===========================================================================

def tablo_oku(yol):
    """CSV / DAT / TXT: ayirici, ondalik virgul ve baslik satirini kendisi bulur."""
    with open(yol, "r", encoding="utf-8", errors="replace") as f:
        satirlar = [x.strip() for x in f if x.strip()]
    if not satirlar:
        return None, []
    ornek = satirlar[min(len(satirlar) - 1, 5)]
    if ";" in ornek:
        ayir = ";"
    elif "\t" in ornek:
        ayir = "\t"
    elif ornek.count(",") >= 2 and not re.search(r"\d,\d+\s*$", ornek.replace(" ", "")) or ornek.count(",") >= 3:
        ayir = ","
    else:
        ayir = None  # bosluk
    basliklar = []
    veri = []
    for x in satirlar:
        parca = [t.strip().strip('"') for t in (x.split(ayir) if ayir else x.split())]
        sayilar = []
        for t in parca:
            if t == "":
                continue
            t2 = t.replace(",", ".") if ayir != "," else t
            try:
                sayilar.append(float(t2))
            except ValueError:
                sayilar = None
                break
        if sayilar is None:
            if not veri:
                basliklar = parca
            continue
        if sayilar:
            veri.append(sayilar)
    if not veri:
        return None, basliklar
    n = max(set(len(r) for r in veri), key=lambda k: sum(1 for r in veri if len(r) == k))
    A = np.array([r for r in veri if len(r) == n], float)
    return A, basliklar


def nokta_tipi(yol, A, basliklar):
    ad = os.path.basename(yol).lower()
    bas = " ".join(basliklar).lower()
    if any(k in ad for k in ("proton", "elic", "kure", "küre")):
        return "proton"
    if any(k in ad for k in ("gr4", "gr-4", "gr_4", "groundtech", "conrad")):
        return "gr4"
    if A is None or A.ndim != 2:
        return None
    # her X,Y bir kez geciyorsa 2B harita (GR-4 / gradiometre), Z sutunu olsa bile
    if A.shape[1] >= 3 and len({(round(a, 4), round(b, 4)) for a, b in A[:, :2]}) == A.shape[0]:
        return "gr4"
    if A.shape[1] >= 4:
        z_tekil = len(np.unique(np.round(A[:, 2], 4)))
        if 3 < z_tekil < A.shape[0] / 3 and ("data" in bas or len(np.unique(np.round(A[:, 0], 4))) < A.shape[0] / 3):
            return "proton"
    if A.shape[1] >= 3 or A.shape[1] > 6:
        return "gr4"
    return None


def kayan_ort_2d(S, w):
    return yumusat2d(S, w, w)


def plan_dusur(S):
    """Bolgesel egimi (duzlem) cikar -> sadece yerel anomaliler kalir."""
    ny, nx = S.shape
    yy, xx = np.mgrid[0:ny, 0:nx]
    m = np.isfinite(S)
    A = np.c_[xx[m], yy[m], np.ones(m.sum())]
    c, *_ = np.linalg.lstsq(A, S[m], rcond=None)
    return S - (c[0] * xx + c[1] * yy + c[2])


# ---------------------------- GR-4 -----------------------------------------

def gr4_izgara(A, nokta_aralik, hat_aralik, desen, basliklar=None):
    """Veriyi (hat, nokta) izgarasina koyar. Dosyada x,y varsa onlari kullanir."""
    if 3 <= A.shape[1] <= 6:
        x, y = A[:, 0], A[:, 1]
        adlar = [str(t).strip().lower() for t in (basliklar or [])]
        adli = [i for i, t in enumerate(adlar) if i >= 2 and i < A.shape[1] and
                t in ("c", "v", "val", "value", "data", "deger", "değer", "signal", "sinyal", "nt", "mv")]
        if adli:
            vi = adli[0]
        else:  # deger sutunu: koordinat olmayan, en cok degisen sutun
            vi = max(range(2, A.shape[1]), key=lambda i: (len(np.unique(A[:, i])), np.std(A[:, i])))
        val = A[:, vi]
        ux, uy = np.unique(np.round(x, 6)), np.unique(np.round(y, 6))
        izgara_gibi = len(ux) * len(uy) <= 1.5 * len(x) and len(ux) > 1 and len(uy) > 1
        if izgara_gibi:
            dx_d = np.median(np.diff(ux))
            dy_d = np.median(np.diff(uy))
            indeks = abs(dx_d - 1) < 1e-6 and abs(dy_d - 1) < 1e-6
            S = np.full((len(uy), len(ux)), np.nan)
            ix = np.searchsorted(ux, np.round(x, 6))
            iy = np.searchsorted(uy, np.round(y, 6))
            S[iy, ix] = val
            if indeks:  # dosyada sira numarasi var -> senin aralikla metreye cevir
                xs = (ux - ux[0]) * nokta_aralik
                ys = (uy - uy[0]) * hat_aralik
                not_ = "dosyadaki x,y sira numarasi -> girdigin aralikla metre"
            elif abs(dx_d / (nokta_aralik * 100) - 1) < 0.2 or 5 <= dx_d <= 200:
                xs, ys = (ux - ux[0]) * 0.01, (uy - uy[0]) * 0.01
                not_ = "koordinatlar cm -> m"
            elif dx_d > 200:
                xs, ys = (ux - ux[0]) * 0.001, (uy - uy[0]) * 0.001
                not_ = "koordinatlar mm -> m"
            else:
                xs, ys = ux - ux[0], uy - uy[0]
                not_ = "dosyadaki x,y koordinatlari aynen (m)"
            # Z sutunu C'den mi hesaplanmis? (Z x C sabit)
            if A.shape[1] >= 4 and vi != 2:
                c = np.abs(A[:, 2] * A[:, vi]); c = c[(A[:, vi] != 0) & (A[:, 2] != 0)]
                ust = c[c > 10] if np.any(c > 10) else c
                if len(ust) >= 3 and np.all(np.abs(ust / np.median(ust) - 1) < 0.02):
                    not_ += ("; DIKKAT: Z sutunu olculmus derinlik DEGIL, cihaz Z = %d / C diye hesaplamis "
                             "(guclu sinyal = sig, zayif = derin). Voxler'daki 3B goruntu yaniltici, asil bilgi 2B haritada" % round(np.median(ust)))
            # bos hucreleri komsularla doldur
            if np.isnan(S).any():
                m = np.nanmedian(S)
                S = np.where(np.isnan(S), m, S)
            return S, xs, ys, "x=%d nokta, y=%d hat; deger sutunu %d; %s" % (len(ux), len(uy), vi + 1, not_)
        # siralı akis (koordinat yok gibi) -> asagida tek sutun gibi ele al
        A = val[:, None]
    if A.shape[1] > 6:  # matris: satir=hat, sutun=nokta
        S = A.copy()
    else:
        return None, None, None, "duzen anlasilamadi"
    if desen == "zigzag":
        S[1::2] = S[1::2, ::-1]
    xs = np.arange(S.shape[1]) * nokta_aralik
    ys = np.arange(S.shape[0]) * hat_aralik
    return S, xs, ys, "matris: %d hat x %d nokta (%s)" % (S.shape[0], S.shape[1], desen)


def gr4_anomaliler(R, xs, ys, R_ham=None):
    med = np.median(R)
    mad = np.median(np.abs(R - med)) * 1.4826 + 1e-12
    Z = (R - med) / mad
    dx = xs[1] - xs[0] if len(xs) > 1 else 0.3
    sonuc = []
    for isaret, ad in ((1, "+ (pozitif)"), (-1, "- (negatif)")):
        lab, n = etiketle(isaret * Z > 3.5)
        for k in range(1, n + 1):
            idx = np.argwhere(lab == k)
            zz = isaret * Z[idx[:, 0], idx[:, 1]]
            p = int(np.argmax(zz))
            iy, ix = idx[p]
            # yari-genislik (en kesitte tepe degerin yarisi) -> kaba derinlik
            kaynak = R_ham if R_ham is not None else R
            satir = isaret * (kaynak[iy] - np.median(kaynak))
            tepe = satir[ix]
            sol = ix
            while sol > 0 and satir[sol - 1] > tepe / 2:
                sol -= 1
            sag = ix
            while sag < len(satir) - 1 and satir[sag + 1] > tepe / 2:
                sag += 1
            # yarim yukseklik noktalarini dogrusal ara-degerle bul
            def kenar(i_ic, i_dis):
                if i_dis < 0 or i_dis >= len(satir):
                    return float(i_ic)
                a, b = satir[i_ic], satir[i_dis]
                return i_ic + (i_dis - i_ic) * (a - tepe / 2) / (a - b + 1e-12)
            fwhm = (kenar(sag, sag + 1) - kenar(sol, sol - 1)) * dx
            sonuc.append({"isaret": isaret, "ad": ad, "X": float(xs[ix]), "Y": float(ys[iy]),
                          "z": float(zz[p]), "deger": float(R[iy, ix]), "alan": len(idx),
                          "fwhm": fwhm, "derinlik": fwhm / 1.53})
    # dipol: + ve - yan yana -> demir/manyetik metal ipucu
    for a in sonuc:
        a["dipol"] = any(b["isaret"] != a["isaret"] and math.hypot(a["X"] - b["X"], a["Y"] - b["Y"]) <= max(1.6, 2.5 * a["derinlik"], 4 * dx)
                         for b in sonuc)
    sonuc.sort(key=lambda a: -a["z"])
    for i, a in enumerate(sonuc, 1):
        a["no"] = "G%d" % i
    return sonuc, Z


BASLIKLAR = {}


def gr4_seyrek(S, xs, ys):
    """Esik alti degerleri 0 yazilmis veri: sifir olmayan kumeleri dogrudan bul."""
    mx = float(np.max(np.abs(S))) or 1.0
    lab, n = etiketle(S != 0)
    an = []
    dx = (xs[1] - xs[0]) if len(xs) > 1 else 0.3
    dy = (ys[1] - ys[0]) if len(ys) > 1 else 0.3
    for k in range(1, n + 1):
        idx = np.argwhere(lab == k)
        vals = S[idx[:, 0], idx[:, 1]]
        p = int(np.argmax(np.abs(vals)))
        iy, ix = idx[p]
        tepe = float(vals[p])
        an.append({"isaret": 1 if tepe >= 0 else -1, "ad": "+ (pozitif)" if tepe >= 0 else "- (negatif)",
                   "X": float(xs[ix]), "Y": float(ys[iy]), "z": 10 * abs(tepe) / mx, "deger": tepe,
                   "alan": len(idx), "fwhm": float("nan"), "derinlik": float("nan")})
    for a in an:
        a["dipol"] = any(b["isaret"] != a["isaret"] and math.hypot(a["X"] - b["X"], a["Y"] - b["Y"]) <= 1.0 for b in an)
    an.sort(key=lambda a: -abs(a["deger"]) * math.sqrt(a["alan"]))
    for i, a in enumerate(an, 1):
        a["no"] = "G%d" % i
    return an, 10 * S / mx


def gr4_main(klasor, dosyalar, oto, kayitli):
    yaz("")
    yaz("#" * 70)
    yaz("#  GR-4  -  %d dosya" % len(dosyalar))
    yaz("#" * 70)
    na = kayitli.get("gr4_nokta", 0.30)
    ha = kayitli.get("gr4_hat", 0.30)
    desen = kayitli.get("gr4_desen", "zigzag")
    yaz("  Nokta araligi %.2f m, hat araligi %.2f m, desen %s (baslangic sol alt)" % (na, ha, desen))
    if not oto:
        s = sor("  Nokta araligi (m) [Enter=%.2f]: " % na)
        na = sayi_oku(s) or na
        s = sor("  Hat araligi (m) [Enter=%.2f]: " % ha)
        ha = sayi_oku(s) or ha
        s = sor("  Desen Z/P (sadece dosyada koordinat yoksa onemli) [Enter=%s]: " % desen).upper()
        desen = "zigzag" if s.startswith("Z") else ("paralel" if s.startswith("P") else desen)
    kayitli.update({"gr4_nokta": na, "gr4_hat": ha, "gr4_desen": desen})
    out = os.path.join(klasor, SONUC_KLASORU)
    os.makedirs(out, exist_ok=True)
    rapor = []
    for f, A in dosyalar:
        S, xs, ys, not_ = gr4_izgara(A, na, ha, desen, BASLIKLAR.get(f))
        if S is None:
            yaz("  ! %s: %s" % (f, not_))
            continue
        yaz("  %s: %s" % (f, not_))
        yaz("     Alan: %.2f m x %.2f m" % (xs[-1], ys[-1]))
        sifir = float(np.mean(S == 0))
        if sifir > 0.5:
            not_ += ("; noktalarin %%%d'i tam 0 (cihaz esik alti degerleri silmis): egim cikarma yapilmadi, "
                     "sifir olmayan kumeler dogrudan listelendi, derinlik hesaplanamaz" % round(100 * sifir))
            yaz("     " + not_.split("; ", 1)[-1])
            an, Z = gr4_seyrek(S, xs, ys)
        else:
            R0 = plan_dusur(S)
            R = kayan_ort_2d(R0, 3) if min(R0.shape) >= 5 else R0
            an, Z = gr4_anomaliler(R, xs, ys, R0)
        ad = os.path.splitext(f)[0]
        fig, axs = plt.subplots(1, 2, figsize=(14, 6.2))
        ext = [xs[0], xs[-1], ys[0], ys[-1]]
        axs[0].imshow(S, origin="lower", cmap="jet", extent=ext, aspect="equal")
        axs[0].set_title("%s - ham deger" % ad)
        lim = np.percentile(np.abs(Z), 99.5)
        axs[1].imshow(Z, origin="lower", cmap="RdBu_r", vmin=-lim, vmax=lim, extent=ext, aspect="equal")
        axs[1].set_title("egim cikarilmis: kirmizi = +, mavi = -")
        for a in an:
            axs[1].plot(a["X"], a["Y"], "o", mfc="none", mec="k", ms=12, mew=1.5)
            axs[1].text(a["X"], a["Y"], " " + a["no"], fontsize=9, fontweight="bold")
        for ax in axs:
            ax.set_xlabel("X (m)")
            ax.set_ylabel("Y (m)")
        plt.tight_layout()
        fig.savefig(os.path.join(out, "gr4_%s.png" % ad), dpi=120)
        plt.close(fig)
        rapor.append("=== GR-4 %s  (%s) ===" % (f, not_))
        rapor.append("No   X(m)  Y(m)  isaret        guc   kaba derinlik  not")
        for a in an:
            guc = "GUCLU" if a["z"] > 12 else ("ORTA" if a["z"] > 6 else "ZAYIF")
            rapor.append("%-4s %5.2f %5.2f  %-12s %-5s  %s        %s" % (
                a["no"], a["X"], a["Y"], a["ad"], guc,
                ("~%.2f m" % a["derinlik"]) if a["derinlik"] == a["derinlik"] else ("tepe %.2f, %d nokta" % (a["deger"], a["alan"])),
                "dipol (+/- yan yana): demir/manyetik metal olabilir" if a["dipol"] else ""))
        for a in an[:6]:
            yaz("     %-4s X=%.2f Y=%.2f  %s  %s%s" % (
                a["no"], a["X"], a["Y"], a["ad"],
                ("derinlik~%.2f m" % a["derinlik"]) if a["derinlik"] == a["derinlik"] else ("tepe %.2f, %d nokta" % (a["deger"], a["alan"])),
                "  DIPOL" if a["dipol"] else ""))
    rapor.append("NOT: GR-4 derinligi yari-genislik kuraliyla KABA tahmindir (nokta kaynak varsayimi).")
    with open(os.path.join(out, "gr4_rapor.txt"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(rapor))
    return rapor


# ---------------------------- PROTON ---------------------------------------

def proton_main(klasor, dosyalar, oto, kayitli):
    yaz("")
    yaz("#" * 70)
    yaz("#  PROTON (.dat X,Y,Z,Data)  -  %d dosya" % len(dosyalar))
    yaz("#" * 70)
    kat = kayitli.get("proton_katsayi", 1.0)
    kat_not = kayitli.get("proton_katsayi_not", "duzeltme yok")
    yaz("  Derinlik duzeltme katsayisi: %.3f  (%s)" % (kat, kat_not))
    yaz("  (28-11 kup: HAVA ayari 8.68 m gosterdi, MIL 1.74 m, kazida 5.0 m cikti")
    yaz("   -> HAVA ile cekilen icin 0.576, MIL ile cekilen icin 2.874)")
    if not oto:
        s = sor("  Cekimde zemin ayari neydi? H=hava  M=mil  K=kalibrasyon gir  Enter=ayni kalsin: ").upper()
        if s.startswith("H"):
            kat, kat_not = 5.0 / 8.68, "28-11 kup kalibrasyonu (HAVA)"
        elif s.startswith("M"):
            kat, kat_not = 5.0 / 1.74, "28-11 kup kalibrasyonu (MIL)"
        elif s.startswith("K"):
            g = sayi_oku(sor("    Program kac metre gosterdi? "))
            r = sayi_oku(sor("    Kazida gercek kac metre? "))
            if g and r:
                kat, kat_not = r / g, "elle kalibrasyon %.2f -> %.2f m" % (g, r)
    kayitli.update({"proton_katsayi": kat, "proton_katsayi_not": kat_not})
    out = os.path.join(klasor, SONUC_KLASORU)
    os.makedirs(out, exist_ok=True)
    rapor = ["Derinlik katsayisi %.3f (%s)" % (kat, kat_not)]
    for f, A in dosyalar:
        X, Y, Zc, D = A[:, 0], A[:, 1], A[:, 2], A[:, 3]
        derin = np.abs(Zc) * kat
        med = np.median(D)
        mad = np.median(np.abs(D - med)) * 1.4826 + 1e-12
        z = (D - med) / mad
        # guclu noktalar ve kumeleme
        esik = max(4.0, float(np.percentile(np.abs(z), 98)))
        sec = np.where(np.abs(z) > esik)[0]
        sec = sec[np.argsort(-np.abs(z[sec]))][:2000]
        ux = np.unique(np.round(X, 4))
        adim = float(np.median(np.diff(ux))) if len(ux) > 1 else 1.0
        olcek = max(max(np.ptp(X), np.ptp(Y), 1e-6) / 15, 2.5 * adim)
        kume = []
        for i in sec:
            for kk in kume:
                j = kk[0]
                if np.sign(z[i]) == np.sign(z[j]) and math.hypot(X[i] - X[j], Y[i] - Y[j]) <= olcek \
                        and abs(derin[i] - derin[j]) <= max(olcek, 0.15 * derin[j] + 0.2):
                    kk.append(i)
                    break
            else:
                kume.append([i])
        hedef = []
        for kk in kume:
            j = kk[0]
            hedef.append({"X": float(X[j]), "Y": float(Y[j]), "d": float(derin[j]), "z": float(z[j]),
                          "deger": float(D[j]), "nokta": len(kk)})
        hedef.sort(key=lambda h: -abs(h["z"]) * (1 + 0.05 * min(h["nokta"], 20)))
        hedef = hedef[:25]
        zref = abs(hedef[0]["z"]) if hedef else 1.0
        for h in hedef:
            r = abs(h["z"]) / zref
            h["guc"] = "GUCLU" if r >= 0.6 and h["nokta"] >= 3 else ("ORTA" if r >= 0.35 and h["nokta"] >= 2 else "ZAYIF")
        ad = os.path.splitext(f)[0]
        fig = plt.figure(figsize=(14, 6.5))
        ax1 = fig.add_subplot(1, 2, 1)
        # ustten: her X,Y sutununda en guclu (isaretli) deger
        anahtar = np.round(X, 3) + 1j * np.round(Y, 3)
        sira = np.lexsort((-np.abs(z), anahtar.imag, anahtar.real))
        _, ilk = np.unique(anahtar[sira], return_index=True)
        tep = sira[ilk]
        sc = ax1.scatter(X[tep], Y[tep], c=z[tep], cmap="RdBu_r", s=14, marker="s", vmin=-esik * 2, vmax=esik * 2)
        for i, h in enumerate(hedef, 1):
            h["no"] = "P%d" % i
        for h in hedef[:12]:
            ax1.plot(h["X"], h["Y"], "o", mfc="none", mec="k", ms=12)
            ax1.text(h["X"], h["Y"], " %s %.2fm" % (h["no"], h["d"]), fontsize=8, fontweight="bold")
        ax1.set_title("%s - ustten gorunum (tum derinlikler)" % ad)
        ax1.set_xlabel("X")
        ax1.set_ylabel("Y")
        ax1.set_aspect("equal")
        plt.colorbar(sc, ax=ax1, shrink=0.8)
        ax2 = fig.add_subplot(1, 2, 2)
        ax2.scatter(X, derin, c=z, cmap="RdBu_r", s=6, vmin=-esik * 2, vmax=esik * 2)
        for h in hedef[:12]:
            ax2.plot(h["X"], h["d"], "o", mfc="none", mec="k", ms=12)
            ax2.text(h["X"], h["d"], " " + h["no"], fontsize=8)
        ax2.invert_yaxis()
        ax2.set_title("yandan gorunum (duzeltilmis derinlik, m)")
        ax2.set_xlabel("X")
        ax2.set_ylabel("Derinlik (m)")
        plt.tight_layout()
        fig.savefig(os.path.join(out, "proton_%s.png" % ad), dpi=120)
        plt.close(fig)
        yaz("  %s: %d nokta, %d hedef" % (f, len(D), len(hedef)))
        rapor.append("=== PROTON %s  (%d nokta) ===" % (f, len(D)))
        for h in hedef:
            rapor.append("%-4s X=%7.2f Y=%7.2f  derinlik %.2f m  %-5s deger %.3f  %s  (%d nokta)" % (
                h["no"], h["X"], h["Y"], h["d"], h["guc"], h["deger"], "+" if h["z"] > 0 else "-", h["nokta"]))
        for h in hedef[:6]:
            yaz("     %-4s X=%.2f Y=%.2f  derinlik %.2f m  %-5s %s" % (h["no"], h["X"], h["Y"], h["d"], h["guc"], "+" if h["z"] > 0 else "-"))
    with open(os.path.join(out, "proton_rapor.txt"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(rapor))
    return rapor


# ---------------------------- ANA ------------------------------------------

def main():
    oto = "--oto" in sys.argv
    yaz("=" * 70)
    yaz("  GPR OTOMATIK  v%s  -  GPR + GR-4 + Proton, ayarlari kendisi okur" % VERSIYON)
    yaz("=" * 70)
    klasor = klasor_sec()
    if not klasor or not os.path.isdir(klasor):
        yaz("Klasor bulunamadi.")
        return
    yaz("Klasor: " + klasor)
    kayitli, _ = ayar_oku(klasor)
    acilacak = None
    if any(f.lower().endswith((".sgy", ".segy")) for f in os.listdir(klasor)):
        acilacak = gpr_main(klasor, oto)
        kayitli, _ = ayar_oku(klasor)  # GPR kendi ayarlarini yazdi
    gr4, pro = [], []
    for f in sorted(os.listdir(klasor), key=dogal_sira):
        if not f.lower().endswith((".csv", ".dat", ".txt")) or f == AYAR_DOSYASI:
            continue
        try:
            A, bas = tablo_oku(os.path.join(klasor, f))
        except Exception as ex:
            yaz("  ! %s okunamadi: %s" % (f, ex))
            continue
        tip = nokta_tipi(os.path.join(klasor, f), A, bas)
        BASLIKLAR[f] = bas
        if tip == "gr4":
            gr4.append((f, A))
        elif tip == "proton":
            pro.append((f, A))
    if gr4:
        gr4_main(klasor, gr4, oto, kayitli)
    if pro:
        proton_main(klasor, pro, oto, kayitli)
    if gr4 or pro:
        ayar_yaz(klasor, kayitli)
    if acilacak is None and not gr4 and not pro:
        yaz("Bu klasorde .sgy, GR-4 .csv/.dat veya Proton .dat bulunamadi.")
        return
    yaz("\nSonuclar: " + os.path.join(klasor, SONUC_KLASORU))
    if not oto:
        try:
            hedef = acilacak or os.path.join(klasor, SONUC_KLASORU)
            webbrowser.open("file:///" + hedef.replace("\\", "/"))
        except Exception:
            pass


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        pass
    except Exception as ex:
        import traceback
        traceback.print_exc()
        yaz("\nHATA: %s" % ex)
    if "--oto" not in sys.argv:
        try:
            input("\nKapatmak icin Enter...")
        except Exception:
            pass
