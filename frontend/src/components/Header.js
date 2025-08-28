// src/components/Header.js
import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import './Header.css';

const Header = ({ onLogout }) => {
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll event to add animation class
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <Navbar 
      variant="dark" 
      expand="lg" 
      className={`mb-4 ${scrolled ? 'scrolled' : ''}`}
    >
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
            <Button 
              variant="outline-light" 
              size="sm" 
              className="ms-2" 
              onClick={onLogout}
            >
              Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;