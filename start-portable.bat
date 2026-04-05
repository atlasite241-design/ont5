@echo off
chcp 65001 >nul
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
  echo Installez Node.js LTS : https://nodejs.org
  pause
  exit /b 1
)

if not exist "dist\index.html" (
  echo Le build du front est absent. Dans ce dossier, exécutez :
  echo   npm install
  echo   npm run build:portable
  pause
  exit /b 1
)

if not exist ".env" (
  echo Créez un fichier .env ^(voir .env.example^) avec au minimum DATABASE_URL.
  pause
  exit /b 1
)

set NODE_ENV=production
echo.
echo Serveur : http://127.0.0.1:3000  — fermez cette fenêtre pour arrêter.
echo.
start "" "http://127.0.0.1:3000"
npx tsx server.ts
if errorlevel 1 pause
