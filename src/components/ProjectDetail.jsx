import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from 'react-icons/fa';
import { PROJECTS } from '../data/projects';
import { isVisibleEntry } from '../utils/visibility';
import NotFound from './NotFound';

const DetailField = ({ title, content }) => {
  if (!content) return null;
  return (
    <div className="detail-block">
      <h2 className="detail-block-title">{title}</h2>
      <p className="detail-block-body">{content}</p>
    </div>
  );
};

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project || !isVisibleEntry(project)) {
    return <NotFound />;
  }

  return (
    <main id="main-content" className="bg-topo full-svh detail-page">
      <div className="section-inner">
        <Link to="/#projects" className="detail-back-link">
          <FaArrowLeft aria-hidden="true" /> BACK TO PROJECTS
        </Link>

        <header className="detail-header-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div className="section-kicker" style={{ color: 'var(--lime)', marginBottom: 0 }}>
              {project.category} // CASE STUDY
            </div>
            {import.meta.env.DEV && project.draft && (
              <span className="draft-badge">DRAFT</span>
            )}
          </div>
          <h1
            className="section-title"
            style={{ color: 'var(--text-on-dark)', margin: '0.5rem 0 0.75rem' }}
          >
            {project.title}
          </h1>
          {(project.description || project.tagline) && (
            <p style={{ fontSize: '1.05rem', color: 'var(--text-light)', maxWidth: '64ch' }}>
              {project.description || project.tagline}
            </p>
          )}

          {(project.role || project.status) && (
            <div className="detail-meta-row">
              {project.role && <span>ROLE: {project.role}</span>}
              {project.status && <span>STATUS: {project.status}</span>}
            </div>
          )}

          {project.tech?.length > 0 && (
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
          )}

          {(project.github || project.demo) && (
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
          )}
        </header>

        {project.screenshot && (
          <div style={{ marginBottom: '2rem' }}>
            <img
              src={project.screenshot}
              alt={`${project.title} screenshot`}
              loading="lazy"
              decoding="async"
              style={{ borderRadius: 'var(--radius-md)', width: '100%' }}
            />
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
