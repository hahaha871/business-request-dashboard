$workspace = Split-Path -Parent $PSScriptRoot
$nodePath = Join-Path $workspace "tools\node"
$gitPath = Join-Path $workspace "tools\git\cmd"

$env:Path = "$nodePath;$gitPath;$env:Path"

Write-Host "Node.js, npm, Git을 이 터미널에서 사용할 수 있게 준비했습니다."
Write-Host "확인 명령어:"
Write-Host "  node --version"
Write-Host "  npm --version"
Write-Host "  git --version"
