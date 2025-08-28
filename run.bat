@echo off
echo Starting Breaking RSA using Quantum Computing application...

REM Check if frontend directory exists
if not exist frontend (
    echo Frontend not found. Setting up frontend...
    call setup_frontend.bat
    
    echo Setting up frontend structure...
    call setup_frontend_structure.bat
)

REM Check if frontend build exists
if not exist frontend\build (
    echo Building frontend...
    cd frontend
    call npm run build
    cd ..
)

REM Start the Flask backend
echo Starting Flask backend...
start cmd /k "python app.py"

REM Wait for the backend to start
timeout /t 5

REM Open the application in the default browser
start http://localhost:5000

echo Application started! Press Ctrl+C in the backend terminal to stop.