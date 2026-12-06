import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: 'Python', level: 95 },
  { name: 'C / C++', level: 85 },
  { name: 'JavaScript', level: 90 },
  { name: 'HTML / CSS', level: 92 },
  { name: 'FastAPI', level: 88 },
  { name: 'Ollama & LLMs', level: 85 },
  { name: 'ChromaDB', level: 82 },
  { name: 'Git', level: 90 },
];

const Skills = () => {
  return (
    <section
      id="skills"
      style={{
        background: '#1a1a18',
        padding: 'clamp(4rem, 8vw, 8rem) clamp(2rem, 5vw, 4rem)',
        position: 'relative',
        overflowX: 'clip',
      }}
    >
      {/* Topo lines on dark */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='800' height='800' viewBox='0 0 800 800' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23333320' stroke-width='1' opacity='0.35'%3E%3Cpath d='M400 100 Q500 150 450 250 Q400 350 300 300 Q200 250 250 150 Q300 50 400 100Z'/%3E%3Cpath d='M400 0 Q600 90 510 310 Q420 530 220 440 Q20 350 110 130 Q200 -90 400 0Z'/%3E%3Cpath d='M600 400 Q650 500 600 600 Q550 700 450 650 Q350 600 400 500 Q450 400 600 400Z'/%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: '800px 800px',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 'clamp(2rem, 4vw, 4rem)', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}
        >
          <div>
            <div style={{ fontFamily: "'Space Grotesk', monospace", fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#8a8a7a', marginBottom: '0.5rem' }}>
              SKILLS & TECHNOLOGIES
            </div>
            <h2 style={{
              fontFamily: "'Outfit', sans-serif", fontWeight: 900,
              fontSize: 'clamp(2rem, 5vw, 4rem)', textTransform: 'uppercase',
              color: '#e8e4df', letterSpacing: '-0.02em', lineHeight: 1.1,
            }}>
              TECH <span style={{ color: '#d2ff00', fontStyle: 'italic' }}>SPECS</span>
            </h2>
          </div>
          <p style={{
            fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
            fontSize: 'clamp(0.95rem, 1.5vw, 1.2rem)', color: '#8a8a7a',
            maxWidth: '400px',
          }}>
            The tools and technologies powering autonomous systems and intelligent applications.
          </p>
        </motion.div>

        {/* Skills bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '1.5rem',
                borderBottom: '1px solid rgba(232, 228, 223, 0.08)',
                paddingBottom: '1.25rem',
              }}
            >
              <div style={{
                fontFamily: "'Outfit', sans-serif", fontWeight: 800,
                fontSize: 'clamp(0.85rem, 1.2vw, 1rem)', textTransform: 'uppercase',
                color: '#e8e4df', letterSpacing: '0.05em',
                minWidth: 'clamp(100px, 15vw, 180px)',
              }}>
                {skill.name}
              </div>

              {/* Progress bar */}
              <div style={{ flex: 1, height: '4px', background: 'rgba(232,228,223,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true, margin: '-10% 0px' }}
                  transition={{ duration: 1.2, delay: 0.2 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  style={{ height: '100%', background: '#d2ff00', borderRadius: '2px' }}
                />
              </div>

              <div style={{
                fontFamily: "'Space Grotesk', monospace", fontWeight: 700,
                fontSize: '0.85rem', color: '#d2ff00', minWidth: '40px', textAlign: 'right',
              }}>
                {skill.level}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;