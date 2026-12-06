import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from 'react';

const EasterEggActionsContext = createContext(null);
const EasterEggTelemetryContext = createContext(null);

export const EasterEggProvider = ({ children }) => {
  const [avatarClickCount, setAvatarClickCount] = useState(0);
  const [logoClickCount, setLogoClickCount] = useState(0);
  const [idleTime, setIdleTime] = useState(0);
  const [mouseVelocity, setMouseVelocity] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [sectionsViewed, setSectionsViewed] = useState(() => {
    try {
      const saved = localStorage.getItem('easterEggSectionsViewed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [mutationStage, setMutationStage] = useState(() => {
    try {
      const saved = localStorage.getItem('easterEggMutationStage');
      return saved !== null ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });
  const [modifierKeys, setModifierKeys] = useState({
    ctrl: false,
    shift: false,
    alt: false,
    meta: false,
  });

  const hotkeysRef = useRef([]);
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  const lastMoveTimeRef = useRef(0);
  const idleTimeRef = useRef(0);
  const rafPendingRef = useRef(false);
  const pendingEventRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('easterEggSectionsViewed', JSON.stringify(sectionsViewed));
    } catch {
      // ignore storage errors
    }
  }, [sectionsViewed]);

  useEffect(() => {
    try {
      localStorage.setItem('easterEggMutationStage', mutationStage.toString());
    } catch {
      // ignore storage errors
    }
  }, [mutationStage]);

  const resetIdleTime = useCallback(() => {
    idleTimeRef.current = 0;
    setIdleTime((prev) => (prev === 0 ? prev : 0));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (document.hidden) return;
      idleTimeRef.current += 1;
      setIdleTime(idleTimeRef.current);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const processMouseMove = () => {
      rafPendingRef.current = false;
      const coords = pendingEventRef.current;
      if (!coords) return;

      const now = performance.now();
      const lastTime = lastMoveTimeRef.current;
      if (lastTime > 0) {
        const dt = (now - lastTime) / 1000;
        if (dt > 0) {
          const dx = coords.x - lastMousePosRef.current.x;
          const dy = coords.y - lastMousePosRef.current.y;
          const velocity = Math.sqrt(dx * dx + dy * dy) / dt;
          setMouseVelocity(velocity);
        }
      }
      lastMousePosRef.current = coords;
      lastMoveTimeRef.current = now;
      setMousePos(coords);
    };

    const handleMouseMove = (e) => {
      if (idleTimeRef.current !== 0) {
        idleTimeRef.current = 0;
        setIdleTime(0);
      }
      pendingEventRef.current = { x: e.clientX, y: e.clientY };
      if (!rafPendingRef.current) {
        rafPendingRef.current = true;
        requestAnimationFrame(processMouseMove);
      }
    };

    const handleKeyDown = (e) => {
      if (idleTimeRef.current !== 0) {
        idleTimeRef.current = 0;
        setIdleTime(0);
      }
      setModifierKeys({
        ctrl: e.ctrlKey,
        shift: e.shiftKey,
        alt: e.altKey,
        meta: e.metaKey,
      });

      hotkeysRef.current.forEach(({ ctrl, shift, alt, meta, key, callback }) => {
        if (
          ctrl === e.ctrlKey &&
          shift === e.shiftKey &&
          alt === e.altKey &&
          meta === e.metaKey &&
          key === e.key.toLowerCase()
        ) {
          callback(e);
        }
      });
    };

    const handleKeyUp = (e) => {
      setModifierKeys({
        ctrl: e.ctrlKey,
        shift: e.shiftKey,
        alt: e.altKey,
        meta: e.metaKey,
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Observe sections lazily after initial paint
  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'projects', 'hackathons', 'education', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            setSectionsViewed((prev) =>
              prev.includes(sectionId) ? prev : [...prev, sectionId]
            );
          }
        });
      },
      { threshold: 0.1 }
    );

    const attach = () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    };

    attach();
    const timer = setTimeout(attach, 300);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const incrementAvatarClick = useCallback(() => {
    setAvatarClickCount((prev) => prev + 1);
  }, []);

  const incrementLogoClick = useCallback(() => {
    setLogoClickCount((prev) => prev + 1);
  }, []);

  const registerHotkey = useCallback(({ ctrl, shift, alt, meta, key }, callback) => {
    const entry = {
      ctrl: !!ctrl,
      shift: !!shift,
      alt: !!alt,
      meta: !!meta,
      key: key.toLowerCase(),
      callback,
    };
    hotkeysRef.current = [...hotkeysRef.current, entry];
    return () => {
      hotkeysRef.current = hotkeysRef.current.filter((h) => h !== entry);
    };
  }, []);

  // Stable actions context so main UI sections do NOT re-render on idle/mousemove
  const actionsValue = useMemo(
    () => ({
      avatarClickCount,
      logoClickCount,
      incrementAvatarClick,
      incrementLogoClick,
      resetIdleTime,
      setSectionsViewed,
      setMutationStage,
      registerHotkey,
    }),
    [
      avatarClickCount,
      logoClickCount,
      incrementAvatarClick,
      incrementLogoClick,
      resetIdleTime,
      registerHotkey,
    ]
  );

  const telemetryValue = useMemo(
    () => ({
      ...actionsValue,
      idleTime,
      mouseVelocity,
      mousePos,
      sectionsViewed,
      mutationStage,
      modifierKeys,
    }),
    [
      actionsValue,
      idleTime,
      mouseVelocity,
      mousePos,
      sectionsViewed,
      mutationStage,
      modifierKeys,
    ]
  );

  return (
    <EasterEggActionsContext.Provider value={actionsValue}>
      <EasterEggTelemetryContext.Provider value={telemetryValue}>
        {children}
      </EasterEggTelemetryContext.Provider>
    </EasterEggActionsContext.Provider>
  );
};

export const useEasterEggActions = () => {
  const context = useContext(EasterEggActionsContext);
  if (!context) {
    throw new Error('useEasterEggActions must be used within an EasterEggProvider');
  }
  return context;
};

export const useEasterEgg = () => {
  const context = useContext(EasterEggTelemetryContext);
  if (!context) {
    throw new Error('useEasterEgg must be used within an EasterEggProvider');
  }
  return context;
};
