import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useEasterEgg } from '../context/EasterEggProvider';

const FakeBug = () => {
  const { idleTime } = useEasterEgg();
  const [phase, setPhase] = useState('idle'); // idle | error | repairing | bonus
  const [choiceMade, setChoiceMade] = useState(false);
  const idleTimeRef = useRef(idleTime);
  idleTimeRef.current = idleTime;

  const dismiss = useCallback(() => {
    setPhase('idle');
  }, []);

  const repair = useCallback(() => {
    setPhase('repairing');
  }, []);

  useEffect(() => {
    if (choiceMade) return undefined;

    const interval = setInterval(() => {
      if (!document.hidden && idleTimeRef.current < 60 && Math.random() < 0.1) {
        setChoiceMade(true);
        setPhase('error');
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [choiceMade]);

  useEffect(() => {
    if (phase !== 'error') return undefined;

    const handleKeyPress = (e) => {
      const k = e.key.toLowerCase();
      if (k === 'y') repair();
      else if (k === 'n' || k === 'escape') dismiss();
    };

    window.addEventListener('keydown', handleKeyPress);
    const autoDismiss = setTimeout(dismiss, 10000);

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
      clearTimeout(autoDismiss);
    };
  }, [phase, repair, dismiss]);

  useEffect(() => {
    if (phase !== 'repairing') return undefined;
    const timer = setTimeout(() => setPhase('bonus'), 3000);
    return () => clearTimeout(timer);
  }, [phase]);

  if (phase === 'idle') return null;

  if (phase === 'error') {
    return (
      <div
        role="alertdialog"
        aria-modal="true"
        aria-label="Simulated system glitch"
        style={{
          position: 'fixed',
          inset: 0,
          background: '#000',
          color: '#ff3333',
          fontFamily: "'Space Grotesk', monospace",
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10000,
          textAlign: 'center',
          padding: '2rem',
          lineHeight: 1.6,
        }}
      >
        <h1
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            marginBottom: '1rem',
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 900,
            textTransform: 'uppercase',
          }}
        >
          ERROR 503
        </h1>
        <p style={{ fontSize: 'clamp(1.25rem, 3vw, 2rem)', marginBottom: '2rem' }}>
          Portfolio Corrupted
        </p>
        <p style={{ fontSize: '1.25rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          Repair?
          <button
            type="button"
            onClick={repair}
            style={{
              background: 'transparent',
              border: '1px solid #ff3333',
              color: '#ff3333',
              padding: '0.35rem 0.75rem',
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: 'inherit',
            }}
          >
            [Y]
          </button>
          /
          <button
            type="button"
            onClick={dismiss}
            style={{
              background: 'transparent',
              border: '1px solid #ff3333',
              color: '#ff3333',
              padding: '0.35rem 0.75rem',
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: 'inherit',
            }}
          >
            [N]
          </button>
        </p>
      </div>
    );
  }

  if (phase === 'repairing') {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: '#000',
          color: '#00ff00',
          fontFamily: "'Space Grotesk', monospace",
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10000,
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', marginBottom: '2rem' }}>
          REPAIR IN PROGRESS
        </h1>
        <div
          style={{
            width: '80%',
            maxWidth: '400px',
            height: '20px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '10px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              background: '#00ff00',
              animation: 'fakeBugRepair 2.8s ease forwards',
            }}
          />
        </div>
        <style>{`@keyframes fakeBugRepair { from { width: 0%; } to { width: 100%; } }`}</style>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Secret bonus content"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10001,
        padding: '1rem',
      }}
    >
      <div
        style={{
          background: '#0a0a09',
          border: '2px solid #00ff00',
          borderRadius: '16px',
          padding: '2rem',
          width: '100%',
          maxWidth: '500px',
          maxHeight: '80vh',
          overflowY: 'auto',
          color: '#00ff00',
          fontFamily: "'Space Grotesk', monospace",
          lineHeight: 1.6,
          position: 'relative',
          textAlign: 'center',
        }}
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close secret stash"
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            background: 'transparent',
            border: 'none',
            color: '#00ff00',
            fontSize: '1.75rem',
            cursor: 'pointer',
          }}
        >
          ×
        </button>
        <h2
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 900,
            marginBottom: '1rem',
            fontSize: '1.5rem',
          }}
        >
          ACCESS GRANTED: SECRET BONUS CONTENT
        </h2>
        <p style={{ marginBottom: '1rem' }}>
          You repaired the simulated glitch! Curiosity rewarded:
        </p>
        <ul style={{ textAlign: 'left', maxWidth: '380px', margin: '0 auto 1.25rem', paddingLeft: '1.25rem' }}>
          <li>✨ Hint: Look in section corners for the Vault code</li>
          <li>🕳️ Hint: Check the right edge of the footer</li>
          <li>⌨️ Hint: Try Ctrl+Shift+G, Ctrl+Shift+P, Ctrl+Shift+V</li>
        </ul>
        <button
          type="button"
          onClick={dismiss}
          style={{
            background: '#00ff00',
            color: '#000',
            border: 'none',
            padding: '0.75rem 1.5rem',
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 800,
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          CLOSE CONSOLE
        </button>
      </div>
    </div>
  );
};

export default FakeBug;
