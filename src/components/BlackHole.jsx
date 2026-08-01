import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEasterEgg } from '../context/EasterEggProvider';

const BlackHole = () => {
  const navigate = useNavigate();
  const { incrementLogoClick } = useEasterEgg(); // Not used but shows we can access context if needed

  useEffect(() => {
    // Create the black hole dot
    const dot = document.createElement('div');
    dot.style.position = 'fixed';
    dot.style.width = '5px';
    dot.style.height = '5px';
    dot.style.background = 'rgba(255, 255, 255, 0.1)';
    dot.style.borderRadius = '50%';
    dot.style.border = '1px solid rgba(210, 255, 0, 0.2)';
    dot.style.zIndex = '1000';
    dot.style.pointerEvents = 'all';
    dot.style.cursor = 'pointer';

    // Position it in the footer - we'll need to calculate this dynamically
    // For now, we'll position it and update position on resize/scroll
    const updatePosition = () => {
      // Find the footer element
      const footer = document.querySelector('footer');
      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        // Position it toward the right side of the footer, vertically centered
        dot.style.left = `${footerRect.right - 30}px`;
        dot.style.top = `${footerRect.top + footerRect.height / 2 - 2.5}px`;
      }
    };

    // Set initial position
    updatePosition();

    // Update position on resize and scroll
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition);

    // Add click handler
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      // Get the click position relative to viewport
      const clickX = e.clientX;
      const clickY = e.clientY;

      // Create a container for the entire page content to animate
      const appContainer = document.querySelector('.app-container') || document.body;

      // Set transform origin to click point
      appContainer.style.transformOrigin = `${clickX}px ${clickY}px`;

      // Add the shrinking/spiraling animation
      appContainer.style.transition = 'transform 2s cubic-bezier(0.25, 0.8, 0.25, 1)';
      appContainer.style.transform = 'translate(-50%, -50%) scale(0.1) rotate(720deg)';
      appContainer.style.opacity = '0';

      // Navigate after animation starts
      setTimeout(() => {
        navigate('/secret-lab');
      }, 500);
    });

    document.body.appendChild(dot);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition);
      document.body.removeChild(dot);
    };
  }, [navigate]);

  return null; // We're manipulating the DOM directly
};

export default BlackHole;