import React, { useEffect, useRef } from 'react';
import { useEasterEgg } from '../context/EasterEggProvider';

const getObservation = (sections) => {
  if (sections.length === 0) {
    return 'Just getting started? The hero section is looking mighty fine.';
  }

  const hasAbout = sections.includes('about');
  const hasProjects = sections.includes('projects');
  const hasContact = sections.includes('contact');

  if (!hasAbout && sections.length >= 2) {
    return "Hey, you haven't checked out the About section yet. I'm pretty interesting!";
  }
  if (hasProjects && !hasContact && sections.length >= 3) {
    return "You've seen my projects but haven't reached out? I'm friendly, promise!";
  }
  if (hasAbout && hasProjects && !hasContact) {
    return 'You know about me and my work... now how about saying hello?';
  }
  if (sections.length >= 4) {
    return "You've been exploring quite thoroughly! Almost seen everything.";
  }
  if (sections.length === 1 && sections[0] === 'projects') {
    return 'Jumped straight to the projects, eh? Efficient!';
  }

  if (Math.random() < 0.3) {
    const messages = [
      "Taking it all in? Take your time, I'm not going anywhere.",
      "Interesting navigation pattern you've got there.",
      'You seem to be enjoying the exploration.',
      "Every click tells a story. What's yours?",
      'Navigation artisan at work!',
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  return null;
};

const WebsiteWatchesYou = () => {
  const { sectionsViewed } = useEasterEgg();
  const sectionsRef = useRef(sectionsViewed);

  useEffect(() => {
    sectionsRef.current = sectionsViewed;
  }, [sectionsViewed]);

  useEffect(() => {
    const toastContainer = document.createElement('div');
    toastContainer.style.position = 'fixed';
    toastContainer.style.top = '88px';
    toastContainer.style.right = '20px';
    toastContainer.style.zIndex = '9990';
    toastContainer.style.display = 'flex';
    toastContainer.style.flexDirection = 'column';
    toastContainer.style.gap = '10px';
    toastContainer.style.pointerEvents = 'none';
    document.body.appendChild(toastContainer);

    let lastToastTime = 0;
    const MIN_TIME_BETWEEN_TOASTS = 2 * 60 * 1000;
    const MAX_TOASTS_PER_SESSION = 4;
    let toastCount = 0;

    const showToast = (message) => {
      const toast = document.createElement('div');
      toast.style.position = 'relative';
      toast.style.background = 'rgba(26, 26, 24, 0.95)';
      toast.style.border = '1px solid rgba(210, 255, 0, 0.35)';
      toast.style.borderRadius = '8px';
      toast.style.padding = '12px 40px 12px 16px';
      toast.style.color = '#d2ff00';
      toast.style.fontFamily = "'Space Grotesk', monospace";
      toast.style.fontSize = '0.85rem';
      toast.style.lineHeight = '1.5';
      toast.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
      toast.style.transform = 'translateX(120%)';
      toast.style.opacity = '0';
      toast.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
      toast.style.maxWidth = '280px';
      toast.style.pointerEvents = 'auto';

      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.setAttribute('aria-label', 'Dismiss observation');
      closeBtn.textContent = '×';
      closeBtn.style.position = 'absolute';
      closeBtn.style.top = '8px';
      closeBtn.style.right = '8px';
      closeBtn.style.background = 'transparent';
      closeBtn.style.border = 'none';
      closeBtn.style.color = '#d2ff00';
      closeBtn.style.fontSize = '1.2rem';
      closeBtn.style.cursor = 'pointer';
      closeBtn.style.width = '24px';
      closeBtn.style.height = '24px';
      closeBtn.style.display = 'flex';
      closeBtn.style.alignItems = 'center';
      closeBtn.style.justifyContent = 'center';
      closeBtn.style.borderRadius = '50%';

      const removeToast = () => {
        toast.style.transform = 'translateX(120%)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
      };

      closeBtn.addEventListener('click', removeToast);
      toast.appendChild(closeBtn);

      const messageSpan = document.createElement('span');
      messageSpan.textContent = message;
      toast.appendChild(messageSpan);

      toastContainer.appendChild(toast);

      requestAnimationFrame(() => {
        toast.style.transform = 'translateX(0)';
        toast.style.opacity = '1';
      });

      setTimeout(removeToast, 8000);
    };

    const checkAndShowToast = () => {
      if (document.hidden) return;
      const now = Date.now();
      if (now - lastToastTime < MIN_TIME_BETWEEN_TOASTS || toastCount >= MAX_TOASTS_PER_SESSION) {
        return;
      }

      const observation = getObservation(sectionsRef.current);
      if (observation) {
        showToast(observation);
        lastToastTime = now;
        toastCount++;
      }
    };

    const interval = setInterval(checkAndShowToast, 30000);

    return () => {
      clearInterval(interval);
      if (toastContainer.parentNode) {
        toastContainer.parentNode.removeChild(toastContainer);
      }
    };
  }, []);

  return null;
};

export default WebsiteWatchesYou;
