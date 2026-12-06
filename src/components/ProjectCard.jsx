import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa';
import { formatRelativeTime } from '../lib/repos';

const ProjectCard = ({ project, index = 0, isRefreshing = false, showVaultClue = false }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const languages = Object.keys(project.languages || {});
  const chips = Array.from(
    new Set([...languages, ...(project.topics || [])].filter(Boolean))
  ).slice(0, 4);

  const updatedLabel = formatRelativeTime(project.pushedAt);
  const badgeText = project.pinned ? 'PINNED' : project.isFeatured || project.rank !== null ? 'TOP PICK' : '';
  const hasImage = Boolean(project.image) && !imgFailed;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      className={`project-card${isRefreshing ? ' project-card--refreshing' : ''}`}
    >
      {showVaultClue && (
        <div className="vault-clue" style={{ top: '10px', right: '10px', zIndex: 2 }}>
          A
        </div>
      )}

      {/* Media slot — equal height across all cards */}
      <div className="project-card-media">
        {hasImage ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="project-card-img"
          />
        ) : (
          <div className="project-card-media-placeholder" aria-hidden="true">
            <span className="project-card-media-kicker">{project.category}</span>
            <span className="project-card-media-monogram">
              {project.language || project.title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}

        {badgeText && <span className="project-corner-badge">{badgeText}</span>}
      </div>

      <div className="project-card-body">
        <div className="project-card-top">
          <span className="project-tagline">{project.category}</span>
          <div className="project-stats-mini">
            {project.stars > 0 && (
              <span className="project-star-pill" aria-label={`${project.stars} stars`}>
                <FaStar aria-hidden="true" /> {project.stars}
              </span>
            )}
            {updatedLabel && <span>Updated {updatedLabel}</span>}
          </div>
        </div>

        <h3 className="project-title">{project.title}</h3>

        {project.description && <p className="project-desc">{project.description}</p>}

        {chips.length > 0 && (
          <div className="project-tags">
            {chips.map((t) => (
              <span key={t} className="project-tag">
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="project-actions">
          <Link to={`/projects/${project.slug}`} className="project-link project-link--primary">
            CASE STUDY →
          </Link>
          <div className="project-icon-links">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-icon-btn"
                aria-label={`${project.title} on GitHub`}
                title="View on GitHub"
              >
                <FaGithub aria-hidden="true" />
              </a>
            )}
            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="project-icon-btn"
                aria-label={`${project.title} live demo`}
                title="Live Demo"
              >
                <FaExternalLinkAlt aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
