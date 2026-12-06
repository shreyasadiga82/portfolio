import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa';
import { HACKATHONS } from '../data/hackathons';
import { filterPublished } from '../utils/visibility';
import { useRepos } from '../hooks/useRepos';

const Hackathons = () => {
  const { repos } = useRepos({ liveRefresh: false });
  const visibleHackathons = filterPublished(HACKATHONS);
  if (visibleHackathons.length === 0) return null;

  const findMatchingRepo = (h) => {
    if (h.projectSlug) {
      const bySlug = repos.find((r) => r.slug.toLowerCase() === h.projectSlug.toLowerCase());
      if (bySlug) return bySlug;
    }
    const text = (h.project || '').toLowerCase();
    return repos.find((r) => text.includes(r.name.toLowerCase()) || text.includes(r.title.toLowerCase())) || null;
  };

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
            const matchedRepo = findMatchingRepo(h);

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
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                  }}
                >
                  {h.team && <div className="hackathon-team">TEAM: {h.team}</div>}
                  {matchedRepo && (
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <Link
                        to={`/projects/${matchedRepo.slug}`}
                        className="project-link"
                        style={{ color: 'var(--lime)', minHeight: '36px' }}
                      >
                        VIEW CASE STUDY →
                      </Link>
                      {matchedRepo.url && (
                        <a
                          href={matchedRepo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                          style={{ color: 'var(--text-on-dark)', minHeight: '36px' }}
                        >
                          <FaGithub aria-hidden="true" /> REPO
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hackathons;
