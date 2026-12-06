import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Hackathons from './components/Hackathons';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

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
                <Footer />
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
    </MotionConfig>
  );
}

export default App;
