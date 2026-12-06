import React from 'react';
import { motion } from 'framer-motion';

const hackathons = [
 
  {
    title: "Vishwakarma '26",
    venue: 'Cambridge Institute of Technology',
    date: 'APRIL 2026',
    team: 'Team "The Hack Stackers"',
    project: 'ResQTron — AI Emergency Response System',
    stack: 'Python + AI/ML + Real-Time Telemetry',
  },
  {
    title: "MSRUAS Tech Hackathon 2025",
    venue: 'M.S. Ramaiah University of Applied Sciences',
    date: 'November 2025',
    team: 'Team "ideaX"',
     project: 'A college event management system with real-time notifications and scheduling.',
    stack: 'html + css + javascript + react + firebase + sms api',
  },
];

const Hackathons = () => {
  return (
    <section
      id="hackathons"
      style={{
        background: '#2a2a1e',
        padding: 'clamp(4rem, 8vw, 8rem) clamp(2rem, 5vw, 4rem)',
        position: 'relative',
        overflowX: 'clip',
      }}
    >
      {/* Topo bg */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='800' height='800' viewBox='0 0 800 800' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23444430' stroke-width='1' opacity='0.3'%3E%3Cpath d='M400 100 Q500 150 450 250 Q400 350 300 300 Q200 250 250 150 Q300 50 400 100Z'/%3E%3Cpath d='M400 0 Q600 90 510 310 Q420 530 220 440 Q20 350 110 130 Q200 -90 400 0Z'/%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: '800px 800px',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          <div style={{ fontFamily: "'Space Grotesk', monospace", fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#8a8a7a', marginBottom: '0.5rem' }}>
            RACE RESULTS
          </div>
          <h2 style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 900,
            fontSize: 'clamp(2rem, 5vw, 4rem)', textTransform: 'uppercase',
            color: '#e8e4df', letterSpacing: '-0.02em', lineHeight: 1.1,
          }}>
            HACKATHON <span style={{ color: '#d2ff00', fontStyle: 'italic' }}>PODIUMS</span>
          </h2>
        </motion.div>

        {/* Hackathon cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {hackathons.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                border: '1px solid rgba(232,228,223,0.1)',
                padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                transition: 'border-color 0.4s ease',
                cursor: 'default',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#d2ff00'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(232,228,223,0.1)'}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <div style={{
                    fontFamily: "'Space Grotesk', monospace", fontSize: '0.65rem',
                    textTransform: 'uppercase', letterSpacing: '0.12em',
                    color: '#d2ff00', marginBottom: '0.5rem',
                  }}>
                    {h.date} — {h.venue}
                  </div>
                  <h3 style={{
                    fontFamily: "'Outfit', sans-serif", fontWeight: 900,
                    fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', textTransform: 'uppercase',
                    color: '#e8e4df', letterSpacing: '-0.02em', lineHeight: 1.15,
                    marginBottom: '0.75rem',
                  }}>
                    {h.title}
                  </h3>
                  <p style={{
                    fontFamily: "'Inter', sans-serif", fontSize: '0.9rem',
                    lineHeight: 1.7, color: '#8a8a7a', maxWidth: '500px', marginBottom: '0.75rem',
                  }}>
                    <strong style={{ color: '#e8e4df' }}>{h.project}</strong> — {h.stack}
                  </p>
                  <div style={{
                    fontFamily: "'Space Grotesk', monospace", fontSize: '0.65rem',
                    textTransform: 'uppercase', letterSpacing: '0.1em', color: '#8a8a7a',
                  }}>
                    SQUAD: {h.team}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hackathons;