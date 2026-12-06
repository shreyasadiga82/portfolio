import React, { useEffect, useState } from 'react';
import { useEasterEgg } from '../context/EasterEggProvider';
import { PROFILE } from '../data/profile';

const HiddenBoss = () => {
  const { avatarClickCount } = useEasterEgg();
  const [timer, setTimer] = useState(10);
  const [victoryDismissed, setVictoryDismissed] = useState(false);

  // Timer for boss's attack (counts down from 10 to 0 then resets)
  useEffect(() => {
    if (avatarClickCount >= 10 && avatarClickCount < 20) {
      const interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            return 10; // Reset to 10 when reaches 0
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [avatarClickCount]);

  // If avatar count is less than 10, no boss
  if (avatarClickCount < 10) {
    return null;
  }

  // Victory state: 20 or more avatar clicks
  if (avatarClickCount >= 20) {
    if (victoryDismissed) return null;
    return (
      <div
        onClick={() => setVictoryDismissed(true)}
        style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0, 0, 0, 0.85)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        color: '#00ff00',
        fontFamily: "'Space Grotesk', monospace",
        textAlign: 'center',
        padding: '2rem'
      }}>
        <div style={{
          background: 'rgba(0, 0, 0, 0.7)',
          border: '2px solid #00ff00',
          borderRadius: '16px',
          padding: '2.5rem',
          maxWidth: '500px',
          width: '90%',
          animation: 'pulse 2s infinite'
        }}>
          <h1 style={{ marginBottom: '1.5rem', fontSize: '2.5rem', textShadow: '0 0 10px #00ff00' }}>
            VICTORY!
          </h1>
          <p style={{ marginBottom: '2rem', fontSize: '1.2rem', lineHeight: 1.6 }}>
            You've defeated the Guardian of the Portfolio!<br/>
            As a reward, access your resume download below.
          </p>
          {PROFILE.hasResume ? (
            <a
              href={PROFILE.resumeUrl}
              download
              onClick={(e) => e.stopPropagation()}
              style={{
                display: 'inline-block',
                background: '#00ff00',
                color: '#000',
                padding: '0.75rem 2rem',
                borderRadius: '4px',
                fontWeight: '800',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                boxShadow: '0 0 15px rgba(0, 255, 0, 0.5)',
              }}
            >
              DOWNLOAD RESUME
            </a>
          ) : (
            <span
              style={{
                display: 'inline-block',
                border: '1px solid #00ff00',
                color: '#00ff00',
                padding: '0.75rem 1.5rem',
                borderRadius: '4px',
                fontWeight: '700',
                textTransform: 'uppercase',
              }}
            >
              RESUME COMING SOON
            </span>
          )}
          <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', opacity: 0.8 }}>
            (Click anywhere to close)
          </p>
        </div>
      </div>
    );
  }

  // Boss battle state: 10-19 avatar clicks
  const bossHp = 20 - avatarClickCount; // Will be between 1 and 10
  const hpPercentage = (bossHp / 10) * 100;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none', // Let clicks pass through to the avatar
      zIndex: 900
    }}>
      {/* Boss Visual */}
      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '120px',
        height: '120px',
        background: 'linear-gradient(135px, #8b0000, #ff0000)',
        borderRadius: '50%',
        border: '3px solid #ff0000',
        boxShadow: '0 0 30px rgba(255, 0, 0, 0.6)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ff0000',
        fontFamily: "'Courier New', monospace",
        fontSize: '1.4rem',
        fontWeight: 'bold',
        textShadow: '0 0 10px rgba(255, 0, 0, 0.5)',
        pointerEvents: 'all', // Enable pointer events for this element
        zIndex: 901
      }}>
        <div>👹</div>
        <div style={{ marginTop: '8px', fontSize: '0.9rem' }}>GUARDIAN</div>
      </div>

      {/* HP Bar */}
      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, 50px)',
        width: '200px',
        height: '20px',
        background: 'rgba(0, 0, 0, 0.6)',
        borderRadius: '10px',
        overflow: 'hidden',
        border: '2px solid #ff0000',
        zIndex: 901
      }}>
        <div style={{
          width: `${hpPercentage}%`,
          height: '100%',
          background: 'linear-gradient(to right, #ff0000, #ff6b6b)',
          transition: 'width 0.3s ease'
        }}></div>
      </div>

      {/* HP Text */}
      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, 80px)',
        fontFamily: "'Space Grotesk', monospace",
        fontSize: '1rem',
        color: '#ff0000',
        textShadow: '0 0 5px rgba(0,0,0,0.5)',
        zIndex: 901
      }}>
        HP: {bossHp}/10
      </div>

      {/* Attack Timer */}
      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -80px)',
        fontFamily: "'Space Grotesk', monospace",
        fontSize: '0.9rem',
        color: '#ffaa00',
        textShadow: '0 0 5px rgba(0,0,0,0.5)',
        zIndex: 901
      }}>
        Next Attack: {timer}s
      </div>

      {/* Instructions */}
      <div style={{
        position: 'fixed',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(0, 0, 0, 0.6)',
        border: '1px solid #ff0000',
        borderRadius: '20px',
        padding: '8px 16px',
        fontFamily: "'Space Grotesk', monospace",
        fontSize: '0.85rem',
        color: '#ff0000',
        zIndex: 901
      }}>
        Click the Avatar to Attack!
      </div>
    </div>
  );
};

export default HiddenBoss;