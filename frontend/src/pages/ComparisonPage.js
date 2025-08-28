// src/pages/ComparisonPage.js
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner, Table } from 'react-bootstrap';
import { Line } from 'react-chartjs-2';
import { Chart, registerables } from 'chart.js';
import { compareFactorizationMethods } from '../services/api';
import { useLocation, useNavigate } from 'react-router-dom';
import { useShared } from '../services/SharedContext';
import './ComparisonPage.css';

// Register Chart.js components
Chart.register(...registerables);

const ComparisonPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { rsaParams } = useShared();
  const [number, setNumber] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [timeComplexityChart, setTimeComplexityChart] = useState(null);
  const [originalP, setOriginalP] = useState(null);
  const [originalQ, setOriginalQ] = useState(null);
  const [fromRSA, setFromRSA] = useState(false);

  // Function to handle comparison with a given number
  const handleCompareWithNumber = async (num) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await compareFactorizationMethods(num);
      setResult(response);
    } catch (err) {
      console.error('Error comparing factorization methods:', err);
      setError('Failed to compare factorization methods. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Generate theoretical time complexity chart on component mount and check for URL parameters
  useEffect(() => {
    generateTimeComplexityChart();
    
    // Check if we have an RSA modulus (n) in the URL parameters
    const params = new URLSearchParams(location.search);
    const rsaModulus = params.get('n');
    const rsaP = params.get('p');
    const rsaQ = params.get('q');
    
    if (rsaModulus) {
      setNumber(rsaModulus);
      setFromRSA(true);
      
      if (rsaP && rsaQ) {
        setOriginalP(rsaP);
        setOriginalQ(rsaQ);
      }
      
      // Automatically trigger the comparison
      handleCompareWithNumber(rsaModulus);
    }
    // If no URL parameters but we have RSA params in context, use those
    else if (rsaParams && rsaParams.n) {
      setNumber(rsaParams.n.toString());
      setFromRSA(true);
      
      if (rsaParams.p && rsaParams.q) {
        setOriginalP(rsaParams.p);
        setOriginalQ(rsaParams.q);
      }
      
      // Automatically trigger the comparison with the RSA modulus from context
      handleCompareWithNumber(rsaParams.n.toString());
    }
  }, [location.search, rsaParams]);

  const generateTimeComplexityChart = () => {
    // Sample data points for visualization
    const bitSizes = [8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096];
    
    // Theoretical time complexity (not actual times)
    // Classical: O(e^((log N)^(1/3) * (log log N)^(2/3)))
    // Quantum: O((log N)^3)
    const classicalComplexity = bitSizes.map(bits => {
      // For classical algorithms, the complexity grows exponentially with bit size
      // Using Number Field Sieve algorithm complexity approximation
      const logN = Math.log(Math.pow(2, bits));
      
      // For small bit sizes (8-64), keep complexity relatively low to show realistic values
      if (bits <= 64) {
        return Math.pow(bits, 2) * 0.5; // Polynomial growth for small numbers
      } else {
        // For larger bit sizes, show exponential growth
        // This formula ensures classical algorithms are much slower for large numbers
        const complexity = Math.exp(Math.pow(logN, 1/3) * Math.pow(Math.log(logN), 2/3) / 3);
        return Math.min(complexity, 100000); // Higher cap for visualization to show dramatic difference
      }
    });
    
    const quantumComplexity = bitSizes.map(bits => {
      // Shor's algorithm: O((log N)^3) - polynomial time
      const logN = Math.log(Math.pow(2, bits));
      
      // For small bit sizes, quantum should be comparable to classical
      if (bits <= 32) {
        return Math.pow(bits, 1.5) * 0.8; // Make quantum slightly faster but comparable
      } else {
        // For larger bit sizes, quantum should be dramatically faster
        // Polynomial growth - much slower growth than exponential
        // This ensures quantum stays very low even for large bit sizes
        return Math.pow(logN, 3) * 1.5;
      }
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
          min: 1, // Set minimum value to better show the difference
          ticks: {
            color: 'rgba(255, 255, 255, 0.7)',
            callback: function(value) {
              if (value === 1 || value === 10 || value === 100 || value === 1000 || value === 10000) {
                return value;
              }
              return '';
            }
          }
        },
        x: {
          title: {
            display: true,
            text: 'RSA Key Size',
            color: 'rgba(255, 255, 255, 0.9)',
            font: {
              weight: 'bold'
            }
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.7)'
          }
        },
      },
      plugins: {
        legend: {
          labels: {
            color: 'rgba(255, 255, 255, 0.9)',
            font: {
              size: 14
            }
          }
        },
        title: {
          display: true,
          text: 'Classical vs. Quantum Factorization Time Complexity',
          color: 'rgba(255, 255, 255, 1)',
          font: {
            size: 18,
            weight: 'bold'
          },
          padding: {
            top: 10,
            bottom: 20
          }
        },
        subtitle: {
          display: true,
          text: 'Shor\'s algorithm provides exponential speedup for large numbers',
          color: 'rgba(255, 255, 255, 0.7)',
          font: {
            size: 14,
            style: 'italic'
          },
          padding: {
            bottom: 10
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleFont: {
            size: 14,
            weight: 'bold'
          },
          bodyFont: {
            size: 13
          },
          padding: 10,
          callbacks: {
            label: function(context) {
              const bitSize = parseInt(context.chart.data.labels[context.dataIndex].split(' ')[0]);
              let explanation = '';
              
              if (context.dataset.label.includes('Classical')) {
                if (bitSize <= 32) {
                  explanation = ` (polynomial growth for small numbers)`;
                } else if (bitSize <= 64) {
                  explanation = ` (faster growth for medium-sized numbers)`;
                } else {
                  explanation = ` (exponential growth - extremely slow for large numbers)`;
                }
              } else if (context.dataset.label.includes('Quantum')) {
                if (bitSize <= 32) {
                  explanation = ` (comparable to classical for small numbers)`;
                } else {
                  explanation = ` (polynomial growth - dramatically faster than classical)`;
                }
              }
              
              return `${context.dataset.label}: ${context.raw.toExponential(2)}${explanation}`;
            },
            title: function(context) {
              const bitSize = context[0].label;
              return `Key Size: ${bitSize}`;
            },
            footer: function(context) {
              const bitSize = parseInt(context[0].label.split(' ')[0]);
              if (bitSize >= 1024) {
                return [
                  'Shor\'s algorithm provides exponential speedup',
                  'for RSA keys of this size and larger.',
                  'This is why quantum computers threaten RSA encryption.'
                ];
              } else if (bitSize >= 512) {
                return [
                  'At this key size, the difference between classical',
                  'and quantum algorithms becomes dramatic.'
                ];
              }
              return '';
            },
          },
        },
      },
    };
    
    setTimeComplexityChart({ data: chartData, options: chartOptions });
  };

  const handleCompare = () => {
    handleCompareWithNumber(number);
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
              {fromRSA && (
                <Alert variant="info" className="mt-3">
                  <Alert.Heading>RSA Key Analysis</Alert.Heading>
                  <p>You're analyzing the RSA modulus: <strong>{number}</strong></p>
                  {originalP && originalQ && (
                    <p>Original prime factors: p = {originalP}, q = {originalQ}</p>
                  )}
                  <p>
                    <strong>Security Challenge:</strong> The security of RSA encryption relies on the difficulty of factoring this number into its prime components.
                  </p>
                  <p>
                    Classical computers use algorithms that become exponentially slower as the key size increases, while quantum computers using Shor's algorithm can theoretically factor large numbers in polynomial time.
                  </p>
                  <p>Let's see if quantum factorization can break this RSA key faster than classical methods!</p>
                </Alert>
              )}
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
                  <Alert variant="warning">
                    <strong>Security Implication:</strong> The exponential speedup provided by Shor's algorithm
                    means that quantum computers could break RSA encryption that would take classical computers
                    millions of years to crack. This is why quantum-resistant cryptography is being developed.
                  </Alert>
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
                  <h6>Number Factorized: {number}</h6>
                  <p className="mb-1">Factors: {result.quantum && result.quantum.factors ? result.quantum.factors.join(' × ') : 'N/A'}</p>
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
                      <td>
                        {result.classical && result.classical.execution_time ? 
                          result.classical.execution_time.toFixed(6) : 
                          (result.classical_time ? result.classical_time.toFixed(6) : 'N/A')}
                      </td>
                      <td>1x (baseline)</td>
                    </tr>
                    <tr>
                      <td>Quantum (Shor's Algorithm)</td>
                      <td>
                        {result.quantum && result.quantum.execution_time ? 
                          result.quantum.execution_time.toFixed(6) : 
                          (result.quantum_time ? result.quantum_time.toFixed(6) : 'N/A')}
                      </td>
                      <td>
                        {result.classical && result.quantum && result.classical.execution_time && result.quantum.execution_time ? 
                          (result.classical.execution_time / result.quantum.execution_time).toFixed(2) + 'x faster' : 
                          (result.classical_time && result.quantum_time ? 
                            (result.classical_time / result.quantum_time).toFixed(2) + 'x faster' : 'N/A')}
                      </td>
                    </tr>
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>

      {result && (result.comparison_chart || (result.classical && result.quantum)) && (
        <Row className="mb-4">
          <Col>
            <Card>
              <Card.Header as="h5">Performance Comparison</Card.Header>
              <Card.Body className="text-center">
                {result.comparison_chart ? (
                  <img 
                    src={`data:image/png;base64,${result.comparison_chart}`} 
                    alt="Performance Comparison Chart" 
                    className="img-fluid" 
                  />
                ) : (
                  <div className="performance-chart">
                    <div className="chart-bars">
                      <div 
                        className="chart-bar classical-bar" 
                        style={{ 
                          height: `${Math.min(100, (result.classical_time || result.classical.execution_time) * 100)}px`,
                          minHeight: '20px',
                          animationDelay: '0.1s'
                        }}
                        key={`classical-${result.classical_time || result.classical.execution_time}`}
                      >
                        <span className="bar-label">Classical</span>
                        <span className="bar-value">
                          {(result.classical_time || (result.classical && result.classical.execution_time) || 0).toFixed(6)}s
                        </span>
                      </div>
                      <div 
                        className="chart-bar quantum-bar" 
                        style={{ 
                          height: `${Math.min(100, (result.quantum_time || result.quantum.execution_time) * 100)}px`,
                          minHeight: '20px',
                          animationDelay: '0.3s'
                        }}
                        key={`quantum-${result.quantum_time || result.quantum.execution_time}`}
                      >
                        <span className="bar-label">Quantum</span>
                        <span className="bar-value">
                          {(result.quantum_time || (result.quantum && result.quantum.execution_time) || 0).toFixed(6)}s
                        </span>
                      </div>
                    </div>
                  </div>
                )}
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