@echo off
setlocal
cd /d "%~dp0"

where py >nul 2>nul
if %errorlevel%==0 (
    set "PYTHON=py -3"
) else (
    where python >nul 2>nul
    if errorlevel 1 (
        echo Khong tim thay Python. Hay cai Python 3.9 tro len va chon Add Python to PATH.
        pause
        exit /b 1
    )
    set "PYTHON=python"
)

if exist requirements.txt (
    echo Dang cai cac goi phu thuoc...
    %PYTHON% -m pip install -r requirements.txt
    if errorlevel 1 (
        echo Cai goi that bai.
        pause
        exit /b 1
    )
) else (
    echo Du an hien tai khong co requirements.txt, khong can cai goi bo sung.
)

echo Dang khoi dong game tai http://127.0.0.1:8000
%PYTHON% main.py
if errorlevel 1 (
    echo Chuong trinh dung voi loi.
    pause
    exit /b 1
)

endlocal
