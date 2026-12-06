import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { PROJECTS } from '../data/projects';

const Projects = () => {
  const featured = PROJECTS.filter((p) => p.featured);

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
              FEATURED <span className="section-title-stroke">WORK</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Real-world AI/ML architectures and full-stack software built from the ground up.
          </p>
        </motion.div>

        <div className="projects-featured-grid">
          {featured.map((project, i) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="project-card project-card--featured"
            >
              {i === 0 && (
                <div className="vault-clue" style={{ top: '10px', right: '10px' }}>
                  A
                </div>
              )}
              <div>
                <div className="project-card-top">
                  <span className="project-tagline">{project.tagline}</span>
                  {project.status && (
                    <span className="project-status-pill" style={{ color: 'var(--lime)' }}>
                      {project.status}
                    </span>
                  )}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tech.map((t) => (
                    <span key={t} className="project-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-actions">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-link--primary"
                  >
                    <FaGithub aria-hidden="true" style={{ fontSize: '1.1rem' }} />
                    <span>VIEW SOURCE →</span>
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
