import React, { useEffect, useRef } from 'react';
import { useEasterEgg } from '../context/EasterEggProvider';

const RainMode = () => {
  const { idleTime, resetIdleTime } = useEasterEgg();
  const idleTimeRef = useRef(idleTime);
  const resetIdleTimeRef = useRef(resetIdleTime);

  useEffect(() => {
    idleTimeRef.current = idleTime;
  }, [idleTime]);

  useEffect(() => {
    resetIdleTimeRef.current = resetIdleTime;
  }, [resetIdleTime]);

  useEffect(() => {
    const rainContainer = document.createElement('div');
    rainContainer.style.position = 'fixed';
    rainContainer.style.inset = '0';
    rainContainer.style.pointerEvents = 'none';
    rainContainer.style.zIndex = '9998';
    rainContainer.style.overflow = 'hidden';
    rainContainer.style.display = 'none';
    rainContainer.style.background = 'rgba(0, 0, 0, 0.35)';

    const label = document.createElement('div');
    label.textContent = 'Focus Mode';
    label.style.position = 'absolute';
    label.style.top = '20px';
    label.style.left = '50%';
    label.style.transform = 'translateX(-50%)';
    label.style.color = '#d2ff00';
    label.style.fontFamily = "'Space Grotesk', monospace";
    label.style.fontSize = '1.2rem';
    label.style.fontWeight = '800';
    label.style.textTransform = 'uppercase';
    label.style.letterSpacing = '0.1em';
    label.style.textShadow = '0 0 8px rgba(210, 255, 0, 0.5)';
    label.style.zIndex = '9999';
    rainContainer.appendChild(label);

    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    rainContainer.appendChild(canvas);
    document.body.appendChild(rainContainer);

    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    const drops = Array.from({ length: 90 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      length: Math.random() * 20 + 10,
      speed: Math.random() * 5 + 2,
    }));

    let animationFrameId = null;
    let isActive = false;

    const drawRain = () => {
      if (!isActive || document.hidden) {
        animationFrameId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = 'rgba(210, 255, 0, 0.3)';
      ctx.lineWidth = 1.5;

      for (let i = 0; i < drops.length; i++) {
        const drop = drops[i];
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x, drop.y + drop.length);
        ctx.stroke();

        drop.y += drop.speed;
        if (drop.y > height) {
          drop.y = -drop.length;
          drop.x = Math.random() * width;
        }
      }

      animationFrameId = requestAnimationFrame(drawRain);
    };

    const startRain = () => {
      if (isActive) return;
      isActive = true;
      rainContainer.style.display = 'block';
      if (!document.hidden && !animationFrameId) {
        animationFrameId = requestAnimationFrame(drawRain);
      }
    };

    const stopRain = () => {
      if (!isActive) return;
      isActive = false;
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      rainContainer.style.display = 'none';
    };

    const handleVisibilityChange = () => {
      if (document.hidden && animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      } else if (!document.hidden && isActive && !animationFrameId) {
        animationFrameId = requestAnimationFrame(drawRain);
      }
    };

    const checkIdle = () => {
      if (idleTimeRef.current >= 30) {
        startRain();
      } else {
        stopRain();
      }
    };

    const interval = setInterval(checkIdle, 1000);

    const handleActivity = () => {
      if (idleTimeRef.current >= 30) {
        resetIdleTimeRef.current();
      }
    };

    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('mousemove', handleActivity, { passive: true });
    window.addEventListener('keydown', handleActivity);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      stopRain();
      if (rainContainer.parentNode) {
        rainContainer.parentNode.removeChild(rainContainer);
      }
    };
  }, []);

  return null;
};

export default RainMode;
