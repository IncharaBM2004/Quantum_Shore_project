// src/components/LoginPage.js
import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import './LoginPage.css';
import atomHandImage from '../assets/atom_hand.svg';

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [particles, setParticles] = useState([]);
  const [entangledParticles, setEntangledParticles] = useState([]);
  const navigate = useNavigate();

  // Generate quantum particles for animation
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 50; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 1,
          speed: Math.random() * 0.5 + 0.1,
          direction: Math.random() * 360,
          color: `hsl(${Math.random() * 60 + 180}, 70%, 60%)`,
          opacity: Math.random() * 0.5 + 0.3
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
    const interval = setInterval(() => {
      setParticles(prevParticles => {
        return prevParticles.map(particle => {
          // Convert direction to radians
          const directionRad = (particle.direction * Math.PI) / 180;
          // Calculate new position
          let newX = particle.x + Math.cos(directionRad) * particle.speed;
          let newY = particle.y + Math.sin(directionRad) * particle.speed;
          let newDirection = particle.direction;

          // Bounce off edges
          if (newX < 0 || newX > 100) {
            newDirection = 180 - newDirection;
            newX = Math.max(0, Math.min(100, newX));
          }
          if (newY < 0 || newY > 100) {
            newDirection = 360 - newDirection;
            newY = Math.max(0, Math.min(100, newY));
          }

          return {
            ...particle,
            x: newX,
            y: newY,
            direction: newDirection,
            opacity: Math.random() * 0.5 + 0.3 // Flicker effect
          };
        });
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Create entangled particles when form is interacted with
  const createEntanglement = (x, y) => {
    const newEntangledPair = [
      {
        id: `entangled-${Date.now()}-1`,
        x,
        y,
        size: 4,
        color: '#00ffff'
      },
      {
        id: `entangled-${Date.now()}-2`,
        x: x + 5,
        y: y + 5,
        size: 4,
        color: '#ff00ff'
      }
    ];
    
    setEntangledParticles(prev => [...prev, ...newEntangledPair]);
    
    // Remove entangled particles after animation
    setTimeout(() => {
      setEntangledParticles(prev => 
        prev.filter(p => p.id !== newEntangledPair[0].id && p.id !== newEntangledPair[1].id)
      );
    }, 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      // Simulate quantum authentication process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For demo purposes, accept any non-empty username/password
      if (username.trim() && password.trim()) {
        // Successful login animation
        const successParticles = [];
        for (let i = 0; i < 100; i++) {
          successParticles.push({
            id: `success-${i}`,
            x: 50,
            y: 50,
            size: Math.random() * 5 + 2,
            speed: Math.random() * 2 + 1,
            direction: Math.random() * 360,
            color: `hsl(${Math.random() * 60 + 120}, 100%, 60%)`,
            opacity: 1
          });
        }
        setParticles([...particles, ...successParticles]);
        
        // Call onLogin and navigate to main app after animation
        setTimeout(() => {
          console.log('Logging in and navigating to /about');
          onLogin(); // Call the onLogin prop to update authentication state
          // Use window.location for a full page refresh to ensure proper state update
          window.location.href = '/about';
        }, 1500);
      } else {
        setError('Please enter both username and password');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Quantum particle background */}
      <div className="quantum-particles">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              opacity: particle.opacity
            }}
          />
        ))}
        
        {/* Entangled particles */}
        {entangledParticles.map(particle => (
          <div
            key={particle.id}
            className="entangled-particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color
            }}
          />
        ))}
      </div>
      
      {/* Atom Hand Image */}
      <img src={atomHandImage} alt="Quantum Hand" className="atom-hand-image" />
      
      <Container>
        <Card className="quantum-card">
          <Card.Body>
            <div className="text-center mb-4">
              <h2 className="quantum-title">Quantum Cryptography</h2>
              <div className="quantum-subtitle">Secure Login Portal</div>
            </div>
            
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <div className="quantum-input-container">
                  <Form.Control
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      createEntanglement(30, 40);
                    }}
                    className="quantum-input"
                  />
                  <div className="quantum-input-glow"></div>
                </div>
              </Form.Group>
              
              <Form.Group className="mb-4">
                <div className="quantum-input-container">
                  <Form.Control
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      createEntanglement(70, 40);
                    }}
                    className="quantum-input"
                  />
                  <div className="quantum-input-glow"></div>
                </div>
              </Form.Group>
              
              {error && <div className="error-message mb-3">{error}</div>}
              
              <div className="d-grid">
                <Button 
                  variant="primary" 
                  type="submit" 
                  className="quantum-button"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="quantum-loading">
                      <div className="quantum-spinner"></div>
                      <span>Quantum Authentication...</span>
                    </div>
                  ) : (
                    'Login'
                  )}
                </Button>
              </div>
            </Form>
            
            <div className="quantum-footer mt-4">
              <p>Experience the power of quantum computing</p>
              <div className="quantum-circuit">
                <div className="qubit"></div>
                <div className="gate"></div>
                <div className="qubit"></div>
              </div>
            </div>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

LoginPage.propTypes = {
  onLogin: PropTypes.func.isRequired
};

export default LoginPage;