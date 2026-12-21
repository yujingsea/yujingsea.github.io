@echo off
setlocal
set ASTRO_TELEMETRY_DISABLED=1
cd /d "%~dp0"
if exist "..\.shirone-tools\node_modules\node-win-x64\bin\node.exe" set "PATH=%CD%\..\.shirone-tools\node_modules\node-win-x64\bin;%PATH%"
if "%~1"=="" (
  call node_modules\.bin\astro.cmd dev --open
) else (
  call node_modules\.bin\astro.cmd %*
)
