import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from 'react-icons/fa';
import { PROJECTS } from '../data/projects';

const DetailField = ({ title, content }) => (
  <div className="detail-block">
    <h2 className="detail-block-title">{title}</h2>
    <p className="detail-block-body">
      {content || 'Documentation for this section is being added soon.'}
    </p>
  </div>
);

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <main id="main-content" className="bg-topo full-svh detail-page">
        <div className="section-inner">
          <Link to="/#projects" className="detail-back-link">
            <FaArrowLeft aria-hidden="true" /> BACK TO PROJECTS
          </Link>
          <div className="detail-header-card">
            <h1 className="section-title" style={{ color: 'var(--text-on-dark)' }}>
              PROJECT NOT FOUND
            </h1>
            <p style={{ marginTop: '0.75rem', color: 'var(--text-muted-on-dark)' }}>
              That project slug does not exist yet. Head back to view all builds.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="bg-topo full-svh detail-page">
      <div className="section-inner">
        <Link to="/#projects" className="detail-back-link">
          <FaArrowLeft aria-hidden="true" /> BACK TO PROJECTS
        </Link>

        <header className="detail-header-card">
          <div className="section-kicker" style={{ color: 'var(--lime)' }}>
            {project.category} // CASE STUDY
          </div>
          <h1
            className="section-title"
            style={{ color: 'var(--text-on-dark)', marginBottom: '0.75rem' }}
          >
            {project.title}
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-light)', maxWidth: '64ch' }}>
            {project.description || project.tagline}
          </p>

          <div className="detail-meta-row">
            <span>ROLE: {project.role || 'Developer (details pending)'}</span>
            <span>STATUS: {project.status || 'In Progress'}</span>
          </div>

          <div className="project-tags" style={{ marginBottom: '1.5rem' }}>
            {project.tech.map((t) => (
              <span
                key={t}
                className="project-tag"
                style={{ color: 'var(--text-on-dark)', borderColor: 'rgba(232,228,223,0.25)' }}
              >
                {t}
              </span>
            ))}
          </div>

          <div className="project-actions">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lime"
              >
                <FaGithub aria-hidden="true" /> VIEW ON GITHUB
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <FaExternalLinkAlt aria-hidden="true" /> LIVE DEMO
              </a>
            )}
          </div>
        </header>

        {project.screenshot ? (
          <div style={{ marginBottom: '2rem' }}>
            <img
              src={project.screenshot}
              alt={`${project.title} screenshot`}
              loading="lazy"
              decoding="async"
              style={{ borderRadius: 'var(--radius-md)', width: '100%' }}
            />
          </div>
        ) : (
          <div className="detail-screenshot-box">
            Screenshot preview pending — real project captures will appear here once added.
          </div>
        )}

        <div className="detail-sections-grid">
          <DetailField title="01 // Problem" content={project.details?.problem} />
          <DetailField title="02 // What I Built" content={project.details?.built} />
          <DetailField
            title="03 // Architecture & Flow"
            content={project.details?.architecture}
          />
          <DetailField title="04 // What I Learned" content={project.details?.learned} />
        </div>
      </div>
    </main>
  );
};

export default ProjectDetail;
