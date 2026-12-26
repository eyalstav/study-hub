@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo ================================================================
echo   Linear Algebra 1 (20109) - Interactive Study Hub
echo   Starting local server so YouTube embeds play without Error 153
echo   Keep this window open while studying (close it when done).
echo ================================================================
echo.
start "" "http://localhost:8765/index.html"
python -m http.server 8765
pause
