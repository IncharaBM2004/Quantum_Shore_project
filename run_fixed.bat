@echo off
echo ===================================================
echo Starting Breaking RSA using Quantum Computing application...
echo ===================================================

REM Check if frontend directory exists
if not exist frontend (
    echo Frontend not found. Setting up frontend...
    call setup_frontend.bat || (
        echo ERROR: Failed to set up frontend. Please check the error messages above.
        pause
        exit /b 1
    )
    
    echo Setting up frontend structure...
    call setup_frontend_structure.bat || (
        echo ERROR: Failed to set up frontend structure. Please check the error messages above.
        pause
        exit /b 1
    )
)

REM Check if frontend build exists
if not exist frontend\build (
    echo Building frontend...
    cd frontend
    call npm run build || (
        echo ERROR: Failed to build frontend. Please check the error messages above.
        cd ..
        pause
        exit /b 1
    )
    cd ..
    
    REM Verify build was created successfully
    if not exist frontend\build (
        echo ERROR: Build directory was not created. Please check for errors in the build process.
        pause
        exit /b 1
    )
)

REM Check if Python is installed
python --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Python is not installed or not in PATH. Please install Python and try again.
    pause
    exit /b 1
)

REM Check if required Python packages are installed
pip show flask >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Installing required Python packages...
    pip install -r requirements.txt || (
        echo ERROR: Failed to install required Python packages. Please check the error messages above.
        pause
        exit /b 1
    )
)

REM Start the Flask backend
echo Starting Flask backend...
start cmd /k "python app.py"

REM Wait for the backend to start
echo Waiting for the backend to start (5 seconds)...
timeout /t 5

REM Open the application in the browser
echo Opening application in browser...
start http://127.0.0.1:5000

echo ===================================================
echo Application started successfully!
echo ===================================================
echo.
echo To stop the application:
echo  1. Press Ctrl+C in the backend terminal
echo  2. Type 'Y' to confirm termination
echo.
echo If the application doesn't open automatically:
echo  - Manually navigate to http://127.0.0.1:5000 in your browser
echo  - Wait a few more seconds and try again
echo.
echo If you encounter any issues:
echo  - Check that port 5000 is not in use by another application
echo  - Ensure all dependencies are installed correctly
echo  - Check the terminal for any error messages
echo ===================================================

pause