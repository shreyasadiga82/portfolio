import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

const EasterEggContext = createContext();

export const EasterEggProvider = ({ children }) => {
  const [avatarClickCount, setAvatarClickCount] = useState(0);
  const [logoClickCount, setLogoClickCount] = useState(0);
  const [idleTime, setIdleTime] = useState(0);
  const [mouseVelocity, setMouseVelocity] = useState(0); // pixels per second
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [sectionsViewed, setSectionsViewed] = useState([]);
  const [mutationStage, setMutationStage] = useState(0);
  const [modifierKeys, setModifierKeys] = useState({
    ctrl: false,
    shift: false,
    alt: false,
    meta: false,
  });

  // Hotkeys storage: array of { ctrl, shift, alt, meta, key, callback }
  const [hotkeys, setHotkeys] = useState([]);

  // Refs for mouse tracking
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  const lastMoveTimeRef = useRef(0);
  const velocityRef = useRef(0);

  // Idle timer ref
  const idleTimerRef = useRef(null);

  // Load from localStorage
  useEffect(() => {
    try {
      const savedSections = localStorage.getItem('easterEggSectionsViewed');
      if (savedSections) {
        setSectionsViewed(JSON.parse(savedSections));
      }
    } catch (e) {
      console.warn('Failed to load sectionsViewed from localStorage', e);
    }
    try {
      const savedStage = localStorage.getItem('easterEggMutationStage');
      if (savedStage !== null) {
        setMutationStage(parseInt(savedStage, 10));
      }
    } catch (e) {
      console.warn('Failed to load mutationStage from localStorage', e);
    }
  }, []);

  // Save to localStorage when sectionsViewed or mutationStage changes
  useEffect(() => {
    try {
      localStorage.setItem('easterEggSectionsViewed', JSON.stringify(sectionsViewed));
    } catch (e) {
      console.warn('Failed to save sectionsViewed to localStorage', e);
    }
  }, [sectionsViewed]);

  useEffect(() => {
    try {
      localStorage.setItem('easterEggMutationStage', mutationStage.toString());
    } catch (e) {
      console.warn('Failed to save mutationStage to localStorage', e);
    }
  }, [mutationStage]);

  // Reset idle time on mousemove or keydown
  const resetIdleTime = useCallback(() => {
    setIdleTime(0);
    // Clear existing interval
    if (idleTimerRef.current) {
      clearInterval(idleTimerRef.current);
    }
    // Set a new interval to increment idle time every second
    idleTimerRef.current = setInterval(() => {
      setIdleTime((prev) => prev + 1);
    }, 1000);
  }, []);

  // Start idle timer on mount
  useEffect(() => {
    resetIdleTime();
    return () => {
      if (idleTimerRef.current) {
        clearInterval(idleTimerRef.current);
      }
    };
  }, [resetIdleTime]);

  // Mouse move listener for velocity and reset idle time
  const handleMouseMove = useCallback((e) => {
    resetIdleTime();

    const now = performance.now();
    const lastTime = lastMoveTimeRef.current;
    if (lastTime > 0) {
      const dt = (now - lastTime) / 1000; // seconds
      if (dt > 0) {
        const dx = e.clientX - lastMousePosRef.current.x;
        const dy = e.clientY - lastMousePosRef.current.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const velocity = distance / dt; // pixels per second
        velocityRef.current = velocity;
        setMouseVelocity(velocity);
      }
    }
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
    lastMoveTimeRef.current = now;
    setMousePos({ x: e.clientX, y: e.clientY });
  }, [resetIdleTime]);

  // Keydown listener for modifier keys, reset idle time, and hotkeys
  const handleKeyDown = useCallback((e) => {
    resetIdleTime();
    setModifierKeys((prev) => ({
      ctrl: e.ctrlKey,
      shift: e.shiftKey,
      alt: e.altKey,
      meta: e.metaKey,
    }));

    // Check hotkeys
    hotkeys.forEach(({ ctrl, shift, alt, meta, key, callback }) => {
      if (
        ctrl === e.ctrlKey &&
        shift === e.shiftKey &&
        alt === e.altKey &&
        meta === e.metaKey &&
        key.toLowerCase() === e.key.toLowerCase()
      ) {
        callback(e);
      }
    });
  }, [resetIdleTime, hotkeys]);

  // Keyup listener for modifier keys
  const handleKeyUp = useCallback((e) => {
    setModifierKeys((prev) => ({
      ctrl: e.ctrlKey,
      shift: e.shiftKey,
      alt: e.altKey,
      meta: e.metaKey,
    }));
  }, []);

  // Attach event listeners
  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleMouseMove, handleKeyDown, handleKeyUp]);

  // IntersectionObserver for sections
  const observeSections = useCallback(() => {
    const sections = ['hero', 'about', 'skills', 'projects', 'hackathons', 'education', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            setSectionsViewed((prev) => {
              if (!prev.includes(sectionId)) {
                return [...prev, sectionId];
              }
              return prev;
            });
          }
        });
      },
      { threshold: 0.1 } // Trigger when 10% visible
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const obs = observeSections();
    return () => {
      if (obs) obs();
    };
  }, [observeSections]);

  // Expose functions to update click counts
  const incrementAvatarClick = useCallback(() => {
    setAvatarClickCount((prev) => prev + 1);
  }, []);

  const incrementLogoClick = useCallback(() => {
    setLogoClickCount((prev) => prev + 1);
  }, []);

  // Expose function to register hotkeys
  const registerHotkey = useCallback(({ ctrl, shift, alt, meta, key }, callback) => {
    setHotkeys((prev) => [
      ...prev,
      { ctrl, shift, alt, meta, key: key.toLowerCase(), callback },
    ]);
  }, []);

  const value = {
    avatarClickCount,
    logoClickCount,
    idleTime,
    mouseVelocity,
    mousePos,
    sectionsViewed,
    mutationStage,
    modifierKeys,
    incrementAvatarClick,
    incrementLogoClick,
    resetIdleTime,
    setSectionsViewed,
    setMutationStage,
    registerHotkey,
  };

  return (
    <EasterEggContext.Provider value={value}>
      {children}
    </EasterEggContext.Provider>
  );
};

export const useEasterEgg = () => {
  const context = useContext(EasterEggContext);
  if (!context) {
    throw new Error('useEasterEgg must be used within an EasterEggProvider');
  }
  return context;
};