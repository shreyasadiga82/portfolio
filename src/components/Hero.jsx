import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useSmoothScroll } from '../context/SmoothScrollProvider';

const Hero = () => {
  const [time, setTime] = useState('');
  const [introDone, setIntroDone] = useState(false);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
      setTime(now.toLocaleTimeString('en-US', options));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 1000], [0, 200]);

  return (
    <section
      id="hero"
      className="bg-topo full-svh"
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        overflowX: 'clip',
        paddingTop: '6rem',
      }}
    >
      {/* Next Race / Info card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '2.5rem',
          zIndex: 10,
          border: '1px solid rgba(26,26,24,0.2)',
          borderRadius: '8px',
          padding: '1.25rem 1.5rem',
          fontFamily: "'Space Grotesk', monospace",
          fontSize: '0.7rem',
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
          color: '#1a1a18',
          background: 'rgba(232, 228, 223, 0.92)',
          lineHeight: 1.6,
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: '0.5rem', fontSize: '0.65rem', color: '#8a8a7a' }}>CURRENT STATUS</div>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#1a1a18' }}>🎓 B.TECH AI/ML</div>
        <div style={{ borderTop: '1px solid rgba(26,26,24,0.15)', margin: '0.5rem 0', width: '60px' }} />
        <div style={{ fontWeight: 700, fontSize: '0.75rem' }}>MSRUAS BANGALORE</div>
        <div style={{ marginTop: '0.75rem', fontSize: '0.65rem', color: '#8a8a7a', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#d2ff00', display: 'inline-block' }} />
          SINCE 2025
        </div>
      </motion.div>

      {/* Large Hero Portrait with Hover Swap and Parallax */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        onAnimationComplete={() => setIntroDone(true)}
        style={{
          position: 'relative',
          zIndex: 5,
          width: 'clamp(280px, 40vw, 550px)',
          marginTop: 'auto',
          cursor: 'pointer',
          y: reducedMotion ? 0 : parallaxY,
          willChange: introDone ? 'auto' : 'transform',
        }}
      >
        <div style={{ position: 'relative', width: '100%', height: 'auto', overflow: 'hidden' }} className="hero-image-container">
          {/* Base Image */}
          <img
            src="/shreyas_portrait.png?v=2"
            alt="Shreyas Adiga"
            className="hero-base-image"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              objectFit: 'cover',
              objectPosition: 'center top',
              filter: 'contrast(1.05)',
              mixBlendMode: 'multiply',
              transition: 'opacity 0.4s ease',
            }}
          />
          {/* Hover Image (Helmet/Lifestyle swap) */}
          <img
            src="/shreyas_portrait.png?v=2"
            alt="Shreyas Adiga Alternate"
            className="hero-hover-image"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
              opacity: 0,
              filter: 'contrast(1.05)',
              mixBlendMode: 'multiply',
              transition: 'opacity 0.4s ease, transform 0.4s ease',
              transform: 'scale(1.05)',
            }}
          />
        </div>
      </motion.div>

      {/* Clock — bottom right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          right: '2.5rem',
          zIndex: 10,
          fontFamily: "'Space Grotesk', monospace",
          fontSize: '0.7rem',
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
          color: '#8a8a7a',
          textAlign: 'right',
        }}
      >
        <div>BANGALORE, INDIA</div>
        <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1a1a18', marginTop: '0.25rem' }}>{time || '12:00:00'} IST</div>
      </motion.div>
    </section>
  );
};

export default Hero;