@echo off
chcp 65001 >nul
cd /d "%~dp0"

REM Windows 7 n'est plus pris en charge par Node.js moderne. Ce flag désactive
REM seulement le blocage au démarrage : l'exe peut quand même échouer (manque
REM d'API système, MSVC runtime, etc.). Installez « Visual C++ Redistributable »
REM récent et les mises à jour Windows 7 SP1.
set NODE_SKIP_PLATFORM_CHECK=1

if not exist "ONT-Finder-Pro.exe" (
  echo Placez ce fichier dans le meme dossier que ONT-Finder-Pro.exe
  pause
  exit /b 1
)

"ONT-Finder-Pro.exe"
if errorlevel 1 pause
