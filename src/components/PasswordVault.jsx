import React, { useState, useEffect } from 'react';
import { useEasterEgg } from '../context/EasterEggProvider';

const PasswordVault = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [message, setMessage] = useState('');

  // Collect clues from DOM (extracted from our subtle hints) to be robust)
  const collectClues = () => {
    const clues = [];

    // Look for our clue elements
    const clueElements = document.querySelectorAll('[style*="rgba(210, 255, 0, 0.15)"]');
    clueElements.forEach(el => {
      const text = el.textContent.trim();
      if (text && /^[A-Z0-9]+$/.test(text)) {
        clues.push(text);
      }
    });

    // Sort by position to get consistent order (top-left to bottom-right)
    clues.sort((a, b) => {
      const elA = document.querySelector(`[style*="rgba(210, 255, 0, 0.15)"]:contains("${a}")`);
      const elB = document.querySelector(`[style*="rgba(210, 255, 0, 0.15)"]:contains("${b}")`);
      if (!elA || !elB) return 0;

      const rectA = elA.getBoundingClientRect();
      const rectB = elB.getBoundingClientRect();

      // Sort by Y first, then X
      if (Math.abs(rectA.top - rectB.top) > 5) {
        return rectA.top - rectB.top;
      }
      return rectA.left - rectB.left;
    });

    return clues.join('');
  };

  // Check if password is correct
  const checkPassword = () => {
    const expected = "AI42"; // Based on clues: A (projects), I (about), 42 (contact)
    if (password.toUpperCase() === expected) {
      setIsUnlocked(true);
      setMessage('Access granted! Welcome to the vault.');
      return true;
    } else {
      setMessage('Invalid password. Try again.');
      return false;
    }
  };

  // Handle key presses for showing/hiding the vault
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl+Shift+V to toggle vault visibility
      if (e.ctrlKey && e.shiftKey && !e.altKey && !e.metaKey && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        setIsVisible(!isVisible);
        if (isVisible) {
          setPassword('');
          setIsUnlocked(false);
          setMessage('');
        }
      }

      // ESC to close
      if (e.key === 'Escape' && isVisible) {
        setIsVisible(false);
        setPassword('');
        setIsUnlocked(false);
        setMessage('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVisible]);

  // Create a tiny hidden icon in the corner (optional visual trigger)
  useEffect(() => {
    // Create tiny icon
    const icon = document.createElement('div');
    icon.innerHTML = '🔒';
    icon.style.position = 'fixed';
    icon.style.bottom = '20px';
    icon.style.right = '20px';
    icon.style.width = '20px';
    icon.style.height = '20px';
    icon.style.fontSize = '0.8rem';
    icon.style.color = 'rgba(210, 255, 0, 0.3)';
    icon.style.cursor = 'pointer';
    icon.style.zIndex = '1000';
    icon.style.borderRadius = '50%';
    icon.style.background = 'rgba(26, 26, 24, 0.5)';
    icon.style.display = 'flex';
    icon.style.alignItems = 'center';
    icon.style.justifyContent = 'center';
    icon.style.transition = 'all 0.3s ease';

    const handleIconClick = () => {
      setIsVisible(true);
      setPassword('');
      setIsUnlocked(false);
      setMessage('');
    };

    const handleIconMouseOver = () => {
      icon.style.transform = 'scale(1.2)';
      icon.style.color = '#d2ff00';
      icon.style.background = 'rgba(26, 26, 24, 0.7)';
    };

    const handleIconMouseOut = () => {
      icon.style.transform = 'scale(1)';
      icon.style.color = 'rgba(210, 255, 0, 0.3)';
      icon.style.background = 'rgba(26, 26, 24, 0.5)';
    };

    icon.addEventListener('click', handleIconClick);
    icon.addEventListener('mouseenter', handleIconMouseOver);
    icon.addEventListener('mouseleave', handleIconMouseOut);

    document.body.appendChild(icon);

    return () => {
      icon.removeEventListener('click', handleIconClick);
      icon.removeEventListener('mouseenter', handleIconMouseOver);
      icon.removeEventListener('mouseleave', handleIconMouseOut);
      document.body.removeChild(icon);
    };
  }, []);

  return (
    <div
      style={{
        position: isVisible ? 'fixed' : 'hidden',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        background: isVisible ? 'rgba(0, 0, 0, 0.8)' : 'transparent',
        backdropFilter: isVisible ? 'blur(4px)' : 'none',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: isVisible ? '1001' : '-1',
        opacity: isVisible ? '1' : '0',
        pointerEvents: isVisible ? 'all' : 'none',
        transition: 'opacity 0.3s ease, visibility 0.3s ease',
      }}
    >
      <div style={{
        background: 'rgba(26, 26, 24, 0.9)',
        border: '1px solid rgba(210, 255, 0, 0.3)',
        borderRadius: '12px',
        padding: '2rem',
        width: '90%',
        maxWidth: '400px',
        color: '#e8e4df',
        fontFamily: "'Space Grotesk', monospace",
        textAlign: 'center',
        position: 'relative',
      }}>
        {!isUnlocked ? (
          <>
            <h2 style={{ color: '#d2ff00', marginBottom: '1.5rem' }}>🔒 VAULT LOCKED</h2>
            <p style={{ marginBottom: '1.5rem', lineHeight: 1.5 }}>
              Collect clues from across the site to unlock the secret vault.
              Look for subtle markers in different sections.
            </p>
            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="password-input" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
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
                  background: 'rgba(26, 26, 24, 0.5)',
                  border: '1px solid rgba(210, 255, 0, 0.2)',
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
              onClick={checkPassword}
              style={{
                width: '100%',
                padding: '0.75rem',
                background: '#d2ff00',
                color: '#1a1a18',
                border: 'none',
                borderRadius: '6px',
                fontFamily: "'Outfit', sans-serif",
                fontWeight: '800',
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#b2cc00'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#d2ff00'}
            >
              UNLOCK VAULT
            </button>
            {message && (
              <p style={{ marginTop: '1rem', color: message.includes('granted') ? '#00ff00' : '#ff6b6b', fontStyle: 'italic' }}>
                {message}
              </p>
            )}
          </>
        ) : (
          <>
            <h2 style={{ color: '#00ff00', marginBottom: '1.5rem' }}>🔓 VAULT UNLOCKED</h2>
            <p style={{ marginBottom: '1.5rem', lineHeight: 1.5 }}>
              Congratulations! You've discovered the hidden treasure trove.
            </p>
            <div style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              <h3 style={{ color: '#d2ff00', marginBottom: '1rem' }}>🎁 Access Granted:</h3>
              <ul style={{ textAlign: 'left', maxWidth: '300px', margin: '0 auto' }}>
                <li>✨✨ Early access to upcoming features</li>
                <li>🗝️ Complete developer notes and roadmap</li>
                <li>🐳 Secret API endpoints and documentation</li>
                <li>📊 Private analytics and insights dashboard</li>
                <li>💎 Exclusive beta tester opportunities</li>
              </ul>
            </div>
            <button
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
                border: '1px solid rgba(210, 255, 0, 0.3)',
                borderRadius: '6px',
                fontFamily: "'Outfit', sans-serif",
                fontWeight: '800',
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(210, 255, 0, 0.3)';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(210, 255, 0, 0.2)';
                e.currentTarget.style.color = '#d2ff00';
              }}
            >
              CLOSE VAULT
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default PasswordVault;