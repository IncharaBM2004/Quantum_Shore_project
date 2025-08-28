@echo off
echo Setting up React frontend for Breaking RSA using Quantum Computing project...

REM Create React app
echo Creating React app...
npx create-react-app frontend
cd frontend

REM Install dependencies
echo Installing dependencies...
npm install axios bootstrap react-bootstrap chart.js react-chartjs-2 react-syntax-highlighter react-latex-next katex

REM Return to root directory
cd ..

echo Frontend setup complete!
echo To start the development server, run:
echo   cd frontend
echo   npm start