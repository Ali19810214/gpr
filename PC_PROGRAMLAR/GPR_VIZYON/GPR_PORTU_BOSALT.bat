@echo off
chcp 65001 >nul
title GPR PORTU BOSALT
rem --- 3.39: COM portunu (Tork GPR kablosu) bosaltir: GPR VIZYON koprusu + Tork programlari kapanir ---
echo.
echo  GPR portu bosaltiliyor...
powershell -NoProfile -Command "try{Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 http://127.0.0.1:8765/api/kes | Out-Null}catch{}; try{Invoke-WebRequest -UseBasicParsing -TimeoutSec 2 http://127.0.0.1:8765/api/kapat | Out-Null}catch{}" >nul 2>nul
taskkill /im "tork gpr.exe" >nul 2>nul
timeout /t 2 /nobreak >nul
taskkill /f /im "tork gpr.exe" >nul 2>nul
powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name like 'python%%'\" | Where-Object { $_.CommandLine -like '*gpr_canli*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }" >nul 2>nul
echo.
echo  TAMAM - GPR portu bos. Simdi istedigin programi ac:
echo    - GPR VIZYON  (masaustundeki simge)
echo    - Tork Gpr Pro (Tork'un kendi programi)
echo.
timeout /t 4 >nul
