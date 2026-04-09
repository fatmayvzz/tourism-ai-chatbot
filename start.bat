@echo off
setlocal ENABLEEXTENSIONS ENABLEDELAYEDEXPANSION

cd /d "%~dp0"

echo [1/5] Checking Node.js...
where node >nul 2>nul
if errorlevel 1 (
	echo Node.js bulunamadi. Lutfen nodejs.org adresinden yukleyin.
	echo Simdilik sadece arayuzu aciyorum.
	start "" "%cd%\index.html"
	pause
	exit /b 0
)

echo [2/5] Installing dependencies (if needed)...
if not exist node_modules (
	if exist package-lock.json del /q package-lock.json >nul 2>nul
	echo npm install calisiyor, lutfen bekleyin...
	npm install
	if errorlevel 1 (
		echo npm install basarisiz. Internet baglantisini kontrol edin.
		pause
		exit /b 1
	)
)

echo [3/5] Preparing environment...
if not exist .env (
	echo OPENAI_API_KEY=your_api_key_here> .env
	echo PORT=3000>> .env
	echo .env dosyasi olusturuldu ve API anahtari yuklendi.
) else (
	echo .env dosyasi mevcut.
)

echo [4/5] Starting backend on http://localhost:3000 ...
start "Akdeniz Chatbot Backend" cmd /c "node server.js"

echo [5/5] Opening app in your browser...
start "" http://localhost:3000/index.html

endlocal
exit /b 0
