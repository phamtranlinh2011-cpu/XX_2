@echo off
setlocal
cd /d "%~dp0"
title LuatLab - On tap Phap luat dai cuong cuoi ky

where py >nul 2>&1
if not errorlevel 1 goto use_py
where python >nul 2>&1
if not errorlevel 1 goto use_python

echo Khong tim thay Python tren may.
echo Cai Python 3 roi chay lai file nay, hoac doc README.md de xem cach chay.
pause
exit /b 1

:use_py
start "" cmd /c "timeout /t 2 /nobreak ^>nul ^& start http://127.0.0.1:8000"
py -m http.server 8000
exit /b %errorlevel%

:use_python
start "" cmd /c "timeout /t 2 /nobreak ^>nul ^& start http://127.0.0.1:8000"
python -m http.server 8000
exit /b %errorlevel%
