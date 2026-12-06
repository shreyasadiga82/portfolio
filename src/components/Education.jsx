import React from 'react';
import { motion } from 'framer-motion';
import { EDUCATION_LIST } from '../data/education';

const Education = () => {
  return (
    <section id="education" className="bg-topo section">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <div>
            <div className="section-kicker">05 — EDUCATION</div>
            <h2 className="section-title">
              EDUCATION <span className="section-title-stroke">&amp; TRACK</span>
            </h2>
          </div>
        </motion.div>

        <div className="edu-list">
          {EDUCATION_LIST.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="edu-row"
            >
              <div className="edu-main">
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-institution">
                  {edu.institution}
                  {edu.location ? ` · ${edu.location}` : ''}
                </p>
                {edu.grade && (
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      color: 'var(--dark)',
                      marginTop: '0.3rem',
                    }}
                  >
                    {edu.grade}
                  </p>
                )}
              </div>

              <div className="edu-meta">
                <span className={`edu-status${i === 0 ? ' edu-status--active' : ''}`}>
                  {edu.status}
                </span>
                <span className="edu-year">{edu.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
