import React from 'react';
import { NOW_ITEMS } from '../data/now';

const NowStrip = () => {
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
          {NOW_ITEMS.map((item) => (
            <article key={item.label} className="now-card">
              <div className="now-card-label">{item.label}</div>
              <h3 className="now-card-title">{item.title}</h3>
              <p className="now-card-detail">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NowStrip;
