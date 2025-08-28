// src/components/ClassicalAnimation.js
import React, { useState, useEffect } from 'react';
import { Card, Button, Row, Col } from 'react-bootstrap';
import './ClassicalAnimation.css';

const ClassicalAnimation = ({ number, factors, executionTime }) => {
  const [animationStep, setAnimationStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [intervalId, setIntervalId] = useState(null);

  const totalSteps = 5; // Total number of steps in the animation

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

  // Generate trial division steps for visualization
  const generateTrialDivisionSteps = () => {
    if (!number) return [];
    
    const steps = [];
    const limit = Math.sqrt(number);
    
    // Generate a subset of steps for visualization
    for (let i = 2; i <= Math.min(limit, 20); i++) {
      if (number % i === 0) {
        steps.push({ divisor: i, isDivisible: true });
        break;
      } else {
        steps.push({ divisor: i, isDivisible: false });
      }
    }
    
    return steps;
  };

  const trialDivisionSteps = generateTrialDivisionSteps();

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
            <p>Classical factorization methods like Trial Division and Pollard's Rho are used to find the factors.</p>
          </div>
        );
      case 1:
        return (
          <div className="text-center">
            <h5>Step 2: Trial Division Method</h5>
            <p>Try dividing N by each integer from 2 up to √N</p>
            <div className="animation-visual">
              <div className="trial-division">
                <div className="number-to-factor">N = {number}</div>
                <div className="divisors-container">
                  {trialDivisionSteps.map((step, index) => (
                    <div 
                      key={index} 
                      className={`divisor ${step.isDivisible ? 'divisor-success' : 'divisor-fail'}`}
                    >
                      {step.divisor} {step.isDivisible ? '✓' : '✗'}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p>We check each potential divisor until we find one that divides N evenly.</p>
          </div>
        );
      case 2:
        return (
          <div className="text-center">
            <h5>Step 3: Pollard's Rho Algorithm</h5>
            <p>A probabilistic algorithm that can find factors more efficiently</p>
            <div className="animation-visual">
              <div className="pollard-rho">
                <div className="algorithm-steps">
                  <div className="step">1. Choose random x₀ and c</div>
                  <div className="step">2. Define f(x) = x² + c mod N</div>
                  <div className="step">3. Generate sequence: xᵢ₊₁ = f(xᵢ)</div>
                  <div className="step">4. Find cycle using Floyd's algorithm</div>
                  <div className="step">5. Calculate GCD to find factors</div>
                </div>
              </div>
            </div>
            <p>Pollard's Rho exploits the birthday paradox to find factors with O(n^(1/4)) complexity.</p>
          </div>
        );
      case 3:
        return (
          <div className="text-center">
            <h5>Step 4: Execution Time Analysis</h5>
            <p>Classical factorization methods have exponential time complexity</p>
            <div className="animation-visual">
              <div className="time-complexity">
                <div className="complexity-box">
                  <h6>Trial Division</h6>
                  <p>O(√N)</p>
                </div>
                <div className="complexity-box">
                  <h6>Pollard's Rho</h6>
                  <p>O(N^(1/4))</p>
                </div>
                <div className="execution-time">
                  <h6>Execution Time</h6>
                  <p>{executionTime ? `${executionTime} ms` : 'Calculating...'}</p>
                </div>
              </div>
            </div>
            <p>As N grows larger, these algorithms become impractical for factoring large numbers used in RSA.</p>
          </div>
        );
      case 4:
        return (
          <div className="text-center">
            <h5>Step 5: Factorization Result</h5>
            <p>The prime factorization of {number}</p>
            <div className="animation-visual">
              <div className="factorization-result">
                <div className="original-number">{number}</div>
                <div className="equals">=</div>
                <div className="factors">
                  {factors && factors.length > 0 ? (
                    <span>{factors.join(' × ')}</span>
                  ) : (
                    <span>Calculating...</span>
                  )}
                </div>
              </div>
            </div>
            <p>These are the prime factors that, when multiplied together, equal {number}.</p>
          </div>
        );
      default:
        return <div>Animation step not found</div>;
    }
  };

  return (
    <Card>
      <Card.Header as="h5">Classical Factorization Animation</Card.Header>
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

export default ClassicalAnimation;