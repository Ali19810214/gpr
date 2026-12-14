# -*- coding: utf-8 -*-
"""
PROTON_KUREYE_OYNAT  -  Telefondaki KURE+ kaydini (zip) ya da PC'deki Proton Cekim / PROTON PRO
cekimini ORIJINAL Proton ELIC Kure programina CIHAZ GIBI oynatir. Kure cekimi canli geliyormus
gibi gorur, kendi kuresini cizer; orada KAYDET ile kendi .elic dosyasini da yaparsin.

Neden boyle: Kure'nin "Ac" penceresi SADECE sifreli .elic aciyor (Voxler .dat sadece kaydetmede).
Ama Kure cihazi COM portundan okuyor. Iki ucu birbirine bagli SANAL COM cifti (com0com) ile bu arac
bir uca cihazin satirlarini yazar, Kure obur uctan okur.

Kullanim:
  1) Proton ELIC Kure'yi ac, port olarak COM21 sec, BASLA'ya bas.
  2) Bu aracta kaydi sec (telefondan gelen KURE+ zip'leri Indirilenler / Telegram klasorunden
     kendiliginden listelenir; yoksa "DOSYA SEC" ile zip'i goster), OYNAT'a bas.
  com0com yoksa "COM0COM KUR" dugmesi bir kez kurar (Windows "Evet" sorar).

SURUM GECMISI
1.0 (26.11.2026) PC cekimlerini sanal port ile Kure'ye oynatma.
1.1 (14.12.2026) Telefondaki KURE+ kayitlari (zip) dogrudan acilir; Indirilenler ve Telegram
    klasorundeki KURE+ zip'leri kendiliginden listelenir; DOSYA SEC dugmesi; termal satirlar
    tam uzunlukta oynatilir; com0com yoksa COM0COM KUR dugmesi; Kure baglaninca bekleyip baslar;
    TEKRARLA secenegi; surum ekranda; ilk acilista masaustune simge.
"""
import csv
import io
import math
import os
import subprocess
import sys
import threading
import time
import zipfile

SURUM = "1.1"
ANA = os.path.dirname(os.path.abspath(__file__))
KAYIT = os.path.join(ANA, "PROTON_CEKIMLER")
KUREPLUS = os.path.join(KAYIT, "KURE_PLUS")
CSVAD = "veri_tum_olcumler.csv"
GIZLI = 0x08000000  # CREATE_NO_WINDOW

try:
    import serial
    import serial.tools.list_ports
except ImportError:
    serial = None


# ---------------------------------------------------------------- kayitlari bul
def _zip_csv(yol):
    """zip icinde veri_tum_olcumler.csv varsa onun adini dondur."""
    try:
        with zipfile.ZipFile(yol) as z:
            for n in z.namelist():
                if n.replace("\\", "/").split("/")[-1] == CSVAD:
                    return n
    except Exception:
        pass
    return None


def _indirme_klasorleri():
    ev = os.path.expanduser("~")
    adaylar = [os.path.join(ev, "Downloads"), os.path.join(ev, "Downloads", "Telegram Desktop"),
               os.path.join(ev, "OneDrive", "Downloads"), os.path.join(ev, "Documents", "Telegram Desktop"),
               KAYIT, KUREPLUS]
    return [k for k in adaylar if os.path.isdir(k)]


def kureplus_zipleri():
    out = []
    for k in _indirme_klasorleri():
        try:
            for a in os.listdir(k):
                if a.lower().endswith(".zip"):
                    y = os.path.join(k, a)
                    if os.path.getsize(y) < 60_000_000 and _zip_csv(y):
                        out.append(y)
        except Exception:
            pass
    out = list(dict.fromkeys(out))
    out.sort(key=lambda y: os.path.getmtime(y), reverse=True)
    return out[:40]


def cekimler():
    """Liste: (gorunen ad, yol). yol = klasor (icinde csv) ya da zip."""
    liste = []
    for y in kureplus_zipleri():
        liste.append((f"[TELEFON KURE+]  {os.path.basename(y)[:-4]}", y))
    dis = []
    try:
        import json as _j
        with open(os.path.join(ANA, "kayit_yerleri.json"), encoding="utf-8") as f:
            dis = [p for p in _j.load(f) if isinstance(p, str) and os.path.isfile(os.path.join(p, CSVAD))]
    except Exception:
        pass
    if len(sys.argv) > 1 and os.path.isabs(sys.argv[1]) and sys.argv[1] not in dis and \
            (os.path.isfile(os.path.join(sys.argv[1], CSVAD)) or _zip_csv(sys.argv[1])):
        dis.insert(0, sys.argv[1])
    for p in dis:
        liste.append((f"[PC]  {os.path.basename(p.rstrip(os.sep))}", p))
    if os.path.isdir(KAYIT):
        ic = sorted([d for d in os.listdir(KAYIT)
                     if d.startswith("cekim_") and os.path.isfile(os.path.join(KAYIT, d, CSVAD))], reverse=True)
        for d in ic:
            liste.append((f"[PC]  {d}", os.path.join(KAYIT, d)))
    return liste


# ---------------------------------------------------------------- oku
def oku(yol):
    """(baslik, satirlar) - csv.reader ile; zip ise icinden."""
    if os.path.isfile(yol) and yol.lower().endswith(".zip"):
        with zipfile.ZipFile(yol) as z:
            metin = z.read(_zip_csv(yol)).decode("utf-8-sig", "replace")
    else:
        with open(os.path.join(yol, CSVAD), encoding="utf-8-sig", errors="replace") as f:
            metin = f.read()
    r = list(csv.reader(io.StringIO(metin), delimiter=";"))
    if not r:
        return [], []
    return [h.strip() for h in r[0]], [x for x in r[1:] if x]


def _sayi(v):
    try:
        float(v)
        return True
    except (TypeError, ValueError):
        return False


def satirlar(baslik, rows):
    """(zaman_sn, b'satir\\r\\n') listesi: cihazin gonderdigi ham satirlar.
    Termal satirlar (79 sayi) baslikdan uzun olur: fazla sutunlar da ham sayidir."""
    if "ham_1" not in baslik:
        return []
    i1 = baslik.index("ham_1")
    nh = sum(1 for h in baslik if h.startswith("ham_"))
    iz = baslik.index("zaman") if "zaman" in baslik else 0
    out = []
    for x in rows:
        fazla = max(0, len(x) - len(baslik))
        p = [v for v in x[i1:i1 + nh + fazla] if v not in ("", None)]
        if not all(_sayi(v) for v in p):
            p = p[:nh]
            p = [v for v in p if _sayi(v)]
        if len(p) < 12:
            continue
        try:
            t = float(x[iz] or 0)
            s = ",".join(str(int(round(float(v)))) for v in p)
        except (ValueError, IndexError):
            continue
        out.append((t, (s + "\r\n").encode("ascii")))
    out.sort(key=lambda a: a[0])
    return out


def dat_yaz(yol, baslik, rows):
    """Her kaydin yanina PROTON_KURE/<ad>.dat (Voxler) yazar; zip ise KURE_PLUS klasorune."""
    if os.path.isfile(yol):
        hedef = os.path.join(KUREPLUS, os.path.basename(yol)[:-4][:60])
    else:
        hedef = os.path.join(yol, "PROTON_KURE")
    os.makedirs(hedef, exist_ok=True)
    ad = os.path.basename(yol.rstrip(os.sep))
    ad = ad[:-4] if ad.lower().endswith(".zip") else ad
    dosya = os.path.join(hedef, ad[:60] + ".dat")
    try:
        iy, ie, iv = baslik.index("pusula_yon"), baslik.index("egim"), baslik.index("en_guclu_sinyal")
    except ValueError:
        return None
    with open(dosya, "w", encoding="utf-8") as f:
        f.write('"X"\t"Y"\t"Z"\t"Data"\n')
        for x in rows:
            try:
                az, el = math.radians(float(x[iy])), math.radians(float(x[ie]))
                v = float(x[iv] or 0)
            except (IndexError, ValueError):
                continue
            f.write(f"{-300 * math.cos(el) * math.cos(az):.4f}\t{300 * math.sin(el):.4f}\t"
                    f"{300 * math.cos(el) * math.sin(az):.4f}\t{v:.3f}\n")
    return dosya


