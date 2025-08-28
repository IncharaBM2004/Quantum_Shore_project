// src/pages/ComparisonPage.js
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner, Table } from 'react-bootstrap';
import { Line, Bar } from 'react-chartjs-2';
import { Chart, registerables } from 'chart.js';
import { compareFactorization } from '../services/api';

// Register Chart.js components
Chart.register(...registerables);

const ComparisonPage = () => {
  const [number, setNumber] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [timeComplexityChart, setTimeComplexityChart] = useState(null);

  // Generate theoretical time complexity chart on component mount
  useEffect(() => {
    generateTimeComplexityChart();
  }, []);

  const generateTimeComplexityChart = () => {
    // Sample data points for visualization
    const bitSizes = [8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096];
    
    // Theoretical time complexity (not actual times)
    // Classical: O(e^((log N)^(1/3) * (log log N)^(2/3)))
    // Quantum: O((log N)^3)
    const classicalComplexity = bitSizes.map(bits => {
      // Simplified approximation for visualization
      const logN = Math.log(Math.pow(2, bits));
      const complexity = Math.exp(Math.pow(logN, 1/3) * Math.pow(Math.log(logN), 2/3) / 10);
      return complexity > 1000 ? 1000 : complexity; // Cap for visualization
    });
    
    const quantumComplexity = bitSizes.map(bits => {
      // O((log N)^3)
      const logN = Math.log(Math.pow(2, bits));
      return Math.pow(logN, 3) / 10;
    });
    
    const chartData = {
      labels: bitSizes.map(bits => `${bits} bits`),
      datasets: [
        {
          label: 'Classical Algorithm',
          data: classicalComplexity,
          borderColor: 'rgba(255, 99, 132, 1)',
          backgroundColor: 'rgba(255, 99, 132, 0.2)',
          borderWidth: 2,
          fill: true,
        },
        {
          label: 'Quantum Algorithm (Shor\'s)',
          data: quantumComplexity,
          borderColor: 'rgba(54, 162, 235, 1)',
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          borderWidth: 2,
          fill: true,
        },
      ],
    };
    
    const chartOptions = {
      scales: {
        y: {
          type: 'logarithmic',
          title: {
            display: true,
            text: 'Relative Time Complexity (log scale)',
          },
        },
        x: {
          title: {
            display: true,
            text: 'RSA Key Size',
          },
        },
      },
      plugins: {
        title: {
          display: true,
          text: 'Theoretical Time Complexity Comparison',
          font: {
            size: 16,
          },
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return `${context.dataset.label}: ${context.raw.toExponential(2)}`;
            },
          },
        },
      },
    };
    
    setTimeComplexityChart({ data: chartData, options: chartOptions });
  };

  const handleCompare = async () => {
    if (!number || isNaN(number) || number < 4) {
      setError('Please enter a valid number greater than 3');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const comparisonResult = await compareFactorization(parseInt(number));
      setResult(comparisonResult);
    } catch (err) {
      setError('Error during comparison: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <h1 className="mb-4">Classical vs Quantum Factorization</h1>
      
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header as="h5">About the Comparison</Card.Header>
            <Card.Body>
              <Card.Text>
                This page compares classical factorization methods with Shor's quantum algorithm.
                You can see the theoretical time complexity difference and run a practical comparison on specific numbers.
              </Card.Text>
              <Card.Text>
                The dramatic difference in efficiency explains why quantum computers pose a threat to RSA encryption.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {timeComplexityChart && (
        <Row className="mb-4">
          <Col>
            <Card>
              <Card.Header as="h5">Theoretical Time Complexity</Card.Header>
              <Card.Body>
                <div style={{ height: '400px' }}>
                  <Line data={timeComplexityChart.data} options={timeComplexityChart.options} />
                </div>
                <div className="mt-3">
                  <p>
                    <strong>Classical Algorithms:</strong> O(e<sup>(log N)<sup>1/3</sup> (log log N)<sup>2/3</sup></sup>) - Exponential time complexity
                  </p>
                  <p>
                    <strong>Shor's Algorithm:</strong> O((log N)<sup>3</sup>) - Polynomial time complexity
                  </p>
                  <p className="text-muted">
                    Note: This chart shows theoretical time complexity, not actual running times.
                    The y-axis uses a logarithmic scale to show the dramatic difference between the algorithms.
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      <Row className="mb-4">
        <Col md={6}>
          <Card>
            <Card.Header as="h5">Run Comparison</Card.Header>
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
                onClick={handleCompare}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                    {' '}Comparing...
                  </>
                ) : 'Compare Methods'}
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
              <Card.Header as="h5">Comparison Results</Card.Header>
              <Card.Body>
                <div className="mb-3">
                  <h6>Number Factorized: {result.number}</h6>
                  <p className="mb-1">Factors: {result.factors.join(' × ')}</p>
                </div>
                <Table striped bordered hover>
                  <thead>
                    <tr>
                      <th>Method</th>
                      <th>Execution Time (s)</th>
                      <th>Speedup</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Classical (Trial Division)</td>
                      <td>{result.classical_time.toFixed(6)}</td>
                      <td>1x (baseline)</td>
                    </tr>
                    <tr>
                      <td>Quantum (Shor's Algorithm)</td>
                      <td>{result.quantum_time.toFixed(6)}</td>
                      <td>
                        {(result.classical_time / result.quantum_time).toFixed(2)}x faster
                      </td>
                    </tr>
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>

      {result && result.comparison_chart && (
        <Row className="mb-4">
          <Col>
            <Card>
              <Card.Header as="h5">Performance Comparison</Card.Header>
              <Card.Body className="text-center">
                <img 
                  src={`data:image/png;base64,${result.comparison_chart}`} 
                  alt="Performance Comparison Chart" 
                  className="img-fluid" 
                />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      <Row className="mt-5">
        <Col>
          <Card>
            <Card.Header as="h5">Why Quantum Factorization Breaks RSA</Card.Header>
            <Card.Body>
              <p>
                RSA encryption relies on the computational difficulty of factoring large numbers into their prime components.
                With classical computers, this task becomes exponentially harder as the number size increases.
              </p>
              
              <h6>Security by the Numbers:</h6>
              <ul>
                <li>A 2048-bit RSA key (617 decimal digits) would take trillions of years to factor using classical algorithms on current hardware.</li>
                <li>The same key could theoretically be factored in hours or days using a sufficiently powerful quantum computer running Shor's algorithm.</li>
              </ul>
              
              <h6>The Quantum Advantage:</h6>
              <p>
                The key to Shor's algorithm's efficiency is its ability to find the period of a function using quantum superposition and the Quantum Fourier Transform.
                This allows it to solve the factoring problem in polynomial time O((log N)<sup>3</sup>) rather than the sub-exponential time required by classical algorithms.
              </p>
              
              <h6>Implications:</h6>
              <p>
                When large-scale quantum computers become available, most of today's public-key cryptography will be vulnerable.
                This has led to the development of post-quantum cryptography - encryption methods believed to be secure against both quantum and classical computers.
              </p>
              
              <h6>Current Status:</h6>
              <p>
                As of now, quantum computers capable of breaking RSA don't exist yet. The largest number factored using Shor's algorithm
                on actual quantum hardware is much smaller than those used in practical RSA implementations.
                However, the theoretical threat has spurred significant research into quantum-resistant cryptography.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4 mb-5">
        <Col>
          <Card>
            <Card.Header as="h5">Time Complexity Explained</Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <h6>Classical Factorization:</h6>
                  <ul>
                    <li><strong>Trial Division:</strong> O(√N)</li>
                    <li><strong>Pollard's Rho:</strong> O(N<sup>1/4</sup>)</li>
                    <li><strong>General Number Field Sieve:</strong> O(e<sup>(log N)<sup>1/3</sup> (log log N)<sup>2/3</sup></sup>)</li>
                  </ul>
                  <p>
                    The best classical algorithm (GNFS) has sub-exponential but still prohibitive time complexity.
                    For a 2048-bit RSA key, this is computationally infeasible.
                  </p>
                </Col>
                <Col md={6}>
                  <h6>Quantum Factorization (Shor's Algorithm):</h6>
                  <ul>
                    <li><strong>Time Complexity:</strong> O((log N)<sup>3</sup>)</li>
                    <li><strong>Space Complexity:</strong> O(log N) qubits</li>
                  </ul>
                  <p>
                    Shor's algorithm provides an exponential speedup over classical methods.
                    The polynomial time complexity means that as numbers get larger, the advantage of quantum computing becomes even more dramatic.
                  </p>
                </Col>
              </Row>
              <div className="mt-3">
                <h6>Practical Implications:</h6>
                <p>
                  For small numbers used in our demonstrations, the difference might not seem dramatic.
                  However, for actual RSA key sizes (2048+ bits), the difference is the contrast between:
                </p>
                <ul>
                  <li>Classical: Billions of years of computation</li>
                  <li>Quantum: Hours or days of computation</li>
                </ul>
                <p>
                  This is why quantum computing poses such a significant threat to current cryptographic systems
                  and why post-quantum cryptography is an active area of research.
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ComparisonPage;