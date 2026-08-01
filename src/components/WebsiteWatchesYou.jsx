import React, { useEffect } from 'react';
import { useEasterEgg } from '../context/EasterEggProvider';

const WebsiteWatchesYou = () => {
  const { sectionsViewed } = useEasterEgg();

  useEffect(() => {
    // Create toast container
    const toastContainer = document.createElement('div');
    toastContainer.style.position = 'fixed';
    toastContainer.style.top = '20px';
    toastContainer.style.right = '20px';
    toastContainer.style.zIndex = '9999';
    toastContainer.style.display = 'flex';
    toastContainer.style.flexDirection = 'column';
    toastContainer.style.gap = '10px';
    toastContainer.style.pointerEvents = 'none';
    document.body.appendChild(toastContainer);

    // Track when we last showed a toast
    let lastToastTime = 0;
    const MIN_TIME_BETWEEN_TOASTS = 2 * 60 * 1000; // 2 minutes
    const MAX_TOASTS_PER_SESSION = 4;
    let toastCount = 0;

    // Check if we should show a toast
    const checkAndShowToast = () => {
      const now = Date.now();
      if (
        now - lastToastTime < MIN_TIME_BETWEEN_TOASTS ||
        toastCount >= MAX_TOASTS_PER_SESSION
      ) {
        return;
      }

      // Generate a playful observation based on sections viewed
      const observation = getObservation(sectionsViewed);
      if (observation) {
        showToast(observation);
        lastToastTime = now;
        toastCount++;
      }
    };

    // Show toast
    const showToast = (message) => {
      const toast = document.createElement('div');
      toast.style.position = 'relative';
      toast.style.background = 'rgba(26, 26, 24, 0.9)';
      toast.style.border = '1px solid rgba(210, 255, 0, 0.3)';
      toast.style.borderRadius = '8px';
      toast.style.padding = '12px 16px';
      toast.style.color = '#d2ff00';
      toast.style.fontFamily = "'Space Grotesk', monospace";
      toast.style.fontSize = '0.9rem';
      toast.style.lineHeight = '1.5';
      toast.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
      toast.style.transform = 'translateX(120%)';
      toast.style.opacity = '0';
      toast.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
      toast.style.maxWidth = '280px';

      // Add close button
      const closeBtn = document.createElement('button');
      closeBtn.innerHTML = '×';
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
      closeBtn.style.transition = 'background 0.2s ease';
      closeBtn.onMouseEnter = () => {
        closeBtn.style.background = 'rgba(210, 255, 0, 0.2)';
      };
      closeBtn.onMouseLeave = () => {
        closeBtn.style.background = 'transparent';
      };
      closeBtn.onClick = () => {
        toast.style.transform = 'translateX(120%)';
        toast.style.opacity = '0';
        setTimeout(() => {
          toast.remove();
        }, 300);
      };

      toast.style.position = 'relative';
      toast.style.paddingRight = '40px'; // Make room for close button
      toast.appendChild(closeBtn);

      // Add message
      const messageSpan = document.createElement('span');
      messageSpan.textContent = message;
      toast.appendChild(messageSpan);

      // Add to container
      toastContainer.appendChild(toast);

      // Trigger animation
      requestAnimationFrame(() => {
        toast.style.transform = 'translateX(0)';
        toast.style.opacity = '1';
      });

      // Auto remove after 8 seconds
      setTimeout(() => {
        toast.style.transform = 'translateX(120%)';
        toast.style.opacity = '0';
        setTimeout(() => {
          toast.remove();
        }, 300);
      }, 8000);
    };

    // Generate observation based on sections viewed
    const getObservation = (sections) => {
      if (sections.length === 0) {
        return "Just getting started? The hero section is looking mighty fine.";
      }

      const hasAbout = sections.includes('about');
      const hasProjects = sections.includes('projects');
      const hasContact = sections.includes('contact');
      const hasSkills = sections.includes('skills');

      // Some fun observations
      if (!hasAbout && sections.length >= 2) {
        return "Hey, you haven't checked out the About section yet. I'm pretty interesting!";
      }

      if (hasProjects && !hasContact && sections.length >= 3) {
        return "You've seen my projects but haven't reached out? I'm friendly, promise!";
      }

      if (hasAbout && hasProjects && !hasContact) {
        return "You know about me and my work... now how about saying hello?";
      }

      if (sections.length >= 4) {
        return "You've been exploring quite thoroughly! Almost seen everything.";
      }

      if (sections.length === 1 && sections[0] === 'projects') {
        return "Jumped straight to the projects, eh? Efficient!";
      }

      // Random occasional messages
      if (Math.random() < 0.3) {
        const messages = [
          "Taking it all in? Take your time, I'm not going anywhere.",
          "Interesting navigation pattern you've got there.",
          "You seem to be enjoying the exploration.",
          "Every click tells a story. What's yours?",
          "Navigation artisan at work!",
        ];
        return messages[Math.floor(Math.random() * messages.length)];
      }

      return null; // No message this time
    };

    // Check periodically
    const interval = setInterval(checkAndShowToast, 30000); // Check every 30 seconds

    // Also check when sections change
    const checkOnSectionChange = () => {
      // We'll rely on the periodic check, but could also trigger immediately
      // if we had a way to detect section changes from the context
    };

    return () => {
      clearInterval(interval);
      document.body.removeChild(toastContainer);
    };
  }, [sectionsViewed]);

  return null; // We're manipulating the DOM directly in useEffect
};

export default WebsiteWatchesYou;