import React from 'react';
import { motion } from 'framer-motion';

const educationList = [
  {
    degree: 'B.Tech in AI / ML',
    institution: 'M.S. Ramaiah University of Applied Sciences, Bangalore',
    year: '2025 – 2029',
    status: 'CURRENTLY ENROLLED',
  },
  {
    degree: '12th Grade',
    institution: 'EXCELLENT PU College',
    year: '2023 - 2025',
    status: 'QUALIFIED',
  },
  {
    degree: '10th Grade',
    institution: 'Govt High School, Halady',
    year: '2023',
    status: 'QUALIFIED',
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="bg-topo"
      style={{
        padding: 'clamp(4rem, 8vw, 8rem) clamp(2rem, 5vw, 4rem)',
        position: 'relative',
        overflowX: 'clip',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          <div style={{ fontFamily: "'Space Grotesk', monospace", fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#8a8a7a', marginBottom: '0.5rem' }}>
            CAREER PATH
          </div>
          <h2 style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 900,
            fontSize: 'clamp(2rem, 5vw, 4rem)', textTransform: 'uppercase',
            color: '#1a1a18', letterSpacing: '-0.02em', lineHeight: 1.1,
          }}>
            EDUCATION <span style={{ color: '#d2ff00', WebkitTextStroke: '1px #1a1a18', fontStyle: 'italic' }}>&TRACK</span>
          </h2>
        </motion.div>

        {/* Education timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {educationList.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                padding: 'clamp(1.5rem, 2.5vw, 2rem) 0',
                borderBottom: '1px solid rgba(26,26,24,0.12)',
                cursor: 'default',
                transition: 'padding-left 0.4s cubic-bezier(0.16,1,0.3,1)',
              }}
              onMouseEnter={e => e.currentTarget.style.paddingLeft = '1rem'}
              onMouseLeave={e => e.currentTarget.style.paddingLeft = '0'}
            >
              <div style={{ flex: 1, minWidth: '250px' }}>
                <h3 style={{
                  fontFamily: "'Outfit', sans-serif", fontWeight: 800,
                  fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', textTransform: 'uppercase',
                  color: '#1a1a18', letterSpacing: '-0.01em', lineHeight: 1.2,
                  marginBottom: '0.25rem',
                }}>
                  {edu.degree}
                </h3>
                <p style={{
                  fontFamily: "'Inter', sans-serif", fontSize: '0.9rem',
                  color: '#6a6a60', lineHeight: 1.5,
                }}>
                  {edu.institution}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <span style={{
                  fontFamily: "'Space Grotesk', monospace", fontSize: '0.7rem',
                  textTransform: 'uppercase', letterSpacing: '0.1em',
                  color: i === 0 ? '#d2ff00' : '#8a8a7a',
                  background: i === 0 ? '#1a1a18' : 'transparent',
                  padding: i === 0 ? '0.3rem 0.8rem' : '0',
                }}>
                  {edu.status}
                </span>
                <span style={{
                  fontFamily: "'Space Grotesk', monospace", fontSize: '0.75rem',
                  fontWeight: 700, color: '#1a1a18', letterSpacing: '0.05em',
                }}>
                  {edu.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
