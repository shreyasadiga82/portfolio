import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { PROFILE } from '../data/profile';
import { GITHUB_FALLBACK } from '../data/githubFallback';

const CACHE_KEY = `gh_activity_${PROFILE.githubUsername}_v1`;
const CACHE_TTL_MS = 10 * 60 * 1000;

const formatEventLabel = (ev) => {
  const repo = ev.repo?.name?.split('/')[1] || ev.repo?.name || 'repo';
  if (ev.type === 'PushEvent') {
    const count = ev.payload?.commits?.length || 1;
    return `Pushed ${count} commit${count > 1 ? 's' : ''} to ${repo}`;
  }
  if (ev.type === 'CreateEvent') {
    return `Created ${ev.payload?.ref_type || 'branch'} in ${repo}`;
  }
  if (ev.type === 'PullRequestEvent') {
    return `${ev.payload?.action || 'Updated'} PR in ${repo}`;
  }
  return `${ev.type.replace('Event', '')} in ${repo}`;
};

const GitHubActivity = () => {
  const [data, setData] = useState(GITHUB_FALLBACK);
  const [sourceState, setSourceState] = useState('loading'); // loading | live | fallback
  const [shouldFetch, setShouldFetch] = useState(false);

  useEffect(() => {
    const el = document.getElementById('github');
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldFetch(true);
      return undefined;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldFetch(true);
          obs.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldFetch) return undefined;
    let cancelled = false;

    const loadGitHub = async () => {
      try {
        const raw = sessionStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
            if (!cancelled) {
              setData(parsed.data);
              setSourceState('live');
            }
            return;
          }
        }
      } catch {
        // ignore storage errors
      }

      try {
        const user = PROFILE.githubUsername;
        const [profileRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${user}`),
          fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=6`),
          fetch(`https://api.github.com/users/${user}/events/public?per_page=8`),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error('GitHub API rate-limited or unavailable');
        }

        const [profileJson, reposJson, eventsJson] = await Promise.all([
          profileRes.json(),
          reposRes.json(),
          eventsRes.ok ? eventsRes.json() : Promise.resolve([]),
        ]);

        const payload = {
          profile: {
            login: profileJson.login,
            html_url: profileJson.html_url,
            public_repos: profileJson.public_repos,
            followers: profileJson.followers,
          },
          repos: Array.isArray(reposJson)
            ? reposJson.filter((r) => !r.fork).slice(0, 6)
            : GITHUB_FALLBACK.repos,
          events: Array.isArray(eventsJson) ? eventsJson.slice(0, 6) : [],
        };

        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ timestamp: Date.now(), data: payload })
          );
        } catch {
          // ignore storage quota
        }

        if (!cancelled) {
          setData(payload);
          setSourceState('live');
        }
      } catch {
        if (!cancelled) {
          setData(GITHUB_FALLBACK);
          setSourceState('fallback');
        }
      }
    };

    loadGitHub();
    return () => {
      cancelled = true;
    };
  }, [shouldFetch]);

  const languages = Array.from(
    new Set(data.repos.map((r) => r.language).filter(Boolean))
  );

  return (
    <section id="github" className="section section--dark">
      <div className="bg-topo-dark" aria-hidden="true" />
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <div>
            <div className="section-kicker">BUILDING IN PUBLIC // GITHUB</div>
            <h2 className="section-title">
              LIVE <span className="section-title-accent">ACTIVITY</span>
            </h2>
          </div>

          <div className="github-header-stats">
            {data.profile?.public_repos !== null && (
              <span className="github-stat-pill">
                {data.profile.public_repos} PUBLIC REPOS
              </span>
            )}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
              style={{ minHeight: '44px' }}
            >
              <FaGithub aria-hidden="true" /> @{PROFILE.githubUsername}
            </a>
          </div>
        </motion.div>

        {languages.length > 0 && (
          <div className="github-lang-bar" aria-label="Active repository languages">
            {languages.map((lang) => (
              <span
                key={lang}
                className="project-tag"
                style={{ color: 'var(--lime)', borderColor: 'rgba(210, 255, 0, 0.3)' }}
              >
                {lang}
              </span>
            ))}
          </div>
        )}

        <div className="github-repos-grid">
          {data.repos.map((repo) => (
            <a
              key={repo.id || repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="github-repo-card"
            >
              <div>
                <h3 className="github-repo-name">{repo.name}</h3>
                <p className="github-repo-desc">
                  {repo.description || 'Repository on GitHub'}
                </p>
              </div>
              <div className="github-repo-meta">
                <span>{repo.language || 'Code'}</span>
                <span>OPEN REPO ↗</span>
              </div>
            </a>
          ))}
        </div>

        {data.events.length > 0 ? (
          <div className="github-events-strip">
            <div className="footer-col-label">RECENT PUBLIC EVENTS</div>
            <div className="github-events-list">
              {data.events.map((ev) => (
                <span key={ev.id} className="github-event-chip">
                  {formatEventLabel(ev)}
                </span>
              ))}
            </div>
          </div>
        ) : (
          sourceState === 'fallback' && (
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-muted-on-dark)',
              }}
            >
              Live GitHub feed temporarily unavailable — view full commit history on{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--lime)', textDecoration: 'underline' }}
              >
                github.com/{PROFILE.githubUsername}
              </a>
              .
            </p>
          )
        )}
      </div>
    </section>
  );
};

export default GitHubActivity;
