# -*- coding: utf-8 -*-
"""PROTON PORTU BOSALT (1.1: PROTON BIRLESIK de kapatilir): arkada kalmis PROTON PRO / PROTON BIRLESIK / Proton Cekim / Kure'ye oynat
programlarini kapatir, COM portunu (Proton) serbest birakir. Orijinal Proton programi
hemen baglanabilsin diye. Cift tikla, 3 sn sonra kendisi kapanir."""
import os, subprocess, base64, time, urllib.request
def calis():
    for p in (8769, 8771, 8767, 8766):
        try: urllib.request.urlopen(f"http://127.0.0.1:{p}/api/kapat", timeout=1.5).read()
        except Exception: pass
    ps = ("$k=@();Get-CimInstance Win32_Process | Where-Object { $_.Name -like 'python*' -and "
          "$_.CommandLine -match 'PROTON_PRO\\.pyw|PROTON_BIRLESIK\\.pyw|PROTON_KUREYE_OYNAT\\.pyw|PROTON_CEKIM\\.py' -and "
          "$_.CommandLine -notmatch 'PROTON_KAPAT' } | ForEach-Object { try { Stop-Process -Id $_.ProcessId -Force; "
          "$k+=([IO.Path]::GetFileName(($_.CommandLine -replace '\"',' ').Trim().Split(' ')[-1])) } catch {} };$k -join ', '")
    time.sleep(3)                      # program portu ve Bluetooth bagini kendisi birakir
    kod = base64.b64encode(ps.encode("utf-16-le")).decode()
    try:
        r = subprocess.run(["powershell","-NoProfile","-NonInteractive","-ExecutionPolicy","Bypass","-EncodedCommand",kod],
                           capture_output=True, creationflags=0x08000000, timeout=40)
        return (r.stdout or b"").decode("utf-8","ignore").strip()
    except Exception as e:
        return "HATA " + str(e)
k = calis()
m = ("Kapatilan: " + k) if k and not k.startswith("HATA") else ("Arkada acik Proton programi yoktu." if not k else k)
try:
    import tkinter as tk
    w = tk.Tk(); w.title("PROTON PORTU BOSALT"); w.attributes("-topmost", True)
    tk.Label(w, text="PORT SERBEST ✓", font=("Segoe UI", 20, "bold"), fg="#1a7f37", padx=30, pady=10).pack()
    tk.Label(w, text=m + "\nOrijinal Proton programi simdi baglanabilir.", font=("Segoe UI", 12), padx=30, pady=10).pack()
    w.after(3500, w.destroy); w.mainloop()
except Exception:
    pass
