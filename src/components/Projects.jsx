import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { useRepos } from '../hooks/useRepos';

const CATEGORY_ORDER = ['All', 'AI-ML', 'Full-stack', 'Hardware', 'Tools'];

const Projects = () => {
  const { repos, refreshingSlugs } = useRepos({ liveRefresh: true });
  const [activeCategory, setActiveCategory] = useState('All');

  const availableCategories = useMemo(() => {
    const present = new Set(repos.map((r) => r.category));
    return CATEGORY_ORDER.filter((cat) => cat === 'All' || present.has(cat));
  }, [repos]);

  const filtered =
    activeCategory === 'All'
      ? repos
      : repos.filter((p) => p.category === activeCategory);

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
            Auto-synced from GitHub and ranked by completeness, documentation, and engineering scope.
          </p>
        </motion.div>

        <div className="projects-filter-bar" role="group" aria-label="Filter projects by category">
          {availableCategories.map((category) => (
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

        <div className="projects-grid">
          {filtered.map((project, i) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.25) }}
              className={`project-card project-card--standard${
                refreshingSlugs.has(project.slug) ? ' project-card--refreshing' : ''
              }`}
            >
              <div>
                <div className="project-card-top">
                  <span className="project-tagline">{project.category}</span>
                  {(project.isFeatured || project.rank !== null) && (
                    <span className="project-status-pill">TOP PICK</span>
                  )}
                </div>
                <h3 className="project-title" style={{ fontSize: 'clamp(1.2rem, 2vw, 1.5rem)' }}>
                  {project.title}
                </h3>
                {project.description && (
                  <p className="project-desc">{project.description}</p>
                )}
              </div>

              <div className="project-actions">
                <Link
                  to={`/projects/${project.slug}`}
                  className="project-link project-link--primary"
                >
                  CASE STUDY →
                </Link>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <FaGithub aria-hidden="true" />
                    <span>GITHUB</span>
                  </a>
                )}
                {project.homepage && (
                  <a
                    href={project.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <FaExternalLinkAlt aria-hidden="true" />
                    <span>LIVE DEMO</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
