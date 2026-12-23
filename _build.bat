@echo off
cd /d c:\tka
call npm run build > c:\tka\_build.log 2>&1
echo EXIT=%ERRORLEVEL% >> c:\tka\_build.log
