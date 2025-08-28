// src/components/RSAAnimation.js
import React, { useState, useEffect } from 'react';
import { Card, Button, Row, Col, ProgressBar } from 'react-bootstrap';
import './RSAAnimation.css';

const RSAAnimation = ({ keys, message, ciphertext, decryptedMessage }) => {
  const [animationStep, setAnimationStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [intervalId, setIntervalId] = useState(null);
  const [progress, setProgress] = useState(0);

  const totalSteps = 5; // Total number of steps in the animation

  // Auto-start animation when props change
  useEffect(() => {
    if (keys && !isPlaying) {
      startAnimation();
    }
  }, [keys]); // eslint-disable-line react-hooks/exhaustive-deps

  // Clean up interval on component unmount
  useEffect(() => {
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [intervalId]);

  // Update progress bar during animation
  useEffect(() => {
    if (isPlaying) {
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            return 0;
          }
          return prev + 5;
        });
      }, 100);

      return () => clearInterval(progressInterval);
    } else {
      setProgress(0);
    }
  }, [isPlaying, animationStep]);

  const startAnimation = () => {
    setIsPlaying(true);
    setAnimationStep(0);
    setProgress(0);
    
    const id = setInterval(() => {
      setAnimationStep(prev => {
        if (prev >= totalSteps - 1) {
          clearInterval(id);
          setIsPlaying(false);
          return totalSteps - 1;
        }
        return prev + 1;
      });
    }, 2000); // Change step every 2 seconds
    
    setIntervalId(id);
  };

  const stopAnimation = () => {
    if (intervalId) {
      clearInterval(intervalId);
      setIntervalId(null);
    }
    setIsPlaying(false);
  };

  const resetAnimation = () => {
    stopAnimation();
    setAnimationStep(0);
    setProgress(0);
  };

  const handleStepChange = (step) => {
    stopAnimation();
    setAnimationStep(step);
    setProgress(0);
  };

  // Animation content for each step
  const renderAnimationContent = () => {
    switch (animationStep) {
      case 0:
        return (
          <div className="text-center">
            <h5>Step 1: Key Generation</h5>
            <p>RSA starts by generating a public and private key pair.</p>
            <div className="animation-visual">
              <div className="prime-numbers">
                <div className="prime-box">p = {keys?.p || '?'}</div>
                <div className="prime-box">q = {keys?.q || '?'}</div>
              </div>
              <div className="arrow-down">↓</div>
              <div className="calculation">n = p × q = {keys?.n || '?'}</div>
              <div className="arrow-down">↓</div>
              <div className="calculation">φ(n) = (p-1) × (q-1) = {keys ? (keys.p - 1) * (keys.q - 1) : '?'}</div>
            </div>
            <p>We select two prime numbers p and q, and calculate n and φ(n).</p>
          </div>
        );
      case 1:
        return (
          <div className="text-center">
            <h5>Step 2: Public and Private Keys</h5>
            <p>Choose e (public exponent) and calculate d (private exponent)</p>
            <div className="animation-visual">
              <div className="key-generation">
                <div className="key-box public-key">
                  <h6>Public Key</h6>
                  <p>e = {keys?.e || '?'}</p>
                  <p>n = {keys?.n || '?'}</p>
                </div>
                <div className="key-calculation">
                  d × e ≡ 1 (mod φ(n))
                </div>
                <div className="key-box private-key">
                  <h6>Private Key</h6>
                  <p>d = {keys?.d || '?'}</p>
                  <p>n = {keys?.n || '?'}</p>
                </div>
              </div>
            </div>
            <p>The public key (e, n) is shared, while the private key (d, n) is kept secret.</p>
          </div>
        );
      case 2:
        return (
          <div className="text-center">
            <h5>Step 3: Message Preparation</h5>
            <p>Convert the message to a number representation</p>
            <div className="animation-visual">
              <div className="message-box">
                <h6>Original Message</h6>
                <p>"{message || 'Hello'}"</p>
              </div>
              <div className="arrow-down">↓</div>
              <div className="numeric-message">
                <h6>Numeric Representation</h6>
                <p>{message ? Array.from(message).map(char => char.charCodeAt(0)).join(' ') : '72 101 108 108 111'}</p>
              </div>
            </div>
            <p>Each character is converted to its ASCII numeric value for encryption.</p>
          </div>
        );
      case 3:
        return (
          <div className="text-center">
            <h5>Step 4: Encryption</h5>
            <p>Encrypt the message using the public key (e, n)</p>
            <div className="animation-visual">
              <div className="encryption-formula">
                <h6>Encryption Formula</h6>
                <p>c = m<sup>e</sup> mod n</p>
              </div>
              <div className="arrow-down">↓</div>
              <div className="ciphertext-box">
                <h6>Ciphertext</h6>
                <p>{ciphertext || '...'}</p>
              </div>
            </div>
            <p>The message is encrypted using the public key, producing a ciphertext that can only be decrypted with the private key.</p>
          </div>
        );
      case 4:
        return (
          <div className="text-center">
            <h5>Step 5: Decryption</h5>
            <p>Decrypt the ciphertext using the private key (d, n)</p>
            <div className="animation-visual">
              <div className="decryption-formula">
                <h6>Decryption Formula</h6>
                <p>m = c<sup>d</sup> mod n</p>
              </div>
              <div className="arrow-down">↓</div>
              <div className="decrypted-box">
                <h6>Decrypted Message</h6>
                <p>"{decryptedMessage || message || 'Hello'}"</p>
              </div>
            </div>
            <p>The ciphertext is decrypted using the private key, recovering the original message.</p>
          </div>
        );
      default:
        return <div>Animation step not found</div>;
    }
  };

  return (
    <Card className="animation-card">
      <Card.Header as="h5">RSA Encryption Animation</Card.Header>
      <Card.Body>
        <div className="animation-container mb-4" style={{ minHeight: '350px' }}>
          {renderAnimationContent()}
          {isPlaying && (
            <div className="animation-progress mt-3">
              <ProgressBar 
                animated 
                now={progress} 
                variant="info" 
                style={{ height: '8px' }} 
              />
            </div>
          )}
        </div>
        
        <div className="animation-controls">
          <Row>
            <Col>
              <div className="d-flex justify-content-between mb-3">
                {Array.from({ length: totalSteps }, (_, i) => (
                  <Button 
                    key={i} 
                    variant={animationStep === i ? 'primary' : 'outline-primary'}
                    onClick={() => handleStepChange(i)}
                    className="step-button"
                    size="lg"
                  >
                    {i + 1}
                  </Button>
                ))}
              </div>
            </Col>
          </Row>
          
          <Row>
            <Col className="d-flex justify-content-center">
              {isPlaying ? (
                <Button variant="danger" onClick={stopAnimation} className="mx-2" size="lg">
                  <i className="bi bi-pause-fill"></i> Pause
                </Button>
              ) : (
                <Button variant="success" onClick={startAnimation} className="mx-2" size="lg">
                  <i className="bi bi-play-fill"></i> Play
                </Button>
              )}
              <Button variant="secondary" onClick={resetAnimation} className="mx-2" size="lg">
                <i className="bi bi-arrow-counterclockwise"></i> Reset
              </Button>
            </Col>
          </Row>
        </div>
      </Card.Body>
    </Card>
  );
};

export default RSAAnimation;