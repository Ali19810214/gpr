#!/usr/bin/env python3
# PROTON_BIRLESIK_KUR.cmd yapar: tek dosya, cift tikla -> programi kurar / yeniler (.pyw Alfa'da Not Defteri'nde aciliyor, o yuzden .cmd). Kullanim: python3 araclar/kur_yap.py CIKTI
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
def klasorler():
    """Calisan program, simgeler ve Belgeler: icinde PROTON_BIRLESIK.pyw olan HER kopya yenilenir."""
    ps = ("[Console]::OutputEncoding=[Text.Encoding]::UTF8;"
          "Get-CimInstance Win32_Process|Where-Object{$_.CommandLine -match 'PROTON_BIRLESIK\\.pyw'}|ForEach-Object{if($_.CommandLine -match '([A-Za-z]:\\\\[^\"]*)\\\\PROTON_BIRLESIK\\.pyw'){$matches[1]}};"
          "$w=New-Object -ComObject WScript.Shell;$y=@([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'),(Join-Path $env:APPDATA 'Microsoft\\Internet Explorer\\Quick Launch\\User Pinned\\TaskBar'));"
          "foreach($d in $y){Get-ChildItem -LiteralPath $d -Filter '*.lnk' -ErrorAction SilentlyContinue|ForEach-Object{$s=$w.CreateShortcut($_.FullName);if($s.Arguments -match '([A-Za-z]:\\\\[^\"]*)\\\\PROTON_BIRLESIK\\.pyw'){$matches[1]}}};"
          "Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'PROTON BIRLESIK';Join-Path $env:USERPROFILE 'Documents\\PROTON BIRLESIK'")
    kod = base64.b64encode(ps.encode("utf-16-le")).decode()
    r = subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", kod],
                       capture_output=True, creationflags=0x08000000, timeout=90)
    L = [x.strip() for x in r.stdout.decode("utf-8", "ignore").splitlines() if x.strip()]
    return sec(L) or [L[-1] if L else os.path.join(os.path.expanduser("~"), "Documents", "PROTON BIRLESIK")]
def sec(L):
    S = []
    for k in L:
        if os.path.isfile(os.path.join(k, "PROTON_BIRLESIK.pyw")) and "SURUMLER" not in k and not any(os.path.normcase(k) == os.path.normcase(x) for x in S): S.append(k)
    return S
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
        L = klasorler()
        for k in L: kur(k)
        pw = os.path.join(os.path.dirname(sys.executable), "pythonw.exe"); pw = pw if os.path.isfile(pw) else sys.executable
        subprocess.Popen([pw, os.path.join(L[0], "PROTON_BIRLESIK.pyw")], cwd=L[0])
        pencere("KURULDU ✓  @S@", "Program açılıyor. Klasör: " + "\n".join(L), "#1a7f37")
    except Exception as e:
        pencere("KURULAMADI", str(e), "#b42318")
VERI = "@V@"
if __name__ == "__main__": main()
'''
# toplu is basligi: python'u bulur (py, python, programin simgesi), govdeyi calistirir. ASCII ve CRLF sart.
BAS = r'''@echo off
setlocal
title PROTON BIRLESIK @S@ KURULUM
set "KUR=%~f0"
set "PY="
py -3 -c "import sys" >nul 2>nul && set "PY=py -3"
if not defined PY python -c "import sys" >nul 2>nul && set "PY=python"
if not defined PY for /f "delims=" %%p in ('powershell -NoProfile -Command "$w=New-Object -ComObject WScript.Shell;foreach($d in 'Desktop','Programs'){$l=Join-Path ([Environment]::GetFolderPath($d)) 'PROTON BIRLESIK.lnk';if(Test-Path $l){$w.CreateShortcut($l).TargetPath;break}}"') do set PY="%%p"
if not defined PY echo Python bulunamadi. Bu pencerenin resmini cekip gonderin.& pause & exit /b 1
echo PROTON BIRLESIK @S@ kuruluyor, bekleyin...
%PY% -c "import os;s=open(os.environ['KUR'],encoding='utf-8').read();exec(compile(s.split('#PYTHON'+'#',1)[1],'kur','exec'),{'__name__':'__main__'})"
if errorlevel 1 echo HATA: bu pencerenin resmini cekip gonderin.& pause
exit /b
#PYTHON#
'''
T = (BAS + KOD).replace("@S@", S).replace("@V@", base64.b64encode(b.getvalue()).decode())
open(sys.argv[1], "w", encoding="utf-8", newline="\r\n").write(T); print(S, os.path.getsize(sys.argv[1]))
