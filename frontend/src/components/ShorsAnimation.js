// src/components/ShorsAnimation.js
import React, { useState, useEffect } from 'react';
import { Card, Button, Row, Col } from 'react-bootstrap';

const ShorsAnimation = ({ number, factors }) => {
  const [animationStep, setAnimationStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [intervalId, setIntervalId] = useState(null);

  const totalSteps = 6; // Total number of steps in the animation

  useEffect(() => {
    // Clean up interval on component unmount
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [intervalId]);

  const startAnimation = () => {
    setIsPlaying(true);
    setAnimationStep(0);
    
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
  };

  const handleStepChange = (step) => {
    stopAnimation();
    setAnimationStep(step);
  };

  // Animation content for each step
  const renderAnimationContent = () => {
    switch (animationStep) {
      case 0:
        return (
          <div className="text-center">
            <h5>Step 1: Problem Setup</h5>
            <p>We want to factor N = {number} into its prime components.</p>
            <div className="animation-visual">
              <div className="number-box">{number}</div>
              <div className="arrow-down">↓</div>
              <div className="question-mark">?</div>
            </div>
            <p>Shor's algorithm uses quantum computing to find the period of a function, which helps us factor N.</p>
          </div>
        );
      case 1:
        return (
          <div className="text-center">
            <h5>Step 2: Choose Random Number</h5>
            <p>Select a random number a (where 1 &lt; a &lt; N) and check if gcd(a, N) = 1</p>
            <div className="animation-visual">
              <div className="random-number">a = {Math.floor(number / 2)}</div>
              <div className="gcd-check">gcd({Math.floor(number / 2)}, {number}) = 1</div>
            </div>
            <p>If gcd(a, N) ≠ 1, we've found a factor directly! Otherwise, we continue.</p>
          </div>
        );
      case 2:
        return (
          <div className="text-center">
            <h5>Step 3: Quantum Period Finding</h5>
            <p>Create a quantum superposition to find the period of f(x) = a^x mod N</p>
            <div className="animation-visual quantum-circuit">
              <div className="qubit-row">
                <div className="qubit">|0⟩</div>
                <div className="gate">H</div>
                <div className="qubit-state">|+⟩</div>
              </div>
              <div className="qubit-row">
                <div className="qubit">|0⟩</div>
                <div className="gate">H</div>
                <div className="qubit-state">|+⟩</div>
              </div>
              <div className="qubit-row">
                <div className="qubit">|0⟩</div>
                <div className="gate">H</div>
                <div className="qubit-state">|+⟩</div>
              </div>
            </div>
            <p>The quantum circuit creates a superposition of all possible inputs.</p>
          </div>
        );
      case 3:
        return (
          <div className="text-center">
            <h5>Step 4: Quantum Function Evaluation</h5>
            <p>Apply the function f(x) = a^x mod N to the superposition</p>
            <div className="animation-visual quantum-circuit">
              <div className="function-evaluation">
                <div className="superposition">|x⟩|0⟩ → |x⟩|a^x mod N⟩</div>
                <div className="entanglement">Creates entanglement between registers</div>
              </div>
            </div>
            <p>This step entangles the input register with the output register.</p>
          </div>
        );
      case 4:
        return (
          <div className="text-center">
            <h5>Step 5: Quantum Fourier Transform</h5>
            <p>Apply QFT to extract the period information</p>
            <div className="animation-visual quantum-circuit">
              <div className="qft-diagram">
                <div className="qft-box">QFT</div>
                <div className="qft-result">Reveals periodicity in the function</div>
              </div>
            </div>
            <p>The Quantum Fourier Transform helps us identify the period r of the function.</p>
          </div>
        );
      case 5:
        return (
          <div className="text-center">
            <h5>Step 6: Classical Post-Processing</h5>
            <p>Use the period r to find factors of N = {number}</p>
            <div className="animation-visual">
              <div className="calculation">gcd(a^(r/2) ± 1, N)</div>
              <div className="arrow-down">↓</div>
              <div className="factors-result">
                {factors && Array.isArray(factors) ? 
                  `Factors: ${factors.join(' × ')}` : 
                  'Factors found!'}
              </div>
            </div>
            <p>With the period r, we can compute the factors classically using the greatest common divisor.</p>
          </div>
        );
      default:
        return <div>Animation step not found</div>;
    }
  };

  return (
    <Card>
      <Card.Header as="h5">Shor's Algorithm Animation</Card.Header>
      <Card.Body>
        <div className="animation-container mb-4" style={{ minHeight: '300px' }}>
          {renderAnimationContent()}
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
                <Button variant="danger" onClick={stopAnimation} className="mx-2">
                  Pause
                </Button>
              ) : (
                <Button variant="success" onClick={startAnimation} className="mx-2">
                  Play
                </Button>
              )}
              <Button variant="secondary" onClick={resetAnimation} className="mx-2">
                Reset
              </Button>
            </Col>
          </Row>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ShorsAnimation;