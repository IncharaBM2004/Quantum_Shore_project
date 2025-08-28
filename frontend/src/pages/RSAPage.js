// src/pages/RSAPage.js
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { generateRSAKeys, encryptMessage, decryptMessage } from '../services/api';
import RSAAnimation from '../components/RSAAnimation';
import { useNavigate } from 'react-router-dom';
import { useShared } from '../services/SharedContext';
import './RSAPage.css';

const RSAPage = () => {
  const navigate = useNavigate();
  const { rsaParams, updateRsaParams } = useShared();
  const [keySize, setKeySize] = useState(8);
  const [keys, setKeys] = useState(null);
  const [message, setMessage] = useState('');
  const [ciphertext, setCiphertext] = useState(null);
  const [decryptedMessage, setDecryptedMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  // Visualization is handled by RSAAnimation component

  // Generate RSA keys
  const handleGenerateKeys = async () => {
    try {
      setLoading(true);
      setError(null);
      const generatedKeys = await generateRSAKeys(keySize);
      setKeys(generatedKeys);
      // Store RSA parameters in shared context
      updateRsaParams({
        p: generatedKeys.p,
        q: generatedKeys.q,
        n: generatedKeys.n,
        e: generatedKeys.e,
        d: generatedKeys.d
      });
      setCiphertext(null);
      setDecryptedMessage(null);
    } catch (err) {
      setError('Error generating RSA keys: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Encrypt message
  const handleEncrypt = async () => {
    if (!message || !keys) return;

    try {
      setLoading(true);
      setError(null);
      const result = await encryptMessage(message, keys.n, keys.e);
      setCiphertext(result.ciphertext);
      setDecryptedMessage(null);
    } catch (err) {
      setError('Error encrypting message: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Decrypt message
  const handleDecrypt = async () => {
    if (!ciphertext || !keys) return;

    try {
      setLoading(true);
      setError(null);
      const result = await decryptMessage(ciphertext, keys.n, keys.d);
      setDecryptedMessage(result.plaintext);
    } catch (err) {
      setError('Error decrypting message: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // RSA process visualization is handled by the RSAAnimation component
  useEffect(() => {
    // Animation updates automatically based on state changes
  }, [keys, message, ciphertext, decryptedMessage]);
  
  // Handle breaking the encryption using both classical and quantum methods
  const handleBreakEncryption = () => {
    if (!keys || !keys.n) {
      setError('Please generate RSA keys first');
      return;
    }
    
    // Store RSA parameters in shared context before navigation
    updateRsaParams({
      p: keys.p,
      q: keys.q,
      n: keys.n,
      e: keys.e,
      d: keys.d
    });
    
    // Navigate to the comparison page with the RSA modulus (n) as a parameter
    // This will be used to factor n into p and q using both methods
    navigate(`/comparison?n=${keys.n}&p=${keys.p}&q=${keys.q}`);
    
    console.log('Navigating to comparison page with RSA parameters:', {
      n: keys.n,
      p: keys.p,
      q: keys.q
    });
  };

  return (
    <Container>
      <h1 className="mb-4">RSA Encryption and Decryption</h1>
      
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header as="h5">What is RSA?</Card.Header>
            <Card.Body>
              <Card.Text>
                RSA (Rivest–Shamir–Adleman) is a public-key cryptosystem widely used for secure data transmission. 
                The security of RSA relies on the practical difficulty of factoring the product of two large prime numbers.
              </Card.Text>
              <Card.Text>
                In this demo, you can generate RSA keys, encrypt a message using the public key, and decrypt it using the private key.
                For demonstration purposes, we use small prime numbers to make the calculations manageable.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <Card className="mb-4">
            <Card.Header as="h5">Key Generation</Card.Header>
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label>Key Size (bits)</Form.Label>
                <Form.Control 
                  type="number" 
                  min="4" 
                  max="16"
                  value={keySize} 
                  onChange={(e) => setKeySize(parseInt(e.target.value))}
                />
                <Form.Text className="text-muted">
                  For demonstration, we use small keys (4-16 bits). Real RSA uses 2048+ bits.
                </Form.Text>
              </Form.Group>
              <Button 
                variant="primary" 
                onClick={handleGenerateKeys}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                    {' '}Generating...
                  </>
                ) : 'Generate RSA Keys'}
              </Button>
            </Card.Body>
          </Card>

          {keys && (
            <Card>
              <Card.Header as="h5">Generated Keys</Card.Header>
              <Card.Body>
                <div className="mb-3">
                  <h6>Prime Numbers:</h6>
                  <p className="mb-1">p = {keys.p}</p>
                  <p>q = {keys.q}</p>
                </div>
                <div className="mb-3">
                  <h6>Public Key:</h6>
                  <p className="mb-1">n = p × q = {keys.n}</p>
                  <p>e = {keys.e}</p>
                </div>
                <div>
                  <h6>Private Key:</h6>
                  <p className="mb-1">n = {keys.n}</p>
                  <p>d = {keys.d}</p>
                </div>
              </Card.Body>
            </Card>
          )}
        </Col>

        <Col md={6}>
          <Card className="mb-4">
            <Card.Header as="h5">Encryption</Card.Header>
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label>Message</Form.Label>
                <Form.Control 
                  type="text" 
                  value={message} 
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter a message to encrypt"
                  disabled={!keys}
                />
                <Form.Text className="text-muted">
                  For small keys, use short messages or numbers smaller than n ({keys?.n}).
                </Form.Text>
              </Form.Group>
              
              {keys && (
                <Alert variant="info" className="mt-3">
                  <Alert.Heading>RSA Security Challenge</Alert.Heading>
                  <p>
                    The security of RSA relies on the difficulty of factoring the modulus (n = {keys.n}) into its prime factors (p = {keys.p} and q = {keys.q}).
                  </p>
                  <p>
                    Want to see how quantum computing threatens RSA? Click below to compare classical and quantum factorization methods on this key.
                  </p>
                  <div className="d-grid gap-2">
                    <Button 
                      variant="danger" 
                      size="lg"
                      onClick={handleBreakEncryption}
                      className="mt-2"
                    >
                      <i className="bi bi-shield-lock-fill me-2"></i>
                      Break This RSA Key with Quantum Computing
                    </Button>
                  </div>
                </Alert>
              )}
              <Button 
                variant="success" 
                onClick={handleEncrypt}
                disabled={!keys || !message || loading}
              >
                {loading ? (
                  <>
                    <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                    {' '}Encrypting...
                  </>
                ) : 'Encrypt Message'}
              </Button>

              {ciphertext !== null && (
                <Alert variant="info" className="mt-3">
                  <Alert.Heading>Encrypted Ciphertext:</Alert.Heading>
                  <p className="mb-0">{ciphertext}</p>
                </Alert>
              )}
            </Card.Body>
          </Card>

          <Card>
            <Card.Header as="h5">Decryption</Card.Header>
            <Card.Body>
              <Button 
                variant="danger" 
                onClick={handleDecrypt}
                disabled={!keys || ciphertext === null || loading}
                className="mb-3"
              >
                {loading ? (
                  <>
                    <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                    {' '}Decrypting...
                  </>
                ) : 'Decrypt Message'}
              </Button>

              {decryptedMessage !== null && (
                <Alert variant="success" className="mt-3">
                  <Alert.Heading>Decrypted Message:</Alert.Heading>
                  <p className="mb-0">{decryptedMessage}</p>
                </Alert>
              )}
              
              <hr className="my-4" />
              
              <h6>Break RSA Encryption</h6>
              <p className="text-muted">
                Try to break this RSA encryption by factoring n into p and q using both classical and quantum methods.
              </p>
              <div className="d-flex gap-2">
                <Button 
                  variant="warning" 
                  onClick={handleBreakEncryption}
                  disabled={!keys}
                  className="me-2"
                >
                  <i className="bi bi-lock-fill"></i> Break Encryption with Factorization
                </Button>
                <Button 
                  variant="info" 
                  onClick={() => {
                    if (keys && keys.n) {
                      // Navigate to the comparison page with the RSA modulus (n) as a parameter
                      navigate(`/comparison?n=${keys.n}&p=${keys.p}&q=${keys.q}`);
                    } else {
                      setError('Please generate RSA keys first');
                    }
                  }}
                  disabled={!keys}
                >
                  <i className="bi bi-bar-chart-fill"></i> Compare Factorization Methods
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" className="mt-3">
          {error}
        </Alert>
      )}

      <Row className="mt-4">
        <Col>
          <RSAAnimation 
            keys={keys} 
            message={message} 
            ciphertext={ciphertext} 
            decryptedMessage={decryptedMessage} 
          />
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <Card>
            <Card.Header as="h5">How RSA Works</Card.Header>
            <Card.Body>
              <h6>Key Generation:</h6>
              <ol>
                <li>Choose two distinct prime numbers p and q.</li>
                <li>Compute n = p × q.</li>
                <li>Compute the totient: φ(n) = (p-1) × (q-1).</li>
                <li>Choose an integer e such that 1 &lt; e &lt; φ(n) and gcd(e, φ(n)) = 1.</li>
                <li>Compute d such that d × e ≡ 1 (mod φ(n)).</li>
              </ol>
              <p>The public key is (n, e) and the private key is (n, d).</p>

              <h6>Encryption:</h6>
              <p>For a message m, the ciphertext c is computed as:</p>
              <p className="text-center">c = m<sup>e</sup> mod n</p>

              <h6>Decryption:</h6>
              <p>For a ciphertext c, the original message m is computed as:</p>
              <p className="text-center">m = c<sup>d</sup> mod n</p>

              <h6>Security:</h6>
              <p>
                The security of RSA relies on the difficulty of factoring n into its prime factors p and q. 
                If an attacker can factor n, they can compute φ(n) and then d, breaking the encryption.
              </p>
              <p>
                Classical computers require exponential time to factor large numbers, but quantum computers 
                using Shor's algorithm can potentially factor them in polynomial time.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default RSAPage;