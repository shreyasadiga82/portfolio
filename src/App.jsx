import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Hackathons from './components/Hackathons';
import Education from './components/Education';
import Contact from './components/Contact';
import { useEasterEggActions } from './context/EasterEggProvider';
import { useSmoothScroll } from './context/SmoothScrollProvider';

const CustomCursor = lazy(() => import('./components/CustomCursor'));
const MousePersonality = lazy(() => import('./components/MousePersonality'));
const WebsiteWatchesYou = lazy(() => import('./components/WebsiteWatchesYou'));
const RainMode = lazy(() => import('./components/RainMode'));
const SecretKeyboardCommands = lazy(() => import('./components/SecretKeyboardCommands'));
const FakeBug = lazy(() => import('./components/FakeBug'));
const TimeBasedSecrets = lazy(() => import('./components/TimeBasedSecrets'));
const PasswordVault = lazy(() => import('./components/PasswordVault'));
const MutationMode = lazy(() => import('./components/MutationMode'));
const HiddenBoss = lazy(() => import('./components/HiddenBoss'));
const BlackHole = lazy(() => import('./components/BlackHole'));
const SecretLab = lazy(() => import('./components/SecretLab'));

function App() {
  const { incrementAvatarClick } = useEasterEggActions();
  const { scrollTo } = useSmoothScroll();
  const [eggsMounted, setEggsMounted] = useState(false);

  useEffect(() => {
    let idleId;
    let timeoutId;
    const mountEggs = () => setEggsMounted(true);

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(mountEggs, { timeout: 1500 });
    } else {
      timeoutId = window.setTimeout(mountEggs, 600);
    }

    return () => {
      if (idleId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  const handleFooterAnchor = (e, href) => {
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <div className="app-container" style={{ position: 'relative' }}>
      {eggsMounted && (
        <Suspense fallback={null}>
          <CustomCursor />
          <MousePersonality />
          <WebsiteWatchesYou />
          <RainMode />
          <SecretKeyboardCommands />
          <FakeBug />
          <TimeBasedSecrets />
          <PasswordVault />
          <MutationMode />
          <HiddenBoss />
          <BlackHole />
        </Suspense>
      )}

      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <main id="main-content">
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Hackathons />
                <Education />
                <Contact />
              </main>

              {/* Footer — Lando Norris style with centered portrait, pages & socials */}
              <footer
                style={{
                  background: '#111110',
                  position: 'relative',
                  overflow: 'hidden',
                  padding: '0',
                }}
              >
                {/* Big statement */}
                <div
                  style={{
                    padding: 'clamp(3rem, 6vw, 5rem) clamp(2rem, 5vw, 4rem)',
                    textAlign: 'center',
                    position: 'relative',
                    zIndex: 2,
                  }}
                >
                  <motion.h2
                    initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
                    whileInView={{ opacity: 1, clipPath: 'inset(0 0 0 0)' }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontWeight: 900,
                      fontSize: 'clamp(2rem, 6vw, 5rem)',
                      textTransform: 'uppercase',
                      color: '#e8e4df',
                      lineHeight: 1.1,
                      letterSpacing: '-0.02em',
                      marginBottom: '1rem',
                    }}
                  >
                    ALWAYS <em style={{ fontStyle: 'italic', color: '#d2ff00' }}>BUILDING</em>
                    <br />
                    THE FUTURE.
                  </motion.h2>

                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontStyle: 'italic',
                      fontSize: '2rem',
                      color: '#d2ff00',
                      marginTop: '1rem',
                    }}
                  >
                    SA
                  </div>
                </div>

                {/* Footer content with columns */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    gap: '2rem',
                    padding: '2rem clamp(2rem, 5vw, 4rem)',
                    borderTop: '1px solid rgba(232,228,223,0.08)',
                  }}
                >
                  {/* Pages */}
                  <div>
                    <div
                      style={{
                        fontFamily: "'Space Grotesk', monospace",
                        fontSize: '0.65rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        color: '#8a8a7a',
                        marginBottom: '0.75rem',
                      }}
                    >
                      PAGES
                    </div>
                    <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      {['HOME', 'ABOUT', 'PROJECTS', 'HACKATHONS', 'EDUCATION', 'CONTACT'].map(
                        (link) => {
                          const href = `#${link === 'HOME' ? 'hero' : link.toLowerCase()}`;
                          return (
                            <a
                              key={link}
                              href={href}
                              onClick={(e) => handleFooterAnchor(e, href)}
                              style={{
                                fontFamily: "'Outfit', sans-serif",
                                fontWeight: 800,
                                fontSize: 'clamp(0.85rem, 1.2vw, 1rem)',
                                textTransform: 'uppercase',
                                color: '#e8e4df',
                                textDecoration: 'none',
                                transition: 'color 0.3s',
                                lineHeight: 1.6,
                              }}
                            >
                              {link}
                            </a>
                          );
                        }
                      )}
                    </nav>
                  </div>

                  {/* Center — portrait image */}
                  <div
                    style={{
                      flex: '0 0 auto',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      maxWidth: '200px',
                    }}
                  >
                    <img
                      src="/shreyas_portrait.png?v=2"
                      alt="Shreyas Adiga"
                      onClick={incrementAvatarClick}
                      style={{
                        width: '160px',
                        height: '200px',
                        objectFit: 'cover',
                        objectPosition: 'center top',
                        filter: 'contrast(1.05)',
                        mixBlendMode: 'multiply',
                        cursor: 'pointer',
                      }}
                    />
                  </div>

                  {/* Socials */}
                  <div style={{ textAlign: 'right' }}>
                    <div
                      style={{
                        fontFamily: "'Space Grotesk', monospace",
                        fontSize: '0.65rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        color: '#8a8a7a',
                        marginBottom: '0.75rem',
                      }}
                    >
                      FOLLOW ON
                    </div>
                    <nav
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.35rem',
                        alignItems: 'flex-end',
                      }}
                    >
                      {[
                        { label: 'GITHUB', href: 'https://github.com/shreyasadiga82' },
                        {
                          label: 'LINKEDIN',
                          href: 'https://linkedin.com/in/shreyas-adiga-2b5345384',
                        },
                        { label: 'EMAIL', href: 'mailto:shreyasadiga82@gmail.com' },
                      ].map((s) => (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontWeight: 800,
                            fontSize: 'clamp(0.85rem, 1.2vw, 1rem)',
                            textTransform: 'uppercase',
                            color: '#e8e4df',
                            textDecoration: 'none',
                            transition: 'color 0.3s',
                            lineHeight: 1.6,
                          }}
                        >
                          {s.label}
                        </a>
                      ))}
                    </nav>
                  </div>

                  {/* Business Enquiries CTA */}
                  <div
                    style={{
                      textAlign: 'center',
                      padding: '1.5rem',
                      borderTop: '1px solid rgba(232,228,223,0.08)',
                    }}
                  >
                    <a
                      href="#contact"
                      onClick={(e) => handleFooterAnchor(e, '#contact')}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: '#d2ff00',
                        color: '#1a1a18',
                        fontFamily: "'Outfit', sans-serif",
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        padding: '0.7rem 1.8rem',
                        textDecoration: 'none',
                      }}
                    >
                      BUSINESS ENQUIRIES ↗
                    </a>
                  </div>

                  {/* Bottom bar */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '1rem clamp(2rem, 5vw, 4rem)',
                      borderTop: '1px solid rgba(232,228,223,0.08)',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.7rem',
                      color: '#6a6a60',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                    }}
                  >
                    <span>© {new Date().getFullYear()} Shreyas Adiga. All rights reserved.</span>
                    <span style={{ color: '#8a8a7a' }}>DESIGNED WITH PASSION</span>
                  </div>
                </div>
              </footer>
            </>
          }
        />
        <Route
          path="/secret-lab"
          element={
            <Suspense fallback={null}>
              <SecretLab />
            </Suspense>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
