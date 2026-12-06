import React, { useEffect, useState, useCallback } from 'react';
import { useSmoothScroll } from '../context/SmoothScrollProvider';

const SecretKeyboardCommands = () => {
  const [modalMode, setModalMode] = useState(null); // null | 'notes' | 'upcoming'
  const { lockScroll, unlockScroll } = useSmoothScroll();

  const closeModal = useCallback(() => setModalMode(null), []);

  useEffect(() => {
    if (modalMode) {
      lockScroll('secret-commands');
    } else {
      unlockScroll('secret-commands');
    }
    return () => unlockScroll('secret-commands');
  }, [modalMode, lockScroll, unlockScroll]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && !e.altKey && !e.metaKey) {
        const key = e.key.toLowerCase();
        if (key === 'g') {
          e.preventDefault();
          setModalMode((prev) => (prev === 'notes' ? null : 'notes'));
        } else if (key === 'p') {
          e.preventDefault();
          setModalMode((prev) => (prev === 'upcoming' ? null : 'upcoming'));
        }
      } else if (e.key === 'Escape' && modalMode) {
        setModalMode(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalMode]);

  if (!modalMode) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={modalMode === 'notes' ? 'Developer Notes' : 'Upcoming Features'}
      onClick={closeModal}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10000,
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
          maxWidth: '500px',
          maxHeight: '80vh',
          overflowY: 'auto',
          color: '#e8e4df',
          fontFamily: "'Space Grotesk', monospace",
          lineHeight: 1.6,
          position: 'relative',
        }}
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'transparent',
            border: 'none',
            color: '#d2ff00',
            fontSize: '1.5rem',
            cursor: 'pointer',
            width: '36px',
            height: '36px',
          }}
        >
          ×
        </button>

        {modalMode === 'notes' ? (
          <>
            <h2
              style={{
                color: '#d2ff00',
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 800,
                textAlign: 'center',
                marginBottom: '1.25rem',
                fontSize: '1.6rem',
              }}
            >
              Developer Notes
            </h2>
            <p style={{ marginBottom: '0.75rem' }}>
              Behind-the-scenes architecture of this portfolio:
            </p>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem' }}>
              <li>React 19 + Vite 8 with code-split interactive modules</li>
              <li>Framer Motion with reduced-motion support</li>
              <li>Lenis smooth scroll synced with anchor routing</li>
              <li>Easter egg context split for zero scroll overhead</li>
            </ul>
            <p style={{ color: '#c0c0b0' }}>
              <em>Tip: Try pressing Ctrl+Shift+P for upcoming ideas!</em>
            </p>
          </>
        ) : (
          <>
            <h2
              style={{
                color: '#d2ff00',
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 800,
                textAlign: 'center',
                marginBottom: '1.25rem',
                fontSize: '1.6rem',
              }}
            >
              Upcoming Features
            </h2>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1.25rem' }}>
              <li>Interactive architecture diagrams for AI/ML builds</li>
              <li>Technical engineering notes & writeups</li>
              <li>Live benchmark comparisons for local LLM inference</li>
            </ul>
            <p style={{ color: '#d2ff00', fontStyle: 'italic', textAlign: 'center' }}>
              💡 Pro tip: Try clicking the logo 5 times for a surprise!
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default SecretKeyboardCommands;
