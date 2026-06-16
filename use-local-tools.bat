@echo off
set "WORKSPACE=%~dp0.."
set "PATH=%WORKSPACE%\tools\node;%WORKSPACE%\tools\git\cmd;%PATH%"
echo Node.js, npm, Git을 이 창에서 사용할 수 있게 준비했습니다.
echo.
node --version
npm --version
git --version
echo.
echo 다음 명령으로 앱을 실행하세요:
echo npm run dev
cmd /k
