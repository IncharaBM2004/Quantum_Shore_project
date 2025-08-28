// src/pages/ClassicalPage.js
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner, Table } from 'react-bootstrap';
import { classicalFactorization } from '../services/api';
import ClassicalAnimation from '../components/ClassicalAnimation';
import { useShared } from '../services/SharedContext';
import './ClassicalPage.css';

const ClassicalPage = () => {
  const { rsaParams } = useShared();
  const [number, setNumber] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Use RSA modulus from shared context if available
  useEffect(() => {
    if (rsaParams && rsaParams.n) {
      setNumber(rsaParams.n.toString());
    }
  }, [rsaParams]);

  const handleFactorize = async () => {
    if (!number || isNaN(number) || number < 2) {
      setError('Please enter a valid number greater than 1');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const factorizationResult = await classicalFactorization(parseInt(number));
      setResult(factorizationResult);
    } catch (err) {
      setError('Error during factorization: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <h1 className="mb-4">Classical Factorization Methods</h1>
      
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header as="h5">About Classical Factorization</Card.Header>
            <Card.Body>
              <Card.Text>
                Classical factorization methods are algorithms used to find the prime factors of a composite number.
                These methods are efficient for small numbers but become exponentially slower as the number size increases.
              </Card.Text>
              <Card.Text>
                This is why RSA encryption is secure with large keys - classical computers cannot efficiently factor large numbers.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <Card>
            <Card.Header as="h5">Try Factorization</Card.Header>
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label>Enter a number to factorize:</Form.Label>
                <Form.Control 
                  type="number" 
                  min="2"
                  value={number} 
                  onChange={(e) => setNumber(e.target.value)}
                  placeholder="Enter a number (e.g., 15, 91, 143)"
                />
                <Form.Text className="text-muted">
                  For demonstration purposes, try numbers between 2 and 10000.
                </Form.Text>
              </Form.Group>
              <Button 
                variant="primary" 
                onClick={handleFactorize}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                    {' '}Factorizing...
                  </>
                ) : 'Factorize'}
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          {error && (
            <Alert variant="danger">
              {error}
            </Alert>
          )}

          {result && (
            <Card>
              <Card.Header as="h5">Factorization Result</Card.Header>
              <Card.Body>
                <div className="mb-3">
                  <h6>Prime Factors:</h6>
                  <p className="mb-1">{result.factors.join(' × ')}</p>
                </div>
                <div className="mb-3">
                  <h6>Execution Time:</h6>
                  <p>{result.execution_time.toFixed(6)} seconds</p>
                </div>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>

      {result && result.steps && (
        <Row className="mb-4">
          <Col>
            <Card>
              <Card.Header as="h5">Step-by-Step Factorization</Card.Header>
              <Card.Body>
                <Table striped bordered hover>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Step</th>
                      <th>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.steps.map((step, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{step.step}</td>
                        <td>{step.result}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      <Row className="mb-4">
        <Col>
          <ClassicalAnimation 
            number={number ? parseInt(number) : null} 
            factors={result ? result.factors : null} 
            executionTime={result ? result.execution_time : null} 
          />
        </Col>
      </Row>

      <Row className="mt-5">
        <Col md={6}>
          <Card>
            <Card.Header as="h5">Trial Division Method</Card.Header>
            <Card.Body>
              <p>
                Trial division is the simplest factorization algorithm. It systematically checks if a number is divisible by each potential factor.
              </p>
              <h6>Algorithm:</h6>
              <ol>
                <li>Check if the number is divisible by 2, and if so, divide by 2 repeatedly until it's no longer divisible.</li>
                <li>Check divisibility by odd numbers starting from 3, incrementing by 2 each time.</li>
                <li>Continue until the potential factor exceeds the square root of the number.</li>
              </ol>
              <h6>Time Complexity:</h6>
              <p>O(√n) - This becomes impractical for large numbers used in RSA.</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card>
            <Card.Header as="h5">Pollard's Rho Algorithm</Card.Header>
            <Card.Body>
              <p>
                Pollard's rho algorithm is a probabilistic factorization method that can find factors more efficiently than trial division for some numbers.
              </p>
              <h6>Algorithm:</h6>
              <ol>
                <li>Choose a polynomial function f(x) (commonly f(x) = x² + c for some constant c).</li>
                <li>Generate a sequence using the recurrence relation x<sub>i+1</sub> = f(x<sub>i</sub>) mod n.</li>
                <li>Use Floyd's cycle-finding algorithm to detect a cycle in the sequence.</li>
                <li>When a cycle is found, compute gcd(|x<sub>i</sub> - x<sub>j</sub>|, n) to find a potential factor.</li>
              </ol>
              <h6>Time Complexity:</h6>
              <p>O(n<sup>1/4</sup>) expected time - Better than trial division but still exponential.</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <Card>
            <Card.Header as="h5">Why Classical Methods Fail for RSA</Card.Header>
            <Card.Body>
              <p>
                RSA typically uses keys that are 2048 or 4096 bits long, resulting in numbers with hundreds of digits.
                Classical factorization methods have exponential time complexity, making them impractical for such large numbers.
              </p>
              <p>
                For example, factoring a 2048-bit RSA modulus using the best known classical algorithms would take billions of years
                on current hardware. This is why RSA has been considered secure against classical computers.
              </p>
              <p>
                However, quantum computers using Shor's algorithm can theoretically factor large numbers in polynomial time,
                which would break RSA encryption. This is why quantum-resistant cryptography is an active area of research.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ClassicalPage;