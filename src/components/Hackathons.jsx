import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa';
import { HACKATHONS } from '../data/hackathons';
import { filterPublished, shouldShowDrafts } from '../utils/visibility';
import { useRepos } from '../hooks/useRepos';

const Hackathons = () => {
  const { search } = useLocation();
  const showDrafts = shouldShowDrafts(search);
  const { repos } = useRepos({ liveRefresh: false });
  const visibleHackathons = filterPublished(HACKATHONS, showDrafts);
  if (visibleHackathons.length === 0) return null;

  const findMatchingRepo = (h) => {
    if (h.projectSlug) {
      return repos.find((r) => r.slug.toLowerCase() === h.projectSlug.toLowerCase()) || null;
    }
    return null;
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
            const matchedRepo = findMatchingRepo(h);
            const metaLine = [
              h.date,
              h.venue,
              h.organiser ? `Organiser: ${h.organiser}` : '',
              h.track ? `Track: ${h.track}` : '',
            ]
              .filter(Boolean)
              .join(' — ');

            const repoLanguages =
              h.includeRepoLanguages && matchedRepo
                ? Object.keys(matchedRepo.languages || {})
                : [];
            const stackText = Array.from(
              new Set([...(h.stack ? [h.stack] : []), ...repoLanguages])
            ).join(', ');

            const detailsParts = [
              h.team ? `TEAM: ${h.team}` : '',
              h.role ? `ROLE: ${h.role}` : '',
              h.outcome ? `OUTCOME: ${h.outcome}` : '',
            ].filter(Boolean);

            return (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.2) }}
                className="hackathon-timeline-item"
              >
                {(metaLine || (showDrafts && h.draft)) && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    {metaLine && <div className="hackathon-meta">{metaLine}</div>}
                    {showDrafts && h.draft && (
                      <span className="draft-badge" style={{ marginBottom: '0.4rem' }}>
                        DRAFT
                      </span>
                    )}
                  </div>
                )}

                <h3
                  className="hackathon-title"
                  style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)' }}
                >
                  {h.title}
                </h3>

                {(h.project || stackText) && (
                  <p className="hackathon-detail">
                    {h.project && <strong>{h.project}</strong>}
                    {h.project && stackText && ' — '}
                    {stackText}
                  </p>
                )}

                {(detailsParts.length > 0 || matchedRepo) && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                    }}
                  >
                    {detailsParts.length > 0 && (
                      <div className="hackathon-team">{detailsParts.join(' · ')}</div>
                    )}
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
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hackathons;
