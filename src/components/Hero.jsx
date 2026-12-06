import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { useSmoothScroll } from '../context/SmoothScrollProvider';

const Hero = () => {
  const [time, setTime] = useState('');
  const [introDone, setIntroDone] = useState(false);
  const [swapped, setSwapped] = useState(false);
  const { reducedMotion, scrollTo } = useSmoothScroll();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setTime(now.toLocaleTimeString('en-US', options));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 800], [0, 90]);

  return (
    <section id="hero" className="bg-topo full-svh hero-section">
      {/* Availability badge */}
      <div className="hero-top-meta">
        <div className="availability-badge">
          <span className="availability-dot" aria-hidden="true" />
          <span>{PROFILE.availability}</span>
        </div>
      </div>

      {/* Main stage: headline + CTAs + portrait */}
      <div className="hero-stage">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="hero-intro"
        >
          <h1 className="hero-headline">
            AI/ML &amp;{' '}
            <span className="section-title-stroke">FULL-STACK</span>{' '}
            BUILDER.
          </h1>
          <p className="hero-lead">
            2nd-year B.Tech AI/ML student at {PROFILE.universityShort} (batch {PROFILE.batch}).
            Shipping local LLM systems, autonomous multi-agent backends, and fast full-stack web apps.
          </p>
          <div className="hero-ctas">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#projects');
              }}
              className="btn btn-lime"
            >
              VIEW PROJECTS ↓
            </a>
            {PROFILE.hasResume ? (
              <a
                href={PROFILE.resumeUrl}
                download
                className="btn btn-outline-dark"
              >
                DOWNLOAD RESUME ↗
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="Resume PDF will be added soon"
                className="btn btn-outline-dark"
              >
                RESUME (COMING SOON)
              </button>
            )}
          </div>
        </motion.div>

        {/* Hero Portrait with optional swap on hover/tap */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          onAnimationComplete={() => setIntroDone(true)}
          style={{
            y: reducedMotion ? 0 : parallaxY,
            willChange: introDone ? 'auto' : 'transform',
          }}
          className="hero-portrait-wrap"
        >
          <div
            className={`hero-image-container${swapped && PROFILE.heroAltPortrait ? ' hero-image-container--swapped' : ''}`}
            onClick={() => {
              if (PROFILE.heroAltPortrait) setSwapped((prev) => !prev);
            }}
          >
            <picture>
              <source srcSet="/shreyas_portrait.webp" type="image/webp" />
              <img
                src="/shreyas_portrait.png"
                alt="Shreyas Adiga, AI/ML and Full-Stack student engineer"
                width={754}
                height={746}
                fetchPriority="high"
                decoding="async"
                className="hero-base-image"
              />
            </picture>
            {PROFILE.heroAltPortrait && (
              <img
                src={PROFILE.heroAltPortrait}
                alt="Shreyas Adiga alternate portrait"
                width={754}
                height={746}
                decoding="async"
                className="hero-hover-image"
              />
            )}
          </div>
        </motion.div>
      </div>

      {/* Bottom meta bar — non-overlapping at all viewports */}
      <div className="hero-bottom-bar">
        <div className="hero-status-card">
          <div className="hero-status-label">CURRENT STATUS</div>
          <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>🎓 {PROFILE.degree}</div>
          <div className="hero-status-divider" />
          <div style={{ fontWeight: 700, fontSize: '0.75rem' }}>{PROFILE.universityShort}</div>
          <div className="hero-status-since">
            <span className="hero-status-since-dot" aria-hidden="true" />
            BATCH {PROFILE.batch}
          </div>
        </div>

        <div className="hero-clock">
          <div>{PROFILE.location.toUpperCase()}</div>
          <div className="hero-clock-time">{time || '12:00:00'} IST</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
