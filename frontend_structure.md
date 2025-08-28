# Frontend Structure for Breaking RSA using Quantum Computing

## Directory Structure

```
frontend/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   ├── RSADemo.js
│   │   ├── ClassicalFactorization.js
│   │   ├── QuantumFactorization.js
│   │   ├── ComparisonChart.js
│   │   ├── VisualizationPanel.js
│   │   └── CodeExplanation.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── RSAPage.js
│   │   ├── ClassicalPage.js
│   │   ├── QuantumPage.js
│   │   ├── ComparisonPage.js
│   │   └── AboutPage.js
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   └── helpers.js
│   ├── App.js
│   ├── index.js
│   └── App.css
└── package.json
```

## Component Descriptions

### App.js
Main application component with routing setup.

### Header.js
Navigation bar with links to different sections of the application.

### Footer.js
Footer with project information and links.

### RSADemo.js
Interactive demonstration of RSA encryption and decryption.

### ClassicalFactorization.js
Implementation of classical factorization methods with visualization.

### QuantumFactorization.js
Implementation of Shor's algorithm with step-by-step visualization.

### ComparisonChart.js
Visual comparison between classical and quantum factorization methods.

### VisualizationPanel.js
Reusable component for displaying algorithm visualizations.

### CodeExplanation.js
Component for displaying and explaining code snippets.

## Page Descriptions

### Home.js
Landing page with project overview and navigation to different sections.

### RSAPage.js
Page for demonstrating RSA encryption and decryption.

### ClassicalPage.js
Page for demonstrating classical factorization methods.

### QuantumPage.js
Page for demonstrating quantum factorization using Shor's algorithm.

### ComparisonPage.js
Page for comparing classical and quantum factorization methods.

### AboutPage.js
Information about the project, team, and references.

## Services

### api.js
API service for communicating with the Flask backend.

## Utils

### helpers.js
Utility functions for data formatting, validation, etc.