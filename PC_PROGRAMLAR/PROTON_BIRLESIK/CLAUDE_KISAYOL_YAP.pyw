# Claude masaustu uygulamasi icin masaustune dogrudan acilan kisayol yapar (Claude Setup'i her seferinde indirmesin).
import os, glob, shutil, subprocess, base64
ev = os.path.expanduser("~"); app = os.environ.get("APPDATA", ""); loc = os.environ.get("LOCALAPPDATA", "")
rapor = []
try:
    masa = subprocess.run(["powershell", "-NoProfile", "-Command", "[Environment]::GetFolderPath('Desktop')"],
                          capture_output=True, text=True, creationflags=0x08000000).stdout.strip() or os.path.join(ev, "Desktop")
except Exception:
    masa = os.path.join(ev, "Desktop")
hedef = os.path.join(masa, "Claude.lnk")
# 1) Baslat menusundeki Claude kisayolunu bul, kopyala
adaylar = []
for kok in (os.path.join(app, r"Microsoft\Windows\Start Menu\Programs"), r"C:\ProgramData\Microsoft\Windows\Start Menu\Programs"):
    adaylar += [p for p in glob.glob(os.path.join(kok, "**", "*.lnk"), recursive=True)
                if "claude" in os.path.basename(p).lower() and "setup" not in os.path.basename(p).lower()]
if adaylar:
    shutil.copy2(adaylar[0], hedef); rapor.append("Baslat menusunden kopyalandi: " + adaylar[0])
else:
    # 2) claude.exe'yi bul, kisayol olustur
    exe = None
    for p in [os.path.join(loc, "AnthropicClaude", "claude.exe"), os.path.join(loc, "Programs", "Claude", "Claude.exe"),
              os.path.join(loc, "Programs", "claude", "Claude.exe")] + glob.glob(os.path.join(loc, "AnthropicClaude", "app-*", "claude.exe")):
        if os.path.isfile(p): exe = p; break
    if exe:
        ps = ("$s=(New-Object -ComObject WScript.Shell).CreateShortcut('%s');$s.TargetPath='%s';$s.WorkingDirectory='%s';$s.Save()"
              % (hedef.replace("'", "''"), exe.replace("'", "''"), os.path.dirname(exe).replace("'", "''")))
        subprocess.run(["powershell", "-NoProfile", "-EncodedCommand", base64.b64encode(ps.encode("utf-16-le")).decode()],
                       capture_output=True, creationflags=0x08000000)
        rapor.append("Kisayol olusturuldu: " + exe)
    else:
        rapor.append("Claude bulunamadi (Baslat menusunde ve LOCALAPPDATA'da yok). Microsoft Store/MSIX surumu olabilir.")
rapor.append("Masaustu: " + masa + "  kisayol var mi: " + str(os.path.isfile(hedef)))
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "CLAUDE_KISAYOL_SONUC.txt"), "w", encoding="utf-8").write("\n".join(rapor))
