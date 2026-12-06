import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section
      id="about"
      className="bg-topo full-svh"
      style={{
        position: 'relative',
        padding: 'clamp(4rem, 8vw, 8rem) clamp(2rem, 5vw, 4rem)',
        overflowX: 'clip',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative' }}>
        {/* Clue for password vault */}
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          fontFamily: "'Space Grotesk', monospace",
          fontSize: '0.7rem',
          color: 'rgba(210, 255, 0, 0.15)',
          pointerEvents: 'none',
        }}>
          I
        </div>
        {/* Asymmetric photo + quote layout like Lando's gallery */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: 'clamp(1rem, 2vw, 2rem)',
          alignItems: 'start',
        }}>

          {/* Quote — top right area */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8 }}
            style={{
              gridColumn: '7 / 13',
              gridRow: '1',
              paddingTop: 'clamp(2rem, 6vw, 6rem)',
            }}
          >
            <p style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(1.3rem, 2.5vw, 2rem)',
              lineHeight: 1.5,
              color: '#1a1a18',
              maxWidth: '500px',
            }}>
              It doesn't matter <strong style={{ fontWeight: 700 }}>where</strong> you start,
              it's <strong style={{ fontWeight: 700 }}>how</strong> you progress from there.
            </p>
            {/* Signature line */}
            <div style={{
              marginTop: '1.5rem',
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontSize: '1.8rem',
              color: '#d2ff00',
              WebkitTextStroke: '0.5px #1a1a18',
            }}>
              — SA
            </div>
          </motion.div>

          {/* Photo 1 — top left, portrait */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{ gridColumn: '2 / 6', gridRow: '1' }}
          >
            <div style={{
              fontFamily: "'Space Grotesk', monospace",
              fontSize: '0.65rem',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: '#8a8a7a',
              marginBottom: '0.5rem',
            }}>
              BANGALORE, 2026
            </div>
            <div style={{
              width: '100%',
              aspectRatio: '3/4',
              background: '#d5d0c8',
              overflow: 'hidden',
            }}>
              <img
                src="/download.png?v=2"
                alt="Shreyas at work"
                style={{
                  width: '100%',
                  height: '100%',
                  objectPosition: 'center top',
                  objectFit: 'cover',
                  mixBlendMode: 'multiply',
                  filter: 'contrast(1.05)',
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
            </div>
          </motion.div>

          {/* About text — middle-bottom */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              flex: '1 1 400px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gridColumn: '1 / 7',
              gridRow: '2',
              paddingTop: '2rem',
            }}
          >
            <div style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
              textTransform: 'uppercase',
              color: '#1a1a18',
              letterSpacing: '-0.02em',
              lineHeight: 1.15,
              marginBottom: '1.5rem',
            }}>
              ABOUT <span style={{ color: '#d2ff00', WebkitTextStroke: '1px #1a1a18' }}>SHREYAS</span>
            </div>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(0.9rem, 1.2vw, 1.1rem)',
              lineHeight: 1.8,
              color: '#4a4a40',
              maxWidth: '550px',
            }}>
              I am a student at M.S. Ramaiah University of Applied Sciences, Bangalore,
              pursuing a B.Tech in AI/ML (2025–2029). Passionate about hackathons, building
              intelligent autonomous systems, and turning ideas into working prototypes.
              Currently building Agent-OS — an autonomous multi-agent operating system.
            </p>

            {/* Stats row */}
            <div style={{
              marginTop: '2rem',
              display: 'flex',
              gap: 'clamp(1.5rem, 3vw, 3rem)',
              borderTop: '1px solid rgba(26,26,24,0.15)',
              paddingTop: '1.5rem',
            }}>
              {[
                { num: '03', label: 'PROJECTS' },
                { num: '02', label: 'HACKATHONS' },
                { num: '07+', label: 'TECHNOLOGIES' },
              ].map(stat => (
                <div key={stat.label}>
                  <div style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 900,
                    fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                    color: '#1a1a18',
                    lineHeight: 1,
                  }}>{stat.num}</div>
                  <div style={{
                    fontFamily: "'Space Grotesk', monospace",
                    fontSize: '0.65rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: '#8a8a7a',
                    marginTop: '0.35rem',
                  }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Second quote — right side lower */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              gridColumn: '7 / 13',
              gridRow: '2',
              paddingTop: '3rem',
            }}
          >
            <p style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontSize: 'clamp(1.1rem, 2vw, 1.6rem)',
              lineHeight: 1.5,
              color: '#4a4a40',
              maxWidth: '450px',
            }}>
              Since I started coding and had my first experience with AI systems,
              I've worked tirelessly to make that dream of building truly autonomous
              intelligence come true.
            </p>
            <div style={{
              marginTop: '1.5rem',
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontSize: '1.5rem',
              color: '#1a1a18',
              opacity: 0.4,
            }}>
              — SA
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;