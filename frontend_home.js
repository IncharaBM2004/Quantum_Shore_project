// src/pages/Home.js
import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <Container>
      <Row className="mb-5">
        <Col>
          <div className="text-center py-5">
            <h1 className="display-4 mb-4">
              Breaking RSA using <span className="text-primary">Quantum Computing</span>
            </h1>
            <p className="lead mb-4">
              Explore how Shor's algorithm leverages quantum computing to efficiently factor large numbers,
              potentially breaking RSA encryption that secures much of our digital world.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Button as={Link} to="/rsa" variant="primary" size="lg">
                Try RSA Demo
              </Button>
              <Button as={Link} to="/quantum" variant="outline-primary" size="lg">
                Explore Shor's Algorithm
              </Button>
            </div>
          </div>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col>
          <h2 className="text-center mb-4">How It Works</h2>
          <div className="d-flex flex-wrap justify-content-center gap-4">
            <Card style={{ width: '18rem' }} className="mb-3">
              <Card.Body>
                <Card.Title>RSA Encryption</Card.Title>
                <Card.Text>
                  RSA security relies on the difficulty of factoring large numbers. Learn how RSA encryption and decryption work.
                </Card.Text>
                <Button as={Link} to="/rsa" variant="primary">Learn More</Button>
              </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }} className="mb-3">
              <Card.Body>
                <Card.Title>Classical Factorization</Card.Title>
                <Card.Text>
                  Explore classical methods for factoring numbers and understand why they become inefficient for large numbers.
                </Card.Text>
                <Button as={Link} to="/classical" variant="primary">Learn More</Button>
              </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }} className="mb-3">
              <Card.Body>
                <Card.Title>Quantum Factorization</Card.Title>
                <Card.Text>
                  Discover how Shor's algorithm uses quantum principles to factor large numbers exponentially faster.
                </Card.Text>
                <Button as={Link} to="/quantum" variant="primary">Learn More</Button>
              </Card.Body>
            </Card>
          </div>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={6}>
          <h2>Why This Matters</h2>
          <p>
            RSA encryption is widely used to secure communications on the internet. Its security relies on the computational difficulty of factoring large numbers into their prime components.
          </p>
          <p>
            While classical computers require exponential time to factor large numbers, quantum computers using Shor's algorithm can potentially factor them in polynomial time, posing a significant threat to current cryptographic systems.
          </p>
          <p>
            Understanding this vulnerability is crucial for developing quantum-resistant cryptographic methods for the future.
          </p>
        </Col>
        <Col md={6}>
          <h2>Project Features</h2>
          <ul className="list-group">
            <li className="list-group-item">Interactive RSA encryption and decryption demonstration</li>
            <li className="list-group-item">Visual step-by-step explanation of classical factorization methods</li>
            <li className="list-group-item">Simulation of Shor's algorithm for quantum factorization</li>
            <li className="list-group-item">Performance comparison between classical and quantum methods</li>
            <li className="list-group-item">Detailed visualizations of quantum circuits and operations</li>
            <li className="list-group-item">Educational resources about quantum computing and cryptography</li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;