# ---------------------------------------------------------------- portlar
def portlar():
    if serial is None:
        return []
    out = []
    for p in serial.tools.list_ports.comports():
        t = f"{p.description} {p.hwid}"
        sanal = any(k in t.upper() for k in ("COM0COM", "CNCA", "CNCB", "VIRTUAL", "SANAL", "NULL-MODEM"))
        out.append((p.device, p.description, sanal))
    out.sort(key=lambda a: (not a[2], a[0] != "COM20", int("".join(c for c in a[0] if c.isdigit()) or 0)))
    return out


class Oynatici(threading.Thread):
    def __init__(self, port, sat, hiz, tekrar, ilerle, bitti, bilgi):
        super().__init__(daemon=True)
        self.port, self.sat, self.hiz, self.tekrar = port, sat, hiz, tekrar
        self.ilerle, self.bitti, self.bilgi = ilerle, bitti, bilgi
        self.dur = False

    def run(self):
        hata = None
        try:
            s = serial.Serial(self.port, 115200, timeout=0, write_timeout=2)
            try:
                # Kure obur ucu acinca com0com DSR'yi yakar: en cok 15 sn bekle
                bas = time.time()
                while not self.dur and time.time() - bas < 15:
                    try:
                        if s.dsr or s.cts:
                            break
                    except Exception:
                        break
                    self.bilgi(f"Kure bekleniyor ({15 - int(time.time() - bas)} sn)... Kure'de COM21 + BASLA")
                    time.sleep(0.3)
                tur = 0
                while not self.dur:
                    tur += 1
                    bas = time.time()
                    t0 = self.sat[0][0]
                    for i, (t, b) in enumerate(self.sat):
                        if self.dur:
                            break
                        bekle = bas + (t - t0) / self.hiz - time.time()
                        if bekle > 0:
                            time.sleep(bekle)
                        s.write(b)
                        if i % 10 == 0:
                            self.ilerle(i + 1, len(self.sat), tur)
                    self.ilerle(len(self.sat), len(self.sat), tur)
                    if not self.tekrar():
                        break
            finally:
                s.close()
        except Exception as e:
            hata = str(e)
        self.bitti(hata)


# ---------------------------------------------------------------- masaustu simgesi
def simge_yap():
    """Ilk acilista masaustune 'KURE+ ORIJINAL KUREYE OYNAT' simgesi (bir kez)."""
    isaret = os.path.join(ANA, "OYNAT_SIMGE_TAMAM.txt")
    if os.name != "nt" or os.path.exists(isaret):
        return
    pyw = sys.executable.replace("python.exe", "pythonw.exe")
    ico = os.path.join(ANA, "proton_pro.ico")
    ps = (
        "$w=New-Object -ComObject WScript.Shell;"
        "foreach($d in @([Environment]::GetFolderPath('Desktop'),"
        "(Join-Path $env:APPDATA 'Microsoft\\Windows\\Start Menu\\Programs'))){"
        "$s=$w.CreateShortcut((Join-Path $d 'KURE+ ORIJINAL KUREYE OYNAT.lnk'));"
        f"$s.TargetPath='{pyw}';$s.Arguments='\"{os.path.abspath(__file__)}\"';"
        f"$s.WorkingDirectory='{ANA}';$s.IconLocation='{ico}';$s.Save();$s.FullName}}"
    )
    try:
        r = subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", ps],
                           capture_output=True, text=True, timeout=40, creationflags=GIZLI)
        with open(isaret, "w", encoding="utf-8") as f:
            f.write(time.strftime("%Y-%m-%d %H:%M:%S") + "\n" + (r.stdout or "") + (r.stderr or "")[-400:])
        # simge olustuysa gecici .bat acici gereksiz: iki simge karistirmasin
        for satir in (r.stdout or "").splitlines():
            satir = satir.strip()
            if satir.lower().endswith(".lnk") and "start menu" not in satir.lower() and os.path.isfile(satir):
                bat = os.path.join(os.path.dirname(satir), "KURE+ ORIJINAL KUREYE OYNAT.bat")
                if os.path.isfile(bat):
                    os.remove(bat)
    except Exception:
        pass


