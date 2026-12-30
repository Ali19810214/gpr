#!/usr/bin/env python3
# PROTON_BIRLESIK_KUR.pyw yapar: tek dosya, cift tikla -> programi kurar / yeniler. Kullanim: python3 araclar/kur_yap.py CIKTI
import base64, io, os, re, sys, zipfile
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "PC_PROGRAMLAR", "PROTON_BIRLESIK")
b = io.BytesIO()
with zipfile.ZipFile(b, "w", zipfile.ZIP_DEFLATED) as z:
    for d, _, fs in os.walk(K):
        for f in sorted(fs):
            y = os.path.join(d, f)
            if "__pycache__" not in y: z.write(y, os.path.relpath(y, K).replace(os.sep, "/"))
S = re.search(r'^SURUM = "([^"]+)"', open(os.path.join(K, "PROTON_BIRLESIK.pyw"), encoding="utf-8").read(), re.M).group(1)
KOD = r'''# -*- coding: utf-8 -*-
"""PROTON BIRLESIK @S@ kurulum: cift tikla. Eski surum SURUMLER klasorune yedeklenir; kalibrasyon ve cekimlere dokunulmaz."""
import base64, datetime, io, os, shutil, subprocess, sys, time, urllib.request, zipfile
def klasor_bul():
    ps = ("[Console]::OutputEncoding=[Text.Encoding]::UTF8;$w=New-Object -ComObject WScript.Shell;"
          "foreach($d in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){"
          "$l=Join-Path $d 'PROTON BIRLESIK.lnk';if(Test-Path -LiteralPath $l){$w.CreateShortcut($l).WorkingDirectory}};"
          "Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'PROTON BIRLESIK';Join-Path $env:USERPROFILE 'Documents\\PROTON BIRLESIK'")
    kod = base64.b64encode(ps.encode("utf-16-le")).decode()
    r = subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", kod],
                       capture_output=True, creationflags=0x08000000, timeout=60)
    L = [x.strip() for x in r.stdout.decode("utf-8", "ignore").splitlines() if x.strip()]
    for k in L:
        if os.path.isfile(os.path.join(k, "PROTON_BIRLESIK.pyw")): return k
    return L[-1] if L else os.path.join(os.path.expanduser("~"), "Documents", "PROTON BIRLESIK")
def kur(k):
    try: urllib.request.urlopen("http://127.0.0.1:8769/api/kapat", timeout=2).read(); time.sleep(2.5)
    except Exception: pass
    z = zipfile.ZipFile(io.BytesIO(base64.b64decode(VERI)))
    yedek = os.path.join(k, "SURUMLER", "KURULUM_" + datetime.datetime.now().strftime("%Y%m%d_%H%M%S"))
    adlar = [a for a in z.namelist() if not (a == "kalibrasyon.json" and os.path.isfile(os.path.join(k, a)))]
    for a in adlar:
        y = os.path.join(k, *a.split("/"))
        if os.path.isfile(y):
            h = os.path.join(yedek, *a.split("/")); os.makedirs(os.path.dirname(h), exist_ok=True); shutil.copy2(y, h)
    for a in adlar:
        y = os.path.join(k, *a.split("/")); os.makedirs(os.path.dirname(y), exist_ok=True)
        with open(y + ".yeni", "wb") as f: f.write(z.read(a))
    for a in adlar:
        y = os.path.join(k, *a.split("/")); os.replace(y + ".yeni", y)
def pencere(b, m, renk):
    import tkinter as tk
    w = tk.Tk(); w.title("PROTON BIRLESIK @S@"); w.attributes("-topmost", True)
    tk.Label(w, text=b, font=("Segoe UI", 20, "bold"), fg=renk, padx=30, pady=10).pack()
    tk.Label(w, text=m, font=("Segoe UI", 12), padx=30, pady=10, wraplength=620).pack()
    tk.Button(w, text="Tamam", font=("Segoe UI", 12), command=w.destroy, padx=20).pack(pady=12); w.mainloop()
def main():
    try:
        k = klasor_bul(); kur(k)
        subprocess.Popen([sys.executable, os.path.join(k, "PROTON_BIRLESIK.pyw")], cwd=k)
        pencere("KURULDU ✓  @S@", "Program açılıyor. Klasör: " + k, "#1a7f37")
    except Exception as e:
        pencere("KURULAMADI", str(e), "#b42318")
VERI = "@V@"
if __name__ == "__main__": main()
'''
open(sys.argv[1], "w", encoding="utf-8").write(KOD.replace("@S@", S).replace("@V@", base64.b64encode(b.getvalue()).decode())); print(S, os.path.getsize(sys.argv[1]))
