import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const SecretLab = () => {
  return (
    <motion.div
      className="full-svh"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      style={{
        background: '#0a0a0a',
        color: '#00ff00',
        fontFamily: "'Space Grotesk', monospace",
        padding: 'clamp(2rem, 5vw, 4rem)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <motion.h1
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          fontSize: 'clamp(2rem, 5vw, 4rem)',
          marginBottom: '2rem',
          textShadow: '0 0 10px rgba(0, 255, 0, 0.5)',
        }}
      >
        WELCOME TO THE SECRET LAB
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        style={{
          fontSize: 'clamp(1rem, 2vw, 1.5rem)',
          maxWidth: '600px',
          lineHeight: 1.6,
        }}
      >
        You&apos;ve discovered the hidden laboratory. Here be dragons... and experimental features.
      </motion.p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          marginTop: '3rem',
          padding: '1rem 2rem',
          background: '#00ff00',
          color: '#0a0a0a',
          fontWeight: 800,
          textDecoration: 'none',
          borderRadius: '4px',
        }}
      >
        RETURN TO MAIN LAB
      </Link>
    </motion.div>
  );
};

export default SecretLab;
