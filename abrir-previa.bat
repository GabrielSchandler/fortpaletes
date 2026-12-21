@echo off
cd /d "%~dp0"
echo Previa da Fort Paletes em http://localhost:4310  (feche esta janela para parar)
start "" http://localhost:4310
python -m http.server 4310
