// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import RSAPage from './pages/RSAPage';
import ClassicalPage from './pages/ClassicalPage';
import QuantumPage from './pages/QuantumPage';
import ComparisonPage from './pages/ComparisonPage';
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="container py-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rsa" element={<RSAPage />} />
            <Route path="/classical" element={<ClassicalPage />} />
            <Route path="/quantum" element={<QuantumPage />} />
            <Route path="/comparison" element={<ComparisonPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;