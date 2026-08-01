import React, { useEffect, useState, useRef } from 'react';
import { useEasterEgg } from '../context/EasterEggProvider';

const FakeBug = () => {
  const { idleTime } = useEasterEgg();
  const [bugActive, setBugActive] = useState(false);
  const [choiceMade, setChoiceMade] = useState(false);
  const timeoutRef = useRef(null);
  const checkIntervalRef = useRef(null);

  useEffect(() => {
    // Check if we should trigger the bug (after 1+ minutes of activity, random chance)
    const checkForBugTrigger = () => {
      // Only trigger if user has been active (not idle) for at least 1 minute
      // and we haven't already triggered this session
      if (!choiceMade && idleTime < 60) { // Less than 60 seconds idle means active
        // Roughly 10% chance per check when active
        if (Math.random() < 0.1) {
          triggerBug();
        }
      }
    };

    // Check every 10 seconds when user is active
    if (!choiceMade) {
      checkIntervalRef.current = setInterval(checkForBugTrigger, 10000);
    }

    return () => {
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [idleTime, choiceMade]);

  const triggerBug = () => {
    setBugActive(true);
    setChoiceMade(true); // Prevent multiple triggers

    // Create full-screen overlay
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.background = '#000';
    overlay.style.color = '#ff0000';
    overlay.style.fontFamily = "'Space Grotesk', monospace";
    overlay.style.display = 'flex';
    overlay.style.flexDirection = 'column';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.zIndex = '10000';
    overlay.style.textAlign = 'center';
    overlay.style.padding = '2rem';
    overlay.style.lineHeight = '1.6';

    // Add glitch effect class
    overlay.className = 'glitch';

    // Title
    const title = document.createElement('h1');
    title.textContent = 'ERROR 503';
    title.style.fontSize = '4rem';
    title.style.marginBottom = '1rem';
    title.style.fontFamily = "'Outfit', sans-serif";
    title.style.fontWeight = '900';
    title.style.textTransform = 'uppercase';
    overlay.appendChild(title);

    // Message
    const message = document.createElement('p');
    message.textContent = 'Portfolio Corrupted';
    message.style.fontSize = '2rem';
    message.style.marginBottom = '2rem';
    overlay.appendChild(message);

    // Prompt
    const prompt = document.createElement('p');
    prompt.innerHTML = 'Repair? <span style="text-decoration: underline; cursor: pointer;" id="yes-option">[Y]</span> / <span style="text-decoration: underline; cursor: pointer;" id="no-option">[N]</span>';
    prompt.style.fontSize = '1.5rem';
    overlay.appendChild(prompt);

    document.body.appendChild(overlay);

    // Add glitch animation style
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

      .glitch {
        animation: glitch 2s infinite;
        color: #ff0000;
        background: #000;
      }

      .glitch:hover {
        animation-play-state: paused;
      }
    `;
    document.head.appendChild(style);

    // Handle key presses
    const handleKeyPress = (e) => {
      if (e.key.toLowerCase() === 'y') {
        repair();
      } else if (e.key.toLowerCase() === 'n') {
        dismiss();
      }
    };

    // Handle clicks on the options
    const handleClick = (e) => {
      if (e.target.id === 'yes-option') {
        repair();
      } else if (e.target.id === 'no-option') {
        dismiss();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    document.addEventListener('click', handleClick);

    // Auto-dismiss after 10 seconds if no choice
    timeoutRef.current = setTimeout(() => {
      dismiss();
    }, 10000);
  };

  const repair = () => {
    // Clean up event listeners
    window.removeEventListener('keydown', handleKeyPress);
    document.removeEventListener('click', handleClick);

    // Remove the error screen
    const overlay = document.querySelector('.glitch');
    if (overlay) {
      overlay.remove();
    }

    // Remove style element
    const style = document.querySelector('style');
    if (style && style.textContent.includes('glitch')) {
      style.remove();
    }

    // Show repair animation
    showRepairAnimation();

    // Reveal hidden bonus panel after delay
    setTimeout(() => {
      showBonusPanel();
    }, 3000);
  };

  const dismiss = () => {
    // Clean up event listeners
    window.removeEventListener('keydown', handleKeyPress);
    document.removeEventListener('click', handleClick);

    // Remove the error screen
    const overlay = document.querySelector('.glitch');
    if (overlay) {
      overlay.remove();
    }

    // Remove style element
    const style = document.querySelector('style');
    if (style && style.textContent.includes('glitch')) {
      style.remove();
    }
  };

  const showRepairAnimation = () => {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.background = '#000';
    overlay.style.color = '#00ff00';
    overlay.style.fontFamily = "'Space Grotesk', monospace";
    overlay.style.display = 'flex';
    overlay.style.flexDirection = 'column';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.zIndex = '10000';
    overlay.style.textAlign = 'center';
    overlay.style.padding = '2rem';

    const title = document.createElement('h1');
    title.textContent = 'REPAIR IN PROGRESS';
    title.style.fontSize = '3rem';
    title.style.marginBottom = '2rem';
    overlay.appendChild(title);

    const progressBarContainer = document.createElement('div');
    progressBarContainer.style.width = '80%';
    progressBarContainer.style.maxWidth = '400px';
    progressBarContainer.style.height = '20px';
    progressBarContainer.style.background = 'rgba(0, 0, 0, 0.5)';
    progressBarContainer.style.borderRadius = '10px';
    progressBarContainer.style.overflow = 'hidden';
    progressBarContainer.style.marginBottom = '2rem';
    overlay.appendChild(progressBarContainer);

    const progressBar = document.createElement('div');
    progressBar.style.width = '0%';
    progressBar.style.height = '100%';
    progressBar.style.background = '#00ff00';
    progressBar.style.transition = 'width 3s ease';
    progressBarContainer.appendChild(progressBar);

    document.body.appendChild(overlay);

    // Animate progress bar
    setTimeout(() => {
      progressBar.style.width = '100%';
    }, 100);

    // Remove after completion
    setTimeout(() => {
      overlay.remove();
    }, 3500);
  };

  const showBonusPanel = () => {
    // Create bonus panel
    const bonusPanel = document.createElement('div');
    bonusPanel.style.position = 'fixed';
    bonusPanel.style.top = '50%';
    bonusPanel.style.left = '50%';
    bonusPanel.style.transform = 'translate(-50%, -50%)';
    bonusPanel.style.background = 'rgba(0, 0, 0, 0.95)';
    bonusPanel.style.border = '2px solid #00ff00';
    borderRadius = '16px';
    bonusPanel.style.padding = '40px';
    bonusPanel.style.width = '90%';
    bonusPanel.style.maxWidth = '500px';
    bonusPanel.style.maxHeight = '80vh';
    bonusPanel.style.overflowY = 'auto';
    bonusPanel.style.color = '#00ff00';
    bonusPanel.style.fontFamily = "'Space Grotesk', monospace";
    bonusPanel.style.lineHeight = '1.6';
    bonusPanel.style.zIndex = '10001';

    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '20px';
    closeBtn.style.right = '20px';
    closeBtn.style.background = 'transparent';
    closeBtn.style.border = 'none';
    closeBtn.style.color = '#00ff00';
    closeBtn.style.fontSize = '2rem';
    closeBtn.style.cursor = 'pointer';
    closeBtn.onClick = () => {
      bonusPanel.remove();
    };

    // Title
    const title = document.createElement('h1');
    title.textContent = 'ACCESS GRANTED: SECRET BONUS CONTENT';
    title.style.color = '#00ff00';
    title.style.fontFamily = "'Outfit', sans-serif";
    title.style.fontWeight = '900';
    title.style.textAlign = 'center';
    title.style.marginBottom = '30px';
    title.style.fontSize = '1.8rem';

    // Content
    const content = document.createElement('div');
    content.innerHTML = `
      <h2 style="color: #00ff00; margin-bottom: 16px;">🎉 Developer's Secret Stash 🎉</h2>
      <p>Congratulations! You've uncovered the hidden developer console.</p>
      <p>As a reward for your curiosity, here's some exclusive content:</p>
      <ul style="text-align: left; max-width: 400px; margin: 0 auto;">
        <li>✨ Early access to upcoming features</li>
        <li>🐛 Bug bounty program details (shh!)</li>
        <li>📱 Behind-the-scenes development screenshots</li>
        <li>☕ My favorite coffee spots for coding sessions</li>
        <li>🔮 sneak peek at the next project</li>
      </ul>
      <p style="margin-top: 24px; font-style: italic;">
        "The best way to predict the future is to invent it." - Alan Kay
      </p>
    `;

    // Action button
    const actionBtn = document.createElement('button');
    actionBtn.textContent = 'CLOSE CONSOLE';
    actionBtn.style.background = '#00ff00';
    actionBtn.style.color = '#000';
    style.border = 'none';
    style.padding = '12px 24px';
    style.fontFamily = "'Outfit', sans-serif";
    style.fontWeight = '800';
    style.fontSize = '1.1rem';
    style.borderRadius = '4px';
    style.cursor = 'pointer';
    style.transition = 'background 0.3s, transform 0.2s';
    style.marginTop = '30px';
    actionBtn.onMouseEnter = () => {
      actionBtn.style.background = '#00cc00';
      actionBtn.style.transform = 'scale(1.05)';
    };
    actionBtn.onMouseLeave = () => {
      actionBtn.style.background = '#00ff00';
      actionBtn.style.transform = 'scale(1)';
    };
    actionBtn.onClick = () => {
      bonusPanel.remove();
    };

    // Assemble panel
    bonusPanel.appendChild(closeBtn);
    bonusPanel.appendChild(title);
    bonusPanel.appendChild(content);
    bonusPanel.appendChild(actionBtn);
    document.body.appendChild(bonusPanel);
  };

  return null; // We're handling everything in useEffect
};

export default FakeBug;