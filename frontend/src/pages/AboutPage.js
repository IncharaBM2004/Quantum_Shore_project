// src/pages/AboutPage.js
import React from 'react';
import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap';

const AboutPage = () => {
  return (
    <Container>
      <h1 className="mb-4">About This Project</h1>
      
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header as="h5">Project Overview</Card.Header>
            <Card.Body>
              <p>
                This project demonstrates how quantum computing, specifically Shor's algorithm, can break RSA encryption.
                It was developed as a final year major project to illustrate the potential impact of quantum computing on current cryptographic systems.
              </p>
              <p>
                The application provides interactive demonstrations of RSA encryption/decryption, classical factorization methods,
                and a simulation of Shor's quantum algorithm, along with visual comparisons of their performance.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <Card>
            <Card.Header as="h5">Technologies Used</Card.Header>
            <Card.Body>
              <h6>Backend:</h6>
              <ListGroup variant="flush" className="mb-3">
                <ListGroup.Item>Python 3.8+</ListGroup.Item>
                <ListGroup.Item>Flask - Web framework</ListGroup.Item>
                <ListGroup.Item>Qiskit - Quantum computing framework</ListGroup.Item>
                <ListGroup.Item>NumPy - Numerical computations</ListGroup.Item>
                <ListGroup.Item>Matplotlib - Visualization</ListGroup.Item>
                <ListGroup.Item>SymPy - Symbolic mathematics</ListGroup.Item>
              </ListGroup>
              
              <h6>Frontend:</h6>
              <ListGroup variant="flush">
                <ListGroup.Item>React - UI library</ListGroup.Item>
                <ListGroup.Item>React Bootstrap - UI components</ListGroup.Item>
                <ListGroup.Item>Chart.js - Data visualization</ListGroup.Item>
                <ListGroup.Item>Axios - API requests</ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6}>
          <Card>
            <Card.Header as="h5">Features</Card.Header>
            <Card.Body>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <strong>RSA Demonstration</strong> - Generate keys, encrypt and decrypt messages
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Classical Factorization</strong> - Trial division and visualization
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Quantum Factorization</strong> - Shor's algorithm simulation with step-by-step explanation
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Performance Comparison</strong> - Compare classical vs quantum approaches
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Visualizations</strong> - Interactive charts and diagrams explaining the algorithms
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Educational Content</strong> - Detailed explanations of cryptographic and quantum concepts
                </ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header as="h5">The Quantum Threat to Cryptography</Card.Header>
            <Card.Body>
              <p>
                Modern cryptography relies heavily on mathematical problems that are computationally difficult to solve with classical computers.
                RSA encryption, one of the most widely used public-key cryptosystems, bases its security on the difficulty of factoring large numbers.
              </p>
              <p>
                In 1994, Peter Shor developed a quantum algorithm that can factor large numbers in polynomial time, which would effectively break RSA encryption
                if implemented on a sufficiently powerful quantum computer. While such quantum computers don't exist yet, the theoretical threat has prompted
                research into quantum-resistant cryptographic algorithms.
              </p>
              <p>
                This project demonstrates both the principles of RSA encryption and how Shor's algorithm could potentially break it,
                providing an educational tool for understanding the implications of quantum computing for cybersecurity.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <Card>
            <Card.Header as="h5">Limitations of This Simulation</Card.Header>
            <Card.Body>
              <p>
                This project is an educational simulation with several limitations:
              </p>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <strong>Simplified Implementation</strong> - The quantum simulation is simplified for educational purposes and doesn't use a real quantum computer.
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Small Numbers Only</strong> - The demonstration works with small numbers, while real RSA uses numbers with hundreds of digits.
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Performance Approximation</strong> - The time complexity comparison is theoretical and doesn't reflect actual running times on quantum hardware.
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Quantum Simulation</strong> - We're simulating quantum algorithms on classical hardware, which doesn't provide the actual quantum speedup.
                </ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6}>
          <Card>
            <Card.Header as="h5">Further Learning</Card.Header>
            <Card.Body>
              <p>Interested in learning more about quantum computing and cryptography? Here are some resources:</p>
              
              <h6>Books:</h6>
              <ListGroup variant="flush" className="mb-3">
                <ListGroup.Item>"Quantum Computation and Quantum Information" by Michael Nielsen and Isaac Chuang</ListGroup.Item>
                <ListGroup.Item>"Programming Quantum Computers" by Eric Johnston, Nic Harrigan, and Mercedes Gimeno-Segovia</ListGroup.Item>
                <ListGroup.Item>"Understanding Cryptography" by Christof Paar and Jan Pelzl</ListGroup.Item>
              </ListGroup>
              
              <h6>Online Resources:</h6>
              <ListGroup variant="flush">
                <ListGroup.Item>IBM Quantum Experience - <a href="https://quantum-computing.ibm.com/" target="_blank" rel="noopener noreferrer">https://quantum-computing.ibm.com/</a></ListGroup.Item>
                <ListGroup.Item>Qiskit Textbook - <a href="https://qiskit.org/textbook/" target="_blank" rel="noopener noreferrer">https://qiskit.org/textbook/</a></ListGroup.Item>
                <ListGroup.Item>NIST Post-Quantum Cryptography - <a href="https://csrc.nist.gov/projects/post-quantum-cryptography" target="_blank" rel="noopener noreferrer">https://csrc.nist.gov/projects/post-quantum-cryptography</a></ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col>
          <Card>
            <Card.Header as="h5">About the Developer</Card.Header>
            <Card.Body>
              <p>
                This project was developed as a final year major project in computer science, focusing on the intersection of quantum computing and cryptography.
                The goal was to create an educational tool that demonstrates both the principles of RSA encryption and the potential impact of quantum computing on current cryptographic systems.
              </p>
              <p>
                The project combines knowledge from various fields including:
              </p>
              <ul>
                <li>Cryptography and number theory</li>
                <li>Quantum computing principles</li>
                <li>Algorithm design and analysis</li>
                <li>Full-stack web development</li>
                <li>Data visualization</li>
              </ul>
              <p className="mt-3">
                Thank you for exploring this project! I hope it helps in understanding the fascinating world of quantum computing and its implications for cybersecurity.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutPage;