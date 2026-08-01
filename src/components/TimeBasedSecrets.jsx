import React, { useEffect, useState } from 'react';
import { useEasterEgg } from '../context/EasterEggProvider';

// BIRTHDAY CONSTANT - replace with actual birthday (MM-DD format)
const BIRTHDAY = '05-15'; // May 15th - placeholder, user will replace

const TimeBasedSecrets = () => {
  const [timeEffect, setTimeEffect] = useState(null);

  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const month = now.getMonth() + 1; // January is 0
      const day = now.getDate();
      const dateString = `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

      // Check for birthday
      if (dateString === BIRTHDAY) {
        setTimeEffect('birthday');
        return;
      }

      // Check for New Year's Day
      if (month === 1 && day === 1) {
        setTimeEffect('newyear');
        return;
      }

      // Check for exactly midnight (00:00)
      if (hours === 0 && minutes === 0) {
        setTimeEffect('midnight');
        return;
      }

      // Check for 4:04 (both AM and PM)
      if ((hours === 4 && minutes === 4) || (hours === 16 && minutes === 4)) {
        setTimeEffect('fourohfour');
        return;
      }

      // No special time effect
      setTimeEffect(null);
    };

    // Check on load
    checkTime();

    // Check every minute to catch time-based events
    const interval = setInterval(checkTime, 60000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (timeEffect === 'midnight') {
      activateHorrorMode();
    } else if (timeEffect === 'fourohfour') {
      show404Banner();
    } else if (timeEffect === 'newyear') {
      showFireworks();
    } else if (timeEffect === 'birthday') {
      showBirthdayMessage();
    }

    return () => {
      // Cleanup functions will be called when effect re-runs or component unmounts
      cleanupHorrorMode();
      cleanup404Banner();
      cleanupFireworks();
      cleanupBirthdayMessage();
    };
  }, [timeEffect]);

  const activateHorrorMode = () => {
    // Create desaturated filter
    const html = document.documentElement;
    html.style.filter = 'grayscale(80%) contrast(1.2)';

    // Add flicker effect
    let flickerInterval;
    const flicker = () => {
      // Randomly adjust opacity for flicker effect
      if (Math.random() < 0.1) {
        document.body.style.opacity = '0.8';
      } else {
        document.body.style.opacity = '1';
      }
    };

    flickerInterval = setInterval(flicker, 100);

    // Add horror-themed cursor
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

    // Update cursor position on mouse move
    const updateCursor = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    window.addEventListener('mousemove', updateCursor);

    // Store cleanup function
    window.__horrorModeCleanup = () => {
      clearInterval(flickerInterval);
      html.style.filter = '';
      document.body.style.opacity = '1';
      const cursorEl = document.querySelector('[style*="position: fixed"][style*="width: 20px"]');
      if (cursorEl) cursorEl.remove();
      window.removeEventListener('mousemove', updateCursor);
      delete window.__horrorModeCleanup;
    };
  };

  const cleanupHorrorMode = () => {
    if (window.__horrorModeCleanup) {
      window.__horrorModeCleanup();
    }
  };

  const show404Banner = () => {
    const banner = document.createElement('div');
    banner.textContent = '404 TIME - REALITY NOT FOUND';
    banner.style.position = 'fixed';
    banner.style.top = '20px';
    banner.style.left = '50%';
    banner.style.transform = 'translateX(-50%)';
    banner.style.background = 'rgba(0, 0, 0, 0.8)';
    banner.style.border = '2px solid #ff0000';
    banner.style.color = '#ff0000';
    banner.style.fontFamily = "'Orbitron', monospace";
    banner.style.fontSize = '2rem';
    banner.style.fontWeight = '800';
    banner.style.padding = '16px 32px';
    banner.style.borderRadius = '8px';
    banner.style.zIndex = '9999';
    banner.style.textAlign = 'center';
    banner.style.letterSpacing = '2px';
    banner.style.textShadow = '0 0 10px rgba(255, 0, 0, 0.5)';
    banner.style.boxShadow = '0 0 20px rgba(255, 0, 0, 0.3)';

    // Add glitch animation
    banner.style.animation = 'glitch 2s infinite';

    document.body.appendChild(banner);

    // Add style for animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes glitch {
        0% { text-shadow: 0 0 0 #ff0000, 0 0 0 #0000ff; }
        20% { text-shadow: -2px 0 0 #ff0000, 2px 0 0 #0000ff; }
        40% { text-shadow: -3px 0 0 #ff0000, 3px 0 0 #0000ff; }
        60% { text-shadow: 3px 0 0 #ff0000, -3px 0 0 #0000ff; }
        80% { text-shadow: 2px 0 0 #ff0000, -2px 0 0 #0000ff; }
        100% { text-shadow: 0 0 0 #ff0000, 0 0 0 #0000ff; }
      }
    `;
    document.head.appendChild(style);

    // Store cleanup
    window.__404BannerCleanup = () => {
      banner.remove();
      style.remove();
      delete window.__404BannerCleanup;
    };
  };

  const cleanup404Banner = () => {
    if (window.__404BannerCleanup) {
      window.__404BannerCleanup();
    }
  };

  const showFireworks = () => {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);

    // Simple fireworks effect
    const ctx = canvas.getContext('2d');
    const particles = [];

    // Resize canvas to match window
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Create particles
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        color: `hsl(${Math.random() * 360}, 80%, 50%)`,
        speedX: (Math.random() - 0.5) * 4,
        speedY: (Math.random() - 0.5) * 4,
        alpha: 1
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Update position
        p.x += p.speedX;
        p.y += p.speedY;

        // Fade out
        p.alpha -= 0.01;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color.replace(')', ', ' + p.alpha + ')').replace('rgb(', 'rgba(')}`;
        ctx.fill();

        // Remove if faded
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          i--;
        }
      }

      // Add new particles occasionally
      if (Math.random() < 0.3) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2 + 1,
          color: `hsl(${Math.random() * 360}, 80%, 50%)`,
          speedX: (Math.random() - 0.5) * 4,
          speedY: (Math.random() - 0.5) * 4,
          alpha: 1
        });
      }

      requestAnimationFrame(animate);
    };

    animate();

    // Store cleanup
    window.__fireworksCleanup = () => {
      canvas.remove();
      window.removeEventListener('resize', resizeCanvas);
      delete window.__fireworksCleanup;
    };
  };

  const cleanupFireworks = () => {
    if (window.__fireworksCleanup) {
      window.__fireworksCleanup();
    }
  };

  const showBirthdayMessage = () => {
    const banner = document.createElement('div');
    banner.innerHTML = `
      <div style="text-align: center; padding: 20px;">
        <h1 style="color: #ff00ff; font-family: 'Outfit', sans-serif; margin-bottom: 10px;">
          HAPPY BIRTHDAY! 🎉
        </h1>
        <p style="color: #ff00ff; font-size: 1.2rem; max-width: 500px; line-height: 1.5;">
          Today is special! Enjoy some extra confetti and celebration!
        </p>
      </div>
    `;
    banner.style.position = 'fixed';
    banner.style.top = '0';
    banner.style.left = '0';
    banner.style.width = '100%';
    banner.style.height = '100%';
    banner.style.background = 'rgba(0, 0, 0, 0.8)';
    banner.style.display = 'flex';
    banner.style.flexDirection = 'column';
    banner.style.alignItems = 'center';
    banner.style.justifyContent = 'center';
    banner.style.zIndex = '9999';
    banner.style.color = '#ff00ff';

    // Add confetti effect
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.innerHTML = '🎉🎊🥳🎂✨';
      confetti.style.position = 'fixed';
      confetti.style.top = '20%';
      confetti.style.left = '50%';
      confetti.style.transform = 'translateX(-50%)';
      confetti.style.fontSize = '3rem';
      confetti.style.zIndex = '10000';
      confetti.style.animation = 'floatUp 5s ease-out infinite';
      document.body.appendChild(confetti);

      const style = document.createElement('style');
      style.textContent = `
        @keyframes floatUp {
          0% { transform: translateX(-50%) translateY(0); opacity: 1; }
          100% { transform: translateX(-50%) translateY(-100vh); opacity: 0; }
        }
      `;
      document.head.appendChild(style);

      // Cleanup confetti after animation
      setTimeout(() => {
        confetti.remove();
        style.remove();
      }, 5000);
    }, 1000);

    document.body.appendChild(banner);

    // Store cleanup
    window.__birthdayCleanup = () => {
      banner.remove();
      const confetti = document.querySelector('[style*="animation: floatUp"]');
      if (confetti) confetti.remove();
      const style = document.querySelector('style');
      if (style && style.textContent.includes('floatUp')) style.remove();
      delete window.__birthdayCleanup;
    };
  };

  const cleanupBirthdayMessage = () => {
    if (window.__birthdayCleanup) {
      window.__birthdayCleanup();
    }
  };

  return null; // We're handling everything in useEffect
};

export default TimeBasedSecrets;