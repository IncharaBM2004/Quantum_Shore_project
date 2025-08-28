// src/pages/QuantumPage.js
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner, Table } from 'react-bootstrap';
import { quantumFactorization } from '../services/api';
import ShorsAnimation from '../components/ShorsAnimation';
import { useShared } from '../services/SharedContext';
import '../components/ShorsAnimation.css';
import './QuantumPage.css';

const QuantumPage = () => {
  const { rsaParams } = useShared();
  const [number, setNumber] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  // Animation is always visible now, no need for state
  
  // Use RSA modulus from shared context if available
  useEffect(() => {
    if (rsaParams && rsaParams.n) {
      setNumber(rsaParams.n.toString());
    }
  }, [rsaParams]);

  const handleFactorize = async () => {
    if (!number || isNaN(number) || number < 4) {
      setError('Please enter a valid number greater than 3');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const factorizationResult = await quantumFactorization(parseInt(number));
      setResult(factorizationResult);
    } catch (err) {
      setError('Error during quantum factorization: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <h1 className="mb-4">Quantum Factorization with Shor's Algorithm</h1>
      
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header as="h5">About Shor's Algorithm</Card.Header>
            <Card.Body>
              <Card.Text>
                Shor's algorithm is a quantum algorithm for integer factorization, formulated by Peter Shor in 1994.
                It finds the prime factors of an integer N in polynomial time on a quantum computer, making it exponentially faster than the best known classical factorization algorithms.
              </Card.Text>
              <Card.Text>
                This algorithm is significant because it could theoretically break RSA encryption, which relies on the difficulty of factoring large numbers.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <Card>
            <Card.Header as="h5">Try Quantum Factorization</Card.Header>
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label>Enter a number to factorize:</Form.Label>
                <Form.Control 
                  type="number" 
                  min="4"
                  value={number} 
                  onChange={(e) => setNumber(e.target.value)}
                  placeholder="Enter a number (e.g., 15, 21, 35)"
                />
                <Form.Text className="text-muted">
                  For demonstration purposes, try small numbers like 15, 21, or 35.
                  This is a simulation, so large numbers may take a long time.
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
                    {' '}Running Shor's Algorithm...
                  </>
                ) : 'Factorize with Shor\'s Algorithm'}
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
                  <p className="mb-1">
                    {Array.isArray(result.factors) 
                      ? result.factors.join(' × ') 
                      : result.factors}
                  </p>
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
              <Card.Header as="h5">Step-by-Step Shor's Algorithm</Card.Header>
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

      {result && result.circuit_image && (
        <Row className="mb-4">
          <Col>
            <Card>
              <Card.Header as="h5">Quantum Circuit Visualization</Card.Header>
              <Card.Body className="text-center">
                <img 
                  src={`data:image/png;base64,${result.circuit_image}`} 
                  alt="Quantum Circuit Visualization" 
                  className="img-fluid" 
                />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      <Row className="mb-4">
        <Col>
          <ShorsAnimation number={parseInt(number) || 15} factors={result && result.factors ? result.factors : []} />
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <Card>
            <Card.Header as="h5">How Shor's Algorithm Works</Card.Header>
            <Card.Body>
              <p>
                Shor's algorithm combines quantum computing principles with number theory to efficiently factor large numbers.
                Here's a simplified explanation of how it works:
              </p>
              
              <h6>The Algorithm:</h6>
              <ol>
                <li>
                  <strong>Reduction to Period Finding:</strong> Factoring N is reduced to finding the period of the function f(x) = a<sup>x</sup> mod N, where a is a randomly chosen number coprime to N.
                </li>
                <li>
                  <strong>Quantum Superposition:</strong> Create a quantum superposition of all possible inputs to the function.
                </li>
                <li>
                  <strong>Quantum Function Evaluation:</strong> Apply the function to the superposition, creating entanglement between input and output registers.
                </li>
                <li>
                  <strong>Quantum Fourier Transform:</strong> Apply QFT to the input register to find periodicity in the function.
                </li>
                <li>
                  <strong>Measurement:</strong> Measure the input register to obtain information about the period r.
                </li>
                <li>
                  <strong>Classical Post-Processing:</strong> Use continued fraction expansion to find r, then compute gcd(a<sup>r/2</sup> ± 1, N) to find the factors.
                </li>
              </ol>

              <h6>Key Quantum Components:</h6>
              <ul>
                <li><strong>Quantum Parallelism:</strong> Evaluating the function on all possible inputs simultaneously.</li>
                <li><strong>Quantum Fourier Transform:</strong> Efficiently finding periodicity in the function.</li>
                <li><strong>Quantum Measurement:</strong> Extracting the period information from the quantum state.</li>
              </ul>

              <h6>Time Complexity:</h6>
              <p>
                Shor's algorithm runs in O((log N)<sup>3</sup>) time, which is exponentially faster than the best known classical algorithms that run in O(e<sup>(log N)<sup>1/3</sup> (log log N)<sup>2/3</sup></sup>) time.
              </p>

              <h6>Implications for Cryptography:</h6>
              <p>
                This exponential speedup means that a sufficiently powerful quantum computer could break RSA encryption by factoring large numbers in a reasonable amount of time, rendering current public-key cryptography systems insecure.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col md={6}>
          <Card>
            <Card.Header as="h5">Quantum Period Finding</Card.Header>
            <Card.Body>
              <p>
                The core of Shor's algorithm is quantum period finding, which uses quantum superposition and the Quantum Fourier Transform (QFT) to efficiently find the period of a function.
              </p>
              <h6>Steps:</h6>
              <ol>
                <li>Initialize two quantum registers: the first with enough qubits to represent numbers up to Q (where Q ≈ N²), and the second with enough qubits to represent numbers up to N.</li>
                <li>Apply Hadamard gates to all qubits in the first register to create a superposition of all possible states.</li>
                <li>Apply the modular exponentiation function to entangle the two registers: |x⟩|0⟩ → |x⟩|a<sup>x</sup> mod N⟩.</li>
                <li>Apply the Quantum Fourier Transform to the first register.</li>
                <li>Measure the first register to obtain a value related to the period r.</li>
              </ol>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card>
            <Card.Header as="h5">Quantum Fourier Transform</Card.Header>
            <Card.Body>
              <p>
                The Quantum Fourier Transform (QFT) is a quantum version of the discrete Fourier transform, which is crucial for finding periodicity in Shor's algorithm.
              </p>
              <h6>Properties:</h6>
              <ul>
                <li>The QFT transforms a quantum state in the computational basis to a state in the Fourier basis.</li>
                <li>It can be implemented using O(log² N) basic quantum gates, making it exponentially faster than the classical Fast Fourier Transform which requires O(N log N) operations.</li>
                <li>The QFT is particularly good at detecting periodicity in quantum states, which is why it's perfect for Shor's algorithm.</li>
              </ul>
              <p>
                The efficiency of the QFT is one of the key reasons why Shor's algorithm provides an exponential speedup over classical factoring algorithms.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default QuantumPage;