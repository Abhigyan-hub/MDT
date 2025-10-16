@echo off
echo Starting MDT Development Environment...
echo.

echo Starting Backend Server...
start "MDT Backend" cmd /k "cd server && npm start"

timeout /t 3 /nobreak > nul

echo Starting Frontend...
start "MDT Frontend" cmd /k "npm start"

echo.
echo Development environment started!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause

