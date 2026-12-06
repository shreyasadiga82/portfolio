import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import NowStrip from './components/NowStrip';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GitHubActivity from './components/GitHubActivity';
import Hackathons from './components/Hackathons';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';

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
const ProjectDetail = lazy(() => import('./components/ProjectDetail'));
const NotFound = lazy(() => import('./components/NotFound'));

function App() {
  const [eggsMounted, setEggsMounted] = useState(false);
  const [cmdkOpen, setCmdkOpen] = useState(false);

  useEffect(() => {
    let mounted = false;
    let idleId;
    let timeoutId;

    const mountEggs = () => {
      if (mounted) return;
      mounted = true;
      setEggsMounted(true);
      window.removeEventListener('pointerdown', mountEggs);
      window.removeEventListener('keydown', mountEggs);
      window.removeEventListener('scroll', mountEggs);
    };

    window.addEventListener('pointerdown', mountEggs, { passive: true, once: true });
    window.addEventListener('keydown', mountEggs, { passive: true, once: true });
    window.addEventListener('scroll', mountEggs, { passive: true, once: true });

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(mountEggs, { timeout: 5500 });
    } else {
      timeoutId = window.setTimeout(mountEggs, 5500);
    }

    return () => {
      window.removeEventListener('pointerdown', mountEggs);
      window.removeEventListener('keydown', mountEggs);
      window.removeEventListener('scroll', mountEggs);
      if (idleId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-container" style={{ position: 'relative' }}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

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

        <Navbar onOpenCommandPalette={() => setCmdkOpen(true)} />
        <CommandPalette open={cmdkOpen} onOpenChange={setCmdkOpen} />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <main id="main-content">
                  <Hero />
                  <NowStrip />
                  <About />
                  <Skills />
                  <Projects />
                  <GitHubActivity />
                  <Hackathons />
                  <Education />
                  <Contact />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/projects/:slug"
            element={
              <Suspense fallback={null}>
                <ProjectDetail />
                <Footer />
              </Suspense>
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
          <Route
            path="*"
            element={
              <Suspense fallback={null}>
                <NotFound />
                <Footer />
              </Suspense>
            }
          />
        </Routes>
      </div>
    </MotionConfig>
  );
}

export default App;
