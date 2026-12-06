import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { PROJECTS, EARLY_PROJECTS, PROJECT_CATEGORIES } from '../data/projects';
import { filterPublished } from '../utils/visibility';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleProjects = filterPublished(PROJECTS);
  const visibleEarly = filterPublished(EARLY_PROJECTS);

  const filtered =
    activeCategory === 'All'
      ? visibleProjects
      : visibleProjects.filter((p) => p.category === activeCategory);

  const featured = filtered.filter((p) => p.featured);
  const standard = filtered.filter((p) => !p.featured);

  return (
    <section id="projects" className="bg-topo section">
      <div className="section-inner section-inner--wide">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <div>
            <div className="section-kicker">03 — PROJECTS &amp; BUILDS</div>
            <h2 className="section-title">
              PROJECTS <span className="section-title-stroke">&amp; CASE STUDIES</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Real-world AI/ML systems, full-stack platforms, and browser-native utilities.
          </p>
        </motion.div>

        <div className="projects-filter-bar" role="group" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`filter-pill${activeCategory === category ? ' filter-pill--active' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div
            style={{
              padding: '2rem',
              border: '1px dashed rgba(26, 26, 24, 0.25)',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
            }}
          >
            No {activeCategory} projects published yet — check back soon.
          </div>
        ) : (
          <>
            {featured.length > 0 && (
              <div className="projects-featured-grid">
                {featured.map((project, i) => (
                  <motion.article
                    key={project.slug}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    transition={{ duration: 0.45, delay: i * 0.06 }}
                    className="project-card project-card--featured"
                  >
                    {project.slug === 'resqtron' && (
                      <div className="vault-clue" style={{ top: '10px', right: '10px' }}>
                        A
                      </div>
                    )}
                    <div>
                      <div className="project-card-top">
                        <span className="project-tagline">{project.tagline}</span>
                        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                          {import.meta.env.DEV && project.draft && (
                            <span className="draft-badge">DRAFT</span>
                          )}
                          {project.status && (
                            <span className="project-status-pill" style={{ color: 'var(--lime)' }}>
                              {project.status}
                            </span>
                          )}
                        </div>
                      </div>
                      <h3 className="project-title">{project.title}</h3>
                      {project.role && (
                        <div
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.7rem',
                            color: 'var(--text-muted-on-dark)',
                            marginBottom: '0.6rem',
                          }}
                        >
                          ROLE: {project.role}
                        </div>
                      )}
                      {project.description && (
                        <p className="project-desc">{project.description}</p>
                      )}
                      {project.tech?.length > 0 && (
                        <div className="project-tags">
                          {project.tech.map((t) => (
                            <span key={t} className="project-tag">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="project-actions">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="project-link project-link--primary"
                      >
                        CASE STUDY →
                      </Link>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                          style={{ color: 'var(--text-on-dark)' }}
                        >
                          <FaGithub aria-hidden="true" />
                          <span>GITHUB</span>
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                          style={{ color: 'var(--text-on-dark)' }}
                        >
                          <FaExternalLinkAlt aria-hidden="true" />
                          <span>LIVE DEMO</span>
                        </a>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            )}

            {standard.length > 0 && (
              <div className="projects-grid">
                {standard.map((project, i) => (
                  <motion.article
                    key={project.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.25) }}
                    className="project-card project-card--standard"
                  >
                    <div>
                      <div className="project-card-top">
                        <span className="project-tagline">{project.category}</span>
                        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                          {import.meta.env.DEV && project.draft && (
                            <span className="draft-badge">DRAFT</span>
                          )}
                          {project.status && (
                            <span className="project-status-pill">{project.status}</span>
                          )}
                        </div>
                      </div>
                      <h3 className="project-title" style={{ fontSize: 'clamp(1.2rem, 2vw, 1.5rem)' }}>
                        {project.title}
                      </h3>
                      {project.tagline && (
                        <p
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.76rem',
                            color: 'var(--text-muted)',
                            marginBottom: '0.65rem',
                          }}
                        >
                          {project.tagline}
                        </p>
                      )}
                      {project.description && (
                        <p className="project-desc">{project.description}</p>
                      )}
                      {project.tech?.length > 0 && (
                        <div className="project-tags">
                          {project.tech.map((t) => (
                            <span key={t} className="project-tag">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="project-actions">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="project-link project-link--primary"
                      >
                        CASE STUDY →
                      </Link>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <FaGithub aria-hidden="true" />
                          <span>GITHUB</span>
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <FaExternalLinkAlt aria-hidden="true" />
                          <span>DEMO</span>
                        </a>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </>
        )}

        {visibleEarly.length > 0 && (
          <div className="early-projects-wrap">
            <div className="early-projects-label">EARLY PROJECTS</div>
            <div className="early-projects-row">
              {visibleEarly.map((ep) => (
                <div key={ep.slug} className="early-project-pill">
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 800,
                        fontSize: '0.98rem',
                        color: 'var(--dark)',
                      }}
                    >
                      <span>{ep.title}</span>
                      {import.meta.env.DEV && ep.draft && (
                        <span className="draft-badge">DRAFT</span>
                      )}
                    </div>
                    {ep.tagline && (
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {ep.tagline}
                      </div>
                    )}
                  </div>
                  {ep.github && (
                    <a
                      href={ep.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label={`${ep.title} on GitHub`}
                    >
                      <FaGithub aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
