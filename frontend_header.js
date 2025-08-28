// src/components/Header.js
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';

const Header = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <span className="text-primary">Quantum</span> RSA Breaker
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" end>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/rsa">
              RSA Demo
            </Nav.Link>
            <Nav.Link as={NavLink} to="/classical">
              Classical Factorization
            </Nav.Link>
            <Nav.Link as={NavLink} to="/quantum">
              Quantum Factorization
            </Nav.Link>
            <Nav.Link as={NavLink} to="/comparison">
              Comparison
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about">
              About
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;