# ---------------------------------------------------------------- arayuz
def arayuz():
    import tkinter as tk
    from tkinter import ttk, messagebox, filedialog

    k = tk.Tk()
    k.title(f"KURE+ / Proton cekimini ORIJINAL KURE'ye oynat  -  surum {SURUM}")
    k.geometry("760x560")
    f = ttk.Frame(k, padding=10)
    f.pack(fill="both", expand=True)

    kure_port = sys.argv[3] if len(sys.argv) > 3 else "COM21"
    tk.Label(f, text=f"ORIJINAL KURE'DE SECILECEK PORT:  {kure_port}   (COM3 degil)",
             font=("Segoe UI", 15, "bold"), fg="#b00000").pack(anchor="w", pady=(0, 4))
    tk.Label(f, text=f"surum {SURUM}: telefondaki KURE+ zip'leri dogrudan aciliyor",
             font=("Segoe UI", 9), fg="#555").pack(anchor="w")

    ust0 = ttk.Frame(f)
    ust0.pack(fill="x", pady=(6, 2))
    ttk.Label(ust0, text="1) Kaydi sec:", font=("Segoe UI", 10, "bold")).pack(side="left")
    lb = tk.Listbox(f, height=12, exportselection=False, font=("Segoe UI", 10))
    lb.pack(fill="both", expand=True)
    L = {"liste": []}

    def listele(sec_yol=None):
        L["liste"] = cekimler()
        if sec_yol and all(y != sec_yol for _, y in L["liste"]):
            L["liste"].insert(0, (f"[SECILEN]  {os.path.basename(sec_yol.rstrip(os.sep))}", sec_yol))
        lb.delete(0, "end")
        for a, _ in L["liste"]:
            lb.insert("end", a)
        if L["liste"]:
            i = 0
            hedef = sec_yol or (sys.argv[1] if len(sys.argv) > 1 else None)
            for j, (_, y) in enumerate(L["liste"]):
                if hedef and y == hedef:
                    i = j
                    break
            lb.selection_clear(0, "end")
            lb.selection_set(i)
            lb.see(i)

    def dosya_sec():
        y = filedialog.askopenfilename(
            title="KURE+ kaydini sec (telefondan gelen .zip)",
            initialdir=(_indirme_klasorleri() or [os.path.expanduser("~")])[0],
            filetypes=[("KURE+ kaydi", "*.zip"), ("Proton cekim tablosu", CSVAD), ("Hepsi", "*.*")])
        if not y:
            return
        if os.path.basename(y) == CSVAD:
            y = os.path.dirname(y)
        elif not _zip_csv(y):
            messagebox.showerror("Olmadi", "Bu zip'te veri_tum_olcumler.csv yok.\n"
                                           "KURE+'da Kaydet ile yapilan zip'i sec (.tpgz degil).")
            return
        listele(os.path.normpath(y))
        durum.set("Secildi: " + os.path.basename(y))

    ttk.Button(ust0, text="DOSYA SEC (zip)", command=dosya_sec).pack(side="right")
    ttk.Button(ust0, text="Listeyi yenile", command=lambda: listele()).pack(side="right", padx=6)

    ust = ttk.Frame(f)
    ust.pack(fill="x", pady=6)
    ttk.Label(ust, text="2) Sanal port:", font=("Segoe UI", 10, "bold")).pack(side="left")
    pv = tk.StringVar()
    cb = ttk.Combobox(ust, textvariable=pv, width=34, state="readonly")
    cb.pack(side="left", padx=6)
    hv = tk.StringVar(value="1x (gercek hiz)")
    ttk.Combobox(ust, textvariable=hv, width=14, state="readonly",
                 values=["1x (gercek hiz)", "2x", "0.5x"]).pack(side="left", padx=6)
    tv = tk.BooleanVar(value=False)
    ttk.Checkbutton(ust, text="TEKRARLA", variable=tv).pack(side="left", padx=6)

    pb = ttk.Progressbar(f, maximum=100)
    pb.pack(fill="x", pady=4)
    durum = tk.StringVar(value=f"3) Kure'yi ac, port {kure_port} sec, BASLA. Sonra burada OYNAT.")
    ttk.Label(f, textvariable=durum, wraplength=720, font=("Segoe UI", 10)).pack(anchor="w")

    alt = ttk.Frame(f)
    alt.pack(fill="x", pady=6)
    bk = ttk.Button(alt, text="COM0COM KUR (bir kez)")
    o = {"t": None}

    def kur():
        y = os.path.join(ANA, "KURE_KURULUM.pyw")
        if os.path.isfile(y):
            try:
                os.startfile(y)
                durum.set("Kurulum acildi: Windows sorarsa EVET de. Bitince 'Listeyi yenile' / portu sec.")
            except Exception as e:
                messagebox.showerror("Hata", str(e))
    bk.configure(command=kur)

    istek = sys.argv[2] if len(sys.argv) > 2 else "COM20"

    def portyenile():
        ps = portlar()
        cb["values"] = [f"{d}  -  {a}" + ("  (SANAL)" if s else "") for d, a, s in ps]
        if ps and not pv.get():
            idx = next((i for i, (d, _, _) in enumerate(ps) if d == istek), 0)
            cb.current(idx)
        if not any(s for _, _, s in ps):
            durum.set("Sanal COM cifti yok: once 'COM0COM KUR' dugmesine bas (bir kez).")
            bk.pack(side="right")
        else:
            bk.pack_forget()

    def ilerle(i, n, tur):
        k.after(0, lambda: (pb.configure(value=100 * i / max(n, 1)),
                            durum.set(f"Oynuyor: {i}/{n} satir" + (f"  (tur {tur})" if tur > 1 else ""))))

    def bilgi_yaz(m):
        k.after(0, lambda: durum.set(m))

    def bitti(hata):
        def g():
            o["t"] = None
            bo.configure(text="OYNAT")
            if hata:
                messagebox.showerror("Hata", f"Port acilamadi / yazilamadi:\n{hata}\n\n"
                                             f"Kure'de {kure_port} sectin mi? Bu portu baska program tutuyor olabilir.")
                durum.set("Hata: " + hata)
            else:
                durum.set("Bitti. Kure'de DURDUR'a basip istersen KAYDET ile .elic yap.")
        k.after(0, g)

    def oynat():
        if o["t"] is not None:
            o["t"].dur = True
            return
        if serial is None:
            messagebox.showerror("Eksik", "pyserial yok: pip install pyserial")
            return
        sec = lb.curselection()
        if not sec or not pv.get():
            messagebox.showinfo("Sec", "Kaydi ve portu sec.")
            return
        yol = L["liste"][sec[0]][1]
        try:
            baslik, rows = oku(yol)
        except Exception as e:
            messagebox.showerror("Okunamadi", str(e))
            return
        sat = satirlar(baslik, rows)
        if len(sat) < 10:
            messagebox.showerror("Bos", "Bu kayitta cihazin ham verisi yok (ham_1.. sutunlari bos).")
            return
        try:
            dat_yaz(yol, baslik, rows)
        except Exception:
            pass
        hiz = {"2x": 2.0, "0.5x": 0.5}.get(hv.get(), 1.0)
        port = pv.get().split("  -  ")[0].strip()
        o["t"] = Oynatici(port, sat, hiz, tv.get, ilerle, bitti, bilgi_yaz)
        o["t"].start()
        bo.configure(text="DURDUR")
        sure = (sat[-1][0] - sat[0][0]) / hiz
        durum.set(f"Basliyor... ({len(sat)} satir, yaklasik {sure:.0f} sn)")

    def bilgi():
        messagebox.showinfo("Nasil", __doc__)

    def kapat():
        if o["t"] is not None:
            o["t"].dur = True
        k.destroy()
        os._exit(0)  # arkada hicbir sey kalmasin, port tutulmasin

    bo = ttk.Button(alt, text="OYNAT", command=oynat)
    bo.pack(side="left", ipadx=20, ipady=6)
    ttk.Button(alt, text="BILGI", command=bilgi).pack(side="left", padx=8)
    ttk.Button(ust, text="Port yenile", command=portyenile).pack(side="left")
    k.protocol("WM_DELETE_WINDOW", kapat)
    for tus in ("<s>", "<S>"):
        k.bind(tus, lambda e: oynat() if o["t"] is None else None)
    for tus in ("<q>", "<Q>"):
        k.bind(tus, lambda e: setattr(o["t"], "dur", True) if o["t"] is not None else None)
    listele()
    portyenile()
    threading.Thread(target=simge_yap, daemon=True).start()
    k.mainloop()


if __name__ == "__main__":
    arayuz()
