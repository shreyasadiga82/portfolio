import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

const educationList = [
  {
    degree: PROFILE.degree,
    institution: `${PROFILE.university}, Bangalore`,
    year: PROFILE.batch,
    status: 'CURRENTLY ENROLLED',
  },
  {
    degree: '12th Grade (Pre-University)',
    institution: 'EXCELLENT PU College',
    year: '2023 – 2025',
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
          {educationList.map((edu, i) => (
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
                <p className="edu-institution">{edu.institution}</p>
              </div>

              <div className="edu-meta">
                <span
                  className={`edu-status${i === 0 ? ' edu-status--active' : ''}`}
                >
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
