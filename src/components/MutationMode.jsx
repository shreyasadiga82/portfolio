import React, { useEffect } from 'react';
import { useEasterEgg } from '../context/EasterEggProvider';

const MutationMode = () => {
  const { logoClickCount } = useEasterEgg();

  useEffect(() => {
    // Define the theme cycle: 0=default, 1=cyberpunk, 2=retro, 3=ascii, 4=wireframe
    const themeIndex = logoClickCount % 5;

    // Remove all theme classes first
    document.documentElement.className = document.documentElement.className
      .replace(/theme-\S+/g, '')
      .trim();

    // Add the current theme class (except for default which has no class)
    if (themeIndex > 0) {
      const themeMap = {
        1: 'theme-cyberpunk',
        2: 'theme-retro',
        3: 'theme-ascii',
        4: 'theme-wireframe'
      };
      document.documentElement.classList.add(themeMap[themeIndex]);
    }

    // Add a visual indicator for debugging (optional)
    // const indicator = document.getElementById('mutation-indicator');
    // if (!indicator && logoClickCount > 0) {
    //   const div = document.createElement('div');
    //   id: 'mutation-indicator';
    //   // ... style it ...
    //   document.body.appendChild(div);
    // }
  }, [logoClickCount]);

  return null; // We're modifying the DOM directly via useEffect
};

export default MutationMode;