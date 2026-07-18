@echo off
echo Starting local server for ClassRecorder (OPFS support)...
start /b python -m http.server 8080 > nul 2>&1
timeout /t 1 /nobreak > nul
start chrome "http://localhost:8080/Fix/Index.html"
exit
