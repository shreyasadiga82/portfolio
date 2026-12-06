import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { useSmoothScroll } from '../context/SmoothScrollProvider';
import { useEasterEggActions } from '../context/EasterEggProvider';

const NAV_LINKS = [
  { id: 'hero', label: 'HOME', href: '#hero' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'skills', label: 'SKILLS', href: '#skills' },
  { id: 'projects', label: 'PROJECTS', href: '#projects' },
  { id: 'hackathons', label: 'HACKATHONS', href: '#hackathons' },
  { id: 'education', label: 'EDUCATION', href: '#education' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

const SOCIALS = [
  { label: 'GITHUB', href: PROFILE.githubUrl },
  { label: 'LINKEDIN', href: PROFILE.linkedinUrl },
  { label: 'EMAIL', href: `mailto:${PROFILE.email}` },
];

const Navbar = ({ onOpenCommandPalette }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const progressBarRef = useRef(null);
  const menuOverlayRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const { scrollTo, lockScroll, unlockScroll } = useSmoothScroll();
  const { incrementLogoClick } = useEasterEggActions();
  const location = useLocation();

  // Passive rAF-throttled scroll tracking for header background & progress bar
  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 60);
      if (progressBarRef.current) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [location.pathname]);

  // Active section highlighting with IntersectionObserver
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return undefined;
    }

    const ids = NAV_LINKS.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  // Body scroll lock & accessible focus trap when menu is open
  useEffect(() => {
    if (!menuOpen) {
      unlockScroll('mobile-menu');
      return undefined;
    }

    lockScroll('mobile-menu');

    const overlay = menuOverlayRef.current;
    const toggleBtnNode = toggleBtnRef.current;
    const prevFocus = document.activeElement;
    const getFocusable = () =>
      overlay
        ? Array.from(
            overlay.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
          )
        : [];

    const timer = setTimeout(() => {
      const focusables = getFocusable();
      if (focusables[0]) focusables[0].focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusable();
        const all = toggleBtnNode ? [toggleBtnNode, ...focusables] : focusables;
        if (all.length === 0) return;

        const first = all[0];
        const last = all[all.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      unlockScroll('mobile-menu');
      if (prevFocus instanceof HTMLElement && prevFocus === toggleBtnNode) {
        toggleBtnNode.focus();
      }
    };
  }, [menuOpen, lockScroll, unlockScroll]);

  const handleAnchor = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
        <a
          href="#hero"
          aria-label="Shreyas Adiga — Home"
          onClick={(e) => {
            incrementLogoClick();
            handleAnchor(e, '#hero');
          }}
          className="brand-mark"
        >
          <div className="brand-first">SHREYAS</div>
          <div className="brand-last">ADIGA</div>
        </a>

        {/* Desktop inline navigation */}
        <nav aria-label="Primary navigation" className="desktop-nav">
          {NAV_LINKS.slice(1, 6).map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleAnchor(e, link.href)}
              className={`desktop-nav-link${
                activeSection === link.id ? ' desktop-nav-link--active' : ''
              }`}
              aria-current={activeSection === link.id ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="cmdk-trigger-btn"
              aria-label="Open command palette"
              title="Command Palette (Ctrl+K)"
            >
              <span aria-hidden="true">⌘K</span>
            </button>
          )}
          <a
            href="#contact"
            onClick={(e) => handleAnchor(e, '#contact')}
            className="btn btn-lime header-contact-btn"
          >
            ✉ CONTACT
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="hamburger-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="site-nav-menu"
          >
            <span
              className={`hamburger-line${menuOpen ? ' hamburger-line--top-open' : ''}`}
            />
            <span
              className={`hamburger-line${menuOpen ? ' hamburger-line--bottom-open' : ''}`}
            />
          </button>
        </div>

        {/* Scroll progress bar */}
        <div ref={progressBarRef} className="scroll-progress-bar" aria-hidden="true" />
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-nav-menu"
            ref={menuOverlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="nav-overlay"
          >
            <div className="nav-overlay-photo">
              <picture>
                <source srcSet="/shreyas_portrait.webp" type="image/webp" />
                <img
                  src="/shreyas_portrait.png"
                  alt="Shreyas Adiga"
                  width={754}
                  height={746}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>

            <div className="nav-overlay-content">
              <nav aria-label="Full screen navigation" className="nav-overlay-links">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleAnchor(e, link.href)}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.04, duration: 0.35 }}
                    className={`nav-overlay-link${
                      activeSection === link.id ? ' nav-overlay-link--active' : ''
                    }`}
                    aria-current={activeSection === link.id ? 'location' : undefined}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <div className="nav-overlay-meta">
                <span>{PROFILE.degree}</span>
                <span>{PROFILE.universityShort}</span>
                <span>BATCH {PROFILE.batch}</span>
              </div>

              <div className="nav-overlay-socials">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="nav-overlay-social"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
