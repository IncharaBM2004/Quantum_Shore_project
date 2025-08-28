// src/pages/Home.js
import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';
import atomHandsImage from '../assets/atom_hands.svg';
import quantumHandsImage from '../assets/quantum_hands.svg';

const Home = () => {
  const navigate = useNavigate();
  const [hovering, setHovering] = useState(false);
  
  const handleExploreClick = () => {
    navigate('/about');
  };

  return (
    <Container fluid className="home-container">
      <Row className="justify-content-center align-items-center min-vh-100">
        <Col xs={12} className="text-center">
          <div className="quantum-thought-container">
            <div className="image-container">
              <img 
                src={atomHandsImage} 
                alt="Quantum Computing - First Visualization" 
                className="atom-hands-image" 
                style={{ opacity: hovering ? 0.3 : 1, transition: 'opacity 0.5s ease-in-out' }}
              />
              <img 
                src={quantumHandsImage} 
                alt="Quantum Computing - Second Visualization" 
                className="quantum-hands-image" 
                style={{ opacity: hovering ? 1 : 0.3, transition: 'opacity 0.5s ease-in-out' }}
              />
            </div>
            
            <div className="quantum-thought">
              <h1 className="quantum-title">RSA Threat</h1>
              <p className="quantum-subtitle">Explore Quantum and Classical Algorithms</p>
              
              <div 
                className={`explore-arrow ${hovering ? 'pulse' : ''}`}
                onClick={handleExploreClick}
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
              >
                <span>→</span>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;