import React, { useState, useEffect } from 'react';
import { useSmoothScroll } from '../context/SmoothScrollProvider';

const PasswordVault = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [message, setMessage] = useState('');
  const { lockScroll, unlockScroll } = useSmoothScroll();

  useEffect(() => {
    if (isVisible) {
      lockScroll('password-vault');
    } else {
      unlockScroll('password-vault');
    }
    return () => unlockScroll('password-vault');
  }, [isVisible, lockScroll, unlockScroll]);

  const checkPassword = (e) => {
    if (e) e.preventDefault();
    const expected = 'AI42'; // Based on clues: I (about), A (projects), 42 (contact)
    if (password.trim().toUpperCase() === expected) {
      setIsUnlocked(true);
      setMessage('Access granted! Welcome to the vault.');
    } else {
      setMessage('Invalid password. Try again.');
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && !e.altKey && !e.metaKey && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        setIsVisible((prev) => {
          if (prev) {
            setPassword('');
            setIsUnlocked(false);
            setMessage('');
          }
          return !prev;
        });
      }

      if (e.key === 'Escape' && isVisible) {
        setIsVisible(false);
        setPassword('');
        setIsUnlocked(false);
        setMessage('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible]);

  return (
    <>
      <button
        type="button"
        aria-label="Open secret password vault"
        onClick={() => {
          setIsVisible(true);
          setPassword('');
          setIsUnlocked(false);
          setMessage('');
        }}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '28px',
          height: '28px',
          fontSize: '0.8rem',
          color: 'rgba(210, 255, 0, 0.45)',
          cursor: 'pointer',
          zIndex: 90,
          borderRadius: '50%',
          border: '1px solid rgba(210, 255, 0, 0.2)',
          background: 'rgba(26, 26, 24, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        🔒
      </button>

      {isVisible && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Secret Password Vault"
          onClick={() => setIsVisible(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.85)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1001,
            padding: '1rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#1a1a18',
              border: '1px solid rgba(210, 255, 0, 0.35)',
              borderRadius: '12px',
              padding: '2rem',
              width: '100%',
              maxWidth: '400px',
              color: '#e8e4df',
              fontFamily: "'Space Grotesk', monospace",
              textAlign: 'center',
              position: 'relative',
            }}
          >
            {!isUnlocked ? (
              <form onSubmit={checkPassword}>
                <h2 style={{ color: '#d2ff00', marginBottom: '1.25rem' }}>🔒 VAULT LOCKED</h2>
                <p style={{ marginBottom: '1.25rem', lineHeight: 1.5, fontSize: '0.9rem' }}>
                  Collect clues from across the site to unlock the secret vault. Look for subtle
                  markers in different sections.
                </p>
                <div style={{ marginBottom: '1.25rem' }}>
                  <label
                    htmlFor="password-input"
                    style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem' }}
                  >
                    Enter Password:
                  </label>
                  <input
                    id="password-input"
                    type="text"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      background: 'rgba(26, 26, 24, 0.7)',
                      border: '1px solid rgba(210, 255, 0, 0.3)',
                      borderRadius: '6px',
                      color: '#e8e4df',
                      fontFamily: "'Space Grotesk', monospace",
                      fontSize: '1rem',
                      textAlign: 'center',
                    }}
                    placeholder="e.g., A1B2"
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    background: '#d2ff00',
                    color: '#1a1a18',
                    border: 'none',
                    borderRadius: '6px',
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  UNLOCK VAULT
                </button>
                {message && (
                  <p
                    style={{
                      marginTop: '1rem',
                      color: message.includes('granted') ? '#00ff00' : '#ff6b6b',
                      fontStyle: 'italic',
                    }}
                  >
                    {message}
                  </p>
                )}
              </form>
            ) : (
              <>
                <h2 style={{ color: '#00ff00', marginBottom: '1.25rem' }}>🔓 VAULT UNLOCKED</h2>
                <p style={{ marginBottom: '1.25rem', lineHeight: 1.5 }}>
                  Congratulations! You&apos;ve discovered the hidden treasure trove.
                </p>
                <ul
                  style={{
                    textAlign: 'left',
                    maxWidth: '300px',
                    margin: '0 auto 1.5rem',
                    paddingLeft: '1.25rem',
                  }}
                >
                  <li>🗝️ Developer notes: Ctrl+Shift+G</li>
                  <li>🚀 Upcoming roadmap: Ctrl+Shift+P</li>
                  <li>🧪 Secret Lab: find the dot in the footer</li>
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    setIsVisible(false);
                    setPassword('');
                    setIsUnlocked(false);
                    setMessage('');
                  }}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    background: 'rgba(210, 255, 0, 0.2)',
                    color: '#d2ff00',
                    border: '1px solid rgba(210, 255, 0, 0.35)',
                    borderRadius: '6px',
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  CLOSE VAULT
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default PasswordVault;
