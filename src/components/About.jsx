import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { useRepos } from '../hooks/useRepos';

const About = () => {
  const { repos } = useRepos({ liveRefresh: false });
  const projectCount = String(repos.length).padStart(2, '0');

  return (
    <section id="about" className="bg-topo section">
      <div className="section-inner section-inner--wide">
        {/* Clue for password vault */}
        <div className="vault-clue" style={{ top: '12px', left: '12px' }}>
          I
        </div>

        <div className="about-grid">
          {/* About text — left column on desktop */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="about-bio-col"
          >
            <div className="section-kicker">01 — ABOUT</div>
            <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>
              ABOUT <span className="section-title-stroke">SHREYAS</span>
            </h2>
            <p className="about-bio">
              I am a 2nd-year student at {PROFILE.university}, Bangalore,
              pursuing a {PROFILE.degree} ({PROFILE.batch}). I focus on shipping
              practical AI/ML systems, full-stack web apps, and hardware-software prototypes—currently
              building an agentic AI project with local LLMs.
            </p>

            <div className="about-stats">
              {[
                { num: projectCount, label: 'PROJECTS' },
                { num: '2029', label: 'GRADUATING' },
                { num: 'AI/ML', label: 'FOCUS TRACK' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="about-stat-num">{stat.num}</div>
                  <div className="about-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Personal note — right column on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="about-secondary-col"
          >
            <p className="about-quote-secondary">
              Since I started coding and had my first experience with AI systems,
              I&apos;ve worked continuously to turn ideas into dependable, real-world software.
            </p>
            <div
              style={{
                marginTop: '1.25rem',
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '1.4rem',
                color: 'var(--text-muted)',
              }}
            >
              — {PROFILE.shortMark}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
