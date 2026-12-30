@echo off
chcp 65001 >nul
title GPR VIZYON - canli cekim koprusu (bu pencereyi KAPATMA)
cd /d "%~dp0"
rem --- 3.37: TEK TIKLA TEMIZ BASLANGIC: eski kopru kapanir, Tork'un kendi programi acik ise kapanir (COM3 bossalsin) ---
powershell -NoProfile -Command "try{Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 http://127.0.0.1:8765/api/kapat | Out-Null}catch{}" >nul 2>nul
tasklist /fi "imagename eq tork gpr.exe" 2>nul | find /i "tork gpr.exe" >nul && (
  echo  Tork Gpr Pro programi acik - COM3 icin kapatiliyor...
  taskkill /im "tork gpr.exe" >nul 2>nul
  timeout /t 2 /nobreak >nul
  taskkill /f /im "tork gpr.exe" >nul 2>nul
)
timeout /t 2 /nobreak >nul
rem --- 3.39: masaustune "GPR PORTU BOSALT" kisayolu (yoksa) ---
powershell -NoProfile -ExecutionPolicy Bypass -Command "$d=[Environment]::GetFolderPath('Desktop'); $l=Join-Path $d 'GPR PORTU BOSALT.lnk'; if(-not (Test-Path $l)){ $s=(New-Object -ComObject WScript.Shell).CreateShortcut($l); $s.TargetPath='%~dp0GPR_PORTU_BOSALT.bat'; $s.WorkingDirectory='%~dp0'; $s.IconLocation='%SystemRoot%\System32\shell32.dll,131'; $s.Save() }" >nul 2>nul
rem --- ilk calistirmada masaustune "GPR VIZYON" kisayolu ve Cekimler klasoru ---
powershell -NoProfile -ExecutionPolicy Bypass -Command "$d=[Environment]::GetFolderPath('Desktop'); New-Item -ItemType Directory -Force -Path (Join-Path $d 'Çekimler') | Out-Null; $l=Join-Path $d 'GPR VIZYON.lnk'; if(-not (Test-Path $l)){ $s=(New-Object -ComObject WScript.Shell).CreateShortcut($l); $s.TargetPath='%~f0'; $s.WorkingDirectory='%~dp0'; $s.IconLocation=(Join-Path $env:LOCALAPPDATA 'GPR_VIZYON\gpr_vizyon.ico')+',0'; $s.Save() }" >nul 2>nul
set "PYF="
for /f "delims=" %%f in ('dir /b /a-d /o-d "gpr_canli*.py" 2^>nul') do (
  set "PYF=%%f"
  goto bulundu
)
echo.
echo  gpr_canli.py bu klasorde yok. GPR_BASLAT.bat ile ayni klasore koy.
echo.
pause
exit /b
:bulundu
rem --- 3.4: siyah pencere olmadan (pythonw) ac; olmazsa eski yol ---
set "PYW=" & set "PYX="
for /f "delims=" %%p in ('py -3 -c "import sys;print(sys.executable)" 2^>nul') do set "PYX=%%p"
if not defined PYX for /f "delims=" %%p in ('python -c "import sys;print(sys.executable)" 2^>nul') do set "PYX=%%p"
if defined PYX for %%d in ("%PYX%") do set "PYW=%%~dpdpythonw.exe"
if defined PYW if exist "%PYW%" (
  start "" "%PYW%" "%~dp0%PYF%"
  exit /b
)
echo  Calistiriliyor: %PYF%
py -3 -c "" >nul 2>nul && (py -3 "%PYF%" & goto son)
python -c "" >nul 2>nul && (python "%PYF%" & goto son)
echo.
echo  Python bulunamadi. https://www.python.org/downloads/ adresinden kur,
echo  kurulumda "Add python.exe to PATH" kutusunu isaretle, sonra tekrar cift tikla.
echo.
echo  Simdilik program Python olmadan aciliyor (kablo ile canli cekim ve analiz calisir,
echo  Wi-Fi ve Cekimler klasorune otomatik kayit icin Python gerekir).
if exist "GPR_VIZYON.html" start "" "GPR_VIZYON.html"
echo.
:son
pause
