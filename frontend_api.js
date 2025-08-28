// src/services/api.js
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// RSA Key Generation
export const generateRSAKeys = async (bits = 8) => {
  try {
    const response = await axios.post(`${API_URL}/generate-keys`, { bits });
    return response.data;
  } catch (error) {
    console.error('Error generating RSA keys:', error);
    throw error;
  }
};

// RSA Encryption
export const encryptMessage = async (message, n, e) => {
  try {
    const response = await axios.post(`${API_URL}/encrypt`, { message, n, e });
    return response.data;
  } catch (error) {
    console.error('Error encrypting message:', error);
    throw error;
  }
};

// RSA Decryption
export const decryptMessage = async (ciphertext, n, d) => {
  try {
    const response = await axios.post(`${API_URL}/decrypt`, { ciphertext, n, d });
    return response.data;
  } catch (error) {
    console.error('Error decrypting message:', error);
    throw error;
  }
};

// Classical Factorization
export const classicalFactorization = async (n) => {
  try {
    const response = await axios.post(`${API_URL}/classical-factorization`, { n });
    return response.data;
  } catch (error) {
    console.error('Error in classical factorization:', error);
    throw error;
  }
};

// Quantum Factorization (Shor's Algorithm)
export const quantumFactorization = async (n) => {
  try {
    const response = await axios.post(`${API_URL}/quantum-factorization`, { n });
    return response.data;
  } catch (error) {
    console.error('Error in quantum factorization:', error);
    throw error;
  }
};

// Compare Methods
export const compareFactorizationMethods = async (n) => {
  try {
    const response = await axios.post(`${API_URL}/compare-methods`, { n });
    return response.data;
  } catch (error) {
    console.error('Error comparing factorization methods:', error);
    throw error;
  }
};