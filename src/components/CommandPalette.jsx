import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { HACKATHONS } from '../data/hackathons';
import { NOW_ITEMS } from '../data/now';
import { filterPublished, shouldShowDrafts } from '../utils/visibility';
import { useRepos } from '../hooks/useRepos';
import { useSmoothScroll } from '../context/SmoothScrollProvider';

const CommandPalette = ({ open, onOpenChange }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState('');
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const keyboardNavRef = useRef(false);
  const navigate = useNavigate();
  const { search } = useLocation();
  const { repos } = useRepos({ liveRefresh: false });
  const { scrollTo, lockScroll, unlockScroll } = useSmoothScroll();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        e.preventDefault();
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      lockScroll('command-palette');
      setQuery('');
      setActiveIndex(0);
      const t = setTimeout(() => inputRef.current?.focus(), 30);
      return () => {
        clearTimeout(t);
        unlockScroll('command-palette');
      };
    }
    unlockScroll('command-palette');
    return undefined;
  }, [open, lockScroll, unlockScroll]);

  const actions = useMemo(() => {
    const showDrafts = shouldShowDrafts(search);
    const hasNow = filterPublished(NOW_ITEMS, showDrafts).length > 0;
    const hasHackathons = filterPublished(HACKATHONS, showDrafts).length > 0;

    const sections = [
      { id: 'sec-hero', group: 'Section', label: 'Jump to Home', run: () => scrollTo('#hero') },
      { id: 'sec-about', group: 'Section', label: 'Jump to About', run: () => scrollTo('#about') },
      { id: 'sec-skills', group: 'Section', label: 'Jump to Skills', run: () => scrollTo('#skills') },
      { id: 'sec-projects', group: 'Section', label: 'Jump to Projects', run: () => scrollTo('#projects') },
      ...(hasNow
        ? [{ id: 'sec-now', group: 'Section', label: 'Jump to Now', run: () => scrollTo('#now') }]
        : []),
      { id: 'sec-github', group: 'Section', label: 'Jump to GitHub Activity', run: () => scrollTo('#github') },
      ...(hasHackathons
        ? [{ id: 'sec-hackathons', group: 'Section', label: 'Jump to Hackathons', run: () => scrollTo('#hackathons') }]
        : []),
      { id: 'sec-education', group: 'Section', label: 'Jump to Education', run: () => scrollTo('#education') },
      { id: 'sec-contact', group: 'Section', label: 'Jump to Contact', run: () => scrollTo('#contact') },
    ];

    const projectItems = repos.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Project',
      label: p.tagline ? `${p.title} — ${p.tagline}` : p.title,
      run: () => navigate(`/projects/${p.slug}`),
    }));

    const quick = [
      {
        id: 'act-github',
        group: 'Link',
        label: 'Open GitHub Profile',
        run: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Link',
        label: 'Open LinkedIn Profile',
        run: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-copy-email',
        group: 'Action',
        label: `Copy Email (${PROFILE.email})`,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setToast(`Copied ${PROFILE.email}`);
            setTimeout(() => setToast(''), 2500);
          } catch {
            window.open(PROFILE.gmailComposeUrl, '_blank', 'noopener,noreferrer');
          }
        },
      },
      {
        id: 'act-resume',
        group: 'Action',
        label: 'Download Resume (PDF)',
        run: () => {
          const a = document.createElement('a');
          a.href = PROFILE.resumeUrl;
          a.download = PROFILE.resumeDownloadName;
          a.click();
        },
      },
    ];

    return [...sections, ...projectItems, ...quick];
  }, [navigate, repos, scrollTo, search]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open || !keyboardNavRef.current || !listRef.current) return;
    keyboardNavRef.current = false;
    const activeEl = listRef.current.querySelector(`[data-cmdk-index="${activeIndex}"]`);
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [open, activeIndex, filtered.length]);

  const runItem = (item) => {
    if (!item) return;
    unlockScroll('command-palette');
    onOpenChange(false);
    item.run();
  };

  const handleInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      keyboardNavRef.current = true;
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      keyboardNavRef.current = true;
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      runItem(filtered[activeIndex]);
    }
  };

  return (
    <>
      {open && (
        <div
          className="cmdk-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={() => onOpenChange(false)}
        >
          <div className="cmdk-dialog" data-lenis-prevent="" onClick={(e) => e.stopPropagation()}>
            <div className="cmdk-input-wrap">
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--lime)',
                }}
                aria-hidden="true"
              >
                ⌘K
              </span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to section, project, or action..."
                aria-label="Search commands"
                className="cmdk-input"
              />
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close command palette"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(232,228,223,0.2)',
                  color: 'var(--text-muted-on-dark)',
                  borderRadius: '4px',
                  padding: '0.2rem 0.5rem',
                  fontSize: '0.7rem',
                  fontFamily: 'var(--font-mono)',
                  cursor: 'pointer',
                }}
              >
                ESC
              </button>
            </div>

            <div
              ref={listRef}
              className="cmdk-list"
              data-lenis-prevent=""
              role="listbox"
              aria-label="Command options"
            >
              {filtered.length === 0 ? (
                <div
                  style={{
                    padding: '1.5rem',
                    textAlign: 'center',
                    color: 'var(--text-muted-on-dark)',
                    fontSize: '0.88rem',
                  }}
                >
                  No matching commands.
                </div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    data-cmdk-index={idx}
                    aria-selected={idx === activeIndex}
                    onClick={() => runItem(item)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`cmdk-item${idx === activeIndex ? ' cmdk-item--active' : ''}`}
                  >
                    <span>{item.label}</span>
                    <span className="cmdk-item-group">{item.group}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div role="status" aria-live="polite" className="toast-banner">
          {toast}
        </div>
      )}
    </>
  );
};

export default CommandPalette;
