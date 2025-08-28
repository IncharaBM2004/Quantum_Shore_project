// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { SharedProvider } from './services/SharedContext';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import LoginPage from './components/LoginPage';

// Pages
import Home from './pages/HomePage';
import RSAPage from './pages/RSAPage';
import ClassicalPage from './pages/ClassicalPage';
import QuantumPage from './pages/QuantumPage';
import ComparisonPage from './pages/ComparisonPage';
import AboutPage from './pages/AboutPage';

function App() {
  // Initialize authentication state from localStorage to persist login state
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const savedAuth = localStorage.getItem('isAuthenticated');
    return savedAuth === 'true';
  });

  // Function to handle successful login
  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
  };

  // Function to handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.setItem('isAuthenticated', 'false');
  };

  // For development purposes, auto-login if in development mode
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      // Uncomment the line below to auto-login in development
      // handleLogin();
    }
  }, []);

  return (
    <SharedProvider>
      <Router>
        <div className="App">
          {isAuthenticated ? (
          <>
            <Header onLogout={handleLogout} />
            <main className="container py-4">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/rsa" element={<RSAPage />} />
                <Route path="/classical" element={<ClassicalPage />} />
                <Route path="/quantum" element={<QuantumPage />} />
                <Route path="/comparison" element={<ComparisonPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </main>
            <Footer />
          </>
        ) : (
          <Routes>
            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        )}
      </div>
    </Router>
    </SharedProvider>
  );
}

export default App;