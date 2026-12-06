import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
} from 'react';
import Lenis from 'lenis';
import { useLocation, useNavigate } from 'react-router-dom';

const SmoothScrollContext = createContext({
  lenis: null,
  reducedMotion: false,
  scrollTo: () => {},
  lockScroll: () => {},
  unlockScroll: () => {},
});

const getHeaderOffset = () => {
  const header = document.querySelector('header');
  return header ? -(header.offsetHeight + 8) : -88;
};

export const SmoothScrollProvider = ({ children }) => {
  const lenisRef = useRef(null);
  const [lenisInstance, setLenisInstance] = useState(null);
  const locksRef = useRef(new Set());
  const location = useLocation();
  const navigate = useNavigate();

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
        setLenisInstance(null);
      }
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      anchors: false,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Respect any locks that were already active before re-init
    if (locksRef.current.size > 0) {
      lenis.stop();
    }

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, [reducedMotion]);

  const scrollTo = useCallback(
    (target, options = {}) => {
      const { offset, immediate = false, updateHash = true } = options;

      // Handle hash links when on another route (e.g. /projects/:slug -> /#projects)
      if (typeof target === 'string' && target.startsWith('#') && location.pathname !== '/') {
        navigate(`/${target}`);
        return;
      }

      const resolvedOffset = offset !== undefined ? offset : getHeaderOffset();

      if (typeof target === 'string' && target.startsWith('#') && updateHash) {
        try {
          window.history.replaceState(null, '', target);
        } catch {
          // Ignore history errors in restricted contexts
        }
      }

      if (target === '#hero' || target === '#top' || target === 0) {
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(0, { immediate });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      const element =
        typeof target === 'string' ? document.querySelector(target) : target;

      if (!element && typeof target !== 'number') return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(element || target, {
          offset: resolvedOffset,
          immediate,
        });
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'auto' });
      } else if (element) {
        const top =
          element.getBoundingClientRect().top + window.scrollY + resolvedOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
      }
    },
    [location.pathname, navigate, reducedMotion]
  );

  // Handle initial hash or hash navigation onto "/"
  useEffect(() => {
    if (location.pathname !== '/') return;
    const hash = location.hash;
    if (!hash) return;

    const timer = setTimeout(() => {
      scrollTo(hash, { immediate: true, updateHash: false });
    }, 60);
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash, scrollTo]);

  const lockScroll = useCallback((source = 'modal') => {
    locksRef.current.add(source);
    if (lenisRef.current) {
      lenisRef.current.stop();
    }
    document.documentElement.classList.add('scroll-locked');
    document.body.style.overflow = 'hidden';
  }, []);

  const unlockScroll = useCallback((source = 'modal') => {
    locksRef.current.delete(source);
    if (locksRef.current.size === 0) {
      document.documentElement.classList.remove('scroll-locked');
      document.body.style.overflow = '';
      if (lenisRef.current) {
        lenisRef.current.start();
      }
    }
  }, []);

  const value = useMemo(
    () => ({
      lenis: lenisInstance,
      reducedMotion,
      scrollTo,
      lockScroll,
      unlockScroll,
    }),
    [lenisInstance, reducedMotion, scrollTo, lockScroll, unlockScroll]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
};

export const useSmoothScroll = () => useContext(SmoothScrollContext);
