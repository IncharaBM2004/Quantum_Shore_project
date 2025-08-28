@echo off
echo Setting up React frontend structure...

REM Check if frontend directory exists
if not exist "frontend" (
    echo Frontend directory not found. Please run setup_frontend.bat first.
    exit /b 1
)

REM Create necessary directories
echo Creating directory structure...
cd frontend
mkdir src\components
mkdir src\pages
mkdir src\services
mkdir src\assets

REM Copy files to their appropriate locations
echo Copying files to their locations...

REM Copy API service
copy ..\frontend_api.js src\services\api.js

REM Copy main app components
copy ..\frontend_app.js src\App.js
copy ..\frontend_header.js src\components\Header.js
copy ..\frontend_footer.js src\components\Footer.js

REM Copy page components
copy ..\frontend_home.js src\pages\HomePage.js
copy ..\frontend_rsa_page.js src\pages\RSAPage.js
copy ..\frontend_classical_page.js src\pages\ClassicalPage.js
copy ..\frontend_quantum_page.js src\pages\QuantumPage.js
copy ..\frontend_comparison_page.js src\pages\ComparisonPage.js
copy ..\frontend_about_page.js src\pages\AboutPage.js

REM Create index.js file
echo Creating index.js file...
echo import React from 'react';> src\index.js
echo import ReactDOM from 'react-dom/client';>> src\index.js
echo import './index.css';>> src\index.js
echo import App from './App';>> src\index.js
echo import 'bootstrap/dist/css/bootstrap.min.css';>> src\index.js
echo>> src\index.js
echo const root = ReactDOM.createRoot(document.getElementById('root'));>> src\index.js
echo root.render(>> src\index.js
echo   ^<React.StrictMode^>>> src\index.js
echo     ^<App /^>>> src\index.js
echo   ^</React.StrictMode^>>> src\index.js
echo );>> src\index.js

REM Create a basic CSS file
echo Creating index.css file...
echo body {> src\index.css
echo   margin: 0;>> src\index.css
echo   font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',>> src\index.css
echo     'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',>> src\index.css
echo     sans-serif;>> src\index.css
echo   -webkit-font-smoothing: antialiased;>> src\index.css
echo   -moz-osx-font-smoothing: grayscale;>> src\index.css
echo   padding-top: 60px;>> src\index.css
echo   padding-bottom: 60px;>> src\index.css
echo }>> src\index.css
echo>> src\index.css
echo code {>> src\index.css
echo   font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',>> src\index.css
echo     monospace;>> src\index.css
echo }>> src\index.css
echo>> src\index.css
echo .footer {>> src\index.css
echo   margin-top: 2rem;>> src\index.css
echo   padding: 1.5rem 0;>> src\index.css
echo   background-color: #f8f9fa;>> src\index.css
echo   border-top: 1px solid #e7e7e7;>> src\index.css
echo }>> src\index.css

REM Update package.json to include homepage
echo Updating package.json...
powershell -Command "(Get-Content package.json) -replace '\"private\": true,', '\"private\": true,\n  \"homepage\": \".\",\n  \"proxy\": \"http://localhost:5000\",' | Set-Content package.json"

cd ..
echo Frontend structure setup complete!
echo You can now run 'npm run build' in the frontend directory to build the React app.