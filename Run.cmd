@echo off
cd /d "%~dp0"
echo GhostPrint - Open http://127.0.0.1:4315 in your browser once the server starts.
echo Keep this window open while using the app. Press Ctrl+C to stop.
python -m http.server 4315 --bind 127.0.0.1 --directory public
if errorlevel 1 pause
