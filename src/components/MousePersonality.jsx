import React, { useEffect, useRef } from 'react';
import { useEasterEgg } from '../context/EasterEggProvider';

const getMessage = (velocity) => {
  if (velocity > 500) return 'Whoa, slow down speed demon! 🚀';
  if (velocity > 200) return "You're in a hurry!";
  if (velocity > 50) return 'Steady pace...';
  if (velocity > 10) return 'Taking your time, huh?';
  return 'Are you even moving? 😴';
};

const MousePersonality = () => {
  const { mouseVelocity, mousePos } = useEasterEgg();
  const messageElRef = useRef(null);
  const velocityRef = useRef(mouseVelocity);
  const posRef = useRef(mousePos);

  velocityRef.current = mouseVelocity;
  posRef.current = mousePos;

  useEffect(() => {
    if (window.matchMedia?.('(pointer: coarse)').matches) return;

    const messageEl = document.createElement('div');
    messageEl.style.position = 'fixed';
    messageEl.style.left = '0';
    messageEl.style.top = '0';
    messageEl.style.pointerEvents = 'none';
    messageEl.style.zIndex = '9997';
    messageEl.style.fontFamily = "'Space Grotesk', monospace";
    messageEl.style.fontSize = '0.75rem';
    messageEl.style.padding = '4px 8px';
    messageEl.style.borderRadius = '4px';
    messageEl.style.transition = 'opacity 0.3s ease';
    messageEl.style.background = 'rgba(26, 26, 24, 0.85)';
    messageEl.style.color = '#d2ff00';
    messageEl.style.border = '1px solid rgba(210, 255, 0, 0.35)';
    messageEl.style.opacity = '0';
    document.body.appendChild(messageEl);
    messageElRef.current = messageEl;

    let hideTimeoutId = null;

    const showBadge = () => {
      const el = messageElRef.current;
      if (!el) return;
      const v = velocityRef.current;
      const pos = posRef.current;
      el.textContent = getMessage(v);
      el.style.transform = `translate3d(${pos.x}px, ${Math.max(8, pos.y - 28)}px, 0) translateX(-50%)`;
      el.style.opacity = v > 0 ? '0.85' : '0.6';

      clearTimeout(hideTimeoutId);
      hideTimeoutId = setTimeout(() => {
        if (messageElRef.current) {
          messageElRef.current.style.opacity = '0';
        }
      }, 1500);
    };

    let debounceId = null;
    const handleMouseMove = () => {
      clearTimeout(debounceId);
      debounceId = setTimeout(showBadge, 120);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(debounceId);
      clearTimeout(hideTimeoutId);
      if (messageEl.parentNode) {
        messageEl.parentNode.removeChild(messageEl);
      }
      messageElRef.current = null;
    };
  }, []);

  return null;
};

export default MousePersonality;
