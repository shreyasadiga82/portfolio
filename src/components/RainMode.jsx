import React, { useEffect, useRef } from 'react';
import { useEasterEgg } from '../context/EasterEggProvider';

const RainMode = () => {
  const { idleTime, resetIdleTime } = useEasterEgg();
  const idleTimeRef = useRef(idleTime);
  const resetIdleTimeRef = useRef(resetIdleTime);

  // Update refs when values change
  useEffect(() => {
    idleTimeRef.current = idleTime;
  }, [idleTime]);

  useEffect(() => {
    resetIdleTimeRef.current = resetIdleTime;
  }, [resetIdleTime]);

  useEffect(() => {
    // Create rain container
    const rainContainer = document.createElement('div');
    rainContainer.style.position = 'fixed';
    rainContainer.style.top = '0';
    rainContainer.style.left = '0';
    rainContainer.style.width = '100%';
    rainContainer.style.height = '100%';
    rainContainer.style.pointerEvents = 'none';
    rainContainer.style.zIndex = '9998';
    rainContainer.style.overflow = 'hidden';
    rainContainer.style.display = 'none';
    rainContainer.style.background = 'rgba(0, 0, 0, 0.3)';

    // Add label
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

    // Create canvas for rain
    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    rainContainer.appendChild(canvas);

    document.body.appendChild(rainContainer);

    // Rain animation
    const ctx = canvas.getContext('2d');
    const drops = [];

    // Initialize raindrops
    for (let i = 0; i < 100; i++) {
      drops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: Math.random() * 20 + 10,
        speed: Math.random() * 5 + 2,
        opacity: Math.random() * 0.5 + 0.3
      });
    }

    let animationFrameId = null;

    function drawRain() {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw raindrops
      ctx.strokeStyle = 'rgba(210, 255, 0, 0.3)';
      ctx.lineWidth = 1.5;

      drops.forEach(drop => {
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x, drop.y + drop.length);
        ctx.stroke();

        // Move drop
        drop.y += drop.speed;

        // Reset if off screen
        if (drop.y > canvas.height) {
          drop.y = -drop.length;
          drop.x = Math.random() * canvas.width;
        }
      });

      animationFrameId = requestAnimationFrame(drawRain);
    }

    // Start animation
    const startRain = () => {
      rainContainer.style.display = 'block';
      drawRain();
    };

    const stopRain = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      rainContainer.style.display = 'none';
    };

    // Watch for idle time
    const checkIdle = () => {
      if (idleTimeRef.current >= 30) {
        startRain();
      } else {
        stopRain();
      }
    };

    const interval = setInterval(checkIdle, 1000);

    // Exit rain mode on mouse movement
    const handleMouseMove = () => {
      if (idleTimeRef.current >= 30) {
        resetIdleTimeRef.current(); // Reset idle timer
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('keydown', handleMouseMove);

    // Audio element for rain (volume 0 for now)
    const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-light-rain-loop-27.mp3');
    audio.loop = true;
    audio.volume = 0; // Muted for now as requested

    const playRainSound = () => {
      audio.play().catch(e => console.log('Audio play failed:', e));
    };

    const stopRainSound = () => {
      audio.pause();
    };

    // Update rain sound based on visibility
    const checkAudio = () => {
      if (rainContainer.style.display === 'block') {
        playRainSound();
      } else {
        stopRainSound();
      }
    };

    // Cleanup
    return () => {
      clearInterval(interval);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleMouseMove);
      stopRain();
      stopRainSound();
      document.body.removeChild(rainContainer);
    };
  }, []); // Empty deps because we use refs for values that change

  return null;
};

export default RainMode;