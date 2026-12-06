import React from 'react';
import { useLocation } from 'react-router-dom';
import { NOW_ITEMS } from '../data/now';
import { filterPublished, shouldShowDrafts } from '../utils/visibility';

const NowStrip = () => {
  const { search } = useLocation();
  const showDrafts = shouldShowDrafts(search);
  const visibleItems = filterPublished(NOW_ITEMS, showDrafts);
  if (visibleItems.length === 0) return null;

  return (
    <section id="now" className="now-strip" aria-labelledby="now-heading">
      <div className="section-inner section-inner--wide">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '1.25rem',
          }}
        >
          <h2 id="now-heading" className="section-kicker" style={{ marginBottom: 0 }}>
            NOW // CURRENT FOCUS
          </h2>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              color: 'var(--text-muted)',
            }}
          >
            MSRUAS BANGALORE · BATCH 2025–2029
          </span>
        </div>

        <div className="now-grid">
          {visibleItems.map((item) => (
            <article key={item.label} className="now-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  marginBottom: '0.35rem',
                }}
              >
                <div className="now-card-label" style={{ marginBottom: 0 }}>
                  {item.label}
                </div>
                {showDrafts && item.draft && <span className="draft-badge">DRAFT</span>}
              </div>
              <h3 className="now-card-title">{item.title}</h3>
              {item.detail && <p className="now-card-detail">{item.detail}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NowStrip;
