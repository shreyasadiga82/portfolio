import React, { useEffect, useState } from 'react';

// TODO(shreyas): Replace with actual birthday in MM-DD format
const BIRTHDAY = '05-15';

const TimeBasedSecrets = () => {
  const [timeEffect, setTimeEffect] = useState(null);

  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const month = now.getMonth() + 1;
      const day = now.getDate();
      const dateString = `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

      if (dateString === BIRTHDAY) {
        setTimeEffect('birthday');
        return;
      }
      if (month === 1 && day === 1) {
        setTimeEffect('newyear');
        return;
      }
      if (hours === 0 && minutes === 0) {
        setTimeEffect('midnight');
        return;
      }
      if ((hours === 4 && minutes === 4) || (hours === 16 && minutes === 4)) {
        setTimeEffect('fourohfour');
        return;
      }
      setTimeEffect(null);
    };

    checkTime();
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (timeEffect === 'midnight') {
      return activateHorrorMode();
    }
    if (timeEffect === 'fourohfour') {
      return show404Banner();
    }
    if (timeEffect === 'newyear') {
      return showFireworks();
    }
    if (timeEffect === 'birthday') {
      return showBirthdayMessage();
    }
    return undefined;
  }, [timeEffect]);

  return null;
};

function activateHorrorMode() {
  const html = document.documentElement;
  html.style.filter = 'grayscale(80%) contrast(1.2)';

  const flickerInterval = setInterval(() => {
    if (document.hidden) return;
    document.body.style.opacity = Math.random() < 0.1 ? '0.8' : '1';
  }, 150);

  const cursor = document.createElement('div');
  cursor.style.position = 'fixed';
  cursor.style.width = '20px';
  cursor.style.height = '20px';
  cursor.style.borderRadius = '50%';
  cursor.style.background = 'rgba(255, 0, 0, 0.7)';
  cursor.style.pointerEvents = 'none';
  cursor.style.zIndex = '9999';
  cursor.style.border = '2px solid #ff0000';
  document.body.appendChild(cursor);

  const updateCursor = (e) => {
    cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  };
  cursor.style.left = '0';
  cursor.style.top = '0';

  window.addEventListener('mousemove', updateCursor, { passive: true });

  return () => {
    clearInterval(flickerInterval);
    html.style.filter = '';
    document.body.style.opacity = '';
    if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
    window.removeEventListener('mousemove', updateCursor);
  };
}

function show404Banner() {
  const banner = document.createElement('div');
  banner.textContent = '404 TIME - REALITY NOT FOUND';
  banner.style.position = 'fixed';
  banner.style.top = '20px';
  banner.style.left = '50%';
  banner.style.transform = 'translateX(-50%)';
  banner.style.background = 'rgba(0, 0, 0, 0.85)';
  banner.style.border = '2px solid #ff0000';
  banner.style.color = '#ff0000';
  banner.style.fontFamily = "'Space Grotesk', monospace";
  banner.style.fontSize = '1.5rem';
  banner.style.fontWeight = '800';
  banner.style.padding = '12px 24px';
  banner.style.borderRadius = '8px';
  banner.style.zIndex = '9999';
  banner.style.textAlign = 'center';
  banner.style.letterSpacing = '2px';

  const style = document.createElement('style');
  style.textContent = `
    @keyframes timeGlitch {
      0%, 100% { text-shadow: 0 0 0 #ff0000, 0 0 0 #0000ff; }
      25% { text-shadow: -2px 0 0 #ff0000, 2px 0 0 #0000ff; }
      50% { text-shadow: 3px 0 0 #ff0000, -3px 0 0 #0000ff; }
      75% { text-shadow: 2px 0 0 #ff0000, -2px 0 0 #0000ff; }
    }
  `;
  banner.style.animation = 'timeGlitch 2s infinite';
  document.head.appendChild(style);
  document.body.appendChild(banner);

  return () => {
    if (banner.parentNode) banner.parentNode.removeChild(banner);
    if (style.parentNode) style.parentNode.removeChild(style);
  };
}

function showFireworks() {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  const particles = [];
  let width = window.innerWidth;
  let height = window.innerHeight;
  let rafId = null;

  const resizeCanvas = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resizeCanvas();

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 1,
      hue: Math.floor(Math.random() * 360),
      speedX: (Math.random() - 0.5) * 4,
      speedY: (Math.random() - 0.5) * 4,
      alpha: 1,
    });
  }

  const animate = () => {
    if (document.hidden) {
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.speedX;
      p.y += p.speedY;
      p.alpha -= 0.01;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 80%, 55%, ${p.alpha})`;
      ctx.fill();
    }

    if (particles.length < 100 && Math.random() < 0.3) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 1,
        hue: Math.floor(Math.random() * 360),
        speedX: (Math.random() - 0.5) * 4,
        speedY: (Math.random() - 0.5) * 4,
        alpha: 1,
      });
    }

    rafId = requestAnimationFrame(animate);
  };

  const handleVisibilityChange = () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      rafId = requestAnimationFrame(animate);
    }
  };

  window.addEventListener('resize', resizeCanvas, { passive: true });
  document.addEventListener('visibilitychange', handleVisibilityChange);
  rafId = requestAnimationFrame(animate);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resizeCanvas);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
  };
}

function showBirthdayMessage() {
  const banner = document.createElement('div');
  banner.innerHTML = `
    <div style="text-align: center; padding: 20px;">
      <h1 style="color: #d2ff00; font-family: 'Outfit', sans-serif; margin-bottom: 10px;">
        HAPPY BIRTHDAY! 🎉
      </h1>
      <p style="color: #e8e4df; font-size: 1.1rem; max-width: 500px; line-height: 1.5;">
        Today is special! Enjoy some extra confetti and celebration!
      </p>
      <p style="color: #8a8a7a; font-size: 0.85rem; margin-top: 12px;">(Click anywhere to dismiss)</p>
    </div>
  `;
  banner.style.position = 'fixed';
  banner.style.inset = '0';
  banner.style.background = 'rgba(0, 0, 0, 0.85)';
  banner.style.display = 'flex';
  banner.style.alignItems = 'center';
  banner.style.justifyContent = 'center';
  banner.style.zIndex = '9999';
  banner.style.cursor = 'pointer';
  banner.addEventListener('click', () => {
    banner.remove();
  });
  document.body.appendChild(banner);

  return () => {
    if (banner.parentNode) banner.parentNode.removeChild(banner);
  };
}

export default TimeBasedSecrets;
