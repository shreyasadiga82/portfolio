import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft, FaStar } from 'react-icons/fa';
import { useRepos, fetchSingleRepoBySlug } from '../hooks/useRepos';
import { formatRelativeTime } from '../lib/repos';
import NotFound from './NotFound';

const ReadmeMarkdown = lazy(() => import('./ReadmeMarkdown'));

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
  const { repos } = useRepos({ liveRefresh: true });
  const fromList = repos.find((p) => p.slug.toLowerCase() === (slug || '').toLowerCase()) || null;

  const [fetched, setFetched] = useState(null);
  const [readmeRaw, setReadmeRaw] = useState('');
  const [resolving, setResolving] = useState(() => !fromList);
  const [notFound, setNotFound] = useState(false);

  const project = fromList || fetched;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    let cancelled = false;
    setFetched(null);
    setReadmeRaw('');
    setNotFound(false);
    setResolving(true);

    fetchSingleRepoBySlug(slug).then((result) => {
      if (cancelled) return;
      if (!result) {
        if (!fromList) setNotFound(true);
      } else {
        if (!fromList) setFetched(result.repo);
        setReadmeRaw(result.readmeRaw || '');
      }
      setResolving(false);
    });

    return () => {
      cancelled = true;
    };
  }, [slug, fromList]);

  useEffect(() => {
    if (!project) return undefined;
    const prevTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    const canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical?.getAttribute('href') || '';

    document.title = `${project.title} | Shreyas Adiga (SA82)`;
    if (metaDesc && project.description) {
      metaDesc.setAttribute('content', project.description);
    }
    if (canonical) {
      canonical.setAttribute('href', `https://shreyasadiga82.netlify.app/projects/${project.slug}`);
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      if (canonical && prevCanonical) {
        canonical.setAttribute('href', prevCanonical);
      }
    };
  }, [project]);

  if (resolving && !project) {
    return (
      <main id="main-content" className="bg-topo full-svh detail-page">
        <div className="section-inner">
          <Link to="/#projects" className="detail-back-link">
            <FaArrowLeft aria-hidden="true" /> BACK TO PROJECTS
          </Link>
          <div className="detail-header-card">
            <div className="section-kicker" style={{ color: 'var(--lime)' }}>
              LOADING REPOSITORY...
            </div>
            <h1 className="section-title" style={{ color: 'var(--text-on-dark)' }}>
              FETCHING PROJECT
            </h1>
          </div>
        </div>
      </main>
    );
  }

  if (notFound || !project) {
    return <NotFound />;
  }

  const languageList = Object.keys(project.languages || {});
  const chips = Array.from(
    new Set([...languageList, ...(project.topics || [])].filter(Boolean))
  );
  const updatedLabel = formatRelativeTime(project.pushedAt);

  return (
    <main id="main-content" className="bg-topo full-svh detail-page">
      <div className="section-inner">
        <Link to="/#projects" className="detail-back-link">
          <FaArrowLeft aria-hidden="true" /> BACK TO PROJECTS
        </Link>

        <header className="detail-header-card">
          <div className="section-kicker" style={{ color: 'var(--lime)', marginBottom: '0.35rem' }}>
            {project.category} // CASE STUDY
          </div>
          <h1
            className="section-title"
            style={{ color: 'var(--text-on-dark)', margin: '0.25rem 0 0.75rem' }}
          >
            {project.title}
          </h1>
          {project.description && (
            <p style={{ fontSize: '1.05rem', color: 'var(--text-light)', maxWidth: '64ch' }}>
              {project.description}
            </p>
          )}

          <div className="detail-meta-row">
            {project.role && <span>ROLE: {project.role}</span>}
            {project.stars > 0 && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <FaStar aria-hidden="true" style={{ color: 'var(--lime)' }} /> {project.stars} STARS
              </span>
            )}
            {updatedLabel && <span>UPDATED {updatedLabel.toUpperCase()}</span>}
          </div>

          {chips.length > 0 && (
            <div className="project-tags" style={{ marginBottom: '1.5rem' }}>
              {chips.map((t) => (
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

          <div className="project-actions">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lime"
              >
                <FaGithub aria-hidden="true" /> VIEW ON GITHUB
              </a>
            )}
            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <FaExternalLinkAlt aria-hidden="true" /> LIVE DEMO
              </a>
            )}
            {project.url && (
              <a
                href={`${project.url}#readme`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                READ FULL README ON GITHUB ↗
              </a>
            )}
          </div>
        </header>

        {project.image && (
          <div style={{ marginBottom: '2rem' }}>
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              decoding="async"
              style={{ borderRadius: 'var(--radius-md)', width: '100%', maxHeight: '480px', objectFit: 'cover' }}
            />
          </div>
        )}

        {project.readmeExcerpt && (
          <div className="detail-block" style={{ marginBottom: '1.5rem' }}>
            <h2 className="detail-block-title">Repository Overview (README)</h2>
            <p className="detail-block-body">{project.readmeExcerpt}</p>
          </div>
        )}

        {project.details && (
          <div className="detail-sections-grid" style={{ marginBottom: '1.5rem' }}>
            <DetailField title="01 // Problem" content={project.details.problem} />
            <DetailField title="02 // What I Built" content={project.details.built} />
            <DetailField title="03 // Architecture & Flow" content={project.details.architecture} />
            <DetailField title="04 // What I Learned" content={project.details.learned} />
          </div>
        )}

        {readmeRaw && (
          <details className="detail-block" style={{ marginTop: '1rem' }}>
            <summary
              style={{
                cursor: 'pointer',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
              }}
            >
              Full Sanitized README
            </summary>
            <div style={{ marginTop: '1rem' }}>
              <Suspense fallback={<p>Loading README…</p>}>
                <ReadmeMarkdown markdown={readmeRaw} />
              </Suspense>
            </div>
          </details>
        )}
      </div>
    </main>
  );
};

export default ProjectDetail;
