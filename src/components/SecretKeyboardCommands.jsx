import React, { useEffect } from 'react';
import { useEasterEgg } from '../context/EasterEggProvider';

const SecretKeyboardCommands = () => {
  const { modifierKeys } = useEasterEgg();

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Check for Ctrl+Shift+G (Developer Notes)
      if (modifierKeys.ctrl && modifierKeys.shift && !modifierKeys.alt && !modifierKeys.meta && e.key.toLowerCase() === 'g') {
        e.preventDefault();
        showDeveloperNotes();
      }

      // Check for Ctrl+Shift+P (Unfinished Projects)
      if (modifierKeys.ctrl && modifierKeys.shift && !modifierKeys.alt && !modifierKeys.meta && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        showUnfinishedProjects();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modifierKeys]);

  const showDeveloperNotes = () => {
    // Create modal backdrop
    const backdrop = document.createElement('div');
    backdrop.style.position = 'fixed';
    backdrop.style.top = '0';
    backdrop.style.left = '0';
    backdrop.style.width = '100%';
    backdrop.style.height = '100%';
    backdrop.style.background = 'rgba(0, 0, 0, 0.8)';
    backdrop.style.display = 'flex';
    backdrop.style.alignItems = 'center';
    backdrop.style.justifyContent = 'center';
    backdrop.style.zIndex = '10000';
    backdrop.style.cursor = 'pointer';
    backdrop.onClick = hideModal;

    // Create modal content
    const modal = document.createElement('div');
    modal.style.background = 'rgba(26, 26, 24, 0.95)';
    modal.style.border = '1px solid rgba(210, 255, 0, 0.3)';
    modal.style.borderRadius = '12px';
    modal.style.padding = '32px';
    modal.style.width = '90%';
    modal.style.maxWidth = '500px';
    modal.style.maxHeight = '80vh';
    modal.style.overflowY = 'auto';
    modal.style.color = '#e8e4df';
    modal.style.fontFamily = "'Space Grotesk', monospace";
    modal.style.lineHeight = '1.6';
    modal.style.position = 'relative';

    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '16px';
    closeBtn.style.right = '16px';
    closeBtn.style.background = 'transparent';
    closeBtn.style.border = 'none';
    closeBtn.style.color = '#d2ff00';
    closeBtn.style.fontSize = '1.5rem';
    closeBtn.style.cursor = 'pointer';
    closeBtn.onClick = hideModal;

    // Title
    const title = document.createElement('h2');
    title.textContent = 'Developer Notes';
    title.style.color = '#d2ff00';
    title.style.fontFamily = "'Outfit', sans-serif";
    title.style.fontWeight = '800';
    title.style.textAlign = 'center';
    title.style.marginBottom = '24px';
    title.style.fontSize = '1.8rem';

    // Content
    const content = document.createElement('div');
    content.innerHTML = `
      <p>Welcome to the developer's notes! Here are some behind-the-scenes insights:</p>
      <ul>
        <li>Built with React 18 and Vite for lightning-fast performance</li>
        <li>Using Framer Motion for smooth animations</li>
        <li>Lenis for buttery smooth scrolling</li>
        <li>Custom cursor implementation with trail effects</li>
        <li>Easter egg system built with React Context and localStorage</li>
        <li>Responsive design that works on all devices</li>
        <li>Accessibility considerations throughout</li>
      </ul>
      <p><em>Tip: Try pressing Ctrl+Shift+P for a sneak peek at upcoming features!</em></p>
    `;
    content.style.color = '#e8e4df';
    content.style.fontSize = '1rem';

    // Assemble modal
    modal.appendChild(closeBtn);
    modal.appendChild(title);
    modal.appendChild(content);
    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);

    // Prevent scrolling behind modal
    document.body.style.overflow = 'hidden';
  };

  const showUnfinishedProjects = () => {
    // Create modal backdrop
    const backdrop = document.createElement('div');
    backdrop.style.position = 'fixed';
    backdrop.style.top = '0';
    backdrop.style.left = '0';
    backdrop.style.width = '100%';
    backdrop.style.height = '100%';
    backdrop.style.background = 'rgba(0, 0, 0, 0.8)';
    backdrop.style.display = 'flex';
    backdrop.style.alignItems = 'center';
    backdrop.style.justifyContent = 'center';
    backdrop.style.zIndex = '10000';
    backdrop.style.cursor = 'pointer';
    backdrop.onClick = hideModal;

    // Create modal content
    const modal = document.createElement('div');
    modal.style.background = 'rgba(26, 26, 24, 0.95)';
    modal.style.border = '1px solid rgba(210, 255, 0, 0.3)';
    modal.style.borderRadius = '12px';
    modal.style.padding = '32px';
    modal.style.width = '90%';
    modal.style.maxWidth = '500px';
    modal.style.maxHeight = '80vh';
    modal.style.overflowY = 'auto';
    modal.style.color = '#e8e4df';
    modal.style.fontFamily = "'Space Grotesk', monospace";
    modal.style.lineHeight = '1.6';
    modal.style.position = 'relative';

    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '16px';
    closeBtn.style.right = '16px';
    closeBtn.style.background = 'transparent';
    closeBtn.style.border = 'none';
    closeBtn.style.color = '#d2ff00';
    closeBtn.style.fontSize = '1.5rem';
    closeBtn.style.cursor = 'pointer';
    closeBtn.onClick = hideModal;

    // Title
    const title = document.createElement('h2');
    title.textContent = 'Upcoming Features';
    title.style.color = '#d2ff00';
    title.style.fontFamily = "'Outfit', sans-serif";
    title.style.fontWeight = '800';
    title.style.textAlign = 'center';
    title.style.marginBottom = '24px';
    title.style.fontSize = '1.8rem';

    // Content
    const content = document.createElement('div');
    content.innerHTML = `
      <p>Here's what I'm currently working on or planning to add:</p>
      <ul>
        <li>Dark/Light theme toggle with persistence</li>
        <li>Blog section with markdown support</li>
        <li>Interactive skills visualization</li>
        <li>Dark mode easter egg with Matrix rain effect</li>
        <li>More detailed project case studies</li>
        <li>Animation showcase page</li>
      </ul>
      <p><em>Stay tuned - these features are coming soon!</em></p>
    `;
    content.style.color = '#e8e4df';
    content.style.fontSize = '1rem';

    // Add a fun Easter egg hint
    const hint = document.createElement('p');
    hint.textContent = '💡 Pro tip: Try clicking the logo 5 times for a surprise!';
    hint.style.color = '#ffff00';
    hint.style.fontStyle = 'italic';
    hint.style.textAlign = 'center';
    hint.style.marginTop = '24px';
    hint.style.fontSize = '1.1rem';

    // Assemble modal
    modal.appendChild(closeBtn);
    modal.appendChild(title);
    modal.appendChild(content);
    modal.appendChild(hint);
    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);

    // Prevent scrolling behind modal
    document.body.style.overflow = 'hidden';
  };

  const hideModal = () => {
    const backdrop = document.querySelector('[style*="position: fixed"][style*="z-index: 10000"]');
    if (backdrop) {
      backdrop.remove();
      document.body.style.overflow = '';
    }
  };

  return null; // We're handling everything in useEffect
};

export default SecretKeyboardCommands;