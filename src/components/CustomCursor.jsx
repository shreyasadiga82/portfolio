import React, { useEffect, useState, useRef } from 'react';

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100 });
  const hoveredRef = useRef(false);
  const rafRef = useRef(null);

  useEffect(() => {
    const checkCapabilities = () => {
      const finePointer = window.matchMedia?.('(pointer: fine)').matches ?? true;
      const hoverCapable = window.matchMedia?.('(hover: hover)').matches ?? true;
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      setEnabled(finePointer && hoverCapable && !reduced && window.innerWidth >= 768);
    };
    checkCapabilities();
    window.addEventListener('resize', checkCapabilities, { passive: true });
    return () => window.removeEventListener('resize', checkCapabilities);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const syncCursor = () => {
      rafRef.current = null;
      const el = dotRef.current;
      if (!el) return;
      const scale = hoveredRef.current ? 3.5 : 1;
      el.style.transform = `translate3d(${posRef.current.x - 5}px, ${posRef.current.y - 5}px, 0) scale(${scale})`;
      el.style.background = hoveredRef.current ? '#d2ff00' : '#1a1a18';
    };

    const scheduleSync = () => {
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(syncCursor);
      }
    };

    const onMouseMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      scheduleSync();
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive =
        target instanceof Element &&
        Boolean(target.closest('a, button, [role="button"], input, textarea, select'));
      if (hoveredRef.current !== isInteractive) {
        hoveredRef.current = isInteractive;
        scheduleSync();
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 10,
        height: 10,
        borderRadius: '50%',
        background: '#1a1a18',
        pointerEvents: 'none',
        zIndex: 9999,
        mixBlendMode: 'difference',
        transform: 'translate3d(-100px, -100px, 0)',
        transition: 'background 0.2s ease, transform 0.08s ease-out',
      }}
    />
  );
};

export default CustomCursor;
