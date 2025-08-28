// src/services/SharedContext.js
import React, { createContext, useState, useContext } from 'react';

// Create a context for sharing RSA parameters across components
const SharedContext = createContext();

// Provider component that wraps the app and makes the shared state available
export const SharedProvider = ({ children }) => {
  // State for RSA parameters
  const [rsaParams, setRsaParams] = useState({
    p: null,
    q: null,
    n: null,
    e: null,
    d: null,
  });

  // Function to update RSA parameters
  const updateRsaParams = (params) => {
    setRsaParams(params);
  };

  // Value object that will be passed to consumers
  const value = {
    rsaParams,
    updateRsaParams,
  };

  return <SharedContext.Provider value={value}>{children}</SharedContext.Provider>;
};

// Custom hook for using the shared context
export const useShared = () => {
  const context = useContext(SharedContext);
  if (context === undefined) {
    throw new Error('useShared must be used within a SharedProvider');
  }
  return context;
};