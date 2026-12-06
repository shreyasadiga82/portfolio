import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const BlackHole = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return;

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Hidden anomaly');
    dot.style.position = 'absolute';
    dot.style.right = '24px';
    dot.style.top = '50%';
    dot.style.transform = 'translateY(-50%)';
    dot.style.width = '7px';
    dot.style.height = '7px';
    dot.style.padding = '0';
    dot.style.background = 'rgba(255, 255, 255, 0.12)';
    dot.style.borderRadius = '50%';
    dot.style.border = '1px solid rgba(210, 255, 0, 0.25)';
    dot.style.zIndex = '10';
    dot.style.cursor = 'pointer';

    let navTimeout = null;
    let resetTimeout = null;

    const handleClick = (e) => {
      e.preventDefault();
      e.stopPropagation();

      const clickX = e.clientX || window.innerWidth / 2;
      const clickY = e.clientY || window.innerHeight / 2;
      const appContainer = document.querySelector('.app-container');

      if (appContainer) {
        appContainer.style.transformOrigin = `${clickX}px ${clickY}px`;
        appContainer.style.transition =
          'transform 1.2s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.6s ease';
        appContainer.style.transform = 'scale(0.1) rotate(720deg)';
        appContainer.style.opacity = '0';
      }

      navTimeout = window.setTimeout(() => {
        if (appContainer) {
          appContainer.style.transition = '';
          appContainer.style.transform = '';
          appContainer.style.transformOrigin = '';
          appContainer.style.opacity = '';
        }
        navigate('/secret-lab');
      }, 450);

      resetTimeout = window.setTimeout(() => {
        if (appContainer) {
          appContainer.style.transition = '';
          appContainer.style.transform = '';
          appContainer.style.transformOrigin = '';
          appContainer.style.opacity = '';
        }
      }, 1500);
    };

    dot.addEventListener('click', handleClick);
    footer.appendChild(dot);

    return () => {
      if (navTimeout) window.clearTimeout(navTimeout);
      if (resetTimeout) window.clearTimeout(resetTimeout);
      dot.removeEventListener('click', handleClick);
      if (dot.parentNode) {
        dot.parentNode.removeChild(dot);
      }
    };
  }, [navigate, location.pathname]);

  return null;
};

export default BlackHole;
