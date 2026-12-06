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
    title: 'MSRUAS Tech Hackathon 2025',
    venue: 'M.S. Ramaiah University of Applied Sciences',
    date: 'NOVEMBER 2025',
    team: 'Team "ideaX"',
    project: 'College event management system with real-time notifications and scheduling',
    stack: 'HTML + CSS + JavaScript + React + Firebase + SMS API',
  },
];

const Hackathons = () => {
  return (
    <section id="hackathons" className="section section--olive">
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
            <div className="section-kicker">04 — HACKATHONS &amp; EVENTS</div>
            <h2 className="section-title">
              HACKATHONS &amp; <span className="section-title-accent">EVENTS</span>
            </h2>
          </div>
        </motion.div>

        <div className="hackathons-list">
          {hackathons.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="hackathon-item"
            >
              <div className="hackathon-meta">
                {h.date} — {h.venue}
              </div>
              <h3 className="hackathon-title">{h.title}</h3>
              <p className="hackathon-detail">
                <strong>{h.project}</strong> — {h.stack}
              </p>
              <div className="hackathon-team">SQUAD: {h.team}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hackathons;
