// src/components/Footer.js
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container>
        <Row>
          <Col md={6}>
            <h5>Breaking RSA using Quantum Computing</h5>
            <p className="text-muted">
              A demonstration of how Shor's algorithm can be used to break RSA encryption
              using quantum computing techniques.
            </p>
          </Col>
          <Col md={3}>
            <h5>Resources</h5>
            <ul className="list-unstyled">
              <li>
                <a 
                  href="https://en.wikipedia.org/wiki/RSA_(cryptosystem)" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-light"
                >
                  RSA Cryptosystem
                </a>
              </li>
              <li>
                <a 
                  href="https://en.wikipedia.org/wiki/Shor%27s_algorithm" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-light"
                >
                  Shor's Algorithm
                </a>
              </li>
              <li>
                <a 
                  href="https://qiskit.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-light"
                >
                  Qiskit
                </a>
              </li>
            </ul>
          </Col>
          <Col md={3}>
            <h5>Project Info</h5>
            <ul className="list-unstyled">
              <li>Final Year Major Project</li>
              <li>Quantum Computing Simulation</li>
              <li>RSA Cryptography</li>
              <li>Shor's Algorithm Implementation</li>
            </ul>
          </Col>
        </Row>
        <hr className="my-3" />
        <Row>
          <Col className="text-center">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} Breaking RSA using Quantum Computing
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;