@echo off
title GPR OTOMATIK
cd /d "%~dp0"
set PY=C:\Users\torkp\AppData\Local\Python\pythoncore-3.14-64\python.exe
if not exist "%PY%" set PY=py
"%PY%" "%~dp0GPR_OTOMATIK.py" %*
if errorlevel 1 pause
