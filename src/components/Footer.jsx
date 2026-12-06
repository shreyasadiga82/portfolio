import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { useEasterEggActions } from '../context/EasterEggProvider';
import { useSmoothScroll } from '../context/SmoothScrollProvider';

const FOOTER_PAGES = [
  { label: 'HOME', href: '#hero' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'HACKATHONS', href: '#hackathons' },
  { label: 'EDUCATION', href: '#education' },
  { label: 'CONTACT', href: '#contact' },
];

const FOOTER_SOCIALS = [
  { label: 'GITHUB', href: PROFILE.githubUrl },
  { label: 'LINKEDIN', href: PROFILE.linkedinUrl },
  { label: 'EMAIL', href: `mailto:${PROFILE.email}` },
];

const Footer = () => {
  const { incrementAvatarClick } = useEasterEggActions();
  const { scrollTo } = useSmoothScroll();

  const handleAnchor = (e, href) => {
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <footer className="site-footer">
      {/* Row 1: Big statement */}
      <div className="footer-hero">
        <motion.h2
          initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
          whileInView={{ opacity: 1, clipPath: 'inset(0 0 0 0)' }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.0, ease: [0.77, 0, 0.175, 1] }}
          className="footer-statement"
        >
          ALWAYS <em style={{ fontStyle: 'italic', color: 'var(--lime)' }}>BUILDING</em>
          <br />
          THE FUTURE.
        </motion.h2>
        <div className="footer-signature">{PROFILE.shortMark}</div>
      </div>

      {/* Row 2: Three-column layout (Pages | Portrait | Socials) */}
      <div className="footer-columns">
        <div>
          <div className="footer-col-label">PAGES</div>
          <nav aria-label="Footer navigation" className="footer-nav footer-nav--left">
            {FOOTER_PAGES.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleAnchor(e, link.href)}
                className="footer-link"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-portrait-wrap">
          <button
            type="button"
            onClick={incrementAvatarClick}
            aria-label="Shreyas Adiga portrait"
            className="footer-portrait-btn"
          >
            <picture>
              <source srcSet="/shreyas_portrait.webp" type="image/webp" />
              <img
                src="/shreyas_portrait.png"
                alt="Shreyas Adiga portrait"
                width={754}
                height={746}
                loading="lazy"
                decoding="async"
                className="footer-portrait-img"
              />
            </picture>
          </button>
        </div>

        <div className="footer-col--right">
          <div className="footer-col-label">FOLLOW ON</div>
          <nav aria-label="Social links" className="footer-nav footer-nav--right">
            {FOOTER_SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="footer-link"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Row 3: CTA row */}
      <div className="footer-cta-row">
        <a
          href="#contact"
          onClick={(e) => handleAnchor(e, '#contact')}
          className="btn btn-lime"
        >
          LET&apos;S WORK TOGETHER ↗
        </a>
      </div>

      {/* Row 4: Bottom bar */}
      <div className="footer-bottom-bar">
        <span>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
        <span>ENGINEERED IN BANGALORE</span>
      </div>
    </footer>
  );
};

export default Footer;
