import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/skills';

const Skills = () => {
  return (
    <section id="skills" className="section section--dark">
      <div className="bg-topo-dark" aria-hidden="true" />

      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <div>
            <div className="section-kicker">02 — SKILLS &amp; TECHNOLOGIES</div>
            <h2 className="section-title">
              TECH <span className="section-title-accent">STACK</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Core tools and technologies backed by shipped builds and coursework.
          </p>
        </motion.div>

        <div className="skills-groups">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="skill-group-card"
            >
              <h3 className="skill-group-title">{group.category}</h3>
              <p className="skill-group-desc">{group.description}</p>
              <div className="skill-chip-list">
                {group.items.map((item) => (
                  <div key={item.name} className="skill-chip">
                    <div className="skill-chip-name">{item.name}</div>
                    {item.projects?.length > 0 && (
                      <div className="skill-chip-projects">
                        Used in: {item.projects.join(' · ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
