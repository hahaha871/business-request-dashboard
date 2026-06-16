@echo off
set "WORKSPACE=%~dp0.."
set "PATH=%WORKSPACE%\tools\node;%WORKSPACE%\tools\git\cmd;%PATH%"
cd /d "%~dp0"
npm.cmd run dev
pause
