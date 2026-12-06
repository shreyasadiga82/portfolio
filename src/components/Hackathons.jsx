import React from 'react';
import { motion } from 'framer-motion';
import { HACKATHONS } from '../data/hackathons';
import { filterPublished } from '../utils/visibility';

const Hackathons = () => {
  const visibleHackathons = filterPublished(HACKATHONS);
  if (visibleHackathons.length === 0) return null;

  return (
    <section
      id="hackathons"
      className="section section--olive"
      style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4.5rem)' }}
    >
      <div className="bg-topo-dark" aria-hidden="true" />

      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.5 }}
          className="section-header"
          style={{ marginBottom: 'clamp(1.5rem, 3vw, 2.25rem)' }}
        >
          <div>
            <div className="section-kicker">04 — TIMELINE</div>
            <h2
              className="section-title"
              style={{ fontSize: 'clamp(1.65rem, 3.6vw, 2.6rem)' }}
            >
              HACKATHONS &amp; <span className="section-title-accent">EVENTS</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Selected sprints and team builds — primary focus remains shipping real-world projects.
          </p>
        </motion.div>

        <div className="hackathons-timeline">
          {visibleHackathons.map((h, i) => {
            const metaLine = [h.date, h.venue].filter(Boolean).join(' — ');
            return (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.2) }}
                className="hackathon-timeline-item"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                  {metaLine && <div className="hackathon-meta">{metaLine}</div>}
                  {import.meta.env.DEV && h.draft && (
                    <span className="draft-badge" style={{ marginBottom: '0.4rem' }}>
                      DRAFT
                    </span>
                  )}
                </div>
                <h3
                  className="hackathon-title"
                  style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)' }}
                >
                  {h.title}
                </h3>
                {(h.project || h.stack) && (
                  <p className="hackathon-detail">
                    {h.project && <strong>{h.project}</strong>}
                    {h.project && h.stack && ' — '}
                    {h.stack}
                  </p>
                )}
                {h.team && <div className="hackathon-team">TEAM: {h.team}</div>}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hackathons;
