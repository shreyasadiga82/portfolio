import React, { useEffect } from 'react';
import { useEasterEgg } from '../context/EasterEggProvider';

const MousePersonality = () => {
  const { mouseVelocity, mousePos } = useEasterEgg();

  useEffect(() => {
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.style.position = 'fixed';
    messageEl.style.pointerEvents = 'none';
    messageEl.style.zIndex = '9999';
    messageEl.style.fontFamily = "'Space Grotesk', monospace";
    messageEl.style.fontSize = '0.8rem';
    messageEl.style.padding = '4px 8px';
    messageEl.style.borderRadius = '4px';
    messageEl.style.pointerEvents = 'none';
    messageEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    messageEl.style.transform = 'translate(-50%, -50%)';
    document.body.appendChild(messageEl);

    // Determine message based on velocity
    const getMessage = (velocity) => {
      if (velocity > 500) {
        return "Whoa, slow down speed demon! 🚀";
      } else if (velocity > 200) {
        return "You're in a hurry!";
      } else if (velocity > 50) {
        return "Steady pace...";
      } else if (velocity > 10) {
        return "Taking your time, huh?";
      } else {
        return "Are you even moving? 😴";
      }
    };

    const updateMessage = () => {
      if (!messageEl) return;

      const message = getMessage(mouseVelocity);
      messageEl.textContent = message;

      // Position near cursor
      messageEl.style.left = `${mousePos.x}px`;
      messageEl.style.top = `${mousePos.y - 20}px`;

      // Fade in/out based on movement
      if (mouseVelocity > 0) {
        messageEl.style.opacity = '0.8';
        messageEl.style.background = 'rgba(210, 255, 0, 0.2)';
        messageEl.style.color = '#d2ff00';
        messageEl.style.border = '1px solid rgba(210, 255, 0, 0.3)';
      } else {
        messageEl.style.opacity = '0.6';
        messageEl.style.background = 'rgba(210, 255, 0, 0.1)';
        messageEl.style.color = '#d2ff00';
        messageEl.style.border = '1px solid rgba(210, 255, 0, 0.2)';
      }
    };

    // Debounce updates to prevent spam
    let timeoutId;
    const debouncedUpdate = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(updateMessage, 100);
    };

    // Update on velocity change
    const handleVelocityChange = () => {
      debouncedUpdate();
    };

    // We'll use a timeout-based approach since we don't have a direct way to watch velocity changes
    // Instead, we'll update on mousemove events from the context
    const handleMouseMove = (e) => {
      debouncedUpdate();
    };

    window.addEventListener('mousemove', handleMouseMove);
    updateMessage(); // Initial update

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timeoutId);
      document.body.removeChild(messageEl);
    };
  }, [mouseVelocity, mousePos]);

  return null; // We're manipulating the DOM directly in useEffect
};

export default MousePersonality;