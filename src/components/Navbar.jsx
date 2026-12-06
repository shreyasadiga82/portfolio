import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSmoothScroll } from '../context/SmoothScrollProvider';
import { useEasterEggActions } from '../context/EasterEggProvider';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollTo, lockScroll, unlockScroll } = useSmoothScroll();
  const { incrementLogoClick } = useEasterEggActions();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 60);
          ticking = false;
        });
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      lockScroll('mobile-menu');
    } else {
      unlockScroll('mobile-menu');
    }
    return () => unlockScroll('mobile-menu');
  }, [menuOpen, lockScroll, unlockScroll]);

  const handleAnchor = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollTo(href);
  };

  const navLinks = [
    { label: 'HOME', href: '#hero' },
    { label: 'ABOUT', href: '#about' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'HACKATHONS', href: '#hackathons' },
    { label: 'EDUCATION', href: '#education' },
    { label: 'CONTACT', href: '#contact' },
  ];

  const socials = [
    { label: 'GITHUB', href: 'https://github.com/shreyasadiga82' },
    { label: 'LINKEDIN', href: 'https://linkedin.com/in/shreyas-adiga-2b5345384' },
    { label: 'EMAIL', href: 'mailto:shreyasadiga82@gmail.com' },
  ];

  return (
    <>
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '1.5rem 2.5rem',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          background: scrolled ? 'rgba(232, 228, 223, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
        }}
      >
        {/* Logo — top left, like "LANDO NORRIS" */}
        <a
          href="#hero"
          onClick={(e) => {
            incrementLogoClick();
            handleAnchor(e, '#hero');
          }}
          style={{ textDecoration: 'none' }}
        >
          <div style={{ lineHeight: 1 }}>
            <div style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
              color: '#1a1a18',
            }}>
              SHREYAS
            </div>
            <div style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
              color: '#d2ff00',
              WebkitTextStroke: '1px #1a1a18',
            }}>
              ADIGA
            </div>
          </div>
        </a>

        {/* Right side — contact button + hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <a
            href="#contact"
            onClick={(e) => handleAnchor(e, '#contact')}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              background: '#d2ff00', color: '#1a1a18',
              fontFamily: "'Outfit', sans-serif", fontWeight: 800,
              fontSize: '0.85rem', letterSpacing: '0.05em',
              textTransform: 'uppercase', padding: '0.7rem 1.4rem',
              border: 'none', cursor: 'pointer', textDecoration: 'none',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(210,255,0,0.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            ✉ CONTACT
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              width: '48px', height: '48px',
              border: '1.5px solid #1a1a18', background: 'transparent',
              cursor: 'pointer', display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: '6px',
              transition: 'border-color 0.3s ease',
            }}
            aria-label="Toggle Menu"
          >
            <span style={{ display: 'block', width: '20px', height: '2px', background: '#1a1a18', transition: 'all 0.3s ease', transform: menuOpen ? 'rotate(45deg) translateY(4px)' : 'none' }} />
            <span style={{ display: 'block', width: '20px', height: '2px', background: '#1a1a18', transition: 'all 0.3s ease', transform: menuOpen ? 'rotate(-45deg) translateY(-4px)' : 'none', opacity: menuOpen ? 1 : 1 }} />
          </button>
        </div>
      </header>

      {/* Full-screen menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed', inset: 0, zIndex: 99,
              background: '#2a2a1e',
              display: 'flex',
              overflow: 'hidden',
            }}
          >
            {/* Left side — photo */}
            <div style={{
              flex: '0 0 50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              overflow: 'hidden',
            }}
            className="menu-photo-side"
            >
              <img
                src="/shreyas_portrait.png?v=2"
                alt="Shreyas Adiga"
                style={{
                  width: '80%', height: '80%',
                  objectFit: 'cover', objectPosition: 'center top',
                  filter: 'grayscale(30%) contrast(1.1)',
                  mixBlendMode: 'multiply',
                }}
              />
            </div>

            {/* Right side — navigation links */}
            <div style={{
              flex: '0 0 50%',
              display: 'flex', flexDirection: 'column',
              justifyContent: 'center', alignItems: 'flex-start',
              padding: '4rem',
            }}>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleAnchor(e, link.href)}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.5 }}
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontWeight: 900,
                      fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                      textTransform: 'uppercase',
                      color: '#e8e4df',
                      letterSpacing: '-0.02em',
                      lineHeight: 1.2,
                      textDecoration: 'none',
                      transition: 'color 0.3s ease',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = '#d2ff00'}
                    onMouseLeave={e => e.currentTarget.style.color = '#e8e4df'}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                style={{
                  marginTop: '3rem',
                  display: 'flex', flexDirection: 'column', gap: '0.25rem',
                  fontFamily: "'Space Grotesk', monospace",
                  fontSize: '0.75rem',
                  color: '#8a8a7a',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                }}
              >
                <span>B.TECH AI/ML</span>
                <span>MSRUAS BANGALORE</span>
                <span>SINCE 2025</span>
              </motion.div>

              {/* Socials */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                style={{
                  marginTop: '2rem',
                  display: 'flex', gap: '2rem',
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {socials.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    style={{ color: '#c0c0b0', textDecoration: 'none', transition: 'color 0.3s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#d2ff00'}
                    onMouseLeave={e => e.currentTarget.style.color = '#c0c0b0'}
                  >
                    {s.label}
                  </a>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .menu-photo-side {